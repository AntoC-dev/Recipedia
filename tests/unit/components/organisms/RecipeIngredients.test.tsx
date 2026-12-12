import { fireEvent, within } from '@testing-library/react-native';
import {
  IMAGE_MODAL_TARGET_TEST_ID,
  renderWithRecipeDialogs,
} from '@mocks/context/RecipeDialogsHarness';
import React from 'react';
import { Platform } from 'react-native';
import { ingredientTableElement, ingredientType } from '@customTypes/DatabaseElementTypes';
import {
  RecipeIngredients,
  IngredientRow,
  IngredientsAddEmpty,
  IngredientsOcrButtons,
  IngredientsTable,
} from '@components/organisms/RecipeIngredients';

jest.mock('@expo/vector-icons', () => require('@mocks/deps/expo-vector-icons-mock'));
jest.mock('@components/atomic/RoundButton', () => ({
  RoundButton: require('@mocks/components/atomic/RoundButton-mock').roundButtonMock,
}));
jest.mock('@components/atomic/NumericTextInput', () => ({
  NumericTextInput: require('@mocks/components/atomic/NumericTextInput-mock').numericTextInputMock,
}));
jest.mock('@components/molecules/TextInputWithDropDown', () => ({
  TextInputWithDropDown: require('@mocks/components/molecules/TextInputWithDropDown-mock')
    .TextInputWithDropDownMock,
}));

const originalOS = Platform.OS;
const setPlatform = (os: typeof Platform.OS) =>
  Object.defineProperty(Platform, 'OS', { value: os, configurable: true });

afterEach(() => setPlatform(originalOS));

const sampleIngredients: ingredientTableElement[] = [
  {
    id: 1,
    name: 'Flour',
    unit: 'g',
    quantity: '200',
    type: ingredientType.cereal,
    season: [],
  },
  {
    id: 2,
    name: 'Sugar',
    unit: 'g',
    quantity: '100',
    type: ingredientType.cereal,
    season: [],
    note: 'Brown',
  },
];

const TEST_ID = 'RecipeIngredients';

describe('RecipeIngredients (read-only)', () => {
  it('renders each row with quantity/unit + name + optional note', async () => {
    const { getByTestId, queryByTestId } = await renderWithRecipeDialogs(
      <RecipeIngredients testID={TEST_ID} ingredients={sampleIngredients} />
    );

    sampleIngredients.forEach((item, index) => {
      expect(getByTestId(`${TEST_ID}::${index}::Row`)).toBeTruthy();
      expect(getByTestId(`${TEST_ID}::${index}::QuantityAndUnit`)).toBeTruthy();
      expect(getByTestId(`${TEST_ID}::${index}::IngredientName`).props.children).toContain(
        item.name
      );
    });
    expect(getByTestId(`${TEST_ID}::1::Note`).props.children).toEqual(' (Brown)');
    expect(queryByTestId(`${TEST_ID}::0::Note`)).toBeNull();
  });

  it('renders nothing when the ingredient list is empty', async () => {
    const { queryByTestId } = await renderWithRecipeDialogs(
      <RecipeIngredients testID={TEST_ID} ingredients={[]} />
    );
    expect(queryByTestId(`${TEST_ID}::0::Row`)).toBeNull();
  });
});

