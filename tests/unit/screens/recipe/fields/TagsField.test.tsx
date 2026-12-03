import React from 'react';
import { fireEvent } from '@testing-library/react-native';

import { recipeStateType } from '@customTypes/ScreenTypes';
import { RecipeTagsField } from '@screens/recipe/fields/TagsField';

import { Form, IMAGE_MODAL_TARGET_TEST_ID, renderWithForm } from './fieldsTestHarness';

jest.mock('@utils/i18n', () => require('@mocks/utils/i18n-mock').i18nMock());
jest.mock('@components/organisms/RecipeTags', () => ({
  RecipeTags: require('@mocks/components/organisms/RecipeTags-mock').recipeTagsMock,
}));

describe('RecipeTagsField', () => {
  test('passes tags array to RecipeTags', async () => {
    const { getByTestId } = await renderWithForm(
      RecipeTagsField,
      form => ({
        form,
        stackMode: recipeStateType.edit,
        randomTags: ['quick'],
        addTag: jest.fn(),
        removeTag: jest.fn(),
        moveTag: jest.fn(),
      }),
      { recipeTags: [{ id: 1, name: 'breakfast' }] }
    );
    expect(JSON.parse(getByTestId('RecipeTags::TagsList').props.children)).toEqual(['breakfast']);
  });

  test('addTag callback is forwarded', async () => {
    const addTag = jest.fn();
    const { getByTestId } = await renderWithForm(RecipeTagsField, f => ({
      form: f,
      stackMode: recipeStateType.edit,
      randomTags: [],
      addTag,
      removeTag: jest.fn(),
      moveTag: jest.fn(),
    }));
    await fireEvent.press(getByTestId('RecipeTags::AddNewTag'));
    expect(addTag).toHaveBeenCalledWith('mockTag');
  });

  test('removeTag callback is forwarded', async () => {
    const removeTag = jest.fn();
    const { getByTestId } = await renderWithForm(
      RecipeTagsField,
      f => ({
        form: f,
        stackMode: recipeStateType.edit,
        randomTags: [],
        addTag: jest.fn(),
        removeTag,
        moveTag: jest.fn(),
      }),
      { recipeTags: [{ id: 1, name: 'breakfast' }] }
    );
    await fireEvent.press(getByTestId('RecipeTags::RemoveTag'));
    expect(removeTag).toHaveBeenCalledWith('breakfast');
  });

  test('moveTag callback is forwarded', async () => {
    const moveTag = jest.fn();
    const { getByTestId } = await renderWithForm(RecipeTagsField, f => ({
      form: f,
      stackMode: recipeStateType.edit,
      randomTags: [],
      addTag: jest.fn(),
      removeTag: jest.fn(),
      moveTag,
    }));
    await fireEvent.press(getByTestId('RecipeTags::MoveTag'));
    expect(moveTag).toHaveBeenCalledWith(0, 1);
  });

  test('falls back to [] when form value is undefined', async () => {
    const { getByTestId } = await renderWithForm(
      RecipeTagsField,
      (f: Form) => ({
        form: f,
        stackMode: recipeStateType.edit,
        randomTags: [],
        addTag: jest.fn(),
        removeTag: jest.fn(),
        moveTag: jest.fn(),
      }),
      { recipeTags: undefined }
    );
    expect(JSON.parse(getByTestId('RecipeTags::TagsList').props.children)).toEqual([]);
  });
});

describe('RecipeTagsField scan wiring', () => {
  test('opens the image modal for tags in addOCR mode', async () => {
    const { getByTestId } = await renderWithForm(RecipeTagsField, (f: Form) => ({
      form: f,
      stackMode: recipeStateType.addOCR,
      randomTags: [],
      addTag: jest.fn(),
      removeTag: jest.fn(),
      moveTag: jest.fn(),
    }));
    await fireEvent.press(getByTestId('RecipeTags::OpenModal'));
    expect(getByTestId(IMAGE_MODAL_TARGET_TEST_ID).props.children).toBe('TAGS');
  });

  test('renders no scan button in edit mode', async () => {
    const { queryByTestId } = await renderWithForm(RecipeTagsField, (f: Form) => ({
      form: f,
      stackMode: recipeStateType.edit,
      randomTags: [],
      addTag: jest.fn(),
      removeTag: jest.fn(),
      moveTag: jest.fn(),
    }));
    expect(queryByTestId('RecipeTags::OpenModal')).toBeNull();
  });
});
