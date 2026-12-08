import { renderHook } from '@testing-library/react-native';
import { measureAsyncFunction, measureFunction } from 'reassure';
import { RecipeDatabase } from '@utils/RecipeDatabase';
import { useIngredients } from '@hooks/useIngredients';
import { useTags } from '@hooks/useTags';
import {
  addIngredientMapping,
  addTagMapping,
  applyMappingsToRecipes,
  initializeBatchValidation,
  persistDraftMappings,
} from '@utils/BatchValidation';
import {
  processIngredientsForValidation,
  processTagsForValidation,
} from '@utils/RecipeValidationHelpers';
import { normalizeKey } from '@utils/NutritionUtils';
import { convertScrapedRecipe, IgnoredIngredientPatterns } from '@utils/RecipeScraperConverter';
import { performanceRecipes } from '@assets/datasets/performance/recipes';
import { performanceIngredients } from '@assets/datasets/performance/ingredients';
import { performanceTags } from '@assets/datasets/performance/tags';
import { hellofreshKeftasRecipe } from '@test-data/scraperMocks/hellofresh';
import { marmitonHamburgerRecipe } from '@test-data/scraperMocks/marmiton';
import { quitoqueCamembertRecipe } from '@test-data/scraperMocks/quitoque';
import { BatchValidationState, ConvertedImportRecipe } from '@customTypes/BulkImportTypes';
import { ingredientType } from '@customTypes/DatabaseElementTypes';
import { HEAVY_WARMUP } from './perfOptions';

jest.mock('@utils/i18n', () => require('@mocks/utils/i18n-mock').i18nMock());

const RUNS = 10;
const DRAFT_COUNT = 100;
const KNOWN_INGREDIENTS_PER_DRAFT = 6;
const NEW_INGREDIENTS_PER_DRAFT = 3;
const KNOWN_TAGS_PER_DRAFT = 2;
const NEW_TAGS_PER_DRAFT = 1;
const DEFAULT_PERSONS = 4;
const SCRAPED_COUNT = 400;
const PROVIDER = 'hellofresh';

const ignoredPatterns: IgnoredIngredientPatterns = {
  prefixes: ['to taste', 'as needed', 'optional', 'for garnish', 'for serving'],
  exactMatches: ['salt', 'pepper', 'water'],
};

const scrapedRecipes = [hellofreshKeftasRecipe, marmitonHamburgerRecipe, quitoqueCamembertRecipe];

function importDrafts(batch: string): ConvertedImportRecipe[] {
  return Array.from({ length: DRAFT_COUNT }, (_, i) => {
    const template = performanceRecipes[i % performanceRecipes.length]!;
    const knownIngredients = template.ingredients
      .slice(0, KNOWN_INGREDIENTS_PER_DRAFT)
      .map(ingredient => ({
        name: ingredient.name,
        quantity: ingredient.quantity,
        unit: ingredient.unit,
      }));
    const newIngredients = Array.from({ length: NEW_INGREDIENTS_PER_DRAFT }, (_, j) => ({
      name: `${batch} imported ingredient ${(i * NEW_INGREDIENTS_PER_DRAFT + j) % 120}`,
      quantity: String(50 + j * 25),
      unit: 'g',
    }));
    const knownTags = template.tags.slice(0, KNOWN_TAGS_PER_DRAFT).map(tag => ({ name: tag.name }));
    const newTags = Array.from({ length: NEW_TAGS_PER_DRAFT }, (_, j) => ({
      name: `${batch} imported tag ${(i + j) % 30}`,
    }));
    return {
      title: `${batch} imported recipe ${i}`,
      description: template.description,
      imageUrl: '',
      persons: 2 + (i % 4),
      time: template.time,
      ingredients: [...knownIngredients, ...newIngredients],
      tags: [...knownTags, ...newTags],
      preparation: template.preparation,
      sourceUrl: `https://example.com/${batch}-recipe-${i}`,
      sourceProvider: PROVIDER,
    };
  });
}

function reviewedState(drafts: ConvertedImportRecipe[]): BatchValidationState {
  const database = RecipeDatabase.getInstance();
  const tagsByName = new Map(database.get_tags().map(tag => [normalizeKey(tag.name), tag]));
  const ingredientsByName = new Map(
    database.get_ingredients().map(ingredient => [normalizeKey(ingredient.name), ingredient])
  );
  const state = initializeBatchValidation(drafts);
  for (const tag of state.tagsToValidate) {
    addTagMapping(state, tag.name, tagsByName.get(normalizeKey(tag.name)) ?? { name: tag.name });
  }
  for (const ingredient of state.ingredientsToValidate) {
    const name = ingredient.name!;
    addIngredientMapping(
      state,
      name,
      ingredientsByName.get(normalizeKey(name)) ?? {
        name,
        unit: ingredient.unit ?? 'g',
        type: ingredientType.vegetable,
        season: [],
      }
    );
  }
  return state;
}

describe('Bulk import save and validation performance', () => {
  const database = RecipeDatabase.getInstance();

  const seedCatalogs = async () => {
    await database.init();
    await database.addMultipleIngredients(performanceIngredients);
    await database.addMultipleTags(performanceTags);
  };

  const teardown = async () => {
    await database.closeAndReset();
  };

  describe('with catalogs and recipes seeded', () => {
    beforeEach(async () => {
      await seedCatalogs();
      await database.addMultipleRecipes(performanceRecipes);
    });
    afterEach(teardown);

    test(`saves ${DRAFT_COUNT} reviewed drafts with new ingredients and tags, then forgets their seen urls`, async () => {
      let run = 0;
      let drafts: ConvertedImportRecipe[] = [];
      let state: BatchValidationState | null = null;

      await measureAsyncFunction(
        async () => {
          const persisted = await persistDraftMappings(
            state!,
            tag => database.addTag(tag),
            ingredient => database.addIngredient(ingredient)
          );
          const validated = applyMappingsToRecipes(drafts, persisted, DEFAULT_PERSONS);
          await database.addMultipleRecipes(validated.filter(r => r.ingredients.length > 0));
          await database.removeFromSeenHistory(
            PROVIDER,
            drafts.map(draft => draft.sourceUrl)
          );
        },
        {
          runs: RUNS,
          beforeEach: async () => {
            drafts = importDrafts(`Batch ${run}`);
            state = reviewedState(drafts);
            run += 1;
            await database.markUrlsAsSeen(
              PROVIDER,
              drafts.map(draft => draft.sourceUrl)
            );
          },
        }
      );
    });
  });

  describe('with catalogs seeded', () => {
    beforeEach(seedCatalogs);
    afterEach(teardown);

    test(`matches ${DRAFT_COUNT} drafts against the ingredient and tag catalogs`, async () => {
      const { result, unmount } = await renderHook(() => ({
        ingredients: useIngredients(),
        tags: useTags(),
      }));
      const drafts = importDrafts('Matching');

      await measureFunction(
        () => {
          const state = initializeBatchValidation(drafts);
          processTagsForValidation(state.tagsToValidate, result.current.tags.findSimilarTags);
          processIngredientsForValidation(
            state.ingredientsToValidate,
            result.current.ingredients.findSimilarIngredients
          );
        },
        { runs: RUNS, ...HEAVY_WARMUP }
      );

      await unmount();
    });
  });

  test(`converts ${SCRAPED_COUNT} scraped recipes`, async () => {
    await measureFunction(
      () => {
        for (let i = 0; i < SCRAPED_COUNT; i += 1) {
          convertScrapedRecipe(scrapedRecipes[i % scrapedRecipes.length]!, ignoredPatterns, 4);
        }
      },
      { runs: RUNS }
    );
  });
});
