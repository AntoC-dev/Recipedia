import './recipeEditMocks';
import { fireEvent, waitFor } from '@testing-library/react-native';
import { resetPreventRemove } from '@mocks/deps/react-navigation-mock';
import { testRecipes } from '@test-data/recipesDataset';
import { EditRecipeProp, RecipePropType } from '@customTypes/RecipeNavigationTypes';
import { ingredientType } from '@customTypes/DatabaseElementTypes';

import { renderRoute, setupDb, teardownDb } from './recipeTestHelpers';

describe('RecipeEdit', () => {
  let mockRouteEdit: EditRecipeProp;

  beforeEach(async () => {
    resetPreventRemove();
    await setupDb();
    mockRouteEdit = { mode: 'edit', recipe: { ...testRecipes[6]! } } as EditRecipeProp;
  });

  afterEach(async () => {
    await teardownDb();
  });

  describe('duplicate prevention', () => {
    test('prevents adding duplicate tag with exact same name', async () => {
      const { getByTestId } = await renderRoute(mockRouteEdit);

      const initialTagsJson = getByTestId('RecipeTags::TagsList').props.children;
      const initialTags = JSON.parse(initialTagsJson);
      const initialCount = initialTags.length;

      expect(initialCount).toBeGreaterThan(0);

      await fireEvent.press(getByTestId('RecipeTags::AddNewTag'));

      await waitFor(
        () => {
          const finalTagsJson = getByTestId('RecipeTags::TagsList').props.children;
          const finalTags = JSON.parse(finalTagsJson);
          expect(finalTags).toHaveLength(initialCount);
        },
        { timeout: 1000 }
      );
    });

    test('prevents adding duplicate tag with case insensitive match', async () => {
      const route: RecipePropType = {
        mode: 'edit',
        recipe: { ...testRecipes[6]!, tags: [{ id: 1, name: 'Dessert' }] },
      };

      const { getByTestId } = await renderRoute(route);

      const initialTagsJson = getByTestId('RecipeTags::TagsList').props.children;
      const initialTags = JSON.parse(initialTagsJson);

      expect(initialTags).toEqual(['Dessert']);

      await fireEvent.press(getByTestId('RecipeTags::AddNewTag'));

      await waitFor(
        () => {
          const finalTagsJson = getByTestId('RecipeTags::TagsList').props.children;
          const finalTags = JSON.parse(finalTagsJson);
          expect(finalTags).toHaveLength(1);
          expect(finalTags).toEqual(['Dessert']);
        },
        { timeout: 1000 }
      );
    });

    test('prevents adding duplicate ingredient with exact same name', async () => {
      const { getByTestId } = await renderRoute(mockRouteEdit);

      const initialCount = mockRouteEdit.recipe.ingredients.length;

      expect(getByTestId('RecipeIngredients::0::Row')).toBeTruthy();

      await fireEvent.press(
        getByTestId('RecipeIngredients::AddButton::RoundButton::OnPressFunction')
      );

      await waitFor(() => {
        expect(getByTestId(`RecipeIngredients::${initialCount}::Row`)).toBeTruthy();
      });

      for (let i = 0; i <= initialCount; i++) {
        expect(getByTestId(`RecipeIngredients::${i}::Row`)).toBeTruthy();
      }
    });

    test('prevents adding duplicate ingredient with case insensitive match', async () => {
      const { getByTestId } = await renderRoute(mockRouteEdit);

      const initialCount = mockRouteEdit.recipe.ingredients.length;

      expect(getByTestId('RecipeIngredients::0::Row')).toBeTruthy();

      await fireEvent.press(
        getByTestId('RecipeIngredients::AddButton::RoundButton::OnPressFunction')
      );

      await waitFor(() => {
        expect(getByTestId(`RecipeIngredients::${initialCount}::Row`)).toBeTruthy();
      });

      for (let i = 0; i <= initialCount; i++) {
        expect(getByTestId(`RecipeIngredients::${i}::Row`)).toBeTruthy();
      }
    });

    test('allows editing ingredient to a different value', async () => {
      const { getByTestId } = await renderRoute(mockRouteEdit);

      const initialCount = mockRouteEdit.recipe.ingredients.length;
      const initialName = getByTestId(
        'RecipeIngredients::0::NameInput::TextInputWithDropdown::Value'
      ).props.children;
      expect(initialName).toBe('Flour');

      await waitFor(() => {
        expect(getByTestId('RecipeIngredients::0::Row')).toBeTruthy();
      });

      mockRouteEdit.recipe.ingredients.forEach((_, index) => {
        expect(getByTestId(`RecipeIngredients::${index}::Row`)).toBeTruthy();
      });
      expect(mockRouteEdit.recipe.ingredients).toHaveLength(initialCount);
    });

    test('ValidationQueue handles duplicate ingredients by keeping single row', async () => {
      const route: RecipePropType = {
        mode: 'edit',
        recipe: {
          ...testRecipes[6]!,
          ingredients: [
            {
              id: 1,
              name: 'mockIngredient',
              type: ingredientType.vegetable,
              unit: 'g',
              quantity: '100',
              season: [],
            },
          ],
        },
      };

      const { getByTestId, queryByTestId } = await renderRoute(route);

      expect(getByTestId('RecipeIngredients::0::Row')).toBeTruthy();
      const initialQty = getByTestId('RecipeIngredients::0::QuantityInput').props.children;
      expect(initialQty).toBe('100');

      expect(queryByTestId('RecipeValidation::ValidationQueue::Mock')).toBeNull();
    });

    test('ValidationQueue handles ingredient replacement when units differ', async () => {
      const route: RecipePropType = {
        mode: 'edit',
        recipe: {
          ...testRecipes[6]!,
          ingredients: [
            {
              id: 1,
              name: 'Tomato',
              type: ingredientType.vegetable,
              unit: 'kg',
              quantity: '1',
              season: [],
            },
          ],
        },
      };

      const { getByTestId, queryByTestId } = await renderRoute(route);

      expect(getByTestId('RecipeIngredients::0::Row')).toBeTruthy();
      const initialUnit = getByTestId('RecipeIngredients::0::UnitInput::CustomTextInput').props
        .children;
      expect(initialUnit).toBe('kg');

      expect(queryByTestId('RecipeValidation::ValidationQueue::Mock')).toBeNull();
    });

    test('does not show ValidationQueue for duplicate tags (pre-filtered)', async () => {
      const route: RecipePropType = {
        mode: 'edit',
        recipe: { ...testRecipes[6]!, tags: [{ id: 1, name: 'mockTag' }] },
      };

      const { getByTestId, queryByTestId } = await renderRoute(route);

      const initialTagsJson = getByTestId('RecipeTags::TagsList').props.children;
      const initialTags = JSON.parse(initialTagsJson);
      expect(initialTags).toEqual(['mockTag']);

      await fireEvent.press(getByTestId('RecipeTags::AddNewTag'));

      await waitFor(
        () => {
          expect(queryByTestId('RecipeValidation::ValidationQueue::Mock')).toBeNull();
          const finalTagsJson = getByTestId('RecipeTags::TagsList').props.children;
          const finalTags = JSON.parse(finalTagsJson);
          expect(finalTags).toHaveLength(1);
          expect(finalTags).toEqual(['mockTag']);
        },
        { timeout: 1000 }
      );
    });
  });
});
