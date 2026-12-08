import { act, renderHook } from '@testing-library/react-native';
import { measureAsyncFunction, measureFunction } from 'reassure';
import { RecipeDatabase } from '@utils/RecipeDatabase';
import { useRecipes } from '@hooks/useRecipes';
import { performanceRecipes } from '@assets/datasets/performance/recipes';
import { performanceIngredients } from '@assets/datasets/performance/ingredients';
import { performanceTags } from '@assets/datasets/performance/tags';
import {
  IngredientDraft,
  ingredientType,
  RecipeDraft,
  recipeTableElement,
  TagDraft,
  tagTableElement,
} from '@customTypes/DatabaseElementTypes';
import { HEAVY_WARMUP } from './perfOptions';

jest.mock('@utils/i18n', () => require('@mocks/utils/i18n-mock').i18nMock());

const RUNS = 10;
const TAG_DELETIONS_PER_RUN = 4;
const RECIPE_DELETIONS_PER_RUN = 600;
const CASCADE_DELETIONS_PER_RUN = 40;
const RECIPE_ADDITIONS_PER_RUN = 60;
const RECIPE_EDITS_PER_RUN = 400;
const BATCH_RECIPES = 250;
const BATCH_INGREDIENTS = 3000;
const BATCH_TAGS = 5000;
const IMPORT_PROVIDER = 'hellofresh';

function tagsByUsageDescending(recipes: recipeTableElement[]): tagTableElement[] {
  const usage = new Map<number, { tag: tagTableElement; count: number }>();
  for (const recipe of recipes) {
    for (const tag of recipe.tags) {
      const entry = usage.get(tag.id) ?? { tag, count: 0 };
      entry.count += 1;
      usage.set(tag.id, entry);
    }
  }
  return [...usage.values()].sort((a, b) => b.count - a.count).map(entry => entry.tag);
}

function recipeDraftCopies(prefix: string, count: number): RecipeDraft[] {
  return Array.from({ length: count }, (_, i) => ({
    ...performanceRecipes[i % performanceRecipes.length]!,
    id: undefined,
    title: `${prefix} ${i}`,
  }));
}

function newIngredientDrafts(prefix: string, count: number): IngredientDraft[] {
  return Array.from({ length: count }, (_, i) => ({
    name: `${prefix} ${i}`,
    unit: 'g',
    type: ingredientType.vegetable,
    season: ['1', '2', '3'],
  }));
}

function newTagDrafts(prefix: string, count: number): TagDraft[] {
  return Array.from({ length: count }, (_, i) => ({ name: `${prefix} ${i}` }));
}

