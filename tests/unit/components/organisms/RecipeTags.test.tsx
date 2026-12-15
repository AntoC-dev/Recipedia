import { fireEvent, waitFor } from '@testing-library/react-native';
import {
  IMAGE_MODAL_TARGET_TEST_ID,
  renderWithRecipeDialogs,
} from '@mocks/context/RecipeDialogsHarness';
import { RecipeTags, RecipeTagProps } from '@components/organisms/RecipeTags';
import React from 'react';
import { testTags } from '@test-data/tagsDataset';
import { testIngredients } from '@test-data/ingredientsDataset';
import { testRecipes } from '@test-data/recipesDataset';
import { RecipeDatabase } from '@utils/RecipeDatabase';
import { recipeColumnsNames } from '@customTypes/DatabaseElementTypes';
import { setMockDragEndIndices } from '@mocks/deps/react-native-sortables-mock';
import { padding } from '@styles/spacing';

jest.mock('@components/atomic/RoundButton', () => ({
  RoundButton: require('@mocks/components/atomic/RoundButton-mock').roundButtonMock,
}));
jest.mock('@components/molecules/TextInputWithDropDown', () => ({
  TextInputWithDropDown: require('@mocks/components/molecules/TextInputWithDropDown-mock.tsx')
    .TextInputWithDropDownMock,
}));
jest.mock('@components/molecules/HorizontalList', () => ({
  HorizontalList: require('@mocks/components/molecules/HorizontalList-mock').horizontalListMock,
}));
jest.mock('@expo/vector-icons', () => require('@mocks/deps/expo-vector-icons-mock'));

