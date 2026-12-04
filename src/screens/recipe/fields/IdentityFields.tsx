/**
 * IdentityFields - image, title and description fields for the recipe form.
 *
 * Each component subscribes to its own RHF field via `useController` so a
 * keystroke in one field re-renders only that field's organism. Inline errors
 * are resolved via `useInlineErrorFor` which reads RHF's own `touchedFields` and
 * `isSubmitted` state.
 *
 * @module screens/recipe/fields/IdentityFields
 */

import React, { useState } from 'react';
import { useController, UseFormReturn } from 'react-hook-form';
import { useTheme } from 'react-native-paper';

import { recipeStateType } from '@customTypes/ScreenTypes';
import { RecipeImage } from '@components/organisms/RecipeImage';
import { RecipeText } from '@components/organisms/RecipeText';
import {
  buildRecipeDescriptionProps,
  buildRecipeImageProps,
  buildRecipeTitleProps,
} from '@utils/RecipeFormHelpers';
import { RecipeFormInput } from '@schemas/recipeFormSchema';
import { useInlineErrorFor } from '@screens/recipe/helpers/inlineErrorGate';
import { cropImage } from '@utils/ImagePicker';
import { recipeLogger } from '@utils/logger';

type Form = UseFormReturn<RecipeFormInput>;
type T = (key: string) => string;

export interface ImageFieldProps {
  form: Form;
  stackMode: recipeStateType;
}

export function RecipeImageField({ form, stackMode }: ImageFieldProps) {
  const { field } = useController({ control: form.control, name: 'recipeImage' });
  const { colors } = useTheme();
  const recipeImage = field.value ?? '';

  async function cropCurrentImage() {
    recipeLogger.debug('Cropping current recipe image', { recipeImage });
    const croppedUri = await cropImage(recipeImage, colors);
    if (croppedUri.length === 0) {
      recipeLogger.debug('Recipe image crop cancelled', { recipeImage });
      return;
    }
    recipeLogger.info('Recipe image cropped', { recipeImage, croppedUri });
    field.onChange(croppedUri);
  }

  const onCrop = stackMode === recipeStateType.edit ? () => void cropCurrentImage() : undefined;

  return <RecipeImage {...buildRecipeImageProps({ stackMode, recipeImage, onCrop })} />;
}

export interface TitleFieldProps {
  form: Form;
  stackMode: recipeStateType;
  t: T;
}

export function RecipeTitleField({ form, stackMode, t }: TitleFieldProps) {
  const { field } = useController({ control: form.control, name: 'recipeTitle' });
  const [keepEditable, setKeepEditable] = useState(() => !!field.value);
  if (field.value && !keepEditable) setKeepEditable(true);
  const { error } = useInlineErrorFor('recipeTitle', t);
  return (
    <RecipeText
      {...buildRecipeTitleProps({
        stackMode,
        recipeTitle: field.value ?? '',
        setRecipeTitle: field.onChange,
        t,
        forceEditable: keepEditable,
        onManuallyFill: () => setKeepEditable(true),
      })}
      onBlur={field.onBlur}
      error={error}
    />
  );
}

export interface DescriptionFieldProps {
  form: Form;
  stackMode: recipeStateType;
  t: T;
}

export function RecipeDescriptionField({ form, stackMode, t }: DescriptionFieldProps) {
  const { field } = useController({
    control: form.control,
    name: 'recipeDescription',
  });
  const [keepEditable, setKeepEditable] = useState(() => !!field.value);
  if (field.value && !keepEditable) setKeepEditable(true);
  // recipeDescription has no schema constraint, so it never errors — no inline
  // error gate is wired here.
  return (
    <RecipeText
      {...buildRecipeDescriptionProps({
        stackMode,
        recipeDescription: field.value ?? '',
        setRecipeDescription: field.onChange,
        t,
        forceEditable: keepEditable,
        onManuallyFill: () => setKeepEditable(true),
      })}
      onBlur={field.onBlur}
    />
  );
}
