import React from 'react';
import { fireEvent, render, waitFor } from '@testing-library/react-native';
import { expectKeyboardDismissesOnDrag } from '@test-helpers/expectKeyboardDismissesOnDrag';
import { testRecipes } from '@test-data/recipesDataset';
import { RecipeDatabase } from '@utils/RecipeDatabase';
import { RecipePropType } from '@customTypes/RecipeNavigationTypes';
import { RecipeView } from '@screens/recipe/RecipeView';
import { bottomActionButtonHeight } from '@styles/spacing';
import { scrollViewScrollTo } from '@test-helpers/scrollViewScrollTo';
import type { RecipeSection } from '@utils/recipeSections';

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
  makeRoute,
  mockNavigation,
  renderRoute,
  setupDb,
  teardownDb,
} from './recipeTestHelpers';

jest.mock('@react-navigation/native', () =>
  require('@mocks/deps/react-navigation-mock').reactNavigationMock()
);

jest.mock('@utils/ImagePicker', () => require('@mocks/utils/ImagePicker-mock').imagePickerMock());
jest.mock('@utils/OCR', () => require('@mocks/utils/OCR-mock').ocrMock());

jest.mock('@components/organisms/RecipeTags', () => ({
  RecipeTags: require('@mocks/components/organisms/RecipeTags-mock').recipeTagsMock,
}));
jest.mock('@components/organisms/RecipeImage', () => ({
  RecipeImage: require('@mocks/components/organisms/RecipeImage-mock').recipeImageMock,
}));
jest.mock('@components/organisms/RecipeText', () => ({
  RecipeText: require('@mocks/components/organisms/RecipeText-mock').recipeTextMock,
}));
jest.mock('@components/organisms/RecipeNumber', () => ({
  RecipeNumber: require('@mocks/components/organisms/RecipeNumber-mock').recipeNumberMock,
}));
jest.mock('@components/organisms/RecipeIngredients', () => {
  const mocks = require('@mocks/components/organisms/RecipeIngredients-mock');
  return {
    RecipeIngredients: mocks.recipeIngredientsMock,
    IngredientsTable: mocks.ingredientsTableMock,
    IngredientRow: mocks.ingredientRowMock,
    IngredientsAddEmpty: mocks.ingredientsAddEmptyMock,
    IngredientsOcrButtons: mocks.ingredientsOcrButtonsMock,
  };
});
jest.mock('@components/organisms/RecipePreparation', () => {
  const mocks = require('@mocks/components/organisms/RecipePreparation-mock');
  return {
    RecipePreparation: mocks.recipePreparationMock,
    PreparationSection: mocks.preparationSectionMock,
    EditableStep: mocks.editableStepMock,
  };
});
jest.mock('@components/molecules/NutritionTable', () =>
  require('@mocks/components/molecules/NutritionTable-mock')
);
jest.mock('@components/molecules/NutritionEmptyState', () =>
  require('@mocks/components/molecules/NutritionEmptyState-mock')
);
jest.mock('@components/dialogs/Alert', () => ({
  Alert: require('@mocks/components/dialogs/Alert-mock').alertMock,
}));
jest.mock('@components/organisms/AppBar', () => ({
  AppBar: require('@mocks/components/organisms/AppBar-mock').appBarMock,
}));