describe('RecipeTags Component', () => {
  const sampleTags = testTags.map(tag => tag.name).sort();

  const renderRecipeTags = async (props: RecipeTagProps) => {
    const result = await renderWithRecipeDialogs(<RecipeTags {...props} />);

    const readyTestID =
      props.type === 'readOnly' ? 'RecipeTags::PropType' : 'RecipeTags::HeaderText';
    await waitFor(() => {
      expect(result.getByTestId(readyTestID)).toBeTruthy();
    });
    return result;
  };

  const chipTestID = (index: number) => `RecipeTags::${index}::Chip`;
  const expectChipsInOrder = (
    getByTestId: Awaited<ReturnType<typeof renderRecipeTags>>['getByTestId'],
    tags: string[]
  ) => {
    tags.forEach((tag, index) => {
      expect(getByTestId(`${chipTestID(index)}::Children`)).toHaveTextContent(tag);
      expect(getByTestId(`${chipTestID(index)}::CloseIcon`)).toHaveTextContent('close');
    });
  };

  describe('readOnly mode', () => {
    it('renders a HorizontalList showing the provided tags', async () => {
      const { getByTestId } = await renderRecipeTags({
        type: 'readOnly',
        tagsList: sampleTags,
      });

      expect(getByTestId('RecipeTags::PropType').props.children).toEqual('Tag');
      expect(getByTestId('RecipeTags::ItemCount').props.children).toEqual(
        sampleTags.length.toString()
      );

      sampleTags.forEach((tag, index) => {
        expect(getByTestId(`RecipeTags::Item::${index}::Uri`).props.children).toEqual(tag);
      });
      expect(getByTestId('HorizontalList::OnPress')).toBeTruthy();
    });

    it('renders no sortable list nor editable chip', async () => {
      const { queryByTestId } = await renderRecipeTags({
        type: 'readOnly',
        tagsList: sampleTags,
      });

      expect(queryByTestId(chipTestID(0))).toBeNull();
      expect(queryByTestId('Sortable::Flex')).toBeNull();
      expect(queryByTestId('RecipeTags::HeaderText')).toBeNull();
    });
  });

  describe('addOrEdit mode', () => {
    const randomTags = `${sampleTags[6]}, ${sampleTags[1]}, ${sampleTags[11]}`;
    const addNewTagMock = jest.fn();
    const removeTagMock = jest.fn();
    const moveTagMock = jest.fn();

    const defaultProps: RecipeTagProps & { type: 'addOrEdit' } = {
      type: 'addOrEdit',
      tagsList: new Array<string>(
        sampleTags[sampleTags.length - 1]!,
        sampleTags[sampleTags.length - 2]!,
        sampleTags[sampleTags.length - 3]!
      ),
      randomTags: randomTags,
      addNewTag: addNewTagMock,
      removeTag: removeTagMock,
      moveTag: moveTagMock,
    };
    const [, , lastTag] = defaultProps.tagsList as [string, string, string];

    const dbInstance = RecipeDatabase.getInstance();
    beforeEach(async () => {
      jest.clearAllMocks();
      jest.clearAllMocks();

      await dbInstance.init();
      await dbInstance.addMultipleIngredients(testIngredients);
      await dbInstance.addMultipleTags(testTags);
      await dbInstance.addMultipleRecipes(testRecipes);
    });
    afterEach(async () => {
      await dbInstance.closeAndReset();
    });
    describe('edit mode', () => {
      it('keeps the plus new-tag button when the tags list is empty', async () => {
        const { getByTestId } = await renderRecipeTags({ ...defaultProps, tagsList: [] });

        expect(getByTestId('RecipeTags::RoundButton::Icon').props.children).toEqual('plus');
        expect(getByTestId('RecipeTags::RoundButton::Label').props.children).toEqual(
          'recipe.roundButton.newTag'
        );
      });

      it('renders header and description texts with the add button', async () => {
        const { getByTestId, queryByTestId } = await renderRecipeTags(defaultProps);

        expect(queryByTestId('RecipeTags::OpenModal::RoundButton::OnPressFunction')).toBeNull();
        expect(getByTestId('RecipeTags::HeaderText')).toHaveTextContent('filters.tags');
        expect(getByTestId('RecipeTags::HeaderText').props.variant).toBe('titleMedium');

        expect(getByTestId('RecipeTags::ElementText').props.children).toContain(randomTags);

        expectChipsInOrder(getByTestId, defaultProps.tagsList);
        expect(queryByTestId(chipTestID(defaultProps.tagsList.length))).toBeNull();
        expect(queryByTestId('RecipeTags::PropType')).toBeNull();

        expect(getByTestId('RecipeTags::RoundButton::Icon').props.children).toEqual('plus');
        expect(getByTestId('RecipeTags::RoundButton::OnPressFunction')).toBeTruthy();
      });

      describe('tag chip reordering and removal', () => {
        it('renders the chips inside a wrapping sortable flex with gaps, opaque inactive chips and default enter and exit animations', async () => {
          const { getByTestId } = await renderRecipeTags(defaultProps);

          expect(JSON.parse(getByTestId('Sortable::Props').props.children)).toEqual({
            flexDirection: 'row',
            flexWrap: 'wrap',
            columnGap: padding.medium,
            rowGap: padding.medium,
            inactiveItemOpacity: 1,
          });
        });

        it.each([
          [0, 2],
          [2, 0],
          [1, 2],
        ])('moves the dragged tag from index %i to index %i on drag end', async (from, to) => {
          setMockDragEndIndices(from, to);
          const { getByTestId } = await renderRecipeTags(defaultProps);

          await fireEvent.press(getByTestId('Sortable::DragEnd'));

          expect(moveTagMock).toHaveBeenCalledTimes(1);
          expect(moveTagMock).toHaveBeenCalledWith(from, to);
          expect(removeTagMock).not.toHaveBeenCalled();
        });

        it('ignores a drag that ends at its starting index', async () => {
          setMockDragEndIndices(1, 1);
          const { getByTestId } = await renderRecipeTags(defaultProps);

          await fireEvent.press(getByTestId('Sortable::DragEnd'));

          expect(moveTagMock).not.toHaveBeenCalled();
          expect(removeTagMock).not.toHaveBeenCalled();
        });

        it('removes the tag when its close icon is pressed', async () => {
          const { getByTestId } = await renderRecipeTags(defaultProps);

          await fireEvent.press(getByTestId(`${chipTestID(2)}::OnClose`));

          expect(removeTagMock).toHaveBeenCalledTimes(1);
          expect(removeTagMock).toHaveBeenCalledWith(lastTag);
          expect(moveTagMock).not.toHaveBeenCalled();
        });
      });

      it('does not show a new tag input initially', async () => {
        const { queryByTestId, getByTestId } = await renderRecipeTags(defaultProps);

        await waitFor(() => {
          expect(getByTestId('RecipeTags::HeaderText')).toBeTruthy();
        });
        expect(queryByTestId('RecipeTags::List::1')).toBeNull();
      });

      it('adds a new tag input field when the RoundButton is pressed', async () => {
        const { getByTestId } = await renderRecipeTags(defaultProps);

        await fireEvent.press(getByTestId('RecipeTags::RoundButton::OnPressFunction'));

        await waitFor(() =>
          expect(
            getByTestId('RecipeTags::List::0::TextInputWithDropdown::ReferenceTextArray')
          ).toBeTruthy()
        );
        expect(
          getByTestId('RecipeTags::List::0::TextInputWithDropdown::ReferenceTextArray').props
            .children
        ).toEqual(JSON.stringify(sampleTags.filter(name => !defaultProps.tagsList.includes(name))));
        expect(
          getByTestId('RecipeTags::List::0::TextInputWithDropdown::Value').props.children
        ).toBeUndefined();
        expect(
          getByTestId('RecipeTags::List::0::TextInputWithDropdown::Label').props.children
        ).toBeUndefined();
        expect(getByTestId('RecipeTags::List::0::TextInputWithDropdown::OnValidate')).toBeTruthy();
      });

      it('ignores a blank validation and keeps the new tag input open', async () => {
        const { getByTestId } = await renderRecipeTags(defaultProps);

        await fireEvent.press(getByTestId('RecipeTags::RoundButton::OnPressFunction'));
        await waitFor(() =>
          expect(
            getByTestId('RecipeTags::List::0::TextInputWithDropdown::OnValidateBlank')
          ).toBeTruthy()
        );

        await fireEvent.press(
          getByTestId('RecipeTags::List::0::TextInputWithDropdown::OnValidateBlank')
        );

        expect(addNewTagMock).not.toHaveBeenCalled();
        expect(getByTestId('RecipeTags::List::0::TextInputWithDropdown::OnValidate')).toBeTruthy();
      });

      it('calls addNewTag exactly once and preserves second input when first is validated', async () => {
        const { getByTestId } = await renderRecipeTags(defaultProps);

        await fireEvent.press(getByTestId('RecipeTags::RoundButton::OnPressFunction'));
        await fireEvent.press(getByTestId('RecipeTags::RoundButton::OnPressFunction'));

        await waitFor(() =>
          expect(getByTestId('RecipeTags::List::0::TextInputWithDropdown::OnValidate')).toBeTruthy()
        );
        await waitFor(() =>
          expect(getByTestId('RecipeTags::List::1::TextInputWithDropdown::OnValidate')).toBeTruthy()
        );

        await fireEvent.press(
          getByTestId('RecipeTags::List::0::TextInputWithDropdown::OnValidate')
        );

        expect(addNewTagMock).toHaveBeenCalledTimes(1);
        expect(addNewTagMock).toHaveBeenCalledWith('Test string');
        expect(getByTestId('RecipeTags::List::1::TextInputWithDropdown::OnValidate')).toBeTruthy();
      });

      it('calls addNewTag callback when a new tag is validated and removes the input', async () => {
        const { getByTestId, queryByTestId } = await renderRecipeTags(defaultProps);

        await fireEvent.press(getByTestId('RecipeTags::RoundButton::OnPressFunction'));
        await fireEvent.press(getByTestId('RecipeTags::RoundButton::OnPressFunction'));

        await waitFor(() =>
          expect(
            getByTestId('RecipeTags::List::0::TextInputWithDropdown::ReferenceTextArray')
          ).toBeTruthy()
        );
        await waitFor(() =>
          expect(
            getByTestId('RecipeTags::List::1::TextInputWithDropdown::ReferenceTextArray')
          ).toBeTruthy()
        );

        for (let i = 0; i < 2; i++) {
          expect(
            getByTestId('RecipeTags::List::' + i + '::TextInputWithDropdown::ReferenceTextArray')
              .props.children
          ).toEqual(
            JSON.stringify(sampleTags.filter(name => !defaultProps.tagsList.includes(name)))
          );
          expect(
            getByTestId('RecipeTags::List::' + i + '::TextInputWithDropdown::Value').props.children
          ).toBeUndefined();
          expect(
            getByTestId('RecipeTags::List::' + i + '::TextInputWithDropdown::Label').props.children
          ).toBeUndefined();
          expect(
            getByTestId('RecipeTags::List::' + i + '::TextInputWithDropdown::OnValidate')
          ).toBeTruthy();
        }

        await fireEvent.press(
          getByTestId('RecipeTags::List::0::TextInputWithDropdown::OnValidate')
        );

        expect(addNewTagMock).toHaveBeenCalledWith('Test string');

        expect(
          queryByTestId('RecipeTags::List::0::TextInputWithDropdown::ReferenceTextArray')
        ).toBeNull();
        expect(queryByTestId('RecipeTags::List::0::TextInputWithDropdown::Value')).toBeNull();
        expect(queryByTestId('RecipeTags::List::0::TextInputWithDropdown::Label')).toBeNull();
        expect(queryByTestId('RecipeTags::List::0::TextInputWithDropdown::OnValidate')).toBeNull();

        expect(
          getByTestId('RecipeTags::List::1::TextInputWithDropdown::ReferenceTextArray').props
            .children
        ).toEqual(JSON.stringify(sampleTags.filter(name => !defaultProps.tagsList.includes(name))));
        expect(
          getByTestId('RecipeTags::List::1::TextInputWithDropdown::Value').props.children
        ).toBeUndefined();
        expect(
          getByTestId('RecipeTags::List::1::TextInputWithDropdown::Label').props.children
        ).toBeUndefined();
        expect(getByTestId('RecipeTags::List::1::TextInputWithDropdown::OnValidate')).toBeTruthy();
      });
    });
    describe('OCR mode', () => {
      it('renders header and description texts with the add and scan buttons', async () => {
        const { getByTestId } = await renderRecipeTags({ ...defaultProps, withScan: true });

        expect(getByTestId('RecipeTags::ElementText').props.children).toContain(randomTags);

        expectChipsInOrder(getByTestId, defaultProps.tagsList);

        expect(getByTestId('RecipeTags::RoundButton::Icon').props.children).toEqual('plus');
        expect(getByTestId('RecipeTags::RoundButton::OnPressFunction')).toBeTruthy();

        expect(getByTestId('RecipeTags::OpenModal::RoundButton::Icon').props.children).toEqual(
          'line-scan'
        );
        expect(getByTestId('RecipeTags::OpenModal::RoundButton::OnPressFunction')).toBeTruthy();
        expect(getByTestId('RecipeTags::OpenModal::RoundButton::Label').props.children).toEqual(
          'recipe.roundButton.scan'
        );
        expect(getByTestId('RecipeTags::RoundButton::Label').props.children).toEqual(
          'recipe.roundButton.newTag'
        );
      });

      it('renders a pencil add-manually button when the tags list is empty', async () => {
        const { getByTestId } = await renderRecipeTags({
          ...defaultProps,
          tagsList: [],
          withScan: true,
        });

        expect(getByTestId('RecipeTags::RoundButton::Icon').props.children).toEqual('pencil');
        expect(getByTestId('RecipeTags::RoundButton::Label').props.children).toEqual(
          'recipe.roundButton.addManually'
        );
        expect(getByTestId('RecipeTags::OpenModal::RoundButton::OnPressFunction')).toBeTruthy();
      });

      it('switches back to the plus new-tag button once a manual tag input is open', async () => {
        const { getByTestId } = await renderRecipeTags({
          ...defaultProps,
          tagsList: [],
          withScan: true,
        });

        await fireEvent.press(getByTestId('RecipeTags::RoundButton::OnPressFunction'));

        expect(getByTestId('RecipeTags::RoundButton::Icon').props.children).toEqual('plus');
        expect(getByTestId('RecipeTags::RoundButton::Label').props.children).toEqual(
          'recipe.roundButton.newTag'
        );
      });

      it('opens the OCR modal for tags when the scan button is pressed', async () => {
        const { getByTestId } = await renderRecipeTags({ ...defaultProps, withScan: true });

        await fireEvent.press(getByTestId('RecipeTags::OpenModal::RoundButton::OnPressFunction'));

        expect(getByTestId(IMAGE_MODAL_TARGET_TEST_ID)).toHaveTextContent(recipeColumnsNames.tags);
      });
    });
  });
  describe('tag sorting', () => {
    it('provides available tags sorted alphabetically to TextInputWithDropDown', async () => {
      const dbInstance = RecipeDatabase.getInstance();
      await dbInstance.init();
      await dbInstance.addMultipleTags([
        { id: 100, name: 'Zebra' },
        { id: 101, name: 'Apple' },
        { id: 102, name: 'Mango' },
        { id: 103, name: 'Banana' },
      ]);

      const props: RecipeTagProps = {
        type: 'addOrEdit',
        tagsList: [],
        randomTags: '',
        addNewTag: jest.fn(),
        removeTag: jest.fn(),
        moveTag: jest.fn(),
      };

      const { getByTestId } = await renderRecipeTags(props);

      await fireEvent.press(getByTestId('RecipeTags::RoundButton::OnPressFunction'));

      await waitFor(() =>
        expect(
          getByTestId('RecipeTags::List::0::TextInputWithDropdown::ReferenceTextArray')
        ).toBeTruthy()
      );

      const referenceArray = JSON.parse(
        getByTestId('RecipeTags::List::0::TextInputWithDropdown::ReferenceTextArray').props.children
      );

      const sortedCopy = [...referenceArray].sort((a: string, b: string) => a.localeCompare(b));
      expect(referenceArray).toEqual(sortedCopy);

      expect(referenceArray.indexOf('Apple')).toBeLessThan(referenceArray.indexOf('Banana'));
      expect(referenceArray.indexOf('Banana')).toBeLessThan(referenceArray.indexOf('Mango'));
      expect(referenceArray.indexOf('Mango')).toBeLessThan(referenceArray.indexOf('Zebra'));

      await dbInstance.closeAndReset();
    });
  });
});
