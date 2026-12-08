import React from 'react';
import { fireEvent, render, RenderResult, waitFor } from '@testing-library/react-native';
import {
  ValidationReviewList,
  ValidationReviewListProps,
} from '@components/organisms/ValidationReviewList';
import { RecipeDatabase } from '@utils/RecipeDatabase';
import { testTags } from '@test-data/tagsDataset';
import { testIngredients } from '@test-data/ingredientsDataset';

jest.mock('@components/molecules/ValidationReviewItem', () => ({
  ValidationReviewItem: require('@mocks/components/molecules/ValidationReviewItem-mock')
    .validationReviewItemMock,
}));

jest.mock('@components/dialogs/ItemDialog', () => ({
  ItemDialog: require('@mocks/components/dialogs/ItemDialog-mock').itemDialogMock,
}));

jest.mock('@components/dialogs/DatabasePickerDialog', () =>
  require('@mocks/components/dialogs/DatabasePickerDialog-mock')
);

jest.mock('@components/atomic/BottomActionButton', () => ({
  BottomActionButton: require('@mocks/components/atomic/BottomActionButton-mock')
    .bottomActionButtonMock,
}));

const rawTag = { id: 1, name: 'Italian' };
const rawTagWithSimilar = { id: 99, name: 'Italians' };
const rawIngredient = { name: 'Tomato', unit: 'g', quantity: '100' };
const rawIngredientWithSimilar = { name: 'Spaghettis', unit: 'kg', quantity: '2' };

const testID = 'TestReview';

const baseProps = {
  testID,
  rawTags: [rawTag],
  rawIngredients: [rawIngredient],
  onImport: jest.fn(),
  recipeCount: 5,
};

async function renderValidationReviewList(props: ValidationReviewListProps) {
  return render(<ValidationReviewList {...props} />);
}

async function addNewThroughDialog(getByTestId: RenderResult['getByTestId'], itemPath: string) {
  await fireEvent.press(getByTestId(`${testID}::${itemPath}::onAddNew`));
  await fireEvent.press(getByTestId(`${testID}::AddNewDialog::Item::OnConfirm`));
}

