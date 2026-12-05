import React from 'react';
import { act, renderHook, waitFor } from '@testing-library/react-native';
import { useRecipeTags } from '@hooks/useRecipeTags';
import { RecipeFormProvider, useRecipeForm } from '@test-helpers/recipeFormTestProvider';
import { RecipeDialogsProvider, useRecipeDialogs } from '@context/RecipeDialogsContext';
import { createMockRecipeProp } from '@test-helpers/recipeHookTestWrapper';
import { ingredientType, recipeTableElement } from '@customTypes/DatabaseElementTypes';
import { RecipePropType } from '@customTypes/RecipeNavigationTypes';
import { testTags } from '@data/tagsDataset';
import type { TagValidationProps } from '@components/dialogs/ValidationQueue';
import {
  mockFindSimilarTags,
  mockAddTag,
  setMockTags,
  useTagsMock,
} from '@mocks/hooks/useTags-mock';

jest.mock('@hooks/useTags', () => ({
  useTags: require('@mocks/hooks/useTags-mock').useTagsMock,
}));

function createTagsWrapper(props: RecipePropType) {
  return function Wrapper({ children }: { children: React.ReactNode }) {
    return (
      <RecipeFormProvider props={props}>
        <RecipeDialogsProvider>{children}</RecipeDialogsProvider>
      </RecipeFormProvider>
    );
  };
}

const recipeWithTags: recipeTableElement = {
  id: 1,
  image_Source: 'test.jpg',
  title: 'Test Recipe',
  description: 'Test',
  tags: [
    { id: 1, name: 'Italian' },
    { id: 2, name: 'Dinner' },
  ],
  persons: 4,
  ingredients: [
    { id: 1, name: 'Flour', unit: 'g', quantity: '200', type: ingredientType.cereal, season: [] },
  ],
  season: [],
  preparation: [{ title: 'Step 1', description: 'Mix' }],
  time: 30,
};