describe('IngredientsTable', () => {
  const columnTitles = { column1: 'Quantity', column2: 'Unit', column3: 'Name' };

  it('renders prefix, column titles, children, and add button', async () => {
    const onAddIngredient = jest.fn();
    const { getByTestId, getByText } = await renderWithRecipeDialogs(
      <IngredientsTable
        testID={TEST_ID}
        prefixText='Ingredients'
        columnTitles={columnTitles}
        addIngredientButtonLabel='New ingredient'
        onAddIngredient={onAddIngredient}
      >
        {childMarker()}
      </IngredientsTable>
    );

    expect(getByTestId(`${TEST_ID}::PrefixText`).props.children).toEqual('Ingredients');
    expect(getByTestId(`${TEST_ID}::PrefixText`).props.variant).toBe('titleMedium');
    expect(getByTestId(`${TEST_ID}::AddButton::RoundButton::Label`).props.children).toEqual(
      'New ingredient'
    );
    expect(getByTestId(`${TEST_ID}::Header::Quantity`)).toBeTruthy();
    expect(getByText('child-marker')).toBeTruthy();
    await fireEvent.press(getByTestId(`${TEST_ID}::AddButton::RoundButton::OnPressFunction`));
    expect(onAddIngredient).toHaveBeenCalledTimes(1);
  });

  it('renders the scan buttons instead of the add button when withScan is set', async () => {
    setPlatform('android');
    const onAddIngredient = jest.fn();
    const { getByTestId } = await renderWithRecipeDialogs(
      <IngredientsTable
        testID={TEST_ID}
        addIngredientButtonLabel='New ingredient'
        prefixText='Ingredients'
        columnTitles={columnTitles}
        withScan
        onAddIngredient={onAddIngredient}
      >
        {null}
      </IngredientsTable>
    );

    expect(getByTestId(`${TEST_ID}::OpenModalNames::RoundButton::Label`)).toBeTruthy();
    expect(getByTestId(`${TEST_ID}::OpenModalQuantities::RoundButton::Label`)).toBeTruthy();
    expect(getByTestId(`${TEST_ID}::AddButton::RoundButton::Label`).props.children).toEqual(
      'New ingredient'
    );
    expect(getByTestId(`${TEST_ID}::AddButton::RoundButton::Icon`).props.children).toEqual('plus');
    await fireEvent.press(getByTestId(`${TEST_ID}::AddButton::RoundButton::OnPressFunction`));
    expect(onAddIngredient).toHaveBeenCalledTimes(1);
  });

  it('renders an error helper when error prop is set', async () => {
    const { getByTestId } = await renderWithRecipeDialogs(
      <IngredientsTable
        testID={TEST_ID}
        addIngredientButtonLabel='New ingredient'
        prefixText='Ingredients'
        columnTitles={columnTitles}
        error='boom'
      >
        {null}
      </IngredientsTable>
    );
    expect(getByTestId(`${TEST_ID}::Error`).props.children).toEqual('boom');
  });
});

