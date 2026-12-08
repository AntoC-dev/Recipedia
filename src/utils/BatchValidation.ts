/**
 * BatchValidation - Utilities for batch validation of imported recipes
 *
 * Provides functions to collect unique ingredients/tags across multiple recipes,
 * match them against the database, and apply validated mappings back to recipes.
 *
 * @module utils/BatchValidation
 */

import {
  FormIngredientElement,
  IngredientDraft,
  ingredientTableElement,
  TagDraft,
  tagTableElement,
} from '@customTypes/DatabaseElementTypes';
import {
  BatchValidationState,
  ConvertedImportRecipe,
  ValidatedRecipe,
} from '@customTypes/BulkImportTypes';
import {
  IngredientWithSimilarity,
  PersistedMappings,
  ReviewMappings,
  TagWithSimilarity,
} from '@customTypes/ValidationTypes';
import { bulkImportLogger } from '@utils/logger';
import { normalizeKey } from '@utils/NutritionUtils';
import { scaleQuantityForPersons } from '@utils/Quantity';

/**
 * Collects unique ingredients and tags from multiple recipes
 *
 * Deduplicates items by normalized name to create a consolidated set
 * of items that need validation against the database.
 *
 * @param recipes - Array of converted recipes to process
 * @returns Maps of unique ingredients and tags keyed by normalized name
 */
export function collectUniqueItems(recipes: ConvertedImportRecipe[]): {
  uniqueIngredients: Map<string, FormIngredientElement>;
  uniqueTags: Map<string, TagDraft>;
} {
  const uniqueIngredients = new Map<string, FormIngredientElement>();
  const uniqueTags = new Map<string, TagDraft>();

  for (const recipe of recipes) {
    for (const ing of recipe.ingredients) {
      if (!ing.name) {
        continue;
      }
      const key = normalizeKey(ing.name);
      if (!uniqueIngredients.has(key)) {
        uniqueIngredients.set(key, ing);
      }
    }

    for (const tag of recipe.tags) {
      const key = normalizeKey(tag.name);
      if (!uniqueTags.has(key)) {
        uniqueTags.set(key, tag);
      }
    }
  }

  bulkImportLogger.info('Collected unique items', {
    ingredientCount: uniqueIngredients.size,
    tagCount: uniqueTags.size,
    recipeCount: recipes.length,
  });

  return { uniqueIngredients, uniqueTags };
}

/**
 * Initializes batch validation state for imported recipes
 *
 * Collects unique items via deduplication and returns them with empty
 * similarItems arrays. The caller is responsible for running
 * processTagsForValidation / processIngredientsForValidation to compute
 * similarity, handle exact matches, and sort items before passing to
 * ValidationQueue.
 *
 * @param recipes - Array of converted recipes to validate
 * @returns Initial batch validation state with deduplicated items
 */
export function initializeBatchValidation(recipes: ConvertedImportRecipe[]): BatchValidationState {
  const { uniqueIngredients, uniqueTags } = collectUniqueItems(recipes);

  const ingredientMappings = new Map<string, IngredientDraft>();
  const tagMappings = new Map<string, TagDraft>();

  const ingredientsToValidate: IngredientWithSimilarity[] = [...uniqueIngredients.values()]
    .filter(ing => !!ing.name)
    .map(ing => ({ ...ing, similarItems: [] }));
  const tagsToValidate: TagWithSimilarity[] = [...uniqueTags.values()].map(tag => ({
    ...tag,
    similarItems: [],
  }));

  bulkImportLogger.info('Batch validation initialized', {
    ingredientsNeedingValidation: ingredientsToValidate.length,
    tagsNeedingValidation: tagsToValidate.length,
  });

  return {
    uniqueIngredients,
    uniqueTags,
    ingredientMappings,
    tagMappings,
    ingredientsToValidate,
    tagsToValidate,
  };
}

/**
 * Adds a validated ingredient mapping to the batch state
 *
 * @param state - Current batch validation state
 * @param originalName - Original ingredient name from the import
 * @param validatedIngredient - Validated ingredient, from the database or an id-less draft
 */
export function addIngredientMapping(
  state: BatchValidationState,
  originalName: string,
  validatedIngredient: IngredientDraft
): void {
  const key = normalizeKey(originalName);
  state.ingredientMappings.set(key, validatedIngredient);

  bulkImportLogger.debug('Added ingredient mapping', {
    original: originalName,
    validated: validatedIngredient.name,
  });
}

/**
 * Adds a validated tag mapping to the batch state
 *
 * @param state - Current batch validation state
 * @param originalName - Original tag name from the import
 * @param validatedTag - Validated tag, from the database or an id-less draft
 */
export function addTagMapping(
  state: BatchValidationState,
  originalName: string,
  validatedTag: TagDraft
): void {
  const key = normalizeKey(originalName);
  state.tagMappings.set(key, validatedTag);

  bulkImportLogger.debug('Added tag mapping', {
    original: originalName,
    validated: validatedTag.name,
  });
}

function isPersisted<T extends { id?: number }>(item: T): item is T & { id: number } {
  return item.id !== undefined;
}

function persistedRowsByName<T extends { id?: number; name: string }>(mappings: Map<string, T>) {
  const rows = new Map<string, T & { id: number }>();
  for (const item of mappings.values()) {
    if (isPersisted(item)) rows.set(normalizeKey(item.name), item);
  }
  return rows;
}

