import { getRecipeKey, getSettingsItemKey, moveItem } from '@utils/listUtils';
import {
  recipeTableElement,
  ingredientTableElement,
  tagTableElement,
  ingredientType,
} from '@customTypes/DatabaseElementTypes';

const recipeWithId: recipeTableElement = {
  id: 42,
  title: 'Pasta',
  description: '',
  image_Source: '',
  persons: 2,
  time: 0,
  season: [],
  tags: [],
  ingredients: [],
  preparation: [],
};

const ingredientWithId: ingredientTableElement = {
  id: 7,
  name: 'Tomato',
  type: ingredientType.vegetable,
  unit: 'g',
  season: [],
};

const tagWithId: tagTableElement = { id: 3, name: 'Italian' };

describe('getRecipeKey', () => {
  it('returns id as string', () => {
    expect(getRecipeKey(recipeWithId)).toBe('42');
  });
});

describe('getSettingsItemKey', () => {
  it('returns id as string for ingredient', () => {
    expect(getSettingsItemKey(ingredientWithId)).toBe('7');
  });

  it('returns id as string for tag', () => {
    expect(getSettingsItemKey(tagWithId)).toBe('3');
  });
});

describe('moveItem', () => {
  const letters = ['a', 'b', 'c', 'd'];

  test('moves an element forward', () => {
    expect(moveItem(letters, 0, 2)).toEqual(['b', 'c', 'a', 'd']);
  });

  test('moves an element backward', () => {
    expect(moveItem(letters, 3, 1)).toEqual(['a', 'd', 'b', 'c']);
  });

  test('swaps adjacent elements', () => {
    expect(moveItem(letters, 1, 2)).toEqual(['a', 'c', 'b', 'd']);
  });

  test('returns an equal copy when from equals to', () => {
    const result = moveItem(letters, 1, 1);
    expect(result).toEqual(letters);
    expect(result).not.toBe(letters);
  });

  test('does not mutate the source array', () => {
    moveItem(letters, 0, 3);
    expect(letters).toEqual(['a', 'b', 'c', 'd']);
  });

  test.each([
    [-1, 0],
    [0, -1],
    [4, 0],
    [0, 4],
  ])('returns an unchanged copy for out-of-range indices from=%i to=%i', (from, to) => {
    expect(moveItem(letters, from, to)).toEqual(letters);
  });

  test('returns an empty array for an empty source', () => {
    expect(moveItem([], 0, 0)).toEqual([]);
  });
});