describe('IngredientRow', () => {
  const baseIngredient: ingredientTableElement = {
    id: 1,
    name: 'Flour',
    unit: 'g',
    quantity: '200',
    type: ingredientType.cereal,
    season: [],
  };

  it('renders quantity and name inputs from the ingredient prop', async () => {
    const { getByTestId } = await renderWithRecipeDialogs(
      <IngredientRow
        testID={TEST_ID}
        index={0}
        ingredient={baseIngredient}
        availableIngredients={['Sugar', 'Butter']}
        onCommit={jest.fn()}
        onRemove={jest.fn()}
        onOpenNote={jest.fn()}
      />
    );

    expect(getByTestId(`${TEST_ID}::0::QuantityInput`)).toBeTruthy();
    expect(
      getByTestId(`${TEST_ID}::0::NameInput::TextInputWithDropdown::Value`).props.children
    ).toEqual('Flour');
  });

  it('commits a quantity change as a formatted ingredient string on blur', async () => {
    const onCommit = jest.fn();
    const { getByTestId } = await renderWithRecipeDialogs(
      <IngredientRow
        testID={TEST_ID}
        index={0}
        ingredient={baseIngredient}
        availableIngredients={[]}
        onCommit={onCommit}
        onRemove={jest.fn()}
        onOpenNote={jest.fn()}
      />
    );

    const qty = getByTestId(`${TEST_ID}::0::QuantityInput`);
    await fireEvent.changeText(qty, '300');
    await fireEvent(qty, 'blur');
    expect(onCommit).toHaveBeenCalledTimes(1);
    expect(onCommit.mock.calls[0][0]).toContain('Flour');
    expect(onCommit.mock.calls[0][0]).toContain('300');
  });

  it('commits a name change via TextInputWithDropDown.onValidate', async () => {
    const onCommit = jest.fn();
    const { getByTestId } = await renderWithRecipeDialogs(
      <IngredientRow
        testID={TEST_ID}
        index={0}
        ingredient={baseIngredient}
        availableIngredients={[]}
        onCommit={onCommit}
        onRemove={jest.fn()}
        onOpenNote={jest.fn()}
      />
    );

    await fireEvent.press(
      getByTestId(`${TEST_ID}::0::NameInput::TextInputWithDropdown::OnValidate`)
    );
    expect(onCommit).toHaveBeenCalled();
    const lastCall = onCommit.mock.calls[onCommit.mock.calls.length - 1][0];
    expect(lastCall).toContain('Test string');
  });

  function renderRow(overrides: Partial<React.ComponentProps<typeof IngredientRow>> = {}) {
    return renderWithRecipeDialogs(
      <IngredientRow
        testID={TEST_ID}
        index={0}
        ingredient={baseIngredient}
        availableIngredients={['Sugar', 'Butter']}
        onCommit={jest.fn()}
        onRemove={jest.fn()}
        onOpenNote={jest.fn()}
        {...overrides}
      />
    );
  }

  const nameInputMockId = `${TEST_ID}::0::NameInput::TextInputWithDropdown`;

  const rowTestId = `${TEST_ID}::0`;

  it('opens the note dialog from the note button', async () => {
    const onOpenNote = jest.fn();
    const { getByTestId } = await renderRow({ onOpenNote });

    await fireEvent.press(getByTestId(`${rowTestId}::NoteButton`));
    expect(onOpenNote).toHaveBeenCalledTimes(1);
  });

  it('renders the row actions menu closed', async () => {
    const { getByTestId } = await renderRow();

    expect(getByTestId(`${rowTestId}::ActionsMenu`).props.visible).toBe(false);
  });

  it.each([
    ['MoveUpItem', 'onMoveUp'],
    ['MoveDownItem', 'onMoveDown'],
    ['DeleteItem', 'onRemove'],
  ] as const)('wires %s of the actions menu to %s', async (itemId, handlerName) => {
    const handlers = { onMoveUp: jest.fn(), onMoveDown: jest.fn(), onRemove: jest.fn() };
    const { getByTestId } = await renderRow(handlers);

    await fireEvent.press(getByTestId(`${rowTestId}::ActionsButton`));
    await fireEvent.press(getByTestId(`${rowTestId}::${itemId}`));

    expect(handlers[handlerName]).toHaveBeenCalledTimes(1);
  });

  it('orders the row cells as name, quantity, unit, note then actions', async () => {
    const { getByTestId } = await renderRow();
    const expectedOrder = [
      `${nameInputMockId}::Value`,
      `${TEST_ID}::0::QuantityInput`,
      `${TEST_ID}::0::Unit`,
      `${TEST_ID}::0::NoteButton`,
      `${TEST_ID}::0::ActionsButton`,
    ];

    const renderedOrder = getByTestId(`${TEST_ID}::0::Row`)
      .queryAll(node => expectedOrder.includes(node.props.testID))
      .map(node => node.props.testID);

    expect(renderedOrder).toEqual(expectedOrder);
  });

  it('forwards available ingredients to the name input', async () => {
    const { getByTestId } = await renderRow();

    expect(getByTestId(`${nameInputMockId}::ReferenceTextArray`).props.children).toEqual(
      JSON.stringify(['Sugar', 'Butter'])
    );
  });

  it('renders no name dropdown until it opens', async () => {
    const { queryByTestId } = await renderRow();

    expect(queryByTestId(`${nameInputMockId}::Dropdown`)).toBeNull();
  });

  it('renders the name dropdown under the whole row', async () => {
    const { getByTestId } = await renderRow();

    await fireEvent.press(getByTestId(`${nameInputMockId}::ShowDropdown`));
    expect(getByTestId(`${nameInputMockId}::Dropdown`)).toBeTruthy();
    expect(
      within(getByTestId(`${TEST_ID}::0::Row`)).queryByTestId(`${nameInputMockId}::Dropdown`)
    ).toBeNull();
  });

  it('forwards a picked name to onSelectName then blurs', async () => {
    const onSelectName = jest.fn();
    const onBlur = jest.fn();
    const { getByTestId } = await renderRow({ onSelectName, onBlur });

    await fireEvent.press(getByTestId(`${nameInputMockId}::OnSelect`));

    expect(onSelectName).toHaveBeenCalledWith('Test string');
    expect(onBlur).toHaveBeenCalledTimes(1);
  });

  it('forwards focus and live name changes from the name input', async () => {
    const onFocus = jest.fn();
    const onLiveNameChange = jest.fn();
    const { getByTestId } = await renderRow({ onFocus, onLiveNameChange });

    await fireEvent.press(getByTestId(`${nameInputMockId}::OnFocus`));
    await fireEvent.press(getByTestId(`${nameInputMockId}::OnChangeText`));

    expect(onFocus).toHaveBeenCalledTimes(1);
    expect(onLiveNameChange).toHaveBeenCalledWith('Test string');
  });

  it('only blurs when the name input validates or selects a blank name', async () => {
    const onCommit = jest.fn();
    const onSelectName = jest.fn();
    const onBlur = jest.fn();
    const { getByTestId } = await renderRow({ onCommit, onSelectName, onBlur });

    await fireEvent.press(getByTestId(`${nameInputMockId}::OnValidateBlank`));
    await fireEvent.press(getByTestId(`${nameInputMockId}::OnSelectBlank`));

    expect(onCommit).not.toHaveBeenCalled();
    expect(onSelectName).not.toHaveBeenCalled();
    expect(onBlur).toHaveBeenCalledTimes(2);
  });

  it('renders the rowError helper when rowError is set', async () => {
    const { getByTestId } = await renderWithRecipeDialogs(
      <IngredientRow
        testID={TEST_ID}
        index={0}
        ingredient={baseIngredient}
        availableIngredients={[]}
        rowError='row broken'
        onCommit={jest.fn()}
        onRemove={jest.fn()}
        onOpenNote={jest.fn()}
      />
    );
    expect(getByTestId(`${TEST_ID}::0::Error`).props.children).toEqual('row broken');
  });
});