/**
 * Inserts each draft name once, in order, and maps every draft to its persisted row.
 *
 * @param mappings - Mappings committed by the review, possibly holding drafts
 * @param addTag - Inserts a tag and resolves to the persisted row
 * @param addIngredient - Inserts an ingredient and resolves to the persisted row
 * @returns Mappings whose entries all carry a database id
 */
export async function persistDraftMappings(
  mappings: ReviewMappings,
  addTag: (tag: TagDraft) => Promise<tagTableElement>,
  addIngredient: (ingredient: IngredientDraft) => Promise<ingredientTableElement>
): Promise<PersistedMappings> {
  const tagMappings = new Map<string, tagTableElement>();
  const tagRows = persistedRowsByName(mappings.tagMappings);
  for (const [key, tag] of mappings.tagMappings) {
    if (isPersisted(tag)) {
      tagMappings.set(key, tag);
      continue;
    }
    const name = normalizeKey(tag.name);
    const row = tagRows.get(name) ?? (await addTag(tag));
    tagRows.set(name, row);
    tagMappings.set(key, row);
  }

  const ingredientMappings = new Map<string, ingredientTableElement>();
  const ingredientRows = persistedRowsByName(mappings.ingredientMappings);
  for (const [key, ingredient] of mappings.ingredientMappings) {
    if (isPersisted(ingredient)) {
      ingredientMappings.set(key, ingredient);
      continue;
    }
    const name = normalizeKey(ingredient.name);
    const row = ingredientRows.get(name) ?? (await addIngredient(ingredient));
    ingredientRows.set(name, row);
    ingredientMappings.set(key, row);
  }

  return { tagMappings, ingredientMappings };
}

/**
 * Applies validated mappings to convert imported recipes to database format
 *
 * Replaces imported ingredients and tags with their validated database equivalents,
 * preserving quantity and unit from the original import.
 *
 * @param recipes - Array of converted import recipes
 * @param mappings - Persisted tag and ingredient mappings keyed by normalized original name
 * @param defaultPersons - User's default serving count, used instead of the provider's value
 * @returns Array of validated recipes ready for database insertion
 */
export function applyMappingsToRecipes(
  recipes: ConvertedImportRecipe[],
  mappings: PersistedMappings,
  defaultPersons: number
): ValidatedRecipe[] {
  const validatedRecipes: ValidatedRecipe[] = [];

  for (const recipe of recipes) {
    const mappedIngredients: ingredientTableElement[] = [];

    for (const ing of recipe.ingredients) {
      if (!ing.name) continue;

      const key = normalizeKey(ing.name);
      const mappedIngredient = mappings.ingredientMappings.get(key);

      if (mappedIngredient) {
        const scaledQuantity =
          ing.quantity && recipe.persons > 0 && recipe.persons !== defaultPersons
            ? scaleQuantityForPersons(ing.quantity, recipe.persons, defaultPersons)
            : ing.quantity;

        mappedIngredients.push({
          ...mappedIngredient,
          quantity: scaledQuantity,
          unit: ing.unit || mappedIngredient.unit,
          note: ing.note,
        });
      } else {
        bulkImportLogger.warn('Ingredient not found in mappings, skipping', {
          ingredient: ing.name,
          recipe: recipe.title,
        });
      }
    }

    const mappedTags: tagTableElement[] = [];

    for (const tag of recipe.tags) {
      const key = normalizeKey(tag.name);
      const mappedTag = mappings.tagMappings.get(key);

      if (mappedTag) {
        mappedTags.push(mappedTag);
      } else {
        bulkImportLogger.warn('Tag not found in mappings, skipping', {
          tag: tag.name,
          recipe: recipe.title,
        });
      }
    }

    const validatedRecipe: ValidatedRecipe = {
      title: recipe.title,
      description: recipe.description,
      image_Source: recipe.imageUrl,
      persons: defaultPersons,
      time: recipe.time,
      ingredients: mappedIngredients,
      tags: mappedTags,
      preparation: recipe.preparation,
      nutrition: recipe.nutrition,
      season: [],
      sourceUrl: recipe.sourceUrl,
      sourceProvider: recipe.sourceProvider,
    };

    validatedRecipes.push(validatedRecipe);
  }

  bulkImportLogger.info('Applied mappings to recipes', {
    recipeCount: validatedRecipes.length,
  });

  return validatedRecipes;
}

/**
 * Gets the current validation progress from batch state
 *
 * @param state - Current batch validation state
 * @returns Progress metrics for ingredients and tags validation
 */
export function getValidationProgress(state: BatchValidationState): {
  totalIngredients: number;
  validatedIngredients: number;
  totalTags: number;
  validatedTags: number;
  remainingIngredients: number;
  remainingTags: number;
} {
  const totalIngredients = state.uniqueIngredients.size;
  const validatedIngredients = state.ingredientMappings.size;
  const totalTags = state.uniqueTags.size;
  const validatedTags = state.tagMappings.size;

  return {
    totalIngredients,
    validatedIngredients,
    totalTags,
    validatedTags,
    remainingIngredients: state.ingredientsToValidate.length,
    remainingTags: state.tagsToValidate.length,
  };
}
