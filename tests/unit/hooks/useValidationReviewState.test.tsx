import { act, renderHook } from '@testing-library/react-native';
import { useValidationReviewState } from '@hooks/useValidationReviewState';
import { ingredientType } from '@customTypes/DatabaseElementTypes';

const mockTags = [
  { id: 1, name: 'Italian' },
  { id: 2, name: 'QuickMeals' },
  { id: 3, name: 'Dessert' },
];

const mockIngredients = [
  { name: 'Tomatoe', unit: 'g', quantity: '200', type: ingredientType.vegetable },
  { name: 'Chiken', unit: 'g', quantity: '300', type: ingredientType.meat },
];

const dbTag = { id: 10, name: 'Quick Meals' };
const dbIngredient = {
  id: 20,
  name: 'Tomato',
  unit: 'piece',
  type: ingredientType.vegetable,
  season: [],
};
const dbChicken = {
  id: 21,
  name: 'Chicken',
  unit: 'g',
  type: ingredientType.meat,
  season: [],
};

const createFindSimilarTags = (results: Record<string, (typeof dbTag)[]> = {}) =>
  jest.fn((name: string) => results[name.toLowerCase()] ?? []);

const createFindSimilarIngredients = (results: Record<string, (typeof dbIngredient)[]> = {}) =>
  jest.fn((name: string) => results[name.toLowerCase()] ?? []);