describe('ValidationReviewList', () => {
  const database = RecipeDatabase.getInstance();

  beforeEach(async () => {
    await database.init();
    await database.addMultipleIngredients(testIngredients);
    await database.addMultipleTags(testTags);
  });

  afterEach(async () => {
    await database.closeAndReset();
  });

  describe('list header', () => {
    test('renders review subtitle', async () => {
      const { getByTestId } = await renderValidationReviewList(baseProps);

      expect(getByTestId(`${testID}::ListHeader`)).toBeTruthy();
    });
  });

  describe('section headers', () => {
    test('renders tag section header when tags exist', async () => {
      const { getAllByTestId } = await renderValidationReviewList(baseProps);

      expect(getAllByTestId(`${testID}::TagSectionHeader`).length).toBeGreaterThanOrEqual(1);
    });

    test('renders ingredient section header when ingredients exist', async () => {
      const { getAllByTestId } = await renderValidationReviewList(baseProps);

      expect(getAllByTestId(`${testID}::IngredientSectionHeader`).length).toBeGreaterThanOrEqual(1);
    });

    test('does not render tag section when no tags', async () => {
      const { queryAllByTestId } = await renderValidationReviewList({ ...baseProps, rawTags: [] });

      expect(queryAllByTestId(`${testID}::TagSectionHeader`)).toHaveLength(0);
    });

    test('does not render ingredient section when no ingredients', async () => {
      const { queryAllByTestId } = await renderValidationReviewList({
        ...baseProps,
        rawIngredients: [],
      });

      expect(queryAllByTestId(`${testID}::IngredientSectionHeader`)).toHaveLength(0);
    });
  });

  describe('import button', () => {
    test('is disabled when items are pending', async () => {
      const { getByTestId } = await renderValidationReviewList(baseProps);

      expect(getByTestId(`${testID}::BottomActionButton::Disabled`).props.children).toBe('true');
    });

    test('is enabled after all items are skipped', async () => {
      const { getByTestId } = await renderValidationReviewList({
        ...baseProps,
        rawIngredients: [],
      });

      await fireEvent.press(getByTestId(`${testID}::Tag::Italian::onSkip`));

      expect(getByTestId(`${testID}::BottomActionButton::Disabled`).props.children).toBe('false');
    });

    test('calls onImport with resolution mappings when pressed', async () => {
      const onImport = jest.fn();
      const { getByTestId } = await renderValidationReviewList({
        ...baseProps,
        rawIngredients: [],
        onImport,
      });

      await fireEvent.press(getByTestId(`${testID}::Tag::Italian::onSkip`));
      await fireEvent.press(getByTestId(`${testID}::BottomActionButton::onPress`));

      expect(onImport).toHaveBeenCalledWith(
        expect.objectContaining({
          tagMappings: expect.any(Map),
          ingredientMappings: expect.any(Map),
        })
      );
    });
  });

  describe('items rendering', () => {
    test('renders tag items', async () => {
      const { getByTestId } = await renderValidationReviewList({
        ...baseProps,
        rawTags: [
          { id: 1, name: 'Italian' },
          { id: 2, name: 'Quick' },
        ],
        rawIngredients: [],
      });

      expect(getByTestId(`${testID}::Tag::Italian`)).toBeTruthy();
      expect(getByTestId(`${testID}::Tag::Quick`)).toBeTruthy();
    });

    test('renders ingredient items', async () => {
      const { getByTestId } = await renderValidationReviewList({ ...baseProps, rawTags: [] });

      expect(getByTestId(`${testID}::Ingredient::Tomato`)).toBeTruthy();
    });

    test('items start in pending status', async () => {
      const { getByTestId } = await renderValidationReviewList({
        ...baseProps,
        rawIngredients: [],
      });

      expect(getByTestId(`${testID}::Tag::Italian::Status`).props.children).toBe('pending');
    });
  });

  describe('item actions', () => {
    test('skipping a tag changes its status to skipped', async () => {
      const { getByTestId } = await renderValidationReviewList({
        ...baseProps,
        rawIngredients: [],
      });

      await fireEvent.press(getByTestId(`${testID}::Tag::Italian::onSkip`));

      expect(getByTestId(`${testID}::Tag::Italian::Status`).props.children).toBe('skipped');
    });

    test('skipping an ingredient changes its status to skipped', async () => {
      const { getByTestId } = await renderValidationReviewList({ ...baseProps, rawTags: [] });

      await fireEvent.press(getByTestId(`${testID}::Ingredient::Tomato::onSkip`));

      expect(getByTestId(`${testID}::Ingredient::Tomato::Status`).props.children).toBe('skipped');
    });

    test('undoing a skipped tag resets it to pending', async () => {
      const { getByTestId } = await renderValidationReviewList({
        ...baseProps,
        rawIngredients: [],
      });

      await fireEvent.press(getByTestId(`${testID}::Tag::Italian::onSkip`));
      await fireEvent.press(getByTestId(`${testID}::Tag::Italian::onUndo`));

      expect(getByTestId(`${testID}::Tag::Italian::Status`).props.children).toBe('pending');
    });

    test('using a suggestion resolves the tag', async () => {
      const { getByTestId } = await renderValidationReviewList({
        ...baseProps,
        rawTags: [rawTagWithSimilar],
        rawIngredients: [],
      });

      await fireEvent.press(getByTestId(`${testID}::Tag::Italians::onUseSuggested`));

      expect(getByTestId(`${testID}::Tag::Italians::Status`).props.children).toBe('resolved');
    });

    test('using a suggestion resolves the ingredient', async () => {
      const { getByTestId } = await renderValidationReviewList({
        ...baseProps,
        rawTags: [],
        rawIngredients: [rawIngredientWithSimilar],
      });

      await fireEvent.press(getByTestId(`${testID}::Ingredient::Spaghettis::onUseSuggested`));

      expect(getByTestId(`${testID}::Ingredient::Spaghettis::Status`).props.children).toBe(
        'resolved'
      );
    });
  });

  describe('ItemDialog integration (add new)', () => {
    test('does not render ItemDialog initially', async () => {
      const { queryByTestId } = await renderValidationReviewList(baseProps);

      expect(queryByTestId(`${testID}::AddNewDialog::IsVisible`)).toBeNull();
    });

    test('opens ItemDialog when AddNew is pressed for a tag', async () => {
      const { getByTestId } = await renderValidationReviewList({
        ...baseProps,
        rawIngredients: [],
      });

      await fireEvent.press(getByTestId(`${testID}::Tag::Italian::onAddNew`));

      expect(getByTestId(`${testID}::AddNewDialog::Item::Type`).props.children).toBe('Tag');
    });

    test('opens ItemDialog when AddNew is pressed for an ingredient', async () => {
      const { getByTestId } = await renderValidationReviewList({ ...baseProps, rawTags: [] });

      await fireEvent.press(getByTestId(`${testID}::Ingredient::Tomato::onAddNew`));

      expect(getByTestId(`${testID}::AddNewDialog::Item::Type`).props.children).toBe('Ingredient');
    });

    test('resolves tag via add-new when ItemDialog confirms', async () => {
      const { getByTestId } = await renderValidationReviewList({
        ...baseProps,
        rawIngredients: [],
      });

      await addNewThroughDialog(getByTestId, 'Tag::Italian');

      await waitFor(() => {
        expect(getByTestId(`${testID}::Tag::Italian::Status`).props.children).toBe('resolved');
      });
    });

    test('closes ItemDialog when onClose is called', async () => {
      const { getByTestId, queryByTestId } = await renderValidationReviewList({
        ...baseProps,
        rawIngredients: [],
      });

      await fireEvent.press(getByTestId(`${testID}::Tag::Italian::onAddNew`));
      await fireEvent.press(getByTestId(`${testID}::AddNewDialog::OnClose`));

      expect(queryByTestId(`${testID}::AddNewDialog::Item::Type`)).toBeNull();
    });
  });

  describe('add-new does not write to the DB', () => {
    test('adding a new ingredient keeps the database unchanged', async () => {
      const ingredientsBefore = [...database.get_ingredients()];
      const { getByTestId } = await renderValidationReviewList({ ...baseProps, rawTags: [] });

      await addNewThroughDialog(getByTestId, 'Ingredient::Tomato');

      expect(getByTestId(`${testID}::Ingredient::Tomato::Status`).props.children).toBe('resolved');
      expect(database.get_ingredients()).toEqual(ingredientsBefore);
    });

    test('adding a new tag keeps the database unchanged', async () => {
      const tagsBefore = [...database.get_tags()];
      const { getByTestId } = await renderValidationReviewList({
        ...baseProps,
        rawIngredients: [],
      });

      await addNewThroughDialog(getByTestId, 'Tag::Italian');

      expect(getByTestId(`${testID}::Tag::Italian::Status`).props.children).toBe('resolved');
      expect(database.get_tags()).toEqual(tagsBefore);
    });

    test('undoing an added tag keeps the database unchanged', async () => {
      const tagsBefore = [...database.get_tags()];
      const { getByTestId } = await renderValidationReviewList({
        ...baseProps,
        rawIngredients: [],
      });

      await addNewThroughDialog(getByTestId, 'Tag::Italian');
      await fireEvent.press(getByTestId(`${testID}::Tag::Italian::onUndo`));

      expect(getByTestId(`${testID}::Tag::Italian::Status`).props.children).toBe('pending');
      expect(database.get_tags()).toEqual(tagsBefore);
    });

    test('re-adding the same tag after undo resolves it again', async () => {
      const onImport = jest.fn();
      const { getByTestId } = await renderValidationReviewList({
        ...baseProps,
        rawIngredients: [],
        onImport,
      });

      await addNewThroughDialog(getByTestId, 'Tag::Italian');
      await fireEvent.press(getByTestId(`${testID}::Tag::Italian::onUndo`));
      await addNewThroughDialog(getByTestId, 'Tag::Italian');
      await fireEvent.press(getByTestId(`${testID}::BottomActionButton::onPress`));

      expect(getByTestId(`${testID}::Tag::Italian::Status`).props.children).toBe('resolved');
      expect(database.get_tags().filter(tag => tag.name === 'New Value')).toEqual([]);
      const { tagMappings } = onImport.mock.calls[0][0];
      expect([...tagMappings.entries()]).toEqual([['italian', { name: 'New Value' }]]);
    });

    test('re-adding the same ingredient after undo imports a single id-less draft', async () => {
      const onImport = jest.fn();
      const ingredientsBefore = [...database.get_ingredients()];
      const { getByTestId } = await renderValidationReviewList({
        ...baseProps,
        rawTags: [],
        onImport,
      });

      await addNewThroughDialog(getByTestId, 'Ingredient::Tomato');
      await fireEvent.press(getByTestId(`${testID}::Ingredient::Tomato::onUndo`));
      await addNewThroughDialog(getByTestId, 'Ingredient::Tomato');
      await fireEvent.press(getByTestId(`${testID}::BottomActionButton::onPress`));

      expect(getByTestId(`${testID}::Ingredient::Tomato::Status`).props.children).toBe('resolved');
      expect(database.get_ingredients()).toEqual(ingredientsBefore);
      const { ingredientMappings } = onImport.mock.calls[0][0];
      expect([...ingredientMappings.keys()]).toEqual(['tomato']);
      expect(ingredientMappings.get('tomato').id).toBeUndefined();
      expect(ingredientMappings.get('tomato').name).toBe('New Value');
    });

    test('a card using a draft appended as suggestion maps to the same id-less draft', async () => {
      const onImport = jest.fn();
      const { getByTestId } = await renderValidationReviewList({
        ...baseProps,
        rawTags: [{ name: 'Italian' }, { name: 'New Valu' }],
        rawIngredients: [],
        onImport,
      });

      await addNewThroughDialog(getByTestId, 'Tag::Italian');
      expect(getByTestId(`${testID}::Tag::New Valu::SuggestedMatch`).props.children).toBe(
        'New Value'
      );
      await fireEvent.press(getByTestId(`${testID}::Tag::New Valu::onUseSuggested`));
      await fireEvent.press(getByTestId(`${testID}::BottomActionButton::onPress`));

      const { tagMappings } = onImport.mock.calls[0][0];
      expect(tagMappings.get('italian')).toEqual({ name: 'New Value' });
      expect(tagMappings.get('new valu')).toEqual({ name: 'New Value' });
    });

    test('unmounting after adding drafts without importing keeps the database unchanged', async () => {
      const tagsBefore = [...database.get_tags()];
      const ingredientsBefore = [...database.get_ingredients()];
      const { getByTestId, unmount } = await renderValidationReviewList(baseProps);

      await addNewThroughDialog(getByTestId, 'Tag::Italian');
      await addNewThroughDialog(getByTestId, 'Ingredient::Tomato');
      await unmount();

      expect(database.get_tags()).toEqual(tagsBefore);
      expect(database.get_ingredients()).toEqual(ingredientsBefore);
    });

    test('import button follows add, undo and re-add of the only pending item', async () => {
      const { getByTestId } = await renderValidationReviewList({
        ...baseProps,
        rawIngredients: [],
      });
      const importDisabledText = () =>
        getByTestId(`${testID}::BottomActionButton::Disabled`).props.children;

      expect(importDisabledText()).toBe('true');
      await addNewThroughDialog(getByTestId, 'Tag::Italian');
      expect(importDisabledText()).toBe('false');
      await fireEvent.press(getByTestId(`${testID}::Tag::Italian::onUndo`));
      expect(importDisabledText()).toBe('true');
      await addNewThroughDialog(getByTestId, 'Tag::Italian');
      expect(importDisabledText()).toBe('false');
    });

    test('passes id-less drafts to onImport', async () => {
      const onImport = jest.fn();
      const { getByTestId } = await renderValidationReviewList({ ...baseProps, onImport });

      await addNewThroughDialog(getByTestId, 'Tag::Italian');
      await addNewThroughDialog(getByTestId, 'Ingredient::Tomato');
      await fireEvent.press(getByTestId(`${testID}::BottomActionButton::onPress`));

      const { tagMappings, ingredientMappings } = onImport.mock.calls[0][0];
      expect(tagMappings.get('italian')).toEqual({ name: 'New Value' });
      expect(ingredientMappings.get('tomato').id).toBeUndefined();
      expect(ingredientMappings.get('tomato').name).toBe('New Value');
    });
  });

  describe('DatabasePickerDialog integration (pick)', () => {
    test('does not render PickDialog initially', async () => {
      const { queryByTestId } = await renderValidationReviewList(baseProps);

      expect(queryByTestId(`${testID}::PickDialog::DatabasePickerDialog::Mock`)).toBeNull();
    });

    test('opens PickDialog for tags when Pick is pressed', async () => {
      const { getByTestId } = await renderValidationReviewList({
        ...baseProps,
        rawIngredients: [],
      });

      await fireEvent.press(getByTestId(`${testID}::Tag::Italian::onPickFromDatabase`));

      expect(getByTestId(`${testID}::PickDialog::DatabasePickerDialog::Mock`)).toBeTruthy();
    });

    test('PickDialog title includes the item name', async () => {
      const { getByTestId } = await renderValidationReviewList({
        ...baseProps,
        rawIngredients: [],
      });

      await fireEvent.press(getByTestId(`${testID}::Tag::Italian::onPickFromDatabase`));

      expect(
        getByTestId(`${testID}::PickDialog::DatabasePickerDialog::Mock::title`).props.children
      ).toContain('Italian');
    });

    test('opens PickDialog for ingredients when Pick is pressed', async () => {
      const { getByTestId } = await renderValidationReviewList({ ...baseProps, rawTags: [] });

      await fireEvent.press(getByTestId(`${testID}::Ingredient::Tomato::onPickFromDatabase`));

      expect(getByTestId(`${testID}::PickDialog::DatabasePickerDialog::Mock`)).toBeTruthy();
    });

    test('picking a tag resolves the item and closes the dialog', async () => {
      const { getByTestId, queryByTestId } = await renderValidationReviewList({
        ...baseProps,
        rawIngredients: [],
      });

      await fireEvent.press(getByTestId(`${testID}::Tag::Italian::onPickFromDatabase`));

      const pickTagButton = await waitFor(() =>
        getByTestId(`${testID}::PickDialog::DatabasePickerDialog::Mock::item::Italian`)
      );
      await fireEvent.press(pickTagButton);

      expect(getByTestId(`${testID}::Tag::Italian::Status`).props.children).toBe('resolved');
      expect(queryByTestId(`${testID}::PickDialog::DatabasePickerDialog::Mock`)).toBeNull();
    });

    test('picking an ingredient resolves the item and closes the dialog', async () => {
      const { getByTestId, queryByTestId } = await renderValidationReviewList({
        ...baseProps,
        rawTags: [],
      });

      await fireEvent.press(getByTestId(`${testID}::Ingredient::Tomato::onPickFromDatabase`));

      const pickIngButton = await waitFor(() =>
        getByTestId(`${testID}::PickDialog::DatabasePickerDialog::Mock::item::Tomato Sauce`)
      );
      await fireEvent.press(pickIngButton);

      expect(getByTestId(`${testID}::Ingredient::Tomato::Status`).props.children).toBe('resolved');
      expect(queryByTestId(`${testID}::PickDialog::DatabasePickerDialog::Mock`)).toBeNull();
    });

    test('closes PickDialog when dismissed', async () => {
      const { getByTestId, queryByTestId } = await renderValidationReviewList({
        ...baseProps,
        rawIngredients: [],
      });

      await fireEvent.press(getByTestId(`${testID}::Tag::Italian::onPickFromDatabase`));
      await fireEvent.press(
        getByTestId(`${testID}::PickDialog::DatabasePickerDialog::Mock::onDismiss`)
      );

      expect(queryByTestId(`${testID}::PickDialog::DatabasePickerDialog::Mock`)).toBeNull();
    });
  });
});
