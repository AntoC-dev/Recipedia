import React from 'react';
import { act, fireEvent, waitFor } from '@testing-library/react-native';
import { UseFormReturn } from 'react-hook-form';

import { recipeStateType } from '@customTypes/ScreenTypes';
import { ingredientType } from '@customTypes/DatabaseElementTypes';
import { RecipeFormInput } from '@schemas/recipeFormSchema';
import { RecipeIngredientsField } from '@screens/recipe/fields/IngredientsField';
import { createRecipeSnapshot } from '@screens/recipe/helpers/createRecipeSnapshot';
import {
  mockFindSimilarIngredients,
  resetUseIngredientsMocks,
  setMockIngredients,
} from '@mocks/hooks/useIngredients-mock';

import { IMAGE_MODAL_TARGET_TEST_ID, renderWithForm, t } from './fieldsTestHarness';

type Form = UseFormReturn<RecipeFormInput>;

jest.mock('@hooks/useIngredients', () => ({
  useIngredients: require('@mocks/hooks/useIngredients-mock').useIngredientsMock,
}));
jest.mock('@utils/i18n', () => require('@mocks/utils/i18n-mock').i18nMock());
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

beforeEach(() => {
  resetUseIngredientsMocks();
});

describe('RecipeIngredientsField', () => {
  test('renders one IngredientRow per form ingredient', async () => {
    const ingredients = [
      {
        id: 1,
        name: 'flour',
        quantity: '200',
        unit: 'g',
        type: ingredientType.cereal,
        season: [],
      },
    ];
    const { getByTestId, queryByTestId } = await renderWithForm(
      RecipeIngredientsField,
      form => ({
        form,
        stackMode: recipeStateType.edit,
        t,
      }),
      { recipeIngredients: ingredients }
    );
    expect(getByTestId('RecipeIngredients::0::Row')).toBeTruthy();
    expect(queryByTestId('RecipeIngredients::1::Row')).toBeNull();
    expect(getByTestId('RecipeIngredients::0::NameInput::Value').props.children).toBe('flour');
  });

  test('add button appends a new empty ingredient through useFieldArray', async () => {
    const { getByTestId, form } = await renderWithForm(RecipeIngredientsField, f => ({
      form: f,
      stackMode: recipeStateType.edit,
      t,
    }));
    await fireEvent.press(
      getByTestId('RecipeIngredients::AddButton::RoundButton::OnPressFunction')
    );
    expect(form.getValues('recipeIngredients')).toHaveLength(1);
  });

  test('table add button is labelled with the new ingredient label', async () => {
    const { getByTestId } = await renderWithForm(RecipeIngredientsField, f => ({
      form: f,
      stackMode: recipeStateType.edit,
      t,
    }));
    expect(getByTestId('RecipeIngredients::AddButton::RoundButton::Label').props.children).toBe(
      'recipe.roundButton.newIngredient'
    );
  });

  test('row commit with same name writes via the field-array without invoking validation', async () => {
    const ingredients = [
      {
        id: 1,
        name: 'flour',
        quantity: '200',
        unit: 'g',
        type: ingredientType.cereal,
        season: [],
      },
    ];
    const { getByTestId, form } = await renderWithForm(
      RecipeIngredientsField,
      f => ({
        form: f,
        stackMode: recipeStateType.edit,
        t,
      }),
      { recipeIngredients: ingredients }
    );
    await fireEvent(
      getByTestId('RecipeIngredients::0::OnIngredientChange'),
      'press',
      '300@@g--flour'
    );
    expect(mockFindSimilarIngredients).not.toHaveBeenCalled();
    expect(form.getValues('recipeIngredients.0.quantity')).toBe('300');
    expect(form.getValues('recipeIngredients.0.name')).toBe('flour');
  });

  test('row commit with a new name routes through the fuzzy-match validation pipeline', async () => {
    const ingredients = [
      {
        id: 1,
        name: 'flour',
        quantity: '200',
        unit: 'g',
        type: ingredientType.cereal,
        season: [],
      },
    ];
    const { getByTestId } = await renderWithForm(
      RecipeIngredientsField,
      f => ({
        form: f,
        stackMode: recipeStateType.edit,
        t,
      }),
      { recipeIngredients: ingredients }
    );
    await fireEvent(
      getByTestId('RecipeIngredients::0::OnIngredientChange'),
      'press',
      '300@@g--almond flour'
    );
    expect(mockFindSimilarIngredients).toHaveBeenCalledWith('almond flour');
  });

  test('surfaces row-level error once the user edits the row', async () => {
    const ingredients = [
      { name: 'flour', quantity: '200', type: ingredientType.cereal, season: [] },
    ];
    const { getByTestId, form } = await renderWithForm(
      RecipeIngredientsField,
      f => ({
        form: f,
        stackMode: recipeStateType.edit,
        t,
      }),
      { recipeIngredients: ingredients }
    );
    await act(async () => {
      form.setValue('recipeIngredients.0.name', '', { shouldValidate: true });
    });
    await fireEvent(getByTestId('RecipeIngredients::0::OnIngredientChange'), 'press', '200@@g--');
    expect(getByTestId('RecipeIngredients::0::Error').props.children).toBe(
      'alerts.inlineErrors.ingredientRow'
    );
  });

  test('surfaces row-level error after a quantity-only commit and blur without a name edit', async () => {
    const { getByTestId } = await renderWithForm(
      RecipeIngredientsField,
      f => ({
        form: f,
        stackMode: recipeStateType.edit,
        t,
      }),
      { recipeIngredients: [{ name: '', quantity: '' }] }
    );
    await fireEvent(getByTestId('RecipeIngredients::0::OnIngredientChange'), 'press', '100@@--');
    await fireEvent.press(getByTestId('RecipeIngredients::0::OnBlur'));
    expect(getByTestId('RecipeIngredients::0::Error').props.children).toBe(
      'alerts.inlineErrors.ingredientRow'
    );
  });

  test('committing a duplicate name then blurring the same row keeps the merged row only', async () => {
    const butter = {
      id: 7,
      name: 'Butter',
      quantity: '',
      unit: 'g',
      type: ingredientType.dairy,
      season: [],
    };
    setMockIngredients([butter]);
    mockFindSimilarIngredients.mockImplementation((name: string) =>
      name.toLowerCase() === 'butter' ? [butter] : []
    );
    const { getByTestId, queryByTestId, form } = await renderWithForm(
      RecipeIngredientsField,
      f => ({
        form: f,
        stackMode: recipeStateType.edit,
        t,
      }),
      {
        recipeIngredients: [
          { ...butter, quantity: '100' },
          { name: '', quantity: '' },
        ],
      }
    );

    await fireEvent(
      getByTestId('RecipeIngredients::1::OnCommitThenBlur'),
      'press',
      '50@@g--Butter'
    );

    expect(form.getValues('recipeIngredients')).toHaveLength(1);
    expect(form.getValues('recipeIngredients.0.name')).toBe('Butter');
    expect(queryByTestId('RecipeIngredients::1::Row')).toBeNull();
  });

  test('does not show row error when row is invalid but untouched', async () => {
    const ingredients = [{ name: '', quantity: '', type: undefined, season: [] }];
    const { queryByTestId, form } = await renderWithForm(
      RecipeIngredientsField,
      f => ({
        form: f,
        stackMode: recipeStateType.edit,
        t,
      }),
      { recipeIngredients: ingredients }
    );
    await act(async () => {
      await form.trigger('recipeIngredients');
    });
    expect(queryByTestId('RecipeIngredients::0::Error')).toBeNull();
  });

  test('surfaces row-level error inline after submit failure even without prior row edit', async () => {
    const ingredients = [{ name: '', quantity: '', type: undefined, season: [] }];
    const formRef: { form: Form | null } = { form: null };
    const { getByTestId } = await renderWithForm(
      RecipeIngredientsField,
      f => {
        formRef.form = f;
        return {
          form: f,
          stackMode: recipeStateType.edit,
          editIngredients: jest.fn(),
          t,
        };
      },
      { recipeIngredients: ingredients }
    );
    await act(async () => {
      await formRef.form!.handleSubmit(
        () => {},
        () => {}
      )();
    });
    expect(getByTestId('RecipeIngredients::0::Error').props.children).toBe(
      'alerts.inlineErrors.ingredientRow'
    );
  });

  describe('dropdown selection clears the row inline error', () => {
    const carrots = {
      id: 42,
      name: 'Carrots',
      quantity: '',
      unit: 'g',
      type: ingredientType.vegetable,
      season: ['6', '7', '8'],
    };

    test('selecting an existing ingredient from the dropdown populates DB metadata on a row that had no id', async () => {
      setMockIngredients([carrots]);
      mockFindSimilarIngredients.mockImplementation((name: string) =>
        name.toLowerCase() === 'carrots' ? [carrots] : []
      );
      const { getByTestId, form } = await renderWithForm(
        RecipeIngredientsField,
        f => ({
          form: f,
          stackMode: recipeStateType.edit,
          t,
        }),
        { recipeIngredients: [{ name: '', quantity: '100' }] }
      );

      // The autocomplete dropdown fires the dedicated `onSelect` path.
      await fireEvent(getByTestId('RecipeIngredients::0::OnSelectName'), 'press', 'Carrots');

      const row = form.getValues('recipeIngredients.0');
      expect(row.id).toBe(42);
      expect(row.type).toBe(ingredientType.vegetable);
      expect(row.season).toEqual(['6', '7', '8']);
      expect(row.quantity).toBe('100');
    });

    test('resolving a row name keeps the row mounted so a focused sibling input in that row survives', async () => {
      setMockIngredients([carrots]);
      mockFindSimilarIngredients.mockImplementation((name: string) =>
        name.toLowerCase() === 'carrots' ? [carrots] : []
      );
      const { getByTestId, form } = await renderWithForm(
        RecipeIngredientsField,
        f => ({
          form: f,
          stackMode: recipeStateType.edit,
          t,
        }),
        { recipeIngredients: [{ name: '', quantity: '' }] }
      );
      const rowBeforeResolution = getByTestId('RecipeIngredients::0::Row');

      await fireEvent(
        getByTestId('RecipeIngredients::0::OnIngredientChange'),
        'press',
        '@@--Carrots'
      );

      expect(form.getValues('recipeIngredients.0.id')).toBe(42);
      const isSameRowInstance = getByTestId('RecipeIngredients::0::Row') === rowBeforeResolution;
      expect(isSameRowInstance).toBe(true);
    });

    test('the row inline error clears after the dropdown selection resolves the ingredient', async () => {
      setMockIngredients([carrots]);
      mockFindSimilarIngredients.mockImplementation((name: string) =>
        name.toLowerCase() === 'carrots' ? [carrots] : []
      );
      const { getByTestId, queryByTestId, form } = await renderWithForm(
        RecipeIngredientsField,
        f => ({
          form: f,
          stackMode: recipeStateType.edit,
          t,
        }),
        { recipeIngredients: [{ name: '', quantity: '100' }] }
      );

      // Dirty + validate the row so the inline error is visible (the row has a
      // quantity but no resolved name/type/season yet).
      await act(async () => {
        form.setValue('recipeIngredients.0.name', '', { shouldValidate: true });
      });
      await fireEvent(getByTestId('RecipeIngredients::0::OnIngredientChange'), 'press', '100@@g--');
      expect(getByTestId('RecipeIngredients::0::Error').props.children).toBe(
        'alerts.inlineErrors.ingredientRow'
      );

      // Pick "Carrots" from the dropdown via the dedicated select path.
      await fireEvent(getByTestId('RecipeIngredients::0::OnSelectName'), 'press', 'Carrots');

      await waitFor(() => {
        expect(queryByTestId('RecipeIngredients::0::Error')).toBeNull();
      });
    });
  });

  test('surfaces array-level error inline after submit failure on empty array', async () => {
    const formRef: { form: Form | null } = { form: null };
    const { getByTestId } = await renderWithForm(
      RecipeIngredientsField,
      f => {
        formRef.form = f;
        return {
          form: f,
          stackMode: recipeStateType.edit,
          editIngredients: jest.fn(),
          t,
        };
      },
      { recipeIngredients: [] }
    );
    await act(async () => {
      await formRef.form!.handleSubmit(
        () => {},
        () => {}
      )();
    });
    expect(getByTestId('RecipeIngredients::Error').props.children).toBe(
      'alerts.inlineErrors.titleIngredients'
    );
  });

  describe('ingredient seasonality (per-row month array)', () => {
    test('mounts a row whose seasonality came from the DB and exposes it via form state', async () => {
      const ingredients = [
        {
          id: 1,
          name: 'Tomato',
          quantity: '2',
          unit: 'pcs',
          type: ingredientType.vegetable,
          season: ['3', '4', '5'],
        },
      ];
      const { getByTestId, form } = await renderWithForm(
        RecipeIngredientsField,
        f => ({
          form: f,
          stackMode: recipeStateType.edit,
          t,
        }),
        { recipeIngredients: ingredients }
      );

      expect(getByTestId('RecipeIngredients::0::Row')).toBeTruthy();
      expect(form.getValues('recipeIngredients.0.season')).toEqual(['3', '4', '5']);
    });

    test('writes the edited seasonality month array back via form.setValue', async () => {
      const ingredients = [
        {
          id: 1,
          name: 'Tomato',
          quantity: '2',
          unit: 'pcs',
          type: ingredientType.vegetable,
          season: ['3', '4', '5'],
        },
      ];
      const { form } = await renderWithForm(
        RecipeIngredientsField,
        f => ({
          form: f,
          stackMode: recipeStateType.edit,
          t,
        }),
        { recipeIngredients: ingredients }
      );

      await act(() => {
        form.setValue('recipeIngredients.0.season', ['6', '7', '8'], { shouldDirty: true });
      });

      expect(form.getValues('recipeIngredients.0.season')).toEqual(['6', '7', '8']);
    });

    test('post-save snapshot carries the edited per-ingredient season', async () => {
      const ingredients = [
        {
          id: 1,
          name: 'Tomato',
          quantity: '2',
          unit: 'pcs',
          type: ingredientType.vegetable,
          season: ['3', '4', '5'],
        },
        {
          id: 2,
          name: 'Salt',
          quantity: '5',
          unit: 'g',
          type: ingredientType.spice,
          season: [],
        },
      ];
      const { form } = await renderWithForm(
        RecipeIngredientsField,
        f => ({
          form: f,
          stackMode: recipeStateType.edit,
          t,
        }),
        { recipeIngredients: ingredients }
      );

      await act(() => {
        form.setValue('recipeIngredients.0.season', ['6', '7', '8', '9']);
      });

      const snapshot = createRecipeSnapshot(form, null);
      expect(snapshot.ingredients[0]!.season).toEqual(['6', '7', '8', '9']);
      expect(snapshot.ingredients[1]!.season).toEqual([]);
    });
  });

  test('surfaces the array-level error inline once the user removes the last row', async () => {
    const initial = [{ name: 'flour', quantity: '200', type: ingredientType.cereal, season: [] }];
    const removeIngredient = jest.fn((index: number) => {
      formRef.form?.setValue(
        'recipeIngredients',
        (formRef.form.getValues('recipeIngredients') ?? []).filter((_, i) => i !== index),
        { shouldValidate: true }
      );
    });
    const formRef: { form: Form | null } = { form: null };
    const { getByTestId } = await renderWithForm(
      RecipeIngredientsField,
      f => {
        formRef.form = f;
        return {
          form: f,
          stackMode: recipeStateType.edit,
          editIngredients: jest.fn(),
          removeIngredient,
          t,
        };
      },
      { recipeIngredients: initial }
    );
    await fireEvent.press(getByTestId('RecipeIngredients::0::OnRemoveIngredient'));
    expect(getByTestId('RecipeIngredients::Error').props.children).toBe(
      'alerts.inlineErrors.titleIngredients'
    );
  });

  describe('reordering', () => {
    const flourRow = {
      id: 1,
      name: 'Flour',
      quantity: '200',
      unit: 'g',
      type: ingredientType.cereal,
      season: [],
    };
    const sugarRow = {
      id: 2,
      name: 'Sugar',
      quantity: '100',
      unit: 'g',
      type: ingredientType.sugar,
      season: [],
    };
    const butterRow = {
      id: 3,
      name: 'Butter',
      quantity: '50',
      unit: 'g',
      type: ingredientType.dairy,
      season: [],
    };
    const rowId = (index: number) => `RecipeIngredients::${index}`;

    function renderEditableWithRows(rows: RecipeFormInput['recipeIngredients']) {
      return renderWithForm(
        RecipeIngredientsField,
        form => ({ form, stackMode: recipeStateType.edit, t }),
        { recipeIngredients: rows }
      );
    }

    test('disables move up on the first row and move down on the last row', async () => {
      const { getByTestId } = await renderEditableWithRows([flourRow, sugarRow, butterRow]);

      expect(getByTestId(`${rowId(0)}::OnMoveUp`)).toBeDisabled();
      expect(getByTestId(`${rowId(0)}::OnMoveDown`)).toBeEnabled();
      expect(getByTestId(`${rowId(1)}::OnMoveUp`)).toBeEnabled();
      expect(getByTestId(`${rowId(1)}::OnMoveDown`)).toBeEnabled();
      expect(getByTestId(`${rowId(2)}::OnMoveUp`)).toBeEnabled();
      expect(getByTestId(`${rowId(2)}::OnMoveDown`)).toBeDisabled();
    });

    test('passes no move handler when there is a single row', async () => {
      const { getByTestId } = await renderEditableWithRows([flourRow]);

      expect(getByTestId(`${rowId(0)}::OnMoveUp`)).toBeDisabled();
      expect(getByTestId(`${rowId(0)}::OnMoveDown`)).toBeDisabled();
    });

    test('moving a row up swaps it with the previous row', async () => {
      const { getByTestId, form } = await renderEditableWithRows([flourRow, sugarRow, butterRow]);

      await fireEvent.press(getByTestId(`${rowId(2)}::OnMoveUp`));

      expect(form.getValues('recipeIngredients')!.map(row => row.name)).toEqual([
        'Flour',
        'Butter',
        'Sugar',
      ]);
      expect(getByTestId(`${rowId(1)}::NameInput::Value`).props.children).toBe('Butter');
    });

    test('moving a row down swaps it with the next row and keeps its values', async () => {
      const { getByTestId, form } = await renderEditableWithRows([flourRow, sugarRow, butterRow]);

      await fireEvent.press(getByTestId(`${rowId(0)}::OnMoveDown`));

      expect(form.getValues('recipeIngredients')).toEqual([sugarRow, flourRow, butterRow]);
      expect(getByTestId(`${rowId(1)}::QuantityInput`).props.children).toBe('200');
    });

    test('a row error follows its row when moved', async () => {
      const unresolvedRow = {
        name: 'Mystery',
        quantity: '1',
      } as RecipeFormInput['recipeIngredients'][number];
      const { getByTestId, queryByTestId, form } = await renderEditableWithRows([
        flourRow,
        unresolvedRow,
      ]);
      await act(async () => {
        await form.handleSubmit(jest.fn())();
      });
      await waitFor(() => expect(getByTestId(`${rowId(1)}::Error`)).toBeTruthy());

      await fireEvent.press(getByTestId(`${rowId(1)}::OnMoveUp`));

      await waitFor(() => expect(getByTestId(`${rowId(0)}::Error`)).toBeTruthy());
      expect(queryByTestId(`${rowId(1)}::Error`)).toBeNull();
    });

    test('a row moved to the top loses its move up handler', async () => {
      const { getByTestId } = await renderEditableWithRows([flourRow, sugarRow, butterRow]);

      await fireEvent.press(getByTestId(`${rowId(1)}::OnMoveUp`));

      expect(getByTestId(`${rowId(0)}::OnMoveUp`)).toBeDisabled();
      expect(getByTestId(`${rowId(1)}::OnMoveUp`)).toBeEnabled();
    });
  });

  describe('read-only mode', () => {
    test('renders ingredients via the read-only organism without edit affordances', async () => {
      const ingredients = [
        {
          id: 1,
          name: 'flour',
          quantity: '200',
          unit: 'g',
          type: ingredientType.cereal,
          season: [],
        },
      ];
      const { getByTestId, queryByTestId } = await renderWithForm(
        RecipeIngredientsField,
        form => ({
          form,
          stackMode: recipeStateType.readOnly,
          t,
        }),
        { recipeIngredients: ingredients }
      );
      expect(JSON.parse(getByTestId('RecipeIngredients::Ingredients').props.children)).toEqual(
        ingredients
      );
      expect(
        queryByTestId('RecipeIngredients::AddButton::RoundButton::OnPressFunction')
      ).toBeNull();
    });

    test('falls back to an empty list when the form value is undefined', async () => {
      const { getByTestId } = await renderWithForm(
        RecipeIngredientsField,
        form => ({
          form,
          stackMode: recipeStateType.readOnly,
          t,
        }),
        { recipeIngredients: undefined }
      );
      expect(JSON.parse(getByTestId('RecipeIngredients::Ingredients').props.children)).toEqual([]);
    });
  });

  describe('addOCR mode', () => {
    test('empty array renders the empty-state block and opens the names OCR modal', async () => {
      const { getByTestId } = await renderWithForm(
        RecipeIngredientsField,
        f => ({
          form: f,
          stackMode: recipeStateType.addOCR,
          t,
        }),
        { recipeIngredients: [] }
      );
      expect(getByTestId('RecipeIngredients::PrefixText').props.children).toBe('ingredients');
      expect(
        getByTestId('RecipeIngredients::OpenModalNames::RoundButton::Icon').props.children
      ).toBe('line-scan');
      expect(getByTestId('RecipeIngredients::AddButton::RoundButton::Label').props.children).toBe(
        'recipe.roundButton.addManually'
      );
      await fireEvent.press(
        getByTestId('RecipeIngredients::OpenModalNames::RoundButton::OnPressFunction')
      );
      expect(getByTestId(IMAGE_MODAL_TARGET_TEST_ID).props.children).toBe('ingredientNames');
    });

    test('empty array manual-add button appends a row through the field array', async () => {
      const { getByTestId, form } = await renderWithForm(
        RecipeIngredientsField,
        f => ({
          form: f,
          stackMode: recipeStateType.addOCR,
          t,
        }),
        { recipeIngredients: [] }
      );
      await fireEvent.press(
        getByTestId('RecipeIngredients::AddButton::RoundButton::OnPressFunction')
      );
      expect(form.getValues('recipeIngredients')).toHaveLength(1);
    });

    test('non-empty array hides the empty-state block and renders the add-tail OCR block', async () => {
      const ingredients = [
        {
          id: 1,
          name: 'flour',
          quantity: '200',
          unit: 'g',
          type: ingredientType.cereal,
          season: [],
        },
      ];
      const { getByTestId, form } = await renderWithForm(
        RecipeIngredientsField,
        f => ({
          form: f,
          stackMode: recipeStateType.addOCR,
          t,
        }),
        { recipeIngredients: ingredients }
      );
      expect(
        getByTestId('RecipeIngredients::OpenModalNames::RoundButton::Icon').props.children
      ).toBe('line-scan');
      await fireEvent.press(
        getByTestId('RecipeIngredients::OpenModalNames::RoundButton::OnPressFunction')
      );
      expect(getByTestId(IMAGE_MODAL_TARGET_TEST_ID).props.children).toBe('ingredientNames');
      expect(
        getByTestId('RecipeIngredients::OpenModalQuantities::RoundButton::Icon').props.children
      ).toBe('line-scan');
      expect(getByTestId('RecipeIngredients::AddButton::RoundButton::Label').props.children).toBe(
        'recipe.roundButton.newIngredient'
      );
      await fireEvent.press(
        getByTestId('RecipeIngredients::OpenModalQuantities::RoundButton::OnPressFunction')
      );
      expect(getByTestId(IMAGE_MODAL_TARGET_TEST_ID).props.children).toBe('ingredientQuantities');
      await fireEvent.press(
        getByTestId('RecipeIngredients::AddButton::RoundButton::OnPressFunction')
      );
      expect(form.getValues('recipeIngredients')).toHaveLength(2);
    });
  });

  describe('ingredient note dialog', () => {
    const flourRow = {
      id: 1,
      name: 'flour',
      quantity: '200',
      unit: 'g',
      type: ingredientType.cereal,
      season: [],
    };

    test('opens for the pressed row prefilled with its name, and cancel closes without saving', async () => {
      const { getByTestId, queryByTestId, form } = await renderWithForm(
        RecipeIngredientsField,
        f => ({
          form: f,
          stackMode: recipeStateType.edit,
          t,
        }),
        { recipeIngredients: [flourRow] }
      );
      await fireEvent.press(getByTestId('RecipeIngredients::0::NoteButton'));
      expect(getByTestId('RecipeIngredients::NoteDialog::IngredientName').props.children).toBe(
        'flour'
      );
      await fireEvent.press(getByTestId('RecipeIngredients::NoteDialog::CancelButton'));
      expect(queryByTestId('RecipeIngredients::NoteDialog::Title')).toBeNull();
      expect(form.getValues('recipeIngredients.0.note')).toBeUndefined();
    });

    test('saving writes the trimmed note back onto the focused row and closes the dialog', async () => {
      const { getByTestId, queryByTestId, form } = await renderWithForm(
        RecipeIngredientsField,
        f => ({
          form: f,
          stackMode: recipeStateType.edit,
          t,
        }),
        { recipeIngredients: [flourRow] }
      );
      await fireEvent.press(getByTestId('RecipeIngredients::0::NoteButton'));
      await fireEvent.changeText(
        getByTestId('RecipeIngredients::NoteDialog::Input::CustomTextInput'),
        '  for the sauce  '
      );
      await fireEvent.press(getByTestId('RecipeIngredients::NoteDialog::SaveButton'));
      expect(form.getValues('recipeIngredients.0.note')).toBe('for the sauce');
      expect(form.getValues('recipeIngredients.0.quantity')).toBe('200');
      expect(form.getValues('recipeIngredients.0.name')).toBe('flour');
      expect(queryByTestId('RecipeIngredients::NoteDialog::Title')).toBeNull();
    });

    test('saving an unnamed row with no unit falls back to blank unit, name and note', async () => {
      const { getByTestId, queryByTestId, form } = await renderWithForm(
        RecipeIngredientsField,
        f => ({
          form: f,
          stackMode: recipeStateType.edit,
          t,
        }),
        { recipeIngredients: [{ quantity: '50' }] }
      );
      await fireEvent.press(getByTestId('RecipeIngredients::0::NoteButton'));
      await fireEvent.press(getByTestId('RecipeIngredients::NoteDialog::SaveButton'));
      expect(queryByTestId('RecipeIngredients::NoteDialog::Title')).toBeNull();
      expect(form.getValues('recipeIngredients.0.quantity')).toBe('50');
    });

    test('saving is a no-op once the focused row has been removed before the dialog closes', async () => {
      const { getByTestId, form } = await renderWithForm(
        RecipeIngredientsField,
        f => ({
          form: f,
          stackMode: recipeStateType.edit,
          t,
        }),
        { recipeIngredients: [flourRow] }
      );
      await fireEvent.press(getByTestId('RecipeIngredients::0::NoteButton'));
      await fireEvent.press(getByTestId('RecipeIngredients::0::OnRemoveIngredient'));
      await fireEvent.press(getByTestId('RecipeIngredients::NoteDialog::SaveButton'));
      expect(form.getValues('recipeIngredients')).toHaveLength(0);
    });
  });
});
