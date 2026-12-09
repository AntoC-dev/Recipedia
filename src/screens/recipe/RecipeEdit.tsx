/**
 * RecipeEdit - Edit-existing-recipe route.
 *
 * Thin wrapper around `RecipeFormScreen` that:
 * - Forwards the existing recipe so the screen can seed the form defaults
 *   and own the persisted baseline used for post-save snapshots.
 * - Opens the form scrolled to the section the view showed.
 * - On save success or cancel, pops back to the `RecipeView` it was pushed
 *   from, merging the recipe to show (saved or unchanged), the scaling notice
 *   value and the section the form showed (on cancel, only when the user
 *   moved to another section). The view instance and its scroll position are
 *   kept otherwise; Back from it returns to whatever preceded it.
 *
 * @module screens/recipe/RecipeEdit
 */

import React from 'react';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { StackScreenParamList } from '@customTypes/ScreenTypes';
import type { EditRecipeProp, RecipeViewParams } from '@customTypes/RecipeNavigationTypes';
import { RecipeFormScreen } from '@screens/recipe/RecipeFormScreen';
import { useRandomTagSuggestions } from '@hooks/useRandomTagSuggestions';

export type RecipeEditProps = NativeStackScreenProps<StackScreenParamList, 'RecipeEdit'>;

export function RecipeEdit({ route, navigation }: RecipeEditProps) {
  const { recipe, scrollSection: openedAtSection } = route.params;
  const routeProps: EditRecipeProp = { mode: 'edit', recipe };
  const randomTags = useRandomTagSuggestions();

  const returnToView = (params: RecipeViewParams) =>
    navigation.popTo('RecipeView', params, { merge: true });

  return (
    <RecipeFormScreen
      mode='edit'
      routeProps={routeProps}
      initialScrollSection={openedAtSection}
      onSaveSuccess={(savedRecipe, scaledFromServings, scrollSection) =>
        returnToView({ recipe: savedRecipe, scaledFromServings, scrollSection })
      }
      onGoBack={() => navigation.goBack()}
      onCancel={scrollSection => returnToView({ recipe, scrollSection })}
      randomTags={randomTags}
    />
  );
}
