import './recipeEditMocks';
import React from 'react';
import { act, fireEvent, waitFor } from '@testing-library/react-native';
import {
  isPreventRemoveArmed,
  mockDispatch,
  resetPreventRemove,
  triggerPreventRemove,
} from '@mocks/deps/react-navigation-mock';
import { testRecipes } from '@test-data/recipesDataset';
import { RecipeDatabase } from '@utils/RecipeDatabase';
import { EditRecipeProp } from '@customTypes/RecipeNavigationTypes';

import {
  checkAppbarButtons,
  checkDescription,
  checkImage,
  checkIngredients,
  checkNutrition,
  checkPersons,
  checkPreparation,
  checkTags,
  checkTime,
  checkTitle,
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

  describe('unsaved changes guard', () => {
    const discardAlertId = 'RecipeUnsavedChanges::Alert';
    const backAction = { type: 'GO_BACK' };

    test('leaves an untouched form free to navigate away', async () => {
      const { getByTestId } = await renderRoute(mockRouteEdit);

      expect(isPreventRemoveArmed()).toBe(false);
      expect(triggerPreventRemove(backAction)).toBe(false);
      expect(getByTestId(`${discardAlertId}::IsVisible`).props.children).toBe(false);
    });

    test('shows the discard dialog when leaving a dirty form', async () => {
      const { getByTestId } = await renderRoute(mockRouteEdit);

      await fireEvent(getByTestId('RecipeTitle::SetTextToEdit'), 'press', 'Dirty Title');

      await waitFor(() => {
        expect(isPreventRemoveArmed()).toBe(true);
      });

      await act(() => {
        triggerPreventRemove(backAction);
      });

      expect(getByTestId(`${discardAlertId}::IsVisible`).props.children).toBe(true);
      expect(getByTestId(`${discardAlertId}::Title`).props.children).toBe(
        'alerts.unsavedChanges.title'
      );
      expect(mockDispatch).not.toHaveBeenCalled();
    });

    test('cropping the current image arms the discard guard', async () => {
      const { getByTestId } = await renderRoute(mockRouteEdit);

      await fireEvent.press(getByTestId('RecipeImage::Crop'));

      await waitFor(() => {
        expect(isPreventRemoveArmed()).toBe(true);
      });
    });

    test('picking a new image arms the discard guard', async () => {
      const { getByTestId } = await renderRoute(mockRouteEdit);

      await fireEvent.press(getByTestId('RecipeImage::OpenModal'));
      await fireEvent.press(getByTestId('ModalImageSelect::Select'));

      await waitFor(() => {
        expect(isPreventRemoveArmed()).toBe(true);
      });
    });

    test('deleting a preparation step arms the discard guard', async () => {
      const { getByTestId } = await renderRoute(mockRouteEdit);

      await pressDeleteStepAndConfirm(getByTestId, 0);

      await waitFor(() => {
        expect(isPreventRemoveArmed()).toBe(true);
      });
    });

    test('moving a tag arms the discard guard', async () => {
      const { getByTestId } = await renderRoute(mockRouteEdit);

      await fireEvent.press(getByTestId('RecipeTags::MoveTag'));

      await waitFor(() => {
        expect(isPreventRemoveArmed()).toBe(true);
      });
    });

    test('removing a tag arms the discard guard', async () => {
      const { getByTestId } = await renderRoute(mockRouteEdit);

      await fireEvent.press(getByTestId('RecipeTags::RemoveTag'));

      await waitFor(() => {
        expect(isPreventRemoveArmed()).toBe(true);
      });
    });

    test('keeps the user on the form when the discard is cancelled', async () => {
      const { getByTestId } = await renderRoute(mockRouteEdit);

      await fireEvent(getByTestId('RecipeTitle::SetTextToEdit'), 'press', 'Dirty Title');
      await waitFor(() => {
        expect(isPreventRemoveArmed()).toBe(true);
      });
      await act(() => {
        triggerPreventRemove(backAction);
      });

      await fireEvent.press(getByTestId(`${discardAlertId}::OnCancel`));

      expect(getByTestId(`${discardAlertId}::IsVisible`).props.children).toBe(false);
      expect(mockDispatch).not.toHaveBeenCalled();
    });

    test('replays the intercepted action when the discard is confirmed', async () => {
      const { getByTestId } = await renderRoute(mockRouteEdit);

      await fireEvent(getByTestId('RecipeTitle::SetTextToEdit'), 'press', 'Dirty Title');
      await waitFor(() => {
        expect(isPreventRemoveArmed()).toBe(true);
      });
      await act(() => {
        triggerPreventRemove(backAction);
      });

      await fireEvent.press(getByTestId(`${discardAlertId}::OnConfirm`));

      expect(getByTestId(`${discardAlertId}::IsVisible`).props.children).toBe(false);
      expect(mockDispatch).toHaveBeenCalledWith(backAction);
    });

    test('does not block the navigation performed by a successful save', async () => {
      const { getByTestId } = await renderRoute(mockRouteEdit);

      await fireEvent(getByTestId('RecipeTitle::SetTextToEdit'), 'press', 'Saved Title');
      await fireEvent.press(getByTestId('Recipe::AppBar::Validate'));

      await waitFor(() => {
        expect(mockNavigation.dispatch).toHaveBeenCalled();
      });

      expect(isPreventRemoveArmed()).toBe(false);

      await act(() => {
        triggerPreventRemove(backAction);
      });

      expect(getByTestId(`${discardAlertId}::IsVisible`).props.children).toBe(false);
    });
  });

  test('renders initial state in edit mode', async () => {
    const { getByTestId, queryByTestId } = await renderRoute(mockRouteEdit);

    checkAppbarButtons(mockRouteEdit, getByTestId, queryByTestId);
    checkImage(mockRouteEdit, getByTestId);
    checkTitle(mockRouteEdit, getByTestId, queryByTestId);
    checkDescription(mockRouteEdit, getByTestId, queryByTestId);
    checkTags(mockRouteEdit, getByTestId, queryByTestId, []);
    checkIngredients(mockRouteEdit, getByTestId, queryByTestId);
    checkPersons(mockRouteEdit, getByTestId, queryByTestId);
    checkTime(mockRouteEdit, getByTestId, queryByTestId);
    checkPreparation(mockRouteEdit, getByTestId, queryByTestId);
    checkNutrition(mockRouteEdit, getByTestId, queryByTestId);
  });

  describe('field updates', () => {
    test('updates recipeTitle and reflects in RecipeText only', async () => {
      const { getByTestId, queryByTestId } = await renderRoute(mockRouteEdit);

      const newTitle = 'New Recipe Title';
      await fireEvent(getByTestId('RecipeTitle::SetTextToEdit'), 'press', newTitle);
      const newEditProp: EditRecipeProp = { ...mockRouteEdit };
      newEditProp.recipe.title = newTitle;

      checkImage(newEditProp, getByTestId);
      checkTitle(newEditProp, getByTestId, queryByTestId);
      checkDescription(newEditProp, getByTestId, queryByTestId);
      checkTags(newEditProp, getByTestId, queryByTestId);
      checkIngredients(newEditProp, getByTestId, queryByTestId);
      checkPersons(newEditProp, getByTestId, queryByTestId);
      checkTime(newEditProp, getByTestId, queryByTestId);
      checkPreparation(newEditProp, getByTestId, queryByTestId);
    });

    test('updates recipeDescription and reflects in RecipeDescription only', async () => {
      const { getByTestId, queryByTestId } = await renderRoute(mockRouteEdit);

      const newDescription = 'New Recipe Description';
      await fireEvent(getByTestId('RecipeDescription::SetTextToEdit'), 'press', newDescription);
      const newEditProp: EditRecipeProp = { ...mockRouteEdit };
      newEditProp.recipe.description = newDescription;

      checkImage(newEditProp, getByTestId);
      checkTitle(newEditProp, getByTestId, queryByTestId);
      checkDescription(newEditProp, getByTestId, queryByTestId);
      checkTags(newEditProp, getByTestId, queryByTestId);
      checkIngredients(newEditProp, getByTestId, queryByTestId);
      checkPersons(newEditProp, getByTestId, queryByTestId);
      checkTime(newEditProp, getByTestId, queryByTestId);
      checkPreparation(newEditProp, getByTestId, queryByTestId);
    });

    test('removes recipeTag and reflects in RecipeTags only', async () => {
      const { getByTestId, queryByTestId } = await renderRoute(mockRouteEdit);

      await fireEvent.press(getByTestId('RecipeTags::RemoveTag'));
      const newEditProp: EditRecipeProp = {
        mode: mockRouteEdit.mode,
        recipe: {
          ...mockRouteEdit.recipe,
          tags: mockRouteEdit.recipe.tags.map(tag => ({ ...tag })),
        },
      };
      newEditProp.recipe.tags.splice(0, 1);

      checkImage(newEditProp, getByTestId);
      checkTitle(newEditProp, getByTestId, queryByTestId);
      checkDescription(newEditProp, getByTestId, queryByTestId);
      checkTags(newEditProp, getByTestId, queryByTestId);
      checkIngredients(newEditProp, getByTestId, queryByTestId);
      checkPersons(newEditProp, getByTestId, queryByTestId);
      checkTime(newEditProp, getByTestId, queryByTestId);
      checkPreparation(newEditProp, getByTestId, queryByTestId);
    });

    test('moves the first recipeTag after the second and reflects the order in RecipeTags only', async () => {
      const { getByTestId, queryByTestId } = await renderRoute(mockRouteEdit);

      await fireEvent.press(getByTestId('RecipeTags::MoveTag'));
      const [firstTag, secondTag, ...otherTags] = mockRouteEdit.recipe.tags;
      const newEditProp: EditRecipeProp = {
        mode: mockRouteEdit.mode,
        recipe: {
          ...mockRouteEdit.recipe,
          tags: [secondTag!, firstTag!, ...otherTags].map(tag => ({ ...tag })),
        },
      };

      expect(JSON.parse(getByTestId('RecipeTags::TagsList').props.children)).toEqual(
        newEditProp.recipe.tags.map(tag => tag.name)
      );
      checkImage(newEditProp, getByTestId);
      checkTitle(newEditProp, getByTestId, queryByTestId);
      checkDescription(newEditProp, getByTestId, queryByTestId);
      checkTags(newEditProp, getByTestId, queryByTestId);
      checkIngredients(newEditProp, getByTestId, queryByTestId);
      checkPersons(newEditProp, getByTestId, queryByTestId);
      checkTime(newEditProp, getByTestId, queryByTestId);
      checkPreparation(newEditProp, getByTestId, queryByTestId);
    });

    test('updates recipePersons and scales ingredients accordingly', async () => {
      const { getByTestId, queryByTestId } = await renderRoute(mockRouteEdit);

      const newPerson = '23';
      await fireEvent(getByTestId('RecipePersons::SetTextToEdit'), 'press', newPerson);
      const newEditProp: EditRecipeProp = { ...mockRouteEdit };
      newEditProp.recipe.persons = Number(newPerson);

      newEditProp.recipe.ingredients = newEditProp.recipe.ingredients.map(ingredient => ({
        ...ingredient,
        quantity: ingredient.quantity
          ? (() => {
              const scaledValue = (parseFloat(ingredient.quantity) * 23) / 6;
              const rounded = Math.round(scaledValue * 100) / 100;
              return rounded.toString();
            })()
          : ingredient.quantity,
      }));

      checkImage(newEditProp, getByTestId);
      checkTitle(newEditProp, getByTestId, queryByTestId);
      checkDescription(newEditProp, getByTestId, queryByTestId);
      checkTags(newEditProp, getByTestId, queryByTestId);
      checkIngredients(newEditProp, getByTestId, queryByTestId);
      checkPersons(newEditProp, getByTestId, queryByTestId);
      checkTime(newEditProp, getByTestId, queryByTestId);
      checkPreparation(newEditProp, getByTestId, queryByTestId);
    });

    test('updates recipeIngredients row visibility', async () => {
      const { getByTestId, queryByTestId } = await renderRoute(mockRouteEdit);

      const initialName = getByTestId(
        'RecipeIngredients::0::NameInput::TextInputWithDropdown::Value'
      ).props.children;
      expect(initialName).toBe('Flour');

      await waitFor(() => {
        expect(getByTestId('RecipeIngredients::0::Row')).toBeTruthy();
      });

      const newEditProp: EditRecipeProp = { ...mockRouteEdit };

      checkImage(newEditProp, getByTestId);
      checkTitle(newEditProp, getByTestId, queryByTestId);
      checkDescription(newEditProp, getByTestId, queryByTestId);
      checkTags(newEditProp, getByTestId, queryByTestId);
      checkPersons(newEditProp, getByTestId, queryByTestId);
      checkTime(newEditProp, getByTestId, queryByTestId);
      checkPreparation(newEditProp, getByTestId, queryByTestId);
    });

    test('updates recipeTime and reflects in RecipeTime only', async () => {
      const { getByTestId, queryByTestId } = await renderRoute(mockRouteEdit);

      const newTime = '71';
      await fireEvent(getByTestId('RecipeTime::SetTextToEdit'), 'press', newTime);
      const newEditProp: EditRecipeProp = { ...mockRouteEdit };
      newEditProp.recipe.time = Number(newTime);

      checkImage(newEditProp, getByTestId);
      checkTitle(newEditProp, getByTestId, queryByTestId);
      checkDescription(newEditProp, getByTestId, queryByTestId);
      checkTags(newEditProp, getByTestId, queryByTestId);
      checkIngredients(newEditProp, getByTestId, queryByTestId);
      checkPersons(newEditProp, getByTestId, queryByTestId);
      checkTime(newEditProp, getByTestId, queryByTestId);
      checkPreparation(newEditProp, getByTestId, queryByTestId);
    });

    test('updates recipePreparation and reflects in RecipePreparation only', async () => {
      const { getByTestId, queryByTestId } = await renderRoute(mockRouteEdit);

      const newEditProp: EditRecipeProp = {
        ...mockRouteEdit,
        recipe: {
          ...mockRouteEdit.recipe,
          preparation: [...mockRouteEdit.recipe.preparation],
        },
      };
      newEditProp.recipe.preparation[0]!.description += '.New part of a paragraph';

      const descriptionInput = getByTestId(
        'RecipePreparation::EditableStep::0::TextInputContent::CustomTextInput'
      );
      await fireEvent(descriptionInput, 'endEditing', {
        nativeEvent: { text: newEditProp.recipe.preparation[0]!.description },
      });

      await waitFor(() => {
        checkPreparation(newEditProp, getByTestId, queryByTestId);
      });

      checkImage(newEditProp, getByTestId);
      checkTitle(newEditProp, getByTestId, queryByTestId);
      checkDescription(newEditProp, getByTestId, queryByTestId);
      checkTags(newEditProp, getByTestId, queryByTestId);
      checkIngredients(newEditProp, getByTestId, queryByTestId);
      checkPersons(newEditProp, getByTestId, queryByTestId);
      checkTime(newEditProp, getByTestId, queryByTestId);
    });
  });

  describe('cancel flow', () => {
    test('cancel button restores original values and goes back', async () => {
      const { getByTestId } = await renderRoute(mockRouteEdit);

      await fireEvent(getByTestId('RecipeTitle::SetTextToEdit'), 'press', 'Mutated Title');
      expect(getByTestId('RecipeTitle::TextEditable').props.children).toBe('Mutated Title');

      await fireEvent.press(getByTestId('Recipe::AppBar::Cancel'));

      expect(mockNavigation.goBack).toHaveBeenCalled();
    });
  });

  describe('preparation step commits', () => {
    test('committing a preparation step title updates the step', async () => {
      const { getByTestId } = await renderRoute(mockRouteEdit);

      const titleInput = getByTestId(
        'RecipePreparation::EditableStep::0::TextInputTitle::CustomTextInput'
      );
      await fireEvent(titleInput, 'endEditing', { nativeEvent: { text: 'New First Title' } });

      await waitFor(() => {
        expect(
          getByTestId('RecipePreparation::EditableStep::0::TextInputTitle::CustomTextInput').props
            .value
        ).toBe('New First Title');
      });
    });
  });

  describe('nutrition removal', () => {
    test('tapping remove nutrition persists undefined nutrition on save', async () => {
      const editRecipeSpy = jest.spyOn(dbInstance, 'editRecipe');

      const { getByTestId } = await renderRoute(mockRouteEdit);

      expect(getByTestId('Recipe::RecipeNutrition::NutritionTable')).toBeTruthy();

      await fireEvent.press(
        getByTestId('Recipe::RecipeNutrition::NutritionTable::OnRemoveNutrition')
      );
      await fireEvent.press(getByTestId('Recipe::AppBar::Validate'));

      await waitFor(() => {
        expect(editRecipeSpy).toHaveBeenCalled();
      });

      const saved = editRecipeSpy.mock.calls[0]![0];
      expect(saved.nutrition).toBeUndefined();

      editRecipeSpy.mockRestore();
    });

    test('after save the route resets to RecipeView with undefined nutrition', async () => {
      const { getByTestId } = await renderRoute(mockRouteEdit);

      expect(getByTestId('Recipe::RecipeNutrition::NutritionTable')).toBeTruthy();

      await fireEvent.press(
        getByTestId('Recipe::RecipeNutrition::NutritionTable::OnRemoveNutrition')
      );
      await fireEvent.press(getByTestId('Recipe::AppBar::Validate'));

      await waitFor(
        () => {
          expect(mockNavigation.dispatch).toHaveBeenCalled();
        },
        { timeout: 8000 }
      );

      const { savedView } = runSaveNavigationReducer();
      expect(savedView.name).toBe('RecipeView');
      expect(savedView.params?.recipe?.nutrition).toBeUndefined();
    });

    test('removing nutrition then editing an ingredient still persists undefined nutrition', async () => {
      const editRecipeSpy = jest.spyOn(dbInstance, 'editRecipe');

      const { getByTestId } = await renderRoute(mockRouteEdit);

      await fireEvent.press(
        getByTestId('Recipe::RecipeNutrition::NutritionTable::OnRemoveNutrition')
      );

      const firstIngredient = mockRouteEdit.recipe.ingredients[0];
      await fireEvent(
        getByTestId('RecipeIngredients::0::OnIngredientChange'),
        'press',
        `${firstIngredient!.quantity}::${firstIngredient!.unit}::${firstIngredient!.name}::a note`
      );

      await fireEvent.press(getByTestId('Recipe::AppBar::Validate'));

      await waitFor(() => {
        expect(editRecipeSpy).toHaveBeenCalled();
      });

      const saved = editRecipeSpy.mock.calls[0]![0];
      expect(saved.nutrition).toBeUndefined();

      editRecipeSpy.mockRestore();
    });
  });

  describe('state-input consistency', () => {
    test('Validate saves in-progress numeric text without explicit blur', async () => {
      const editRecipeSpy = jest.spyOn(dbInstance, 'editRecipe');
      const editRoute: EditRecipeProp = { mode: 'edit', recipe: { ...testRecipes[0]! } };

      const { getByTestId } = await renderRoute(editRoute);

      await fireEvent(getByTestId('RecipePersons::SetTextToEdit'), 'press', '7');
      await fireEvent(getByTestId('RecipeTime::SetTextToEdit'), 'press', '42');

      await fireEvent.press(getByTestId('Recipe::AppBar::Validate'));

      await waitFor(() => {
        expect(editRecipeSpy).toHaveBeenCalled();
      });

      const savedRecipe = editRecipeSpy.mock.calls[0]![0];
      expect(savedRecipe.time).toBe(42);

      editRecipeSpy.mockRestore();
    });

    test('Validate saves in-progress dropdown (ingredient name) text without explicit blur', async () => {
      const editRecipeSpy = jest.spyOn(dbInstance, 'editRecipe');
      const editRoute: EditRecipeProp = { mode: 'edit', recipe: { ...testRecipes[0]! } };

      const { getByTestId } = await renderRoute(editRoute);

      await fireEvent(
        getByTestId('RecipeIngredients::0::OnLiveNameChange'),
        'press',
        'Live-Commit Ingredient'
      );

      await fireEvent.press(getByTestId('Recipe::AppBar::Validate'));

      await waitFor(() => {
        expect(editRecipeSpy).toHaveBeenCalled();
      });

      const savedRecipe = editRecipeSpy.mock.calls[0]![0];
      expect(savedRecipe.ingredients[0]!.name).toBe('Live-Commit Ingredient');

      editRecipeSpy.mockRestore();
    });
  });

  describe('copilot tutorial integration', () => {
    test('mounts inside a CopilotProvider wrapper without crashing', async () => {
      const { CopilotProvider } = require('react-native-copilot');
      const { render } = require('@testing-library/react-native');
      const RecipeEdit = require('@screens/recipe/RecipeEdit').RecipeEdit;
      const recipe = { ...testRecipes[6]! };

      const tree = await render(
        <CopilotProvider>
          <RecipeEdit
            route={{ key: 'k', name: 'RecipeEdit', params: { recipe } }}
            navigation={mockNavigation}
          />
        </CopilotProvider>
      );

      await waitFor(() => {
        expect(tree.getByTestId('Recipe::AppBar::Cancel')).toBeTruthy();
      });
      expect(tree.getByTestId('CopilotProvider')).toBeTruthy();
    });
  });
});
