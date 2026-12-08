import { act, fireEvent, render, waitFor } from '@testing-library/react-native';
import { BulkImportValidation } from '@screens/BulkImportValidation';
import React from 'react';
import {
  mockDispatch,
  mockGoBack,
  resetMockRouteParams,
  setMockRouteParams,
} from '@mocks/deps/react-navigation-mock';
import { DefaultPersonsProvider } from '@context/DefaultPersonsContext';
import { RecipeDatabase } from '@utils/RecipeDatabase';
import { testIngredients } from '@test-data/ingredientsDataset';
import { testTags } from '@test-data/tagsDataset';
import { testRecipes } from '@test-data/recipesDataset';
import { ConvertedImportRecipe } from '@customTypes/BulkImportTypes';
import * as useValidationWorkflowModule from '@hooks/useValidationWorkflow';

jest.mock('@react-navigation/native', () => {
  const { reactNavigationMock } = require('@mocks/deps/react-navigation-mock');
  return reactNavigationMock();
});

jest.mock('@components/organisms/ValidationReviewList', () => ({
  ValidationReviewList: require('@mocks/components/organisms/ValidationReviewList-mock')
    .validationReviewListMock,
}));

jest.mock('@components/molecules/ImportSkippedWarning', () => ({
  ImportSkippedWarning: require('@mocks/components/molecules/ImportSkippedWarning-mock')
    .ImportSkippedWarningMock,
}));

jest.mock('@components/molecules/SkippedRecipesList', () => ({
  SkippedRecipesList: require('@mocks/components/molecules/SkippedRecipesList-mock')
    .SkippedRecipesListMock,
}));

const createTestRecipe = (
  overrides: Partial<ConvertedImportRecipe> = {}
): ConvertedImportRecipe => ({
  title: 'Test Recipe',
  description: 'Test',
  imageUrl: 'test.jpg',
  time: 30,
  persons: 4,
  ingredients: [],
  tags: [],
  preparation: [{ title: 'Step 1', description: 'Cook' }],
  sourceUrl: 'https://example.com/recipe',
  sourceProvider: 'hellofresh',
  ...overrides,
});

