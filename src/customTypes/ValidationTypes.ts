/**
 * ValidationTypes - Shared domain types for the bulk import validation flow
 *
 * These types represent core domain concepts shared across hooks, components,
 * and utilities involved in the validation and review workflow.
 *
 * @module customTypes/ValidationTypes
 */

import {
  FormIngredientElement,
  IngredientDraft,
  ingredientTableElement,
  TagDraft,
  tagTableElement,
} from '@customTypes/DatabaseElementTypes';

/** A tag that needs validation, with similar database rows or review drafts */
export type TagWithSimilarity = TagDraft & {
  similarItems: TagDraft[];
};

/** An ingredient that needs validation, with similar database rows or review drafts */
export type IngredientWithSimilarity = FormIngredientElement & {
  similarItems: IngredientDraft[];
};

/** Resolution status for a single validation item */
export type ValidationItemStatus = 'pending' | 'resolved' | 'skipped';

/** How an item was resolved; an `add-new` item is a draft without id until import */
export type ValidationResolution = {
  type: 'use-suggested' | 'add-new' | 'pick-existing';
  resolvedItem: TagDraft | IngredientDraft;
};

/** Internal state for a single review item */
export type ReviewItemState = {
  status: ValidationItemStatus;
  resolution?: ValidationResolution;
};

/** A tag with its current review state */
export type TagReviewItem = TagWithSimilarity & {
  reviewState: ReviewItemState;
};

/** An ingredient with its current review state */
export type IngredientReviewItem = IngredientWithSimilarity & {
  reviewState: ReviewItemState;
};

/** Review mappings after import inserted their drafts; every entry has an id */
export type PersistedMappings = {
  tagMappings: Map<string, tagTableElement>;
  ingredientMappings: Map<string, ingredientTableElement>;
};

/** Mappings committed by the review, keyed by normalized name; may hold id-less drafts */
export type ReviewMappings = {
  tagMappings: Map<string, TagDraft>;
  ingredientMappings: Map<string, IngredientDraft>;
};