describe('useValidationReviewState', () => {
  describe('initialization', () => {
    test('initializes all items as pending', async () => {
      const { result } = await renderHook(() =>
        useValidationReviewState(
          mockTags,
          mockIngredients,
          createFindSimilarTags(),
          createFindSimilarIngredients()
        )
      );

      expect(result.current.tags).toHaveLength(3);
      expect(result.current.ingredients).toHaveLength(2);
      result.current.tags.forEach(t => expect(t.reviewState.status).toBe('pending'));
      result.current.ingredients.forEach(i => expect(i.reviewState.status).toBe('pending'));
    });

    test('computes similarity on init', async () => {
      const findTags = createFindSimilarTags({ quickmeals: [dbTag] });
      const findIngs = createFindSimilarIngredients({ tomatoe: [dbIngredient] });

      const { result } = await renderHook(() =>
        useValidationReviewState(mockTags, mockIngredients, findTags, findIngs)
      );

      const quickMealsItem = result.current.tags.find(t => t.name === 'QuickMeals');
      expect(quickMealsItem?.similarItems).toEqual([dbTag]);

      const tomatoeItem = result.current.ingredients.find(i => i.name === 'Tomatoe');
      expect(tomatoeItem?.similarItems).toEqual([dbIngredient]);
    });

    test('filters out exact matches from similarItems', async () => {
      const exactMatch = { id: 1, name: 'Italian' };
      const findTags = createFindSimilarTags({ italian: [exactMatch] });

      const { result } = await renderHook(() =>
        useValidationReviewState(mockTags, [], findTags, createFindSimilarIngredients())
      );

      const italianItem = result.current.tags.find(t => t.name === 'Italian');
      expect(italianItem?.similarItems).toEqual([]);
    });

    test('skips ingredients without name', async () => {
      const ingredientsWithEmpty = [
        { unit: 'g', quantity: '100', type: ingredientType.vegetable },
        { name: 'Tomato', unit: 'g', quantity: '100', type: ingredientType.vegetable },
      ];

      const { result } = await renderHook(() =>
        useValidationReviewState(
          [],
          ingredientsWithEmpty,
          createFindSimilarTags(),
          createFindSimilarIngredients()
        )
      );

      expect(result.current.ingredients).toHaveLength(1);
    });

    test('allResolved is false initially with items', async () => {
      const { result } = await renderHook(() =>
        useValidationReviewState(
          mockTags,
          [],
          createFindSimilarTags(),
          createFindSimilarIngredients()
        )
      );

      expect(result.current.allResolved).toBe(false);
    });

    test('allResolved is false with empty lists', async () => {
      const { result } = await renderHook(() =>
        useValidationReviewState([], [], createFindSimilarTags(), createFindSimilarIngredients())
      );

      expect(result.current.allResolved).toBe(false);
    });
  });

  describe('sorting', () => {
    test('sorts tags alphabetically', async () => {
      const { result } = await renderHook(() =>
        useValidationReviewState(
          mockTags,
          [],
          createFindSimilarTags(),
          createFindSimilarIngredients()
        )
      );

      const names = result.current.tags.map(t => t.name);
      expect(names).toEqual([...names].sort((a, b) => a.localeCompare(b)));
    });

    test('sorts ingredients alphabetically', async () => {
      const { result } = await renderHook(() =>
        useValidationReviewState(
          [],
          mockIngredients,
          createFindSimilarTags(),
          createFindSimilarIngredients()
        )
      );

      const names = result.current.ingredients.map(i => i.name!);
      expect(names).toEqual([...names].sort((a, b) => a.localeCompare(b)));
    });
  });

  describe('resolveTag', () => {
    test('marks tag as resolved with resolution', async () => {
      const { result } = await renderHook(() =>
        useValidationReviewState(
          mockTags,
          [],
          createFindSimilarTags(),
          createFindSimilarIngredients()
        )
      );

      await act(() => {
        result.current.resolveTag('Italian', {
          type: 'use-suggested',
          resolvedItem: { id: 10, name: 'Italian Cuisine' },
        });
      });

      const item = result.current.tags.find(t => t.name === 'Italian');
      expect(item?.reviewState.status).toBe('resolved');
      expect(item?.reviewState.resolution?.resolvedItem.name).toBe('Italian Cuisine');
    });
  });

  describe('resolveIngredient', () => {
    test('marks ingredient as resolved with resolution', async () => {
      const { result } = await renderHook(() =>
        useValidationReviewState(
          [],
          mockIngredients,
          createFindSimilarTags(),
          createFindSimilarIngredients()
        )
      );

      await act(() => {
        result.current.resolveIngredient('Tomatoe', {
          type: 'pick-existing',
          resolvedItem: dbIngredient,
        });
      });

      const item = result.current.ingredients.find(i => i.name === 'Tomatoe');
      expect(item?.reviewState.status).toBe('resolved');
      expect(item?.reviewState.resolution?.resolvedItem.name).toBe('Tomato');
    });
  });

  describe('skipTag', () => {
    test('marks tag as skipped', async () => {
      const { result } = await renderHook(() =>
        useValidationReviewState(
          mockTags,
          [],
          createFindSimilarTags(),
          createFindSimilarIngredients()
        )
      );

      await act(() => {
        result.current.skipTag('Italian');
      });

      const item = result.current.tags.find(t => t.name === 'Italian');
      expect(item?.reviewState.status).toBe('skipped');
    });
  });

  describe('skipIngredient', () => {
    test('marks ingredient as skipped', async () => {
      const { result } = await renderHook(() =>
        useValidationReviewState(
          [],
          mockIngredients,
          createFindSimilarTags(),
          createFindSimilarIngredients()
        )
      );

      await act(() => {
        result.current.skipIngredient('Tomatoe');
      });

      const item = result.current.ingredients.find(i => i.name === 'Tomatoe');
      expect(item?.reviewState.status).toBe('skipped');
    });
  });

  describe('undoTag', () => {
    test('resets resolved tag to pending', async () => {
      const findTags = createFindSimilarTags({ italian: [{ id: 50, name: 'New Italian' }] });

      const { result } = await renderHook(() =>
        useValidationReviewState(mockTags, [], findTags, createFindSimilarIngredients())
      );

      await act(() => {
        result.current.resolveTag('Italian', {
          type: 'add-new',
          resolvedItem: { id: 10, name: 'Italian' },
        });
      });

      expect(result.current.tags.find(t => t.name === 'Italian')?.reviewState.status).toBe(
        'resolved'
      );

      await act(() => {
        result.current.undoTag('Italian');
      });

      const item = result.current.tags.find(t => t.name === 'Italian');
      expect(item?.reviewState.status).toBe('pending');
    });
  });

  describe('undoIngredient', () => {
    test('resets resolved ingredient to pending', async () => {
      const { result } = await renderHook(() =>
        useValidationReviewState(
          [],
          mockIngredients,
          createFindSimilarTags(),
          createFindSimilarIngredients()
        )
      );

      await act(() => {
        result.current.resolveIngredient('Tomatoe', {
          type: 'add-new',
          resolvedItem: dbIngredient,
        });
      });

      await act(() => {
        result.current.undoIngredient('Tomatoe');
      });

      const item = result.current.ingredients.find(i => i.name === 'Tomatoe');
      expect(item?.reviewState.status).toBe('pending');
    });
  });

  describe('undo keeps suggestions', () => {
    test('undoTag keeps similarItems without querying the database again', async () => {
      const italianMatch = { id: 50, name: 'Italian Original' };
      const findTags = createFindSimilarTags({ italian: [italianMatch] });

      const { result } = await renderHook(() =>
        useValidationReviewState(mockTags, [], findTags, createFindSimilarIngredients())
      );

      await act(() => {
        result.current.skipTag('Italian');
      });
      findTags.mockClear();

      await act(() => {
        result.current.undoTag('Italian');
      });

      expect(findTags).not.toHaveBeenCalled();
      expect(result.current.tags.find(t => t.name === 'Italian')?.similarItems).toEqual([
        italianMatch,
      ]);
    });

    test('undoIngredient keeps similarItems without querying the database again', async () => {
      const findIngs = createFindSimilarIngredients({ tomatoe: [dbIngredient] });

      const { result } = await renderHook(() =>
        useValidationReviewState([], mockIngredients, createFindSimilarTags(), findIngs)
      );

      await act(() => {
        result.current.resolveIngredient('Tomatoe', {
          type: 'use-suggested',
          resolvedItem: dbIngredient,
        });
      });
      findIngs.mockClear();

      await act(() => {
        result.current.undoIngredient('Tomatoe');
      });

      expect(findIngs).not.toHaveBeenCalled();
      expect(result.current.ingredients.find(i => i.name === 'Tomatoe')?.similarItems).toEqual([
        dbIngredient,
      ]);
    });

    test('undoTag with a name not in the list leaves all tags untouched', async () => {
      const findTags = createFindSimilarTags();

      const { result } = await renderHook(() =>
        useValidationReviewState(mockTags, [], findTags, createFindSimilarIngredients())
      );

      const before = result.current.tags;
      findTags.mockClear();

      await act(() => {
        result.current.undoTag('NotAnyKnownTag');
      });

      expect(findTags).not.toHaveBeenCalled();
      result.current.tags.forEach((tag, i) => {
        expect(tag.similarItems).toBe(before[i]!.similarItems);
      });
    });

    test('undoIngredient with a name not in the list leaves all ingredients untouched', async () => {
      const findIngs = createFindSimilarIngredients();

      const { result } = await renderHook(() =>
        useValidationReviewState([], mockIngredients, createFindSimilarTags(), findIngs)
      );

      const before = result.current.ingredients;
      findIngs.mockClear();

      await act(() => {
        result.current.undoIngredient('NotAnyKnownIngredient');
      });

      expect(findIngs).not.toHaveBeenCalled();
      result.current.ingredients.forEach((ing, i) => {
        expect(ing.similarItems).toBe(before[i]!.similarItems);
      });
    });
  });

  describe('allResolved', () => {
    test('returns true when all items are resolved or skipped', async () => {
      const { result } = await renderHook(() =>
        useValidationReviewState(
          [mockTags[0]!],
          [mockIngredients[0]!],
          createFindSimilarTags(),
          createFindSimilarIngredients()
        )
      );

      await act(() => {
        result.current.resolveTag('Italian', {
          type: 'add-new',
          resolvedItem: { id: 10, name: 'Italian' },
        });
      });

      await act(() => {
        result.current.skipIngredient('Tomatoe');
      });

      expect(result.current.allResolved).toBe(true);
    });

    test('returns false when some items are still pending', async () => {
      const { result } = await renderHook(() =>
        useValidationReviewState(
          mockTags,
          [],
          createFindSimilarTags(),
          createFindSimilarIngredients()
        )
      );

      await act(() => {
        result.current.resolveTag('Italian', {
          type: 'add-new',
          resolvedItem: { id: 10, name: 'Italian' },
        });
      });

      expect(result.current.allResolved).toBe(false);
    });
  });

  describe('auto-dedup after add-new', () => {
    test('auto-resolves pending tags that share the just-added name', async () => {
      const tagsWithDup = [
        { id: 1, name: 'Italian' },
        { id: 2, name: 'italian' },
        { id: 3, name: 'Dessert' },
      ];

      const { result } = await renderHook(() =>
        useValidationReviewState(
          tagsWithDup,
          [],
          createFindSimilarTags(),
          createFindSimilarIngredients()
        )
      );

      const savedTag = { id: 99, name: 'Italian' };
      await act(() => {
        result.current.resolveTag('Italian', { type: 'add-new', resolvedItem: savedTag });
      });

      const duplicate = result.current.tags.find(t => t.name === 'italian');
      expect(duplicate?.reviewState.status).toBe('resolved');
      expect(duplicate?.reviewState.resolution?.type).toBe('add-new');
      expect(duplicate?.reviewState.resolution?.resolvedItem).toEqual(savedTag);

      const unrelated = result.current.tags.find(t => t.name === 'Dessert');
      expect(unrelated?.reviewState.status).toBe('pending');
    });

    test('auto-resolves pending ingredients that share the just-added name', async () => {
      const ingredientsWithDup = [
        { name: 'Tomatoe', unit: 'g', quantity: '200', type: ingredientType.vegetable },
        { name: 'tomatoe', unit: 'g', quantity: '100', type: ingredientType.vegetable },
        { name: 'Chiken', unit: 'g', quantity: '300', type: ingredientType.meat },
      ];

      const { result } = await renderHook(() =>
        useValidationReviewState(
          [],
          ingredientsWithDup,
          createFindSimilarTags(),
          createFindSimilarIngredients()
        )
      );

      const savedIng = {
        id: 30,
        name: 'Tomatoe',
        unit: 'g',
        type: ingredientType.vegetable,
        season: [],
      };
      await act(() => {
        result.current.resolveIngredient('Tomatoe', { type: 'add-new', resolvedItem: savedIng });
      });

      const duplicate = result.current.ingredients.find(i => i.name === 'tomatoe');
      expect(duplicate?.reviewState.status).toBe('resolved');
      expect(duplicate?.reviewState.resolution?.type).toBe('add-new');

      const unrelated = result.current.ingredients.find(i => i.name === 'Chiken');
      expect(unrelated?.reviewState.status).toBe('pending');
    });

    test('auto-resolve does not call the fuzzy finder', async () => {
      const findTags = createFindSimilarTags();
      const findIngs = createFindSimilarIngredients();
      const tagsWithDup = [
        { id: 1, name: 'Italian' },
        { id: 2, name: 'italian' },
      ];

      const { result } = await renderHook(() =>
        useValidationReviewState(tagsWithDup, [], findTags, findIngs)
      );

      findTags.mockClear();
      findIngs.mockClear();

      await act(() => {
        result.current.resolveTag('Italian', {
          type: 'add-new',
          resolvedItem: { id: 99, name: 'Italian' },
        });
      });

      expect(findTags).not.toHaveBeenCalled();
      expect(findIngs).not.toHaveBeenCalled();
    });

    test('auto-resolve does not touch non-matching non-pending items', async () => {
      const { result } = await renderHook(() =>
        useValidationReviewState(
          mockTags,
          [],
          createFindSimilarTags(),
          createFindSimilarIngredients()
        )
      );

      await act(() => {
        result.current.skipTag('Dessert');
      });

      await act(() => {
        result.current.resolveTag('Italian', {
          type: 'add-new',
          resolvedItem: { id: 99, name: 'Italian' },
        });
      });

      const dessert = result.current.tags.find(t => t.name === 'Dessert');
      expect(dessert?.reviewState.status).toBe('skipped');
    });

    test('auto-resolve is a no-op when no other pending item shares the name', async () => {
      const { result } = await renderHook(() =>
        useValidationReviewState(
          [],
          mockIngredients,
          createFindSimilarTags(),
          createFindSimilarIngredients()
        )
      );

      await act(() => {
        result.current.resolveIngredient('Tomatoe', {
          type: 'add-new',
          resolvedItem: dbIngredient,
        });
      });

      const chiken = result.current.ingredients.find(i => i.name === 'Chiken');
      expect(chiken?.reviewState.status).toBe('pending');
    });

    test('appends the added tag to similarItems of other pending tags it fuzzy-matches', async () => {
      const tags = [
        { id: 1, name: 'Italian' },
        { id: 2, name: 'Italan' },
        { id: 3, name: 'Dessert' },
      ];
      const { result } = await renderHook(() =>
        useValidationReviewState(tags, [], createFindSimilarTags(), createFindSimilarIngredients())
      );

      const addedTag = { id: 50, name: 'Italian' };
      await act(() => {
        result.current.resolveTag('Italian', { type: 'add-new', resolvedItem: addedTag });
      });

      const italanItem = result.current.tags.find(t => t.name === 'Italan');
      expect(italanItem?.similarItems.some(s => s.name === 'Italian')).toBe(true);

      const dessertItem = result.current.tags.find(t => t.name === 'Dessert');
      expect(dessertItem?.similarItems.some(s => s.name === 'Italian')).toBe(false);
    });

    test('appends the added ingredient to similarItems of fuzzy-matching pending ingredients', async () => {
      const ingredients = [
        { name: 'Tomato', unit: 'g', quantity: '200', type: ingredientType.vegetable },
        { name: 'Tomatoe', unit: 'g', quantity: '100', type: ingredientType.vegetable },
        { name: 'Chicken', unit: 'g', quantity: '300', type: ingredientType.meat },
      ];
      const { result } = await renderHook(() =>
        useValidationReviewState(
          [],
          ingredients,
          createFindSimilarTags(),
          createFindSimilarIngredients()
        )
      );

      const savedIng = {
        id: 30,
        name: 'Tomato',
        unit: 'g',
        type: ingredientType.vegetable,
        season: [],
      };
      await act(() => {
        result.current.resolveIngredient('Tomato', { type: 'add-new', resolvedItem: savedIng });
      });

      const tomatoeItem = result.current.ingredients.find(i => i.name === 'Tomatoe');
      expect(tomatoeItem?.similarItems.some(s => s.name === 'Tomato')).toBe(true);

      const chickenItem = result.current.ingredients.find(i => i.name === 'Chicken');
      expect(chickenItem?.similarItems.some(s => s.name === 'Tomato')).toBe(false);
    });

    test('does not duplicate the added item in similarItems on repeated triggers', async () => {
      const tags = [
        { id: 1, name: 'Italian' },
        { id: 2, name: 'Italan' },
      ];
      const { result } = await renderHook(() =>
        useValidationReviewState(tags, [], createFindSimilarTags(), createFindSimilarIngredients())
      );

      const addedTag = { id: 50, name: 'Italian' };
      await act(() => {
        result.current.resolveTag('Italian', { type: 'add-new', resolvedItem: addedTag });
      });
      await act(() => {
        result.current.undoTag('Italan');
        result.current.resolveTag('Italian', { type: 'add-new', resolvedItem: addedTag });
      });

      const italanItem = result.current.tags.find(t => t.name === 'Italan');
      const matches = italanItem?.similarItems.filter(s => s.name === 'Italian') ?? [];
      expect(matches).toHaveLength(1);
    });

    test('does not append the added item to non-pending items similarItems', async () => {
      const tags = [
        { id: 1, name: 'Italian' },
        { id: 2, name: 'Italan' },
      ];
      const { result } = await renderHook(() =>
        useValidationReviewState(tags, [], createFindSimilarTags(), createFindSimilarIngredients())
      );

      await act(() => {
        result.current.skipTag('Italan');
      });

      const initialSimilar = result.current.tags.find(t => t.name === 'Italan')?.similarItems ?? [];

      const addedTag = { id: 50, name: 'Italian' };
      await act(() => {
        result.current.resolveTag('Italian', { type: 'add-new', resolvedItem: addedTag });
      });

      const italanItem = result.current.tags.find(t => t.name === 'Italan');
      expect(italanItem?.similarItems).toBe(initialSimilar);
    });

    test('an id-less draft auto-resolves same-name tags and is suggested to fuzzy matches', async () => {
      const tags = [{ name: 'Italian' }, { name: 'italian' }, { name: 'Italan' }];
      const { result } = await renderHook(() =>
        useValidationReviewState(tags, [], createFindSimilarTags(), createFindSimilarIngredients())
      );

      const draftTag = { name: 'Italian' };
      await act(() => {
        result.current.resolveTag('Italian', { type: 'add-new', resolvedItem: draftTag });
      });

      const duplicate = result.current.tags.find(t => t.name === 'italian');
      expect(duplicate?.reviewState.resolution?.resolvedItem).toEqual(draftTag);
      const italanItem = result.current.tags.find(t => t.name === 'Italan');
      expect(italanItem?.similarItems).toContainEqual(draftTag);
    });

    test('an id-less ingredient draft auto-resolves same-name ingredients without an id', async () => {
      const ingredients = [
        { name: 'Tomatoe', unit: 'g', quantity: '200', type: ingredientType.vegetable },
        { name: 'tomatoe', unit: 'g', quantity: '100', type: ingredientType.vegetable },
      ];
      const { result } = await renderHook(() =>
        useValidationReviewState(
          [],
          ingredients,
          createFindSimilarTags(),
          createFindSimilarIngredients()
        )
      );

      const draftIngredient = {
        name: 'Tomatoe',
        unit: 'g',
        type: ingredientType.vegetable,
        season: [],
      };
      await act(() => {
        result.current.resolveIngredient('Tomatoe', {
          type: 'add-new',
          resolvedItem: draftIngredient,
        });
      });

      const duplicate = result.current.ingredients.find(i => i.name === 'tomatoe');
      expect(duplicate?.reviewState.status).toBe('resolved');
      expect(duplicate?.reviewState.resolution?.resolvedItem).toEqual(draftIngredient);
    });

    test('does not re-check already resolved items', async () => {
      const findTags = createFindSimilarTags();

      const { result } = await renderHook(() =>
        useValidationReviewState(mockTags, [], findTags, createFindSimilarIngredients())
      );

      await act(() => {
        result.current.skipTag('QuickMeals');
      });

      findTags.mockClear();

      await act(() => {
        result.current.resolveTag('Italian', {
          type: 'add-new',
          resolvedItem: { id: 99, name: 'Italian' },
        });
      });

      const callsForQuickMeals = findTags.mock.calls.filter(
        ([name]: [string]) => name.toLowerCase() === 'quickmeals'
      );
      expect(callsForQuickMeals).toHaveLength(0);
    });

    test('does not trigger re-check for non add-new resolutions', async () => {
      const findTags = createFindSimilarTags();

      const { result } = await renderHook(() =>
        useValidationReviewState(mockTags, [], findTags, createFindSimilarIngredients())
      );

      findTags.mockClear();

      await act(() => {
        result.current.resolveTag('Italian', {
          type: 'use-suggested',
          resolvedItem: { id: 10, name: 'Italian Cuisine' },
        });
      });

      expect(findTags).not.toHaveBeenCalled();
    });
  });

  describe('getResolutionMappings', () => {
    test('returns tag and ingredient mappings for resolved items', async () => {
      const { result } = await renderHook(() =>
        useValidationReviewState(
          [mockTags[0]!],
          [mockIngredients[0]!],
          createFindSimilarTags(),
          createFindSimilarIngredients()
        )
      );

      await act(() => {
        result.current.resolveTag('Italian', {
          type: 'add-new',
          resolvedItem: { id: 10, name: 'Italian Cuisine' },
        });
      });

      await act(() => {
        result.current.resolveIngredient('Tomatoe', {
          type: 'pick-existing',
          resolvedItem: dbIngredient,
        });
      });

      const { tagMappings, ingredientMappings } = result.current.getResolutionMappings();

      expect(tagMappings.size).toBe(1);
      expect(tagMappings.get('italian')?.name).toBe('Italian Cuisine');

      expect(ingredientMappings.size).toBe(1);
      expect(ingredientMappings.get('tomatoe')?.name).toBe('Tomato');
    });

    test('excludes skipped items from mappings', async () => {
      const { result } = await renderHook(() =>
        useValidationReviewState(
          mockTags,
          [],
          createFindSimilarTags(),
          createFindSimilarIngredients()
        )
      );

      await act(() => {
        result.current.skipTag('Italian');
      });

      await act(() => {
        result.current.resolveTag('QuickMeals', {
          type: 'add-new',
          resolvedItem: dbTag,
        });
      });

      const { tagMappings } = result.current.getResolutionMappings();

      expect(tagMappings.size).toBe(1);
      expect(tagMappings.has('italian')).toBe(false);
    });

    test('returns id-less drafts and drops undone ones', async () => {
      const { result } = await renderHook(() =>
        useValidationReviewState(
          mockTags,
          [],
          createFindSimilarTags(),
          createFindSimilarIngredients()
        )
      );

      await act(() => {
        result.current.resolveTag('Italian', {
          type: 'add-new',
          resolvedItem: { name: 'Italian' },
        });
        result.current.resolveTag('Dessert', {
          type: 'add-new',
          resolvedItem: { name: 'Dessert' },
        });
      });
      await act(() => {
        result.current.undoTag('Dessert');
      });

      const { tagMappings } = result.current.getResolutionMappings();

      expect(tagMappings.get('italian')).toEqual({ name: 'Italian' });
      expect(tagMappings.has('dessert')).toBe(false);
    });
  });

  describe('re-resolving after undoing an add-new draft', () => {
    const singleTag = [{ name: 'QuickMeals' }];
    const quickMealsDraft = { name: 'QuickMeals' };

    async function renderWithUndoneDraft() {
      const hook = await renderHook(() =>
        useValidationReviewState(
          singleTag,
          [],
          createFindSimilarTags({ quickmeals: [dbTag] }),
          createFindSimilarIngredients()
        )
      );
      await act(() => {
        hook.result.current.resolveTag('QuickMeals', {
          type: 'add-new',
          resolvedItem: quickMealsDraft,
        });
      });
      await act(() => {
        hook.result.current.undoTag('QuickMeals');
      });
      return hook.result;
    }

    test('maps to the suggested database row with its id', async () => {
      const result = await renderWithUndoneDraft();

      await act(() => {
        result.current.resolveTag('QuickMeals', { type: 'use-suggested', resolvedItem: dbTag });
      });

      expect(result.current.getResolutionMappings().tagMappings.get('quickmeals')).toEqual(dbTag);
      expect(result.current.allResolved).toBe(true);
    });

    test('maps to the picked existing row id', async () => {
      const pickedTag = { id: 42, name: 'Fast Food' };
      const result = await renderWithUndoneDraft();

      await act(() => {
        result.current.resolveTag('QuickMeals', { type: 'pick-existing', resolvedItem: pickedTag });
      });

      expect(result.current.getResolutionMappings().tagMappings.get('quickmeals')!.id).toBe(42);
    });

    test('omits the key from mappings once skipped and reports all resolved', async () => {
      const result = await renderWithUndoneDraft();

      await act(() => {
        result.current.skipTag('QuickMeals');
      });

      expect(result.current.getResolutionMappings().tagMappings.has('quickmeals')).toBe(false);
      expect(result.current.allResolved).toBe(true);
    });

    test('keeps a sibling auto-resolved by the draft when the adding card is undone', async () => {
      const vegetarianDraft = { name: 'Vegetarian' };
      const { result } = await renderHook(() =>
        useValidationReviewState(
          [{ name: 'Végé' }, { name: 'vegetarian' }],
          [],
          createFindSimilarTags(),
          createFindSimilarIngredients()
        )
      );

      await act(() => {
        result.current.resolveTag('Végé', { type: 'add-new', resolvedItem: vegetarianDraft });
      });
      const siblingAfterAdd = result.current.tags.find(t => t.name === 'vegetarian');
      expect(siblingAfterAdd?.reviewState.status).toBe('resolved');
      expect(siblingAfterAdd?.reviewState.resolution?.resolvedItem).toEqual(vegetarianDraft);

      await act(() => {
        result.current.undoTag('Végé');
      });

      const siblingAfterUndo = result.current.tags.find(t => t.name === 'vegetarian');
      expect(siblingAfterUndo?.reviewState.status).toBe('resolved');
      const { tagMappings } = result.current.getResolutionMappings();
      expect([...tagMappings.entries()]).toEqual([['vegetarian', vegetarianDraft]]);
    });
  });

  describe('undoing the card that added a draft', () => {
    const italianDraft = { name: 'Italian' };

    test('stops suggesting the draft to pending cards', async () => {
      const { result } = await renderHook(() =>
        useValidationReviewState(
          [{ name: 'Italian' }, { name: 'Italan' }],
          [],
          createFindSimilarTags(),
          createFindSimilarIngredients()
        )
      );

      await act(() => {
        result.current.resolveTag('Italian', { type: 'add-new', resolvedItem: italianDraft });
      });
      expect(result.current.tags.find(t => t.name === 'Italan')?.similarItems).toContainEqual(
        italianDraft
      );
      await act(() => {
        result.current.undoTag('Italian');
      });

      expect(result.current.tags.find(t => t.name === 'Italan')?.similarItems).not.toContainEqual(
        italianDraft
      );
    });

    test('stops suggesting an ingredient draft to pending cards', async () => {
      const tomatoDraft = { name: 'Tomato', unit: 'g', type: ingredientType.vegetable, season: [] };
      const { result } = await renderHook(() =>
        useValidationReviewState(
          [],
          [
            { name: 'Tomato', unit: 'g', quantity: '200', type: ingredientType.vegetable },
            { name: 'Tomatoe', unit: 'g', quantity: '100', type: ingredientType.vegetable },
          ],
          createFindSimilarTags(),
          createFindSimilarIngredients()
        )
      );

      await act(() => {
        result.current.resolveIngredient('Tomato', { type: 'add-new', resolvedItem: tomatoDraft });
      });
      expect(
        result.current.ingredients.find(i => i.name === 'Tomatoe')?.similarItems
      ).toContainEqual(tomatoDraft);
      await act(() => {
        result.current.undoIngredient('Tomato');
      });

      expect(
        result.current.ingredients.find(i => i.name === 'Tomatoe')?.similarItems
      ).not.toContainEqual(tomatoDraft);
    });

    test('keeps suggesting the draft while a same-name sibling still adds it', async () => {
      const vegetarianDraft = { name: 'Vegetarian' };
      const { result } = await renderHook(() =>
        useValidationReviewState(
          [{ name: 'Végé' }, { name: 'vegetarian' }, { name: 'Vegetarain' }],
          [],
          createFindSimilarTags(),
          createFindSimilarIngredients()
        )
      );

      await act(() => {
        result.current.resolveTag('Végé', { type: 'add-new', resolvedItem: vegetarianDraft });
      });
      expect(result.current.tags.find(t => t.name === 'Vegetarain')?.similarItems).toContainEqual(
        vegetarianDraft
      );
      await act(() => {
        result.current.undoTag('Végé');
      });

      expect(result.current.tags.find(t => t.name === 'Vegetarain')?.similarItems).toContainEqual(
        vegetarianDraft
      );
    });

    test('keeps suggesting the draft while another card uses it as suggestion', async () => {
      const { result } = await renderHook(() =>
        useValidationReviewState(
          [{ name: 'Italian' }, { name: 'Italan' }, { name: 'Itallian' }],
          [],
          createFindSimilarTags(),
          createFindSimilarIngredients()
        )
      );

      await act(() => {
        result.current.resolveTag('Italian', { type: 'add-new', resolvedItem: italianDraft });
      });
      await act(() => {
        result.current.resolveTag('Italan', { type: 'use-suggested', resolvedItem: italianDraft });
      });
      await act(() => {
        result.current.undoTag('Italian');
      });

      expect(result.current.tags.find(t => t.name === 'Itallian')?.similarItems).toContainEqual(
        italianDraft
      );
    });

    test('updates cards that used the stale draft when the name is added again', async () => {
      const tomatoOriginal = {
        name: 'Tomato',
        unit: 'g',
        quantity: '200',
        type: ingredientType.vegetable,
      };
      const tomatoeOriginal = {
        name: 'Tomatoe',
        unit: 'g',
        quantity: '50',
        type: ingredientType.vegetable,
      };
      const staleDraft = { name: 'Tomato', unit: 'g', type: ingredientType.vegetable, season: [] };
      const freshDraft = { name: 'Tomato', unit: 'piece', type: ingredientType.fruit, season: [] };
      const { result } = await renderHook(() =>
        useValidationReviewState(
          [],
          [tomatoOriginal, tomatoeOriginal],
          createFindSimilarTags(),
          createFindSimilarIngredients()
        )
      );

      await act(() => {
        result.current.resolveIngredient('Tomato', { type: 'add-new', resolvedItem: staleDraft });
      });
      await act(() => {
        result.current.resolveIngredient('Tomatoe', {
          type: 'use-suggested',
          resolvedItem: staleDraft,
        });
      });
      await act(() => {
        result.current.undoIngredient('Tomato');
      });
      await act(() => {
        result.current.resolveIngredient('Tomato', { type: 'add-new', resolvedItem: freshDraft });
      });

      const { ingredientMappings } = result.current.getResolutionMappings();
      expect(ingredientMappings.get('tomatoe')).toEqual(freshDraft);
      const tomatoe = result.current.ingredients.find(i => i.name === 'Tomatoe');
      expect(tomatoe?.reviewState.resolution?.type).toBe('use-suggested');
    });
  });

  describe('undoing a card that used a draft suggestion', () => {
    test('keeps the draft among its suggestions next to the database ones', async () => {
      const dbItalyTag = { id: 11, name: 'Italy' };
      const italianDraft = { name: 'Italian' };
      const { result } = await renderHook(() =>
        useValidationReviewState(
          [{ name: 'Italian' }, { name: 'Italan' }],
          [],
          createFindSimilarTags({ italan: [dbItalyTag] }),
          createFindSimilarIngredients()
        )
      );

      await act(() => {
        result.current.resolveTag('Italian', { type: 'add-new', resolvedItem: italianDraft });
      });
      await act(() => {
        result.current.resolveTag('Italan', { type: 'use-suggested', resolvedItem: italianDraft });
      });
      await act(() => {
        result.current.undoTag('Italan');
      });

      const italanItem = result.current.tags.find(t => t.name === 'Italan');
      expect(italanItem?.similarItems).toEqual([dbItalyTag, italianDraft]);
    });
  });
});
