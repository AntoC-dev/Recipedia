/**
 * listUtils - Utility functions for list configuration and manipulation
 *
 * Provides stable key extractor functions for list components, ensuring proper
 * item identity tracking for recycling and re-render optimisation, and pure
 * array helpers such as reordering.
 *
 * @module listUtils
 */

import {
  recipeTableElement,
  tagTableElement,
  ingredientTableElement,
} from '@customTypes/DatabaseElementTypes';

/**
 * Key extractor for recipe list items, keyed on the persisted database id.
 *
 * @param item - Recipe to extract a key from
 * @returns Unique string key for the item
 */
export function getRecipeKey(item: recipeTableElement): string {
  return item.id.toString();
}

/**
 * Key extractor for settings list items (ingredients and tags), keyed on the
 * persisted database id. Settings lists only ever render persisted rows.
 *
 * @param item - Ingredient or tag to extract a key from
 * @returns Unique string key for the item
 */
export function getSettingsItemKey(item: ingredientTableElement | tagTableElement): string {
  return item.id.toString();
}

/**
 * Returns a copy of `items` with the element at `from` moved to index `to`.
 * Out-of-range indices return an unchanged copy.
 *
 * @param items - Source array, left untouched
 * @param from - Index of the element to move
 * @param to - Destination index
 * @returns New array with the element moved
 */
export function moveItem<T>(items: readonly T[], from: number, to: number): T[] {
  if (from < 0 || from >= items.length || to < 0 || to >= items.length) {
    return [...items];
  }
  const remaining = [...items.slice(0, from), ...items.slice(from + 1)];
  return [...remaining.slice(0, to), ...items.slice(from, from + 1), ...remaining.slice(to)];
}