describe('IngredientsAddEmpty', () => {
  it('renders OCR + add buttons and opens the matching image modal targets', async () => {
    const onAddIngredient = jest.fn();
    const { getByTestId } = await renderWithRecipeDialogs(
      <IngredientsAddEmpty
        testID={TEST_ID}
        prefixText='Ingredients'
        addManuallyButtonLabel='Add manually'
        onAddIngredient={onAddIngredient}
      />
    );

    expect(getByTestId(`${TEST_ID}::OpenModalNames::RoundButton::Label`).props.children).toEqual(
      'recipe.roundButton.scanNames'
    );
    expect(getByTestId(`${TEST_ID}::AddButton::RoundButton::Icon`).props.children).toEqual(
      'pencil'
    );
    expect(getByTestId(`${TEST_ID}::AddButton::RoundButton::Label`).props.children).toEqual(
      'Add manually'
    );
    await fireEvent.press(getByTestId(`${TEST_ID}::OpenModalNames::RoundButton::OnPressFunction`));
    expect(getByTestId(IMAGE_MODAL_TARGET_TEST_ID)).toHaveTextContent('ingredientNames');
    await fireEvent.press(getByTestId(`${TEST_ID}::AddButton::RoundButton::OnPressFunction`));
    expect(onAddIngredient).toHaveBeenCalledTimes(1);
  });

  it('renders the prefix text and no quantities button', async () => {
    const { getByTestId, queryByTestId } = await renderWithRecipeDialogs(
      <IngredientsAddEmpty
        testID={TEST_ID}
        prefixText='Ingredients'
        addManuallyButtonLabel='Add manually'
        onAddIngredient={jest.fn()}
      />
    );

    expect(getByTestId(`${TEST_ID}::PrefixText`).props.children).toEqual('Ingredients');
    expect(queryByTestId(`${TEST_ID}::OpenModalQuantities::RoundButton::Label`)).toBeNull();
    expect(queryByTestId(`${TEST_ID}::Error`)).toBeNull();
  });

  it('renders the error when provided', async () => {
    const { getByTestId } = await renderWithRecipeDialogs(
      <IngredientsAddEmpty
        testID={TEST_ID}
        prefixText='Ingredients'
        addManuallyButtonLabel='Add manually'
        onAddIngredient={jest.fn()}
        error='Needs ingredients'
      />
    );

    expect(getByTestId(`${TEST_ID}::Error`).props.children).toEqual('Needs ingredients');
  });
});