describe('useRecipeTags', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    setMockTags(testTags);
    mockFindSimilarTags.mockImplementation((name: string) => {
      const exactMatch = testTags.find(t => t.name.toLowerCase() === name.toLowerCase());
      if (exactMatch) return [exactMatch];

      const fuzzyMatches = testTags.filter(t => {
        const lowerTag = t.name.toLowerCase();
        const lowerName = name.toLowerCase();
        return (
          lowerTag.includes(lowerName.substring(0, 3)) ||
          lowerName.includes(lowerTag.substring(0, 3))
        );
      });
      return fuzzyMatches;
    });
    mockAddTag.mockImplementation(async tag => ({ ...(tag as object), id: 100 }));
  });

  describe('addTag', () => {
    test('rejects empty tag', async () => {
      const wrapper = createTagsWrapper(createMockRecipeProp('edit', recipeWithTags));

      const { result } = await renderHook(
        () => ({
          tags: useRecipeTags(),
          form: useRecipeForm(),
        }),
        { wrapper }
      );

      await waitFor(() => {
        expect(result.current.form.form.getValues('recipeTags')!).toHaveLength(2);
      });

      await act(() => {
        result.current.tags.addTag('');
      });

      expect(result.current.form.form.getValues('recipeTags')!).toHaveLength(2);
    });

    test('rejects whitespace-only tag', async () => {
      const wrapper = createTagsWrapper(createMockRecipeProp('edit', recipeWithTags));

      const { result } = await renderHook(
        () => ({
          tags: useRecipeTags(),
          form: useRecipeForm(),
        }),
        { wrapper }
      );

      await waitFor(() => {
        expect(result.current.form.form.getValues('recipeTags')!).toHaveLength(2);
      });

      await act(() => {
        result.current.tags.addTag('   ');
      });

      expect(result.current.form.form.getValues('recipeTags')!).toHaveLength(2);
    });

    test('skips duplicate tag (case-insensitive)', async () => {
      const wrapper = createTagsWrapper(createMockRecipeProp('edit', recipeWithTags));

      const { result } = await renderHook(
        () => ({
          tags: useRecipeTags(),
          form: useRecipeForm(),
        }),
        { wrapper }
      );

      await waitFor(() => {
        expect(result.current.form.form.getValues('recipeTags')!).toHaveLength(2);
      });

      await act(() => {
        result.current.tags.addTag('ITALIAN');
      });

      expect(result.current.form.form.getValues('recipeTags')!).toHaveLength(2);
    });

    test('adds exact match tag from database', async () => {
      const wrapper = createTagsWrapper(createMockRecipeProp('edit', recipeWithTags));

      const { result } = await renderHook(
        () => ({
          tags: useRecipeTags(),
          form: useRecipeForm(),
          dialogs: useRecipeDialogs(),
        }),
        { wrapper }
      );

      await waitFor(() => {
        expect(result.current.form.form.getValues('recipeTags')!).toHaveLength(2);
      });

      await act(() => {
        result.current.tags.addTag('Mexican');
      });

      expect(result.current.form.form.getValues('recipeTags')!).toHaveLength(3);
      expect(
        result.current.form.form.getValues('recipeTags')!.some(t => t.name === 'Mexican')
      ).toBe(true);
      expect(result.current.dialogs.validationQueue).toBeNull();
    });

    test('triggers validation queue for fuzzy matches', async () => {
      mockFindSimilarTags.mockImplementation((name: string) => {
        if (name.toLowerCase() === 'itallian') {
          return [{ id: 1, name: 'Italian' }];
        }
        return [];
      });

      const wrapper = createTagsWrapper(createMockRecipeProp('edit', recipeWithTags));

      const { result } = await renderHook(
        () => ({
          tags: useRecipeTags(),
          form: useRecipeForm(),
          dialogs: useRecipeDialogs(),
        }),
        { wrapper }
      );

      await waitFor(() => {
        expect(result.current.form.form.getValues('recipeTags')!).toHaveLength(2);
      });

      await act(() => {
        result.current.tags.addTag('Itallian');
      });

      await waitFor(() => {
        expect(result.current.dialogs.validationQueue).not.toBeNull();
        expect(result.current.dialogs.validationQueue?.type).toBe('Tag');
      });
    });

    test('adds new tag that has no database match', async () => {
      mockFindSimilarTags.mockImplementation(() => []);

      const wrapper = createTagsWrapper(createMockRecipeProp('edit', recipeWithTags));

      const { result } = await renderHook(
        () => ({
          tags: useRecipeTags(),
          form: useRecipeForm(),
          dialogs: useRecipeDialogs(),
        }),
        { wrapper }
      );

      await waitFor(() => {
        expect(result.current.form.form.getValues('recipeTags')!).toHaveLength(2);
      });

      await act(() => {
        result.current.tags.addTag('CompletelyNewTag');
      });

      await waitFor(() => {
        expect(result.current.dialogs.validationQueue).not.toBeNull();
      });
    });

    test('queues validation when recipeTags form value is undefined', async () => {
      mockFindSimilarTags.mockImplementation(() => [{ id: 1, name: 'Italian' }]);
      const wrapper = createTagsWrapper(createMockRecipeProp('edit', recipeWithTags));

      const { result } = await renderHook(
        () => ({
          tags: useRecipeTags(),
          form: useRecipeForm(),
          dialogs: useRecipeDialogs(),
        }),
        { wrapper }
      );

      await act(() => {
        result.current.form.form.setValue('recipeTags', undefined as never);
      });

      await act(() => {
        result.current.tags.addTag('Itallian');
      });

      await waitFor(() => {
        expect(result.current.dialogs.validationQueue?.type).toBe('Tag');
      });
      expect(result.current.form.form.getValues('recipeTags')).toBeUndefined();
    });
  });

  describe('removeTag', () => {
    test('removes tag by exact name', async () => {
      const wrapper = createTagsWrapper(createMockRecipeProp('edit', recipeWithTags));

      const { result } = await renderHook(
        () => ({
          tags: useRecipeTags(),
          form: useRecipeForm(),
        }),
        { wrapper }
      );

      await waitFor(() => {
        expect(result.current.form.form.getValues('recipeTags')!).toHaveLength(2);
      });

      await act(() => {
        result.current.tags.removeTag('Italian');
      });

      expect(result.current.form.form.getValues('recipeTags')!).toHaveLength(1);
      expect(result.current.form.form.getValues('recipeTags')![0]!.name).toBe('Dinner');
    });

    test('does nothing for non-existing tag', async () => {
      const wrapper = createTagsWrapper(createMockRecipeProp('edit', recipeWithTags));

      const { result } = await renderHook(
        () => ({
          tags: useRecipeTags(),
          form: useRecipeForm(),
        }),
        { wrapper }
      );

      await waitFor(() => {
        expect(result.current.form.form.getValues('recipeTags')!).toHaveLength(2);
      });

      await act(() => {
        result.current.tags.removeTag('NonExistentTag');
      });

      expect(result.current.form.form.getValues('recipeTags')!).toHaveLength(2);
    });

    test('case-sensitive removal (does not remove different case)', async () => {
      const wrapper = createTagsWrapper(createMockRecipeProp('edit', recipeWithTags));

      const { result } = await renderHook(
        () => ({
          tags: useRecipeTags(),
          form: useRecipeForm(),
        }),
        { wrapper }
      );

      await waitFor(() => {
        expect(result.current.form.form.getValues('recipeTags')!).toHaveLength(2);
      });

      await act(() => {
        result.current.tags.removeTag('ITALIAN');
      });

      expect(result.current.form.form.getValues('recipeTags')!).toHaveLength(2);
    });

    test('removes all tags when called for each', async () => {
      const wrapper = createTagsWrapper(createMockRecipeProp('edit', recipeWithTags));

      const { result } = await renderHook(
        () => ({
          tags: useRecipeTags(),
          form: useRecipeForm(),
        }),
        { wrapper }
      );

      await waitFor(() => {
        expect(result.current.form.form.getValues('recipeTags')!).toHaveLength(2);
      });

      await act(() => {
        result.current.tags.removeTag('Italian');
      });

      await act(() => {
        result.current.tags.removeTag('Dinner');
      });

      expect(result.current.form.form.getValues('recipeTags')!).toHaveLength(0);
    });

    test('removes multiple tags when removeTag is called in the same act', async () => {
      const wrapper = createTagsWrapper(createMockRecipeProp('edit', recipeWithTags));

      const { result } = await renderHook(
        () => ({
          tags: useRecipeTags(),
          form: useRecipeForm(),
        }),
        { wrapper }
      );

      await waitFor(() => {
        expect(result.current.form.form.getValues('recipeTags')!).toHaveLength(2);
      });

      await act(() => {
        result.current.tags.removeTag('Italian');
        result.current.tags.removeTag('Dinner');
      });

      expect(result.current.form.form.getValues('recipeTags')!).toHaveLength(0);
    });
  });

  describe('moveTag', () => {
    const recipeWithThreeTags: recipeTableElement = {
      ...recipeWithTags,
      tags: [
        { id: 1, name: 'Italian' },
        { id: 2, name: 'Dinner' },
        { id: 3, name: 'Quick' },
      ],
    };

    async function renderTagsHook() {
      const wrapper = createTagsWrapper(createMockRecipeProp('edit', recipeWithThreeTags));
      const rendered = await renderHook(
        () => ({
          tags: useRecipeTags(),
          form: useRecipeForm(),
        }),
        { wrapper }
      );
      await waitFor(() => {
        expect(rendered.result.current.form.form.getValues('recipeTags')!).toHaveLength(3);
      });
      return rendered.result;
    }

    function tagNames(result: Awaited<ReturnType<typeof renderTagsHook>>) {
      return result.current.form.form.getValues('recipeTags')!.map(tag => tag.name);
    }

    test.each([
      [0, 1, ['Dinner', 'Italian', 'Quick']],
      [1, 0, ['Dinner', 'Italian', 'Quick']],
      [1, 2, ['Italian', 'Quick', 'Dinner']],
      [2, 0, ['Quick', 'Italian', 'Dinner']],
    ])('moves the tag at %i to index %i', async (from, to, expectedNames) => {
      const result = await renderTagsHook();

      await act(() => {
        result.current.tags.moveTag(from, to);
      });

      expect(tagNames(result)).toEqual(expectedNames);
    });

    test('keeps tag ids attached to their names after a move', async () => {
      const result = await renderTagsHook();

      await act(() => {
        result.current.tags.moveTag(2, 1);
      });

      expect(result.current.form.form.getValues('recipeTags')).toEqual([
        { id: 1, name: 'Italian' },
        { id: 3, name: 'Quick' },
        { id: 2, name: 'Dinner' },
      ]);
    });

    test('leaves the order unchanged for an out-of-range index', async () => {
      const result = await renderTagsHook();

      await act(() => {
        result.current.tags.moveTag(2, 3);
      });

      expect(tagNames(result)).toEqual(['Italian', 'Dinner', 'Quick']);
    });

    test('applies consecutive moves in the same act', async () => {
      const result = await renderTagsHook();

      await act(() => {
        result.current.tags.moveTag(0, 1);
        result.current.tags.moveTag(1, 2);
      });

      expect(tagNames(result)).toEqual(['Dinner', 'Quick', 'Italian']);
    });

    test('marks the tags field dirty', async () => {
      const result = await renderTagsHook();

      await act(() => {
        result.current.tags.moveTag(0, 1);
      });

      expect(result.current.form.form.getFieldState('recipeTags').isDirty).toBe(true);
    });

    test('marks the tags field dirty on removal', async () => {
      const result = await renderTagsHook();

      await act(() => {
        result.current.tags.removeTag('Italian');
      });

      expect(result.current.form.form.getFieldState('recipeTags').isDirty).toBe(true);
    });

    test('marks the tags field dirty when a user-added tag is accepted', async () => {
      const result = await renderTagsHook();

      await act(() => {
        result.current.tags.addTag('Vegetarian');
      });

      await waitFor(() => {
        expect(tagNames(result)).toContain('Vegetarian');
      });
      expect(result.current.form.form.getFieldState('recipeTags').isDirty).toBe(true);
    });

    test('marks the tags field dirty when a similar tag is accepted from the validation queue', async () => {
      const acceptedTag = { id: 5, name: 'Vegetarian' };
      mockFindSimilarTags.mockImplementation((name: string) =>
        name === 'Vegetarien' ? [acceptedTag] : []
      );
      const wrapper = createTagsWrapper(createMockRecipeProp('edit', recipeWithThreeTags));
      const { result } = await renderHook(
        () => ({
          tags: useRecipeTags(),
          form: useRecipeForm(),
          dialogs: useRecipeDialogs(),
        }),
        { wrapper }
      );
      await waitFor(() => {
        expect(result.current.form.form.getValues('recipeTags')!).toHaveLength(3);
      });

      await act(() => {
        result.current.tags.addTag('Vegetarien');
      });

      await waitFor(() => {
        expect(result.current.dialogs.validationQueue?.type).toBe('Tag');
      });
      expect(tagNames(result)).not.toContain('Vegetarian');
      expect(result.current.form.form.getFieldState('recipeTags').isDirty).toBe(false);

      const queue = result.current.dialogs.validationQueue as TagValidationProps;
      await act(() => {
        queue.onValidated(queue.items[0]!, acceptedTag);
      });

      expect(tagNames(result)).toContain('Vegetarian');
      expect(result.current.form.form.getFieldState('recipeTags').isDirty).toBe(true);
    });

    test('keeps the tags field pristine for a system addTagIfNotDuplicate write', async () => {
      const result = await renderTagsHook();

      await act(() => {
        result.current.tags.addTagIfNotDuplicate({ id: 4, name: 'Mexican' });
      });

      expect(tagNames(result)).toContain('Mexican');
      expect(result.current.form.form.getFieldState('recipeTags').isDirty).toBe(false);
    });
  });

  describe('addTagIfNotDuplicate', () => {
    test('adds tag if not duplicate', async () => {
      const wrapper = createTagsWrapper(createMockRecipeProp('edit', recipeWithTags));

      const { result } = await renderHook(
        () => ({
          tags: useRecipeTags(),
          form: useRecipeForm(),
        }),
        { wrapper }
      );

      await waitFor(() => {
        expect(result.current.form.form.getValues('recipeTags')!).toHaveLength(2);
      });

      await act(() => {
        result.current.tags.addTagIfNotDuplicate({ id: 3, name: 'Mexican' });
      });

      expect(result.current.form.form.getValues('recipeTags')!).toHaveLength(3);
      expect(
        result.current.form.form.getValues('recipeTags')!.some(t => t.name === 'Mexican')
      ).toBe(true);
    });

    test('does not add duplicate (case-insensitive)', async () => {
      const wrapper = createTagsWrapper(createMockRecipeProp('edit', recipeWithTags));

      const { result } = await renderHook(
        () => ({
          tags: useRecipeTags(),
          form: useRecipeForm(),
        }),
        { wrapper }
      );

      await waitFor(() => {
        expect(result.current.form.form.getValues('recipeTags')!).toHaveLength(2);
      });

      await act(() => {
        result.current.tags.addTagIfNotDuplicate({ id: 1, name: 'ITALIAN' });
      });

      expect(result.current.form.form.getValues('recipeTags')!).toHaveLength(2);
    });

    test('adds tag with different case as new entry', async () => {
      const recipeWithEmptyTags: recipeTableElement = { ...recipeWithTags, tags: [] };
      const wrapper = createTagsWrapper(createMockRecipeProp('edit', recipeWithEmptyTags));

      const { result } = await renderHook(
        () => ({
          tags: useRecipeTags(),
          form: useRecipeForm(),
        }),
        { wrapper }
      );

      await waitFor(() => {
        expect(result.current.form.form.getValues('recipeTags')!).toHaveLength(0);
      });

      await act(() => {
        result.current.tags.addTagIfNotDuplicate({ id: 1, name: 'Italian' });
      });

      expect(result.current.form.form.getValues('recipeTags')!).toHaveLength(1);

      await act(() => {
        result.current.tags.addTagIfNotDuplicate({ id: 2, name: 'ITALIAN' });
      });

      expect(result.current.form.form.getValues('recipeTags')!).toHaveLength(1);
    });

    test('can add multiple unique tags', async () => {
      const recipeWithEmptyTags: recipeTableElement = { ...recipeWithTags, tags: [] };
      const wrapper = createTagsWrapper(createMockRecipeProp('edit', recipeWithEmptyTags));

      const { result } = await renderHook(
        () => ({
          tags: useRecipeTags(),
          form: useRecipeForm(),
        }),
        { wrapper }
      );

      await waitFor(() => {
        expect(result.current.form.form.getValues('recipeTags')!).toHaveLength(0);
      });

      await act(() => {
        result.current.tags.addTagIfNotDuplicate({ id: 1, name: 'Italian' });
      });

      await act(() => {
        result.current.tags.addTagIfNotDuplicate({ id: 2, name: 'Dinner' });
      });

      await act(() => {
        result.current.tags.addTagIfNotDuplicate({ id: 3, name: 'Quick Meal' });
      });

      expect(result.current.form.form.getValues('recipeTags')!).toHaveLength(3);
    });
  });
});