describe('RecipeView', () => {
  const mockRouteReadOnly: RecipePropType = {
    mode: 'readOnly',
    recipe: testRecipes[1]!,
  };

  let dbInstance: ReturnType<typeof RecipeDatabase.getInstance>;
  beforeEach(async () => {
    jest.clearAllMocks();
    dbInstance = await setupDb();
  });
  afterEach(async () => {
    await teardownDb();
  });

  test('renders initial readonly state from route params', async () => {
    const { getByTestId, queryByTestId } = await renderRoute(mockRouteReadOnly);

    checkAppbarButtons(mockRouteReadOnly, getByTestId, queryByTestId);
    checkImage(mockRouteReadOnly, getByTestId);
    checkTitle(mockRouteReadOnly, getByTestId, queryByTestId);
    checkDescription(mockRouteReadOnly, getByTestId, queryByTestId);
    checkTags(mockRouteReadOnly, getByTestId, queryByTestId);
    checkIngredients(mockRouteReadOnly, getByTestId, queryByTestId);
    checkPersons(mockRouteReadOnly, getByTestId, queryByTestId);
    checkTime(mockRouteReadOnly, getByTestId, queryByTestId);
    checkPreparation(mockRouteReadOnly, getByTestId, queryByTestId);
    checkNutrition(mockRouteReadOnly, getByTestId, queryByTestId);
  });

  test('add-to-menu button persists the recipe to the menu', async () => {
    const { getByTestId } = await renderRoute(mockRouteReadOnly);

    expect(RecipeDatabase.getInstance().get_menu()).toEqual([]);

    await fireEvent.press(getByTestId('Recipe::BottomActionButton'));

    await waitFor(() => {
      expect(RecipeDatabase.getInstance().get_menu()).toHaveLength(1);
    });

    const menu = RecipeDatabase.getInstance().get_menu();
    expect(menu[0]!.recipeTitle).toEqual('Chicken Tacos');
    expect(menu[0]!.isCooked).toBe(false);
  });

  describe('edit handoff', () => {
    test('pressing the edit button pushes the RecipeEdit route with the section shown', async () => {
      const { getByTestId } = await renderRoute(mockRouteReadOnly);

      await fireEvent.press(getByTestId('Recipe::AppBar::Edit'));

      expect(mockNavigation.push).toHaveBeenCalledWith('RecipeEdit', {
        recipe: (mockRouteReadOnly as Extract<RecipePropType, { mode: 'readOnly' }>).recipe,
        scrollSection: expect.any(String),
      });
    });
  });

  describe('delete functionality', () => {
    test('shows delete confirmation dialog', async () => {
      const { getByTestId } = await renderRoute(mockRouteReadOnly);

      await fireEvent.press(getByTestId('Recipe::AppBar::Delete'));

      expect(getByTestId('Recipe::Alert::IsVisible').props.children).toBe(true);
      expect(getByTestId('Recipe::Alert::Title').props.children).toBe('deleteRecipe');
      expect(getByTestId('Recipe::Alert::Content').props.children).toBe('confirmDelete');
    });

    test('deletes the recipe and shows the success message on confirm', async () => {
      const deleteRecipeSpy = jest.spyOn(dbInstance, 'deleteRecipe');
      const { getByTestId } = await renderRoute(mockRouteReadOnly);

      await fireEvent.press(getByTestId('Recipe::AppBar::Delete'));
      await fireEvent.press(getByTestId('Recipe::Alert::OnConfirm'));

      await waitFor(() => {
        expect(deleteRecipeSpy).toHaveBeenCalled();
      });

      await waitFor(() => {
        expect(getByTestId('Recipe::Alert::Content').props.children).toContain(
          'deletedFromDatabase'
        );
      });

      deleteRecipeSpy.mockRestore();
    });

    test('navigates back after confirming delete success', async () => {
      const { getByTestId } = await renderRoute(mockRouteReadOnly);

      await fireEvent.press(getByTestId('Recipe::AppBar::Delete'));
      await fireEvent.press(getByTestId('Recipe::Alert::OnConfirm'));

      await waitFor(() => {
        expect(getByTestId('Recipe::Alert::Content').props.children).toContain(
          'deletedFromDatabase'
        );
      });

      await fireEvent.press(getByTestId('Recipe::Alert::OnConfirm'));

      expect(mockNavigation.goBack).toHaveBeenCalled();
    });
  });

  describe('readOnly validation dialog', () => {
    test('confirming the success dialog navigates back', async () => {
      const { getByTestId } = await renderRoute(mockRouteReadOnly);

      await fireEvent.press(getByTestId('Recipe::BottomActionButton'));

      await waitFor(() => {
        expect(getByTestId('Recipe::Alert::IsVisible').props.children).toBe(true);
      });

      await fireEvent.press(getByTestId('Recipe::Alert::OnConfirm'));

      expect(mockNavigation.goBack).toHaveBeenCalled();
    });
  });

  describe('scaling notice', () => {
    test('does not show the scaling snackbar without a scaledFromServings param', async () => {
      const { queryByTestId } = await renderRoute(mockRouteReadOnly);

      expect(queryByTestId('RecipeScalingSnackbar')).toBeNull();
    });

    test('shows the scaling snackbar when scaledFromServings is present', async () => {
      const recipe = testRecipes[1]!;
      const { getByTestId } = await render(
        <RecipeView
          route={makeRoute('RecipeView', { recipe, scaledFromServings: 2 })}
          navigation={mockNavigation as never}
        />
      );

      expect(getByTestId('RecipeScalingSnackbar')).toBeTruthy();
      expect(getByTestId('RecipeScalingSnackbar::Text').props.children).toBe(
        'servingsScaledNotice'
      );
    });

    test('dismissing the scaling snackbar hides it', async () => {
      const recipe = testRecipes[1]!;
      const { getByTestId, queryByTestId } = await render(
        <RecipeView
          route={makeRoute('RecipeView', { recipe, scaledFromServings: 2 })}
          navigation={mockNavigation as never}
        />
      );

      await fireEvent.press(getByTestId('RecipeScalingSnackbar::Action'));

      expect(queryByTestId('RecipeScalingSnackbar')).toBeNull();
    });

    test('shows the scaling snackbar when a later save returns to the mounted view', async () => {
      const recipe = testRecipes[1]!;
      const { queryByTestId, rerender } = await render(
        <RecipeView
          route={makeRoute('RecipeView', { recipe })}
          navigation={mockNavigation as never}
        />
      );

      await rerender(
        <RecipeView
          route={makeRoute('RecipeView', { recipe: { ...recipe }, scaledFromServings: 2 })}
          navigation={mockNavigation as never}
        />
      );

      expect(queryByTestId('RecipeScalingSnackbar')).toBeTruthy();
    });

    test('keeps an undismissed scaling snackbar when a cancel returns to the mounted view', async () => {
      const recipe = testRecipes[1]!;
      const { queryByTestId, rerender } = await render(
        <RecipeView
          route={makeRoute('RecipeView', { recipe, scaledFromServings: 2 })}
          navigation={mockNavigation as never}
        />
      );

      await rerender(
        <RecipeView
          route={makeRoute('RecipeView', {
            recipe,
            scaledFromServings: 2,
            scrollSection: 'ingredients',
          })}
          navigation={mockNavigation as never}
        />
      );

      expect(queryByTestId('RecipeScalingSnackbar')).toBeTruthy();
    });
  });

  describe('scroll section handoff', () => {
    const recipe = testRecipes[1]!;

    function viewWith(scrollSection?: RecipeSection) {
      return (
        <RecipeView
          route={makeRoute('RecipeView', { recipe, scrollSection })}
          navigation={mockNavigation as never}
        />
      );
    }

    async function renderMountedView() {
      const result = await render(viewWith());
      scrollViewScrollTo().mockClear();
      return result;
    }

    test('keeps its scroll position when no section is handed over', async () => {
      const { rerender } = await renderMountedView();

      await rerender(viewWith());

      expect(scrollViewScrollTo()).not.toHaveBeenCalled();
      expect(mockNavigation.setParams).not.toHaveBeenCalled();
    });

    test('scrolls once without animation when a section is handed over, then clears it', async () => {
      const { rerender } = await renderMountedView();

      await rerender(viewWith('ingredients'));

      expect(scrollViewScrollTo()).toHaveBeenCalledTimes(1);
      expect(scrollViewScrollTo()).toHaveBeenCalledWith(
        expect.objectContaining({ animated: false })
      );
      expect(mockNavigation.setParams).toHaveBeenCalledWith({ scrollSection: undefined });
    });
  });

  describe('app bar back button', () => {
    test('pressing the back button invokes navigation.goBack', async () => {
      const { getByTestId } = await renderRoute(mockRouteReadOnly);
      (mockNavigation.goBack as jest.Mock).mockClear();

      await fireEvent.press(getByTestId('Recipe::AppBar::BackButton'));

      expect(mockNavigation.goBack).toHaveBeenCalled();
    });
  });

  test('recipe form dismisses the keyboard on drag', async () => {
    const { container } = await renderRoute({ mode: 'addManually' });
    expectKeyboardDismissesOnDrag(container);
  });

  test('reserves the pinned button height without re-adding the bottom safe-area inset', async () => {
    const { getByTestId } = await renderRoute(mockRouteReadOnly);
    const scrollView = getByTestId('Recipe::ScrollView');

    expect(scrollView.props.contentContainerStyle).toEqual({
      paddingBottom: bottomActionButtonHeight,
    });
  });
});
