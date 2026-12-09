import './recipeEditMocks';
import { fireEvent, waitFor } from '@testing-library/react-native';
import { resetPreventRemove } from '@mocks/deps/react-navigation-mock';
import { testRecipes } from '@test-data/recipesDataset';
import { RecipeDatabase } from '@utils/RecipeDatabase';
import { EditRecipeProp } from '@customTypes/RecipeNavigationTypes';
import { defaultValueNumber } from '@utils/Constants';
import * as FileGestion from '@utils/FileGestion';

import {
  checkPreparation,
  mockNavigation,
  renderRoute,
  runSaveNavigationReducer,
  setupDb,
  teardownDb,
} from './recipeTestHelpers';
import { pressDeleteStepAndConfirm } from './fields/fieldsTestHarness';

describe('RecipeEdit', () => {
  let mockRouteEdit: EditRecipeProp;
  let dbInstance: ReturnType<typeof RecipeDatabase.getInstance>;

  beforeEach(async () => {
    resetPreventRemove();
    dbInstance = await setupDb();
    mockRouteEdit = { mode: 'edit', recipe: { ...testRecipes[6]! } } as EditRecipeProp;
  });

  afterEach(async () => {
    await teardownDb();
  });

  describe('save flow', () => {
    test('validate button persists edits and replaces to RecipeView', async () => {
      const { getByTestId, queryByTestId } = await renderRoute(mockRouteEdit);

      const newPropEdit: EditRecipeProp = {
        ...mockRouteEdit,
        recipe: {
          id: mockRouteEdit.recipe.id,
          image_Source: mockRouteEdit.recipe.image_Source,
          title: 'New Recipe Title',
          description: 'New Recipe Description',
          tags: new Array(mockRouteEdit.recipe.tags[1]!),
          persons: 23,
          ingredients: mockRouteEdit.recipe.ingredients.map(ingredient => ({ ...ingredient })),
          time: 71,
          preparation: [...mockRouteEdit.recipe.preparation],
          season: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'],
        },
      };

      newPropEdit.recipe.ingredients = newPropEdit.recipe.ingredients.map((ingredient, index) => ({
        ...ingredient,
        quantity:
          index === 0
            ? '766.67'
            : (() => {
                const originalQty = parseFloat(ingredient.quantity as string);
                const scaledQty = Math.round(((originalQty * 23) / 6) * 100) / 100;
                return scaledQty.toString();
              })(),
      }));

      const updatePreparationWith = '.New part of a paragraph';
      newPropEdit.recipe.preparation[0]!.description += updatePreparationWith;

      await fireEvent(getByTestId('RecipeTitle::SetTextToEdit'), 'press', newPropEdit.recipe.title);
      await fireEvent(
        getByTestId('RecipeDescription::SetTextToEdit'),
        'press',
        newPropEdit.recipe.description
      );
      await fireEvent.press(getByTestId('RecipeTags::RemoveTag'));
      await fireEvent(
        getByTestId('RecipePersons::SetTextToEdit'),
        'press',
        newPropEdit.recipe.persons
      );
      await fireEvent(getByTestId('RecipeTime::SetTextToEdit'), 'press', newPropEdit.recipe.time);

      const descriptionInput = getByTestId(
        'RecipePreparation::EditableStep::0::TextInputContent::CustomTextInput'
      );
      await fireEvent(descriptionInput, 'endEditing', {
        nativeEvent: { text: newPropEdit.recipe.preparation[0]!.description },
      });

      await waitFor(() => {
        checkPreparation(newPropEdit, getByTestId, queryByTestId);
      });

      await fireEvent.press(getByTestId('Recipe::AppBar::Validate'));

      await waitFor(() => {
        expect(mockNavigation.dispatch).toHaveBeenCalled();
      });

      expect(runSaveNavigationReducer().savedView.name).toBe('RecipeView');
    });

    test('save rewrites the stack so the stale original RecipeView is dropped', async () => {
      const { getByTestId } = await renderRoute(mockRouteEdit);

      await fireEvent(getByTestId('RecipeTitle::SetTextToEdit'), 'press', 'Stack Rewrite Title');
      await fireEvent.press(getByTestId('Recipe::AppBar::Validate'));

      await waitFor(() => {
        expect(mockNavigation.dispatch).toHaveBeenCalled();
      });

      const { routes, savedView } = runSaveNavigationReducer();
      expect(routes.map(route => route.name)).toEqual(['Home', 'RecipeView']);
      expect(savedView.name).toBe('RecipeView');
    });

    test('Validate saves in-progress text from text inputs without an explicit blur', async () => {
      const editRecipeSpy = jest.spyOn(dbInstance, 'editRecipe');

      const editRoute: EditRecipeProp = { mode: 'edit', recipe: { ...testRecipes[0]! } };

      const { getByTestId } = await renderRoute(editRoute);

      await fireEvent(getByTestId('RecipeTitle::SetTextToEdit'), 'press', 'Live-Commit Title');
      await fireEvent(
        getByTestId('RecipeDescription::SetTextToEdit'),
        'press',
        'Live-Commit Description'
      );

      await fireEvent.press(getByTestId('Recipe::AppBar::Validate'));

      await waitFor(() => {
        expect(editRecipeSpy).toHaveBeenCalled();
      });

      const savedRecipe = editRecipeSpy.mock.calls[0]![0];
      expect(savedRecipe.title).toBe('Live-Commit Title');
      expect(savedRecipe.description).toBe('Live-Commit Description');

      editRecipeSpy.mockRestore();
    });

    test('saves only the remaining steps after a preparation step is deleted', async () => {
      const editRecipeSpy = jest.spyOn(dbInstance, 'editRecipe');
      const originalPreparation = mockRouteEdit.recipe.preparation;
      expect(originalPreparation.length).toBeGreaterThan(1);
      const { getByTestId } = await renderRoute(mockRouteEdit);

      await pressDeleteStepAndConfirm(getByTestId, 0);
      await fireEvent.press(getByTestId('Recipe::AppBar::Validate'));

      await waitFor(() => {
        expect(editRecipeSpy).toHaveBeenCalled();
      });
      expect(editRecipeSpy.mock.calls[0]![0].preparation).toEqual(originalPreparation.slice(1));

      editRecipeSpy.mockRestore();
    });

    test('scales recipe back to default persons before saving', async () => {
      const editRecipeSpy = jest.spyOn(dbInstance, 'editRecipe');

      const editRoute: EditRecipeProp = { mode: 'edit', recipe: { ...testRecipes[0]! } };

      const { getByTestId } = await renderRoute(editRoute);

      await fireEvent(getByTestId('RecipeTitle::SetTextToEdit'), 'press', 'Modified Title');
      await fireEvent(getByTestId('RecipePersons::SetTextToEdit'), 'press', '8');

      await fireEvent.press(getByTestId('Recipe::AppBar::Validate'));

      await waitFor(() => {
        expect(editRecipeSpy).toHaveBeenCalled();
      });

      const savedRecipe = editRecipeSpy.mock.calls[0]![0];
      expect(savedRecipe.title).toBe('Modified Title');
      expect(savedRecipe.persons).toBe(4);
      expect(savedRecipe.ingredients[0]!.quantity).toBe('200');
      expect(savedRecipe.ingredients[1]!.quantity).toBe('300');
      expect(savedRecipe.ingredients[2]!.quantity).toBe('250');
      expect(savedRecipe.ingredients[3]!.quantity).toBe('50');

      editRecipeSpy.mockRestore();
    });

    test('forwards the entered serving count as scaledFromServings when scaling occurs', async () => {
      const editRoute: EditRecipeProp = { mode: 'edit', recipe: { ...testRecipes[0]! } };

      const { getByTestId } = await renderRoute(editRoute);

      await fireEvent(getByTestId('RecipeTitle::SetTextToEdit'), 'press', 'Modified Title');
      await fireEvent(getByTestId('RecipePersons::SetTextToEdit'), 'press', '8');

      await fireEvent.press(getByTestId('Recipe::AppBar::Validate'));

      await waitFor(() => {
        expect(mockNavigation.dispatch).toHaveBeenCalled();
      });

      const { savedView } = runSaveNavigationReducer();
      expect(savedView.name).toBe('RecipeView');
      expect(savedView.params?.scaledFromServings).toBe(8);
    });

    test('omits scaledFromServings when the serving count stays at the default', async () => {
      const editRoute: EditRecipeProp = { mode: 'edit', recipe: { ...testRecipes[0]! } };

      const { getByTestId } = await renderRoute(editRoute);

      await fireEvent(getByTestId('RecipeTitle::SetTextToEdit'), 'press', 'Another Title');
      await fireEvent(getByTestId('RecipePersons::SetTextToEdit'), 'press', '4');

      await fireEvent.press(getByTestId('Recipe::AppBar::Validate'));

      await waitFor(() => {
        expect(mockNavigation.dispatch).toHaveBeenCalled();
      });

      expect(runSaveNavigationReducer().savedView.params?.scaledFromServings).toBeUndefined();
    });

    test('validation passes when all required fields are complete', async () => {
      const completeRoute: EditRecipeProp = {
        mode: 'edit',
        recipe: { ...testRecipes[1]!, nutrition: undefined },
      };

      const { getByTestId } = await renderRoute(completeRoute);

      await fireEvent.press(getByTestId('Recipe::AppBar::Validate'));

      expect(getByTestId('Recipe::Alert::IsVisible').props.children).toBe(false);
    });

    test('editRecipe is not called when validating unchanged recipe', async () => {
      const editRecipeSpy = jest.spyOn(dbInstance, 'editRecipe');
      const route: EditRecipeProp = { mode: 'edit', recipe: { ...testRecipes[0]! } };

      const { getByTestId } = await renderRoute(route);

      await fireEvent.press(getByTestId('Recipe::AppBar::Validate'));

      await waitFor(() => {
        expect(mockNavigation.dispatch).toHaveBeenCalled();
      });
      const { savedView } = runSaveNavigationReducer();
      expect(savedView.name).toBe('RecipeView');
      expect(savedView.params?.recipe).toEqual(expect.any(Object));
      expect(editRecipeSpy).not.toHaveBeenCalled();
      editRecipeSpy.mockRestore();
    });

    test('calls clearCache after editRecipe in edit flow', async () => {
      const editRecipeSpy = jest.spyOn(dbInstance, 'editRecipe');
      const clearCacheMock = FileGestion.clearCache as jest.Mock;

      const route: EditRecipeProp = { mode: 'edit', recipe: { ...testRecipes[0]! } };
      const { getByTestId } = await renderRoute(route);

      await fireEvent(
        getByTestId('RecipeTitle::SetTextToEdit'),
        'press',
        'Modified Title For Ordering'
      );
      await fireEvent.press(getByTestId('Recipe::AppBar::Validate'));

      await waitFor(() => {
        expect(editRecipeSpy).toHaveBeenCalled();
        expect(clearCacheMock).toHaveBeenCalled();
      });

      expect(clearCacheMock.mock.invocationCallOrder[0]).toBeGreaterThan(
        editRecipeSpy.mock.invocationCallOrder[0]!
      );

      editRecipeSpy.mockRestore();
    });

    test('shows an error dialog when editRecipe throws unexpectedly', async () => {
      const editRecipeSpy = jest
        .spyOn(dbInstance, 'editRecipe')
        .mockRejectedValue(new Error('DB write failed'));

      const route: EditRecipeProp = { mode: 'edit', recipe: { ...testRecipes[0]! } };
      const { getByTestId } = await renderRoute(route);

      await fireEvent(getByTestId('RecipeTitle::SetTextToEdit'), 'press', 'Failing Save Title');
      await fireEvent.press(getByTestId('Recipe::AppBar::Validate'));

      await waitFor(() => {
        expect(getByTestId('Recipe::Alert::IsVisible').props.children).toBe(true);
      });
      expect(getByTestId('Recipe::Alert::Title').props.children).toBe('error');
      expect(getByTestId('Recipe::Alert::Content').props.children).toContain('failedToEditRecipe');
      expect(getByTestId('Recipe::Alert::Content').props.children).toContain('DB write failed');
      expect(mockNavigation.dispatch).not.toHaveBeenCalled();

      await fireEvent.press(getByTestId('Recipe::Alert::OnConfirm'));
      expect(getByTestId('Recipe::Alert::IsVisible').props.children).toBe(false);

      editRecipeSpy.mockRestore();
    });

    test('error dialog stringifies a non-Error rejection from editRecipe', async () => {
      const editRecipeSpy = jest
        .spyOn(dbInstance, 'editRecipe')
        .mockRejectedValue('plain string failure');

      const route: EditRecipeProp = { mode: 'edit', recipe: { ...testRecipes[0]! } };
      const { getByTestId } = await renderRoute(route);

      await fireEvent(getByTestId('RecipeTitle::SetTextToEdit'), 'press', 'Non Error Save Title');
      await fireEvent.press(getByTestId('Recipe::AppBar::Validate'));

      await waitFor(() => {
        expect(getByTestId('Recipe::Alert::IsVisible').props.children).toBe(true);
      });
      expect(getByTestId('Recipe::Alert::Content').props.children).toContain(
        'plain string failure'
      );

      editRecipeSpy.mockRestore();
    });
  });

  describe('validation errors', () => {
    test('shows validation error when nutrition has zero values in edit mode', async () => {
      const mockRecipeWithNutrition: EditRecipeProp = {
        mode: 'edit',
        recipe: {
          ...testRecipes[1]!,
          nutrition: {
            energyKcal: defaultValueNumber,
            energyKj: 200,
            fat: 5,
            saturatedFat: 1,
            carbohydrates: 20,
            sugars: 5,
            fiber: 3,
            protein: 10,
            salt: 1,
            portionWeight: 100,
          },
        },
      };

      const { getByTestId } = await renderRoute(mockRecipeWithNutrition);

      await fireEvent.press(getByTestId('Recipe::AppBar::Validate'));

      await waitFor(() => {
        expect(getByTestId('Recipe::Alert::IsVisible').props.children).toBe(true);
      });
      expect(getByTestId('Recipe::Alert::Title').props.children).toBe(
        'alerts.missingElements.titleSingular'
      );
      expect(getByTestId('Recipe::Alert::Content').props.children).toContain(
        'alerts.missingElements.messageSingularNutrition'
      );
    });

    test('edit mode validates comprehensively when image missing', async () => {
      const route: EditRecipeProp = {
        mode: 'edit',
        recipe: { ...testRecipes[1]!, image_Source: '' },
      };

      const { getByTestId } = await renderRoute(route);

      await fireEvent.press(getByTestId('Recipe::AppBar::Validate'));

      await waitFor(() => {
        expect(getByTestId('Recipe::Alert::IsVisible').props.children).toBe(true);
      });
      expect(getByTestId('Recipe::Alert::Title').props.children).toBe(
        'alerts.missingElements.titleSingular'
      );
      expect(getByTestId('Recipe::Alert::Content').props.children).toContain(
        'alerts.missingElements.image'
      );
    });

    test('shows special nutrition message for single missing nutrition', async () => {
      const route: EditRecipeProp = {
        mode: 'edit',
        recipe: {
          ...testRecipes[1]!,
          nutrition: {
            energyKcal: defaultValueNumber,
            energyKj: defaultValueNumber,
            fat: defaultValueNumber,
            saturatedFat: defaultValueNumber,
            carbohydrates: defaultValueNumber,
            sugars: defaultValueNumber,
            fiber: defaultValueNumber,
            protein: defaultValueNumber,
            salt: defaultValueNumber,
            portionWeight: defaultValueNumber,
          },
        },
      };

      const { getByTestId } = await renderRoute(route);

      await fireEvent.press(getByTestId('Recipe::AppBar::Validate'));

      await waitFor(() => {
        expect(getByTestId('Recipe::Alert::IsVisible').props.children).toBe(true);
      });
      expect(getByTestId('Recipe::Alert::Title').props.children).toBe(
        'alerts.missingElements.titleSingular'
      );
      expect(getByTestId('Recipe::Alert::Content').props.children).toBe(
        'alerts.missingElements.messageSingularNutrition'
      );
    });
  });
});
