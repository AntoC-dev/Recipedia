import React from 'react';
import { act, fireEvent, render, RenderResult, waitFor } from '@testing-library/react-native';
import { BulkImportValidation } from '@screens/BulkImportValidation';
import { resetMockRouteParams, setMockRouteParams } from '@mocks/deps/react-navigation-mock';
import { DefaultPersonsProvider } from '@context/DefaultPersonsContext';
import { RecipeDatabase } from '@utils/RecipeDatabase';
import { ConvertedImportRecipe } from '@customTypes/BulkImportTypes';
import { buildImportRecipe } from '@test-helpers/buildImportRecipe';
import { ingredientType } from '@customTypes/DatabaseElementTypes';

jest.mock('@react-navigation/native', () => {
  const { reactNavigationMock } = require('@mocks/deps/react-navigation-mock');
  return reactNavigationMock();
});

const screenId = 'BulkImportValidation';
const addModalId = `${screenId}::AddNewDialog::AddModal`;
const importButtonId = `${screenId}::BottomActionButton`;
const resolvedStatusText = 'bulkImport.validation.mappedTo';
const itemDialogDebounceMs = 300;
const seededIngredientName = 'Leek';

async function renderScreen(recipes: ConvertedImportRecipe[]) {
  setMockRouteParams({ providerId: 'hellofresh', selectedRecipes: recipes });
  const screen = await render(
    <DefaultPersonsProvider>
      <BulkImportValidation />
    </DefaultPersonsProvider>
  );
  await waitFor(() => expect(screen.getByTestId(importButtonId)).toBeTruthy(), {
    timeout: 3000,
  });
  return screen;
}

async function runItemDialogDebounce() {
  await act(() => jest.advanceTimersByTime(itemDialogDebounceMs));
}

async function confirmAddNew(screen: RenderResult) {
  await fireEvent.press(screen.getByTestId(`${addModalId}::ConfirmButton`));
  await waitFor(() => expect(screen.queryByTestId(`${addModalId}::ConfirmButton`)).toBeNull());
}

async function addNewTag(screen: RenderResult, cardId: string) {
  await fireEvent.press(screen.getByTestId(`${cardId}::AddNewChip`));
  await confirmAddNew(screen);
}

async function addNewIngredient(screen: RenderResult, cardId: string) {
  await fireEvent.press(screen.getByTestId(`${cardId}::AddNewChip`));
  await fireEvent.press(
    screen.getByTestId(`${addModalId}::TypeAccordion::${ingredientType.cereal}`)
  );
  await confirmAddNew(screen);
}

function expectCardResolved(screen: RenderResult, cardId: string) {
  expect(screen.getByTestId(`${cardId}::StatusText`).props.children).toBe(resolvedStatusText);
}

function expectReAddDialogReady(screen: RenderResult) {
  expect(screen.queryByTestId(`${addModalId}::HelperText`)).toBeNull();
  expect(screen.getByTestId(`${addModalId}::ConfirmButton`)).toBeEnabled();
}

describe('BulkImportValidation with real review list, ItemDialog and RecipeDatabase', () => {
  const database = RecipeDatabase.getInstance();

  beforeEach(async () => {
    resetMockRouteParams();
    await database.init();
    await database.addIngredient({
      name: seededIngredientName,
      unit: 'g',
      type: ingredientType.vegetable,
      season: [],
    });
  });

  afterEach(async () => {
    jest.useRealTimers();
    await database.closeAndReset();
  });

  describe('add new, undo, add new again with the same name', () => {
    test('tag dialog reports no duplicate and the card resolves without touching the DB', async () => {
      const tagCardId = `${screenId}::Tag::Cosy`;
      const screen = await renderScreen([
        buildImportRecipe('Soup', ['Cosy'], [seededIngredientName]),
      ]);
      const tagsBefore = [...database.get_tags()];

      await addNewTag(screen, tagCardId);
      await fireEvent.press(screen.getByTestId(`${tagCardId}::UndoButton`));
      jest.useFakeTimers();
      await fireEvent.press(screen.getByTestId(`${tagCardId}::AddNewChip`));
      await runItemDialogDebounce();

      expectReAddDialogReady(screen);
      await confirmAddNew(screen);
      expectCardResolved(screen, tagCardId);
      expect(database.get_tags()).toEqual(tagsBefore);
    });

    test('ingredient dialog reports no duplicate and the card resolves without touching the DB', async () => {
      const ingredientCardId = `${screenId}::Ingredient::Shallot`;
      const screen = await renderScreen([buildImportRecipe('Soup', [], ['Shallot'])]);
      const ingredientsBefore = [...database.get_ingredients()];

      await addNewIngredient(screen, ingredientCardId);
      await fireEvent.press(screen.getByTestId(`${ingredientCardId}::UndoButton`));
      jest.useFakeTimers();
      await fireEvent.press(screen.getByTestId(`${ingredientCardId}::AddNewChip`));
      await fireEvent.press(
        screen.getByTestId(`${addModalId}::TypeAccordion::${ingredientType.cereal}`)
      );
      await runItemDialogDebounce();

      expectReAddDialogReady(screen);
      await confirmAddNew(screen);
      expectCardResolved(screen, ingredientCardId);
      expect(database.get_ingredients()).toEqual(ingredientsBefore);
    });
  });

  describe('similar card using a draft appended as suggestion', () => {
    test('imports a single tag row referenced by both recipes', async () => {
      const screen = await renderScreen([
        buildImportRecipe('Salad', ['Vegetarian'], [seededIngredientName]),
        buildImportRecipe('Gratin', ['Vegetarien'], [seededIngredientName]),
      ]);

      await addNewTag(screen, `${screenId}::Tag::Vegetarian`);
      await fireEvent.press(screen.getByTestId(`${screenId}::Tag::Vegetarien::UseSuggestedChip`));
      await fireEvent.press(screen.getByTestId(importButtonId));
      await waitFor(() => expect(screen.getByTestId(`${screenId}::FinishButton`)).toBeTruthy(), {
        timeout: 3000,
      });

      const vegetarianRows = database.get_tags().filter(tag => tag.name === 'Vegetarian');
      expect(vegetarianRows).toHaveLength(1);
      const tagIdsByRecipeTitle = Object.fromEntries(
        database.get_recipes().map(recipe => [recipe.title, recipe.tags.map(tag => tag.id)])
      );
      expect(tagIdsByRecipeTitle).toEqual({
        Salad: [vegetarianRows[0]!.id],
        Gratin: [vegetarianRows[0]!.id],
      });
    });
  });

  describe('use suggested existing tag with a different name', () => {
    test('saves the recipe referencing the suggested tag', async () => {
      const dessertTag = await database.addTag({ name: 'Dessert' });
      const screen = await renderScreen([
        buildImportRecipe('Pie', ['Desserts'], [seededIngredientName]),
      ]);

      await fireEvent.press(screen.getByTestId(`${screenId}::Tag::Desserts::UseSuggestedChip`));
      await fireEvent.press(screen.getByTestId(importButtonId));
      await waitFor(() => expect(screen.getByTestId(`${screenId}::FinishButton`)).toBeTruthy(), {
        timeout: 3000,
      });

      const savedPie = database.get_recipes().find(recipe => recipe.title === 'Pie');
      expect(savedPie!.tags.map(tag => tag.id)).toEqual([dessertTag.id]);
    });
  });
});