describe('BulkImportValidation', () => {
  const database = RecipeDatabase.getInstance();

  beforeEach(async () => {
    jest.clearAllMocks();
    resetMockRouteParams();
    setMockRouteParams({ providerId: 'hellofresh', selectedRecipes: [] });
    await database.init();
    await database.addMultipleIngredients(testIngredients);
    await database.addMultipleTags(testTags);
    await database.addMultipleRecipes(testRecipes);
  });

  afterEach(async () => {
    jest.restoreAllMocks();
    await database.closeAndReset();
  });

  const renderComponent = async (recipes: ConvertedImportRecipe[] = []) => {
    setMockRouteParams({ providerId: 'hellofresh', selectedRecipes: recipes });
    return render(
      <DefaultPersonsProvider>
        <BulkImportValidation />
      </DefaultPersonsProvider>
    );
  };

  describe('getInitStageText switch branches', () => {
    const noOpHandlers = {
      onTagValidated: jest.fn(),
      onIngredientValidated: jest.fn(),
      startImport: jest.fn(),
      acknowledgeWarning: jest.fn(),
    };

    test('shows matching-tags text during matching-tags init stage', async () => {
      jest.spyOn(useValidationWorkflowModule, 'useValidationWorkflow').mockReturnValue({
        phase: 'initializing',
        initStage: 'matching-tags',
        validationState: null,
        progress: null,
        importedCount: 0,
        skippedRecipes: [],
        errorMessage: null,
        handlers: noOpHandlers,
      });

      const { getByText } = await renderComponent();

      expect(getByText('bulkImport.validation.matchingTags')).toBeTruthy();
    });

    test('shows matching-ingredients text during matching-ingredients init stage', async () => {
      jest.spyOn(useValidationWorkflowModule, 'useValidationWorkflow').mockReturnValue({
        phase: 'initializing',
        initStage: 'matching-ingredients',
        validationState: null,
        progress: null,
        importedCount: 0,
        skippedRecipes: [],
        errorMessage: null,
        handlers: noOpHandlers,
      });

      const { getByText } = await renderComponent();

      expect(getByText('bulkImport.validation.matchingIngredients')).toBeTruthy();
    });

    test('shows initializing text for unknown init stage', async () => {
      jest.spyOn(useValidationWorkflowModule, 'useValidationWorkflow').mockReturnValue({
        phase: 'initializing',
        initStage: 'unknown-stage' as any,
        validationState: null,
        progress: null,
        importedCount: 0,
        skippedRecipes: [],
        errorMessage: null,
        handlers: noOpHandlers,
      });

      const { getByText } = await renderComponent();

      expect(getByText('bulkImport.validation.initializing')).toBeTruthy();
    });
  });

  test('shows warning phase when recipe has no valid ingredient names', async () => {
    const recipeWithEmptyIngredients = createTestRecipe({
      ingredients: [{ name: '', quantity: '100', unit: 'g' }],
    });
    const normalRecipe = createTestRecipe({
      title: 'Normal Recipe',
      ingredients: [{ name: 'UnknownIngredient', quantity: '100', unit: 'g' }],
    });
    const { getByTestId } = await renderComponent([recipeWithEmptyIngredients, normalRecipe]);

    await waitFor(
      () => {
        expect(getByTestId('BulkImportValidation::ContinueButton')).toBeTruthy();
      },
      { timeout: 3000 }
    );
  });

  test('renders app bar with title', async () => {
    const { getByTestId } = await renderComponent();

    expect(getByTestId('BulkImportValidation::AppBar')).toBeTruthy();
  });

  test('shows error when no valid recipes', async () => {
    const { getByText } = await renderComponent();

    await waitFor(() => {
      expect(getByText('bulkImport.validation.importError')).toBeTruthy();
    });
  });

  test('shows review list when recipes have unknown tags', async () => {
    const recipes = [
      createTestRecipe({
        tags: [{ id: 0, name: 'UnknownTag' }],
        ingredients: [{ name: 'TestIngredient', quantity: '100', unit: 'g' }],
      }),
    ];
    const { getByTestId } = await renderComponent(recipes);

    await waitFor(() => {
      expect(getByTestId('BulkImportValidation::ValidationReviewList')).toBeTruthy();
    });
  });

  test('shows review list when recipes have unknown ingredients', async () => {
    const recipes = [
      createTestRecipe({
        ingredients: [{ name: 'UnknownIngredient', quantity: '100', unit: 'g' }],
      }),
    ];
    const { getByTestId } = await renderComponent(recipes);

    await waitFor(() => {
      expect(getByTestId('BulkImportValidation::ValidationReviewList')).toBeTruthy();
    });
  });

  test('goes back when cancel pressed', async () => {
    const { getByTestId } = await renderComponent();

    await fireEvent.press(getByTestId('BulkImportValidation::AppBar::BackButton'));

    expect(mockGoBack).toHaveBeenCalledTimes(1);
  });

  test('shows success after import completes', async () => {
    jest.spyOn(database, 'addMultipleRecipes').mockResolvedValue(undefined);

    const recipes = [
      createTestRecipe({
        ingredients: [{ name: 'TestIngredient', quantity: '100', unit: 'g' }],
        tags: [{ id: 0, name: 'TestTag' }],
      }),
    ];
    const { getByTestId, getByText } = await renderComponent(recipes);

    await waitFor(() => {
      expect(getByTestId('BulkImportValidation::ValidationReviewList')).toBeTruthy();
    });

    await fireEvent.press(getByTestId('BulkImportValidation::ValidationReviewList::onImport'));

    await waitFor(
      () => {
        expect(getByText('bulkImport.validation.importComplete')).toBeTruthy();
      },
      { timeout: 3000 }
    );
    expect(getByTestId('BulkImportValidation::FinishButton')).toBeTruthy();
  });

  test('replaces the import button with the importing indicator while saving', async () => {
    let resolveSave: () => void = () => {};
    const addMultipleRecipesSpy = jest
      .spyOn(database, 'addMultipleRecipes')
      .mockImplementation(() => new Promise<void>(resolve => (resolveSave = resolve)));

    const recipes = [
      createTestRecipe({
        ingredients: [{ name: 'DraftIngredient', quantity: '100', unit: 'g' }],
        tags: [{ name: 'DraftTag' }],
      }),
    ];
    const { getByTestId, queryByTestId } = await renderComponent(recipes);

    await waitFor(() => {
      expect(getByTestId('BulkImportValidation::ValidationReviewList')).toBeTruthy();
    });
    await fireEvent.press(getByTestId('BulkImportValidation::ValidationReviewList::onImport'));

    await waitFor(() => {
      expect(getByTestId('BulkImportValidation::ImportingIndicator')).toBeTruthy();
    });
    expect(queryByTestId('BulkImportValidation::ValidationReviewList::onImport')).toBeNull();

    await waitFor(() => expect(addMultipleRecipesSpy).toHaveBeenCalled());
    await act(async () => resolveSave());
    await waitFor(() => {
      expect(getByTestId('BulkImportValidation::FinishButton')).toBeTruthy();
    });
  });

  test('inserts reviewed draft tag and ingredient into the database on import', async () => {
    jest.spyOn(database, 'addMultipleRecipes').mockResolvedValue(undefined);

    const recipes = [
      createTestRecipe({
        ingredients: [{ name: 'DraftIngredient', quantity: '100', unit: 'g' }],
        tags: [{ name: 'DraftTag' }],
      }),
    ];
    const { getByTestId } = await renderComponent(recipes);

    await waitFor(() => {
      expect(getByTestId('BulkImportValidation::ValidationReviewList')).toBeTruthy();
    });
    expect(database.get_tags().some(tag => tag.name === 'DraftTag')).toBe(false);

    await fireEvent.press(getByTestId('BulkImportValidation::ValidationReviewList::onImport'));

    await waitFor(
      () => {
        expect(getByTestId('BulkImportValidation::FinishButton')).toBeTruthy();
      },
      { timeout: 3000 }
    );
    expect(database.get_tags().some(tag => tag.name === 'DraftTag')).toBe(true);
    expect(
      database.get_ingredients().some(ingredient => ingredient.name === 'DraftIngredient')
    ).toBe(true);
  });

  test('saves the imported recipe referencing the newly inserted draft rows', async () => {
    const recipes = [
      createTestRecipe({
        title: 'Draft Reference Recipe',
        ingredients: [{ name: 'DraftIngredient', quantity: '100', unit: 'g' }],
        tags: [{ name: 'DraftTag' }],
      }),
    ];
    const { getByTestId } = await renderComponent(recipes);

    await waitFor(() => {
      expect(getByTestId('BulkImportValidation::ValidationReviewList')).toBeTruthy();
    });
    await fireEvent.press(getByTestId('BulkImportValidation::ValidationReviewList::onImport'));
    await waitFor(
      () => {
        expect(getByTestId('BulkImportValidation::FinishButton')).toBeTruthy();
      },
      { timeout: 3000 }
    );

    const draftTagRows = database.get_tags().filter(tag => tag.name === 'DraftTag');
    const draftIngredientRows = database
      .get_ingredients()
      .filter(ingredient => ingredient.name === 'DraftIngredient');
    expect(draftTagRows).toHaveLength(1);
    expect(draftIngredientRows).toHaveLength(1);
    const savedRecipe = database
      .get_recipes()
      .find(recipe => recipe.title === 'Draft Reference Recipe');
    expect(savedRecipe!.tags.map(tag => tag.id)).toEqual([draftTagRows[0]!.id]);
    expect(savedRecipe!.ingredients.map(ingredient => ingredient.id)).toEqual([
      draftIngredientRows[0]!.id,
    ]);
  });

  test('resets navigation on finish', async () => {
    jest.spyOn(database, 'addMultipleRecipes').mockResolvedValue(undefined);

    const recipes = [
      createTestRecipe({
        ingredients: [{ name: 'TestIngredient', quantity: '100', unit: 'g' }],
        tags: [{ id: 0, name: 'TestTag' }],
      }),
    ];
    const { getByTestId } = await renderComponent(recipes);

    await waitFor(() => {
      expect(getByTestId('BulkImportValidation::ValidationReviewList')).toBeTruthy();
    });

    await fireEvent.press(getByTestId('BulkImportValidation::ValidationReviewList::onImport'));

    await waitFor(
      () => {
        expect(getByTestId('BulkImportValidation::FinishButton')).toBeTruthy();
      },
      { timeout: 3000 }
    );

    await fireEvent.press(getByTestId('BulkImportValidation::FinishButton'));

    expect(mockDispatch).toHaveBeenCalledWith(
      expect.objectContaining({
        type: 'RESET',
        payload: { index: 0, routes: [{ name: 'Tabs' }] },
      })
    );
  });
});