describe('RecipeDatabase write path performance', () => {
  const database = RecipeDatabase.getInstance();

  const seed = async () => {
    await database.init();
    await database.addMultipleIngredients(performanceIngredients);
    await database.addMultipleTags(performanceTags);
    await database.addMultipleRecipes(performanceRecipes);
  };

  const teardown = async () => {
    await database.closeAndReset();
  };

  const recipesTitled = (prefix: string) =>
    database.get_recipes().filter(recipe => recipe.title.startsWith(prefix));

  beforeEach(seed);
  afterEach(teardown);

  test(`deleteTag removes the ${TAG_DELETIONS_PER_RUN} next most used tags from every recipe using them`, async () => {
    const mostUsedTags = tagsByUsageDescending(database.get_recipes());
    let index = 0;

    await measureAsyncFunction(
      async () => {
        for (let i = 0; i < TAG_DELETIONS_PER_RUN; i += 1) {
          await database.deleteTag(mostUsedTags[index]!);
          index += 1;
        }
      },
      { runs: RUNS }
    );
  });

  test(`deleteRecipe removes ${RECIPE_DELETIONS_PER_RUN} recipes absent from menu and import history`, async () => {
    let run = 0;
    let doomed: recipeTableElement[] = [];

    await measureAsyncFunction(
      async () => {
        for (const recipe of doomed) {
          await database.deleteRecipe(recipe);
        }
      },
      {
        runs: RUNS,
        beforeEach: async () => {
          const prefix = `Doomed ${run} recipe`;
          run += 1;
          await database.addMultipleRecipes(recipeDraftCopies(prefix, RECIPE_DELETIONS_PER_RUN));
          doomed = recipesTitled(prefix);
        },
      }
    );
  });

  test(`deleteRecipe of ${CASCADE_DELETIONS_PER_RUN} imported recipes cascades through menu and purchased ingredients`, async () => {
    let run = 0;
    let imported: recipeTableElement[] = [];

    await measureAsyncFunction(
      async () => {
        for (const recipe of imported) {
          await database.deleteRecipe(recipe);
        }
      },
      {
        runs: RUNS,
        beforeEach: async () => {
          const prefix = `Imported cascade ${run} recipe`;
          await database.addMultipleRecipes(
            recipeDraftCopies(prefix, CASCADE_DELETIONS_PER_RUN).map((recipe, i) => ({
              ...recipe,
              sourceUrl: `https://example.com/cascade-${run}-${i}`,
              sourceProvider: IMPORT_PROVIDER,
            }))
          );
          run += 1;
          imported = recipesTitled(prefix);
          for (const recipe of imported) {
            await database.addRecipeToMenu(recipe);
            for (const ingredient of recipe.ingredients) {
              await database.setPurchased(ingredient.name, true);
            }
          }
        },
      }
    );
  });

  test(`addRecipe inserts ${RECIPE_ADDITIONS_PER_RUN} recipes one by one into a 1200 recipe database`, async () => {
    const template = performanceRecipes[0]!;
    let run = 0;

    await measureAsyncFunction(
      async () => {
        for (let i = 0; i < RECIPE_ADDITIONS_PER_RUN; i += 1) {
          await database.addRecipe({
            ...template,
            id: undefined,
            title: `Added recipe ${run} ${i}`,
          });
        }
        run += 1;
      },
      { runs: RUNS }
    );
  });

  test(`editRecipe updates one recipe ${RECIPE_EDITS_PER_RUN} times in a 1200 recipe database`, async () => {
    const target = database.get_recipes()[0]!;
    let edit = 0;

    await measureAsyncFunction(
      async () => {
        for (let i = 0; i < RECIPE_EDITS_PER_RUN; i += 1) {
          edit += 1;
          await database.editRecipe({ ...target, title: `${target.title} ${edit}` });
        }
      },
      { runs: RUNS }
    );
  });

  test(`addMultipleRecipes inserts ${BATCH_RECIPES} recipes`, async () => {
    let run = 0;

    await measureAsyncFunction(
      async () => {
        await database.addMultipleRecipes(recipeDraftCopies(`Batch ${run} recipe`, BATCH_RECIPES));
        run += 1;
      },
      { runs: RUNS }
    );
  });

  test(`addMultipleIngredients inserts ${BATCH_INGREDIENTS} ingredients`, async () => {
    let run = 0;

    await measureAsyncFunction(
      async () => {
        await database.addMultipleIngredients(
          newIngredientDrafts(`Batch ${run} ingredient`, BATCH_INGREDIENTS)
        );
        run += 1;
      },
      { runs: RUNS }
    );
  });

  test(`addMultipleTags inserts ${BATCH_TAGS} tags`, async () => {
    let run = 0;

    await measureAsyncFunction(
      async () => {
        await database.addMultipleTags(newTagDrafts(`Batch ${run} tag`, BATCH_TAGS));
        run += 1;
      },
      { runs: RUNS }
    );
  });

  test('scaleAllRecipesForNewDefaultPersons rescales every recipe', async () => {
    const { result, unmount } = await renderHook(() => useRecipes());
    let run = 0;

    await measureAsyncFunction(
      async () => {
        const targetPersons = run % 2 === 0 ? 2 : 6;
        run += 1;
        await act(async () => {
          await result.current.scaleAllRecipesForNewDefaultPersons(targetPersons);
        });
      },
      { runs: RUNS, ...HEAVY_WARMUP }
    );

    await unmount();
  });

  test('findSimilarRecipes checks one recipe for duplicates among 1200', async () => {
    const candidate: RecipeDraft = { ...performanceRecipes[0]!, id: undefined };

    await measureFunction(() => database.findSimilarRecipes(candidate), { runs: 20 });
  });
});
