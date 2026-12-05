/**
 * TagsField - tags field for the recipe form.
 *
 * Subscribes once to `recipeTags` via `useController`. Tag add/remove/move flows
 * through the parent-provided `addTag` / `removeTag` / `moveTag` callbacks so the
 * fuzzy-match / dedup logic stays in `useRecipeTags`.
 *
 * @module screens/recipe/fields/TagsField
 */

import React, { Ref } from 'react';
import type { HostInstance } from 'react-native';
import { useController, UseFormReturn } from 'react-hook-form';

import { recipeStateType } from '@customTypes/ScreenTypes';
import { RecipeTags } from '@components/organisms/RecipeTags';
import { buildRecipeTagsProps } from '@utils/RecipeFormHelpers';
import { RecipeFormInput } from '@schemas/recipeFormSchema';

type Form = UseFormReturn<RecipeFormInput>;

export interface TagsFieldProps {
  form: Form;
  stackMode: recipeStateType;
  randomTags: string[];
  addTag: (newTag: string) => void;
  removeTag: (tagName: string) => void;
  moveTag: (from: number, to: number) => void;
  ref?: Ref<HostInstance>;
}

export function RecipeTagsField({
  form,
  stackMode,
  randomTags,
  addTag,
  removeTag,
  moveTag,
  ref,
}: TagsFieldProps) {
  const { field } = useController({ control: form.control, name: 'recipeTags' });
  return (
    <RecipeTags
      ref={ref}
      {...buildRecipeTagsProps({
        stackMode,
        recipeTags: field.value ?? [],
        randomTags,
        addTag,
        removeTag,
        moveTag,
      })}
    />
  );
}