describe('IngredientsOcrButtons', () => {
  it('renders scan-names, scan-quantities and add buttons and forwards callbacks', async () => {
    setPlatform('android');
    const onAddIngredient = jest.fn();
    const { getByTestId } = await renderWithRecipeDialogs(
      <IngredientsOcrButtons
        testID={TEST_ID}
        addButtonLabel='New ingredient'
        onAddIngredient={onAddIngredient}
        withQuantities
      />
    );

    expect(getByTestId(`${TEST_ID}::OpenModalNames::RoundButton::Label`).props.children).toEqual(
      'recipe.roundButton.scanNames'
    );
    expect(getByTestId(`${TEST_ID}::OpenModalNames::RoundButton::Icon`).props.children).toEqual(
      'line-scan'
    );
    expect(
      getByTestId(`${TEST_ID}::OpenModalQuantities::RoundButton::Label`).props.children
    ).toEqual('recipe.roundButton.scanQuantities');
    expect(getByTestId(`${TEST_ID}::AddButton::RoundButton::Label`).props.children).toEqual(
      'New ingredient'
    );
    expect(getByTestId(`${TEST_ID}::AddButton::RoundButton::Icon`).props.children).toEqual('plus');

    await fireEvent.press(getByTestId(`${TEST_ID}::OpenModalNames::RoundButton::OnPressFunction`));
    expect(getByTestId(IMAGE_MODAL_TARGET_TEST_ID)).toHaveTextContent('ingredientNames');
    await fireEvent.press(
      getByTestId(`${TEST_ID}::OpenModalQuantities::RoundButton::OnPressFunction`)
    );
    expect(getByTestId(IMAGE_MODAL_TARGET_TEST_ID)).toHaveTextContent('ingredientQuantities');
    await fireEvent.press(getByTestId(`${TEST_ID}::AddButton::RoundButton::OnPressFunction`));
    expect(onAddIngredient).toHaveBeenCalledTimes(1);
  });

  it('omits the quantities button on iOS but keeps scan-names and the plus add button', async () => {
    setPlatform('ios');
    const { queryByTestId, getByTestId } = await renderWithRecipeDialogs(
      <IngredientsOcrButtons
        testID={TEST_ID}
        addButtonLabel='New ingredient'
        onAddIngredient={jest.fn()}
        withQuantities
      />
    );

    expect(queryByTestId(`${TEST_ID}::OpenModalQuantities::RoundButton::Label`)).toBeNull();
    expect(getByTestId(`${TEST_ID}::OpenModalNames::RoundButton::Label`)).toBeTruthy();
    expect(getByTestId(`${TEST_ID}::AddButton::RoundButton::Icon`).props.children).toEqual('plus');
  });

  it('omits the quantities button and shows the pencil add button without withQuantities', async () => {
    setPlatform('android');
    const { queryByTestId, getByTestId } = await renderWithRecipeDialogs(
      <IngredientsOcrButtons
        testID={TEST_ID}
        addButtonLabel='Add manually'
        onAddIngredient={jest.fn()}
      />
    );

    expect(queryByTestId(`${TEST_ID}::OpenModalQuantities::RoundButton::Label`)).toBeNull();
    expect(getByTestId(`${TEST_ID}::OpenModalNames::RoundButton::Label`)).toBeTruthy();
    expect(getByTestId(`${TEST_ID}::AddButton::RoundButton::Label`).props.children).toEqual(
      'Add manually'
    );
    expect(getByTestId(`${TEST_ID}::AddButton::RoundButton::Icon`).props.children).toEqual(
      'pencil'
    );
  });
});

function childMarker() {
  const { Text } = require('react-native');
  return <Text>child-marker</Text>;
}
