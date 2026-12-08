/**
 * useValidationReviewState - Per-item resolution state for bulk import validation
 *
 * Manages the review state for each tag and ingredient needing validation.
 * Provides sorted items (unknown first, with-suggestion next, resolved last),
 * batch actions, and similarity re-check after adding new items.
 *
 * @module hooks/useValidationReviewState
 */

import React, { useState } from 'react';
import {
  FormIngredientElement,
  IngredientDraft,
  ingredientTableElement,
  TagDraft,
  tagTableElement,
} from '@customTypes/DatabaseElementTypes';
import {
  ReviewMappings,
  IngredientReviewItem,
  IngredientWithSimilarity,
  ReviewItemState,
  TagReviewItem,
  TagWithSimilarity,
  ValidationResolution,
} from '@customTypes/ValidationTypes';
import {
  computeIngredientSimilarity,
  computeTagSimilarity,
  sortAlphabetically,
} from '@utils/RecipeValidationHelpers';
import { cleanIngredientName, namesMatch, normalizeKey } from '@utils/NutritionUtils';
import { buildItemIndex, ITEM_FUZZY, ItemSearchIndex, searchItemsFuzzy } from '@utils/FuzzyIndex';

/** Return value of the useValidationReviewState hook */
export interface UseValidationReviewStateReturn {
  tags: TagReviewItem[];
  ingredients: IngredientReviewItem[];
  allResolved: boolean;
  resolveTag: (itemName: string, resolution: ValidationResolution) => void;
  resolveIngredient: (itemName: string, resolution: ValidationResolution) => void;
  skipTag: (itemName: string) => void;
  skipIngredient: (itemName: string) => void;
  undoTag: (itemName: string) => void;
  undoIngredient: (itemName: string) => void;
  /**
   * Mappings of resolved items only, keyed by normalized original name; skipped
   * and undone items are absent. `add-new` entries are id-less drafts.
   */
  getResolutionMappings: () => ReviewMappings;
}

function makeKey(type: 'Tag' | 'Ingredient', name: string): string {
  return `${type}:${normalizeKey(name)}`;
}

function isDraftNamed(item: TagDraft | IngredientDraft, name: string): boolean {
  return item.id === undefined && namesMatch(item.name, name);
}

/**
 * Hook for managing per-item validation review state
 *
 * Accepts raw items from BatchValidationState and computes similarity on init.
 * Provides sorted items, batch actions, and similarity re-check after "Add New".
 *
 * @param rawTags - Tags needing validation (from BatchValidationState)
 * @param rawIngredients - Ingredients needing validation (from BatchValidationState)
 * @param findSimilarTags - Database lookup for computing initial similarity
 * @param findSimilarIngredients - Database lookup for computing initial similarity
 * @returns Review state with sorted items, actions, and resolution mappings
 */
export function useValidationReviewState(
  rawTags: TagDraft[],
  rawIngredients: FormIngredientElement[],
  findSimilarTags: (name: string) => tagTableElement[],
  findSimilarIngredients: (name: string) => ingredientTableElement[]
): UseValidationReviewStateReturn {
  const [stateMap, setStateMap] = useState<Map<string, ReviewItemState>>(() => {
    const map = new Map<string, ReviewItemState>();
    for (const tag of rawTags) {
      map.set(makeKey('Tag', tag.name), { status: 'pending' });
    }
    for (const ing of rawIngredients) {
      if (ing.name) {
        map.set(makeKey('Ingredient', ing.name), { status: 'pending' });
      }
    }
    return map;
  });

  const [tagItems, setTagItems] = useState<TagWithSimilarity[]>(() =>
    computeTagSimilarity(rawTags, findSimilarTags)
  );
  const [ingredientItems, setIngredientItems] = useState<IngredientWithSimilarity[]>(() =>
    computeIngredientSimilarity(rawIngredients, findSimilarIngredients)
  );

  const [pendingTagsIndex] = useState<ItemSearchIndex<TagDraft>>(() =>
    buildItemIndex(rawTags, { fuzzy: ITEM_FUZZY, getName: t => t.name })
  );
  const [pendingIngredientsIndex] = useState<
    ItemSearchIndex<FormIngredientElement & { name: string }>
  >(() =>
    buildItemIndex(
      rawIngredients.filter((i): i is FormIngredientElement & { name: string } => !!i.name),
      { fuzzy: ITEM_FUZZY, getName: i => i.name, preprocess: cleanIngredientName }
    )
  );

  const getState = (type: 'Tag' | 'Ingredient', name: string): ReviewItemState => {
    return stateMap.get(makeKey(type, name)) ?? { status: 'pending' };
  };

  const tags: TagReviewItem[] = sortAlphabetically(
    tagItems.map(tag => ({ ...tag, reviewState: getState('Tag', tag.name) }))
  );

  const ingredients: IngredientReviewItem[] = sortAlphabetically(
    ingredientItems
      .filter((ing): ing is IngredientWithSimilarity & { name: string } => ing.name !== undefined)
      .map(ing => ({
        ...ing,
        reviewState: getState('Ingredient', ing.name),
      }))
  );

  const allResolved =
    tags.length + ingredients.length > 0 &&
    tags.every(t => t.reviewState.status !== 'pending') &&
    ingredients.every(i => i.reviewState.status !== 'pending');

  function autoResolveAgainst(
    type: 'Tag' | 'Ingredient',
    items: { name?: string }[],
    resolvedName: string,
    addedItem: TagDraft | IngredientDraft
  ) {
    const resolvedKey = makeKey(type, resolvedName);
    setStateMap(prevMap => {
      const next = new Map(prevMap);
      let changed = false;
      for (const item of items) {
        if (!item.name) continue;
        const key = makeKey(type, item.name);
        if (key === resolvedKey) continue;
        const state = prevMap.get(key);
        if (!state || state.status === 'pending') {
          if (!namesMatch(item.name, addedItem.name)) continue;
          next.set(key, {
            status: 'resolved',
            resolution: { type: 'add-new', resolvedItem: addedItem },
          });
          changed = true;
        } else if (
          state.resolution &&
          isDraftNamed(state.resolution.resolvedItem, addedItem.name)
        ) {
          next.set(key, { ...state, resolution: { ...state.resolution, resolvedItem: addedItem } });
          changed = true;
        }
      }
      return changed ? next : prevMap;
    });
  }

  function appendSimilarityAgainst<
    TItem extends { name?: string; similarItems: TMatch[] },
    TMatch extends { name: string },
  >(
    type: 'Tag' | 'Ingredient',
    setItems: React.Dispatch<React.SetStateAction<TItem[]>>,
    index: ItemSearchIndex<{ name: string }>,
    addedItem: TMatch
  ) {
    const matches = searchItemsFuzzy(index, addedItem.name);
    if (matches.length === 0) return;
    const matchedKeys = new Set(matches.map(m => normalizeKey(m.name)));
    matchedKeys.delete(normalizeKey(addedItem.name));
    if (matchedKeys.size === 0) return;

    setItems(prev => {
      let changed = false;
      const next = prev.map(item => {
        if (!item.name) return item;
        if (!matchedKeys.has(normalizeKey(item.name))) return item;
        const state = stateMap.get(makeKey(type, item.name));
        if (state && state.status !== 'pending') return item;
        if (item.similarItems.some(s => namesMatch(s.name, addedItem.name))) return item;
        changed = true;
        return { ...item, similarItems: [...item.similarItems, addedItem] };
      });
      return changed ? next : prev;
    });
  }

  function unusedUndoneDraftName(
    items: (TagReviewItem | IngredientReviewItem)[],
    undoneName: string
  ): string | undefined {
    const undone = items.find(item => namesMatch(item.name, undoneName));
    const resolution = undone?.reviewState.resolution;
    if (resolution?.type !== 'add-new') return undefined;
    const draftName = resolution.resolvedItem.name;
    const stillUsed = items.some(
      item =>
        item !== undone &&
        item.reviewState.status === 'resolved' &&
        item.reviewState.resolution !== undefined &&
        isDraftNamed(item.reviewState.resolution.resolvedItem, draftName)
    );
    return stillUsed ? undefined : draftName;
  }

  function hasDraftSuggestion(
    item: { similarItems: (TagDraft | IngredientDraft)[] },
    draftName: string
  ): boolean {
    return item.similarItems.some(s => isDraftNamed(s, draftName));
  }

  const resolveTag = (itemName: string, resolution: ValidationResolution) => {
    setStateMap(prev => {
      const next = new Map(prev);
      next.set(makeKey('Tag', itemName), { status: 'resolved', resolution });
      return next;
    });

    if (resolution.type === 'add-new') {
      const addedTag = resolution.resolvedItem as TagDraft;
      autoResolveAgainst('Tag', tagItems, itemName, addedTag);
      appendSimilarityAgainst('Tag', setTagItems, pendingTagsIndex, addedTag);
    }
  };

  const resolveIngredient = (itemName: string, resolution: ValidationResolution) => {
    setStateMap(prev => {
      const next = new Map(prev);
      next.set(makeKey('Ingredient', itemName), { status: 'resolved', resolution });
      return next;
    });

    if (resolution.type === 'add-new') {
      const addedIng = resolution.resolvedItem as IngredientDraft;
      autoResolveAgainst('Ingredient', ingredientItems, itemName, addedIng);
      appendSimilarityAgainst('Ingredient', setIngredientItems, pendingIngredientsIndex, addedIng);
    }
  };

  const skipTag = (itemName: string) => {
    setStateMap(prev => {
      const next = new Map(prev);
      next.set(makeKey('Tag', itemName), { status: 'skipped' });
      return next;
    });
  };

  const skipIngredient = (itemName: string) => {
    setStateMap(prev => {
      const next = new Map(prev);
      next.set(makeKey('Ingredient', itemName), { status: 'skipped' });
      return next;
    });
  };

  const undoTag = (itemName: string) => {
    setStateMap(prev => {
      const next = new Map(prev);
      next.set(makeKey('Tag', itemName), { status: 'pending' });
      return next;
    });
    const draftName = unusedUndoneDraftName(tags, itemName);
    if (!draftName) return;
    setTagItems(prev =>
      prev.some(tag => hasDraftSuggestion(tag, draftName))
        ? prev.map(tag => ({
            ...tag,
            similarItems: tag.similarItems.filter(s => !isDraftNamed(s, draftName)),
          }))
        : prev
    );
  };

  const undoIngredient = (itemName: string) => {
    setStateMap(prev => {
      const next = new Map(prev);
      next.set(makeKey('Ingredient', itemName), { status: 'pending' });
      return next;
    });
    const draftName = unusedUndoneDraftName(ingredients, itemName);
    if (!draftName) return;
    setIngredientItems(prev =>
      prev.some(ing => hasDraftSuggestion(ing, draftName))
        ? prev.map(ing => ({
            ...ing,
            similarItems: ing.similarItems.filter(s => !isDraftNamed(s, draftName)),
          }))
        : prev
    );
  };

  const getResolutionMappings = (): ReviewMappings => {
    const tagMappings = new Map<string, TagDraft>();
    const ingredientMappings = new Map<string, IngredientDraft>();

    for (const tag of tags) {
      if (tag.reviewState.status === 'resolved' && tag.reviewState.resolution) {
        tagMappings.set(
          normalizeKey(tag.name),
          tag.reviewState.resolution.resolvedItem as TagDraft
        );
      }
    }

    for (const ing of ingredients) {
      if (ing.reviewState.status === 'resolved' && ing.reviewState.resolution && ing.name) {
        ingredientMappings.set(
          normalizeKey(ing.name),
          ing.reviewState.resolution.resolvedItem as IngredientDraft
        );
      }
    }

    return { tagMappings, ingredientMappings };
  };

  return {
    tags,
    ingredients,
    allResolved,
    resolveTag,
    resolveIngredient,
    skipTag,
    skipIngredient,
    undoTag,
    undoIngredient,
    getResolutionMappings,
  };
}
