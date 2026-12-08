import {
  addIngredientMapping,
  addTagMapping,
  applyMappingsToRecipes,
  collectUniqueItems,
  getValidationProgress,
  initializeBatchValidation,
  persistDraftMappings,
} from '@utils/BatchValidation';
import {
  IngredientDraft,
  ingredientTableElement,
  ingredientType,
  TagDraft,
  tagTableElement,
} from '@customTypes/DatabaseElementTypes';
import { RecipeDatabase } from '@utils/RecipeDatabase';
import { BatchValidationState, ConvertedImportRecipe } from '@customTypes/BulkImportTypes';
import { PersistedMappings } from '@customTypes/ValidationTypes';

const persistedMappingsOf = (state: BatchValidationState): PersistedMappings => ({
  tagMappings: state.tagMappings as Map<string, tagTableElement>,
  ingredientMappings: state.ingredientMappings as Map<string, ingredientTableElement>,
});

const createMockRecipe = (
  title: string,
  tags: { id: number; name: string }[],
  ingredients: { name: string; quantity?: string; unit?: string }[]
): ConvertedImportRecipe => ({
  title,
  description: `${title} description`,
  imageUrl: 'https://example.com/image.jpg',
  persons: 4,
  time: 30,
  tags: tags,
  ingredients: ingredients.map((ing, index) => ({
    id: index,
    name: ing.name,
    unit: ing.unit ?? 'g',
    quantity: ing.quantity ?? '100',
    type: ingredientType.vegetable,
    season: [],
  })),
  preparation: [{ title: 'Step 1', description: 'Do something' }],
  sourceUrl: `https://example.com/${title.toLowerCase().replace(' ', '-')}`,
  sourceProvider: 'mock',
});

describe('BatchValidation', () => {
  describe('collectUniqueItems', () => {
    it('collects unique ingredients from single recipe', () => {
      const recipes = [
        createMockRecipe(
          'Test',
          [{ id: 1, name: 'Italian' }],
          [{ name: 'Chicken' }, { name: 'Tomato' }]
        ),
      ];

      const { uniqueIngredients } = collectUniqueItems(recipes);

      expect(uniqueIngredients.size).toBe(2);
      expect(uniqueIngredients.has('chicken')).toBe(true);
      expect(uniqueIngredients.has('tomato')).toBe(true);
    });

    it('collects unique tags from single recipe', () => {
      const recipes = [
        createMockRecipe(
          'Test',
          [
            { id: 1, name: 'Italian' },
            { id: 2, name: 'Quick' },
          ],
          [{ name: 'Chicken' }]
        ),
      ];

      const { uniqueTags } = collectUniqueItems(recipes);

      expect(uniqueTags.size).toBe(2);
      expect(uniqueTags.has('italian')).toBe(true);
      expect(uniqueTags.has('quick')).toBe(true);
    });

    it('deduplicates ingredients across recipes', () => {
      const recipes = [
        createMockRecipe('Recipe 1', [], [{ name: 'Chicken' }]),
        createMockRecipe('Recipe 2', [], [{ name: 'Chicken' }, { name: 'Tomato' }]),
      ];

      const { uniqueIngredients } = collectUniqueItems(recipes);

      expect(uniqueIngredients.size).toBe(2);
    });

    it('deduplicates tags across recipes', () => {
      const recipes = [
        createMockRecipe('Recipe 1', [{ id: 1, name: 'Italian' }], []),
        createMockRecipe(
          'Recipe 2',
          [
            { id: 1, name: 'Italian' },
            { id: 2, name: 'Quick' },
          ],
          []
        ),
      ];

      const { uniqueTags } = collectUniqueItems(recipes);

      expect(uniqueTags.size).toBe(2);
    });

    it('normalizes keys to lowercase', () => {
      const recipes = [
        createMockRecipe('Test', [{ id: 1, name: 'ITALIAN' }], [{ name: 'CHICKEN' }]),
      ];

      const { uniqueIngredients, uniqueTags } = collectUniqueItems(recipes);

      expect(uniqueIngredients.has('chicken')).toBe(true);
      expect(uniqueTags.has('italian')).toBe(true);
    });

    it('normalizes keys by trimming whitespace', () => {
      const recipes = [
        createMockRecipe('Test', [{ id: 1, name: '  Italian  ' }], [{ name: '  Chicken  ' }]),
      ];

      const { uniqueIngredients, uniqueTags } = collectUniqueItems(recipes);

      expect(uniqueIngredients.has('italian')).toBeFalsy();
      expect(uniqueIngredients.has('chicken')).toBe(true);
      expect(uniqueTags.has('italian')).toBe(true);
    });

    it('skips ingredients without names', () => {
      const recipes = [createMockRecipe('Test', [], [{ name: '' }, { name: 'Chicken' }])];

      const { uniqueIngredients } = collectUniqueItems(recipes);

      expect(uniqueIngredients.size).toBe(1);
    });

    it('collapses multiple whitespace in names', () => {
      const recipes = [
        createMockRecipe('Test', [], [{ name: 'Chicken   Breast' }, { name: 'Chicken Breast' }]),
      ];

      const { uniqueIngredients } = collectUniqueItems(recipes);

      expect(uniqueIngredients.size).toBe(1);
    });
  });

  describe('initializeBatchValidation', () => {
    it('passes all unique items to validation queue (no pre-computation)', () => {
      const recipes = [
        createMockRecipe(
          'Test',
          [
            { id: 1, name: 'Italian' },
            { id: 2, name: 'NewTag' },
          ],
          [{ name: 'Chicken' }, { name: 'NewIngredient' }]
        ),
      ];

      const state = initializeBatchValidation(recipes);

      expect(state.ingredientsToValidate).toHaveLength(2);
      expect(state.tagsToValidate).toHaveLength(2);
      expect(state.ingredientMappings.size).toBe(0);
      expect(state.tagMappings.size).toBe(0);
    });

    it('deduplicates items across recipes', () => {
      const recipes = [
        createMockRecipe('Recipe 1', [{ id: 1, name: 'Italian' }], [{ name: 'Chicken' }]),
        createMockRecipe(
          'Recipe 2',
          [
            { id: 1, name: 'Italian' },
            { id: 2, name: 'NewTag' },
          ],
          [{ name: 'Chicken' }, { name: 'NewIngredient' }]
        ),
      ];

      const state = initializeBatchValidation(recipes);

      expect(state.ingredientsToValidate).toHaveLength(2);
      expect(state.tagsToValidate).toHaveLength(2);
    });

    it('filters out ingredients without names', () => {
      const recipes = [createMockRecipe('Test', [], [{ name: '' }, { name: 'Chicken' }])];

      const state = initializeBatchValidation(recipes);

      expect(state.ingredientsToValidate).toHaveLength(1);
      expect(state.ingredientsToValidate[0]!.name).toBe('Chicken');
    });

    it('preserves ingredient original data in validation items', () => {
      const recipes = [
        createMockRecipe('Test', [], [{ name: 'Chicken', quantity: '500', unit: 'kg' }]),
      ];

      const state = initializeBatchValidation(recipes);

      const chickenItem = state.ingredientsToValidate.find(i => i.name === 'Chicken');
      expect(chickenItem?.quantity).toBe('500');
      expect(chickenItem?.unit).toBe('kg');
    });

    it('preserves tag data in validation items', () => {
      const recipes = [createMockRecipe('Test', [{ id: 99, name: 'MyTag' }], [])];

      const state = initializeBatchValidation(recipes);

      expect(state.tagsToValidate).toHaveLength(1);
      expect(state.tagsToValidate[0]!.name).toBe('MyTag');
    });

    it('starts with empty mappings (similarity handled by ValidationQueue)', () => {
      const recipes = [
        createMockRecipe('Test', [{ id: 1, name: 'Italian' }], [{ name: 'Chicken' }]),
      ];

      const state = initializeBatchValidation(recipes);

      expect(state.ingredientMappings.size).toBe(0);
      expect(state.tagMappings.size).toBe(0);
    });

    it('initializes uniqueIngredients and uniqueTags maps', () => {
      const recipes = [
        createMockRecipe(
          'Test',
          [{ id: 1, name: 'Italian' }],
          [{ name: 'Chicken' }, { name: 'Tomato' }]
        ),
      ];

      const state = initializeBatchValidation(recipes);

      expect(state.uniqueIngredients.size).toBe(2);
      expect(state.uniqueTags.size).toBe(1);
    });
  });

  describe('addIngredientMapping', () => {
    it('adds mapping to state', () => {
      const recipes = [createMockRecipe('Test', [], [{ name: 'NewIngredient' }])];
      const state = initializeBatchValidation(recipes);

      const validatedIngredient: ingredientTableElement = {
        id: 100,
        name: 'Validated Ingredient',
        unit: 'g',
        quantity: '',
        type: ingredientType.vegetable,
        season: [],
      };

      addIngredientMapping(state, 'NewIngredient', validatedIngredient);

      expect(state.ingredientMappings.get('newingredient')?.name).toBe('Validated Ingredient');
    });

    it('normalizes key to lowercase', () => {
      const recipes = [createMockRecipe('Test', [], [{ name: 'NEW INGREDIENT' }])];
      const state = initializeBatchValidation(recipes);

      const validatedIngredient: ingredientTableElement = {
        id: 100,
        name: 'Validated',
        unit: 'g',
        quantity: '',
        type: ingredientType.vegetable,
        season: [],
      };

      addIngredientMapping(state, 'NEW INGREDIENT', validatedIngredient);

      expect(state.ingredientMappings.has('new ingredient')).toBe(true);
    });
  });

  describe('addTagMapping', () => {
    it('adds mapping to state', () => {
      const recipes = [createMockRecipe('Test', [{ id: 1, name: 'NewTag' }], [])];
      const state = initializeBatchValidation(recipes);

      const validatedTag: tagTableElement = { id: 100, name: 'Validated Tag' };

      addTagMapping(state, 'NewTag', validatedTag);

      expect(state.tagMappings.get('newtag')?.name).toBe('Validated Tag');
    });

    it('normalizes key to lowercase', () => {
      const recipes = [createMockRecipe('Test', [{ id: 1, name: 'NEW TAG' }], [])];
      const state = initializeBatchValidation(recipes);

      const validatedTag: tagTableElement = { id: 100, name: 'Validated' };

      addTagMapping(state, 'NEW TAG', validatedTag);

      expect(state.tagMappings.has('new tag')).toBe(true);
    });
  });

  describe('applyMappingsToRecipes', () => {
    it('applies all mappings correctly', () => {
      const recipes = [
        createMockRecipe('Test Recipe', [{ id: 1, name: 'Italian' }], [{ name: 'Chicken' }]),
      ];
      const state = initializeBatchValidation(recipes);

      addTagMapping(state, 'Italian', { id: 1, name: 'Italian' });
      addIngredientMapping(state, 'Chicken', {
        id: 1,
        name: 'Chicken',
        unit: 'g',
        quantity: '',
        type: ingredientType.meat,
        season: [],
      });

      const validatedRecipes = applyMappingsToRecipes(recipes, persistedMappingsOf(state), 4);

      expect(validatedRecipes).toHaveLength(1);
      expect(validatedRecipes[0]!.ingredients[0]!.name).toBe('Chicken');
      expect(validatedRecipes[0]!.tags[0]!.name).toBe('Italian');
    });

    it('preserves quantity and unit from original import', () => {
      const recipes = [
        createMockRecipe('Test', [], [{ name: 'Chicken', quantity: '500', unit: 'kg' }]),
      ];
      const state = initializeBatchValidation(recipes);

      addIngredientMapping(state, 'Chicken', {
        id: 1,
        name: 'Chicken',
        unit: 'g',
        quantity: '',
        type: ingredientType.meat,
        season: [],
      });

      const validatedRecipes = applyMappingsToRecipes(recipes, persistedMappingsOf(state), 4);

      expect(validatedRecipes[0]!.ingredients[0]!.quantity).toBe('500');
      expect(validatedRecipes[0]!.ingredients[0]!.unit).toBe('kg');
    });

    it('uses mapped ingredient properties for unmapped fields', () => {
      const recipes = [createMockRecipe('Test', [], [{ name: 'Chicken', quantity: '', unit: '' }])];
      const state = initializeBatchValidation(recipes);

      addIngredientMapping(state, 'Chicken', {
        id: 1,
        name: 'Chicken',
        unit: 'g',
        quantity: '',
        type: ingredientType.meat,
        season: [],
      });

      const validatedRecipes = applyMappingsToRecipes(recipes, persistedMappingsOf(state), 4);

      expect(validatedRecipes[0]!.ingredients[0]!.type).toBe(ingredientType.meat);
    });

    it('skips unmapped ingredients', () => {
      const recipes = [createMockRecipe('Test', [], [{ name: 'UnknownIngredient' }])];
      const state = initializeBatchValidation(recipes);

      const validatedRecipes = applyMappingsToRecipes(recipes, persistedMappingsOf(state), 4);

      expect(validatedRecipes[0]!.ingredients).toHaveLength(0);
    });

    it('skips unmapped tags', () => {
      const recipes = [
        createMockRecipe('Test', [{ id: 1, name: 'UnknownTag' }], [{ name: 'Chicken' }]),
      ];
      const state = initializeBatchValidation(recipes);

      addIngredientMapping(state, 'Chicken', {
        id: 1,
        name: 'Chicken',
        unit: 'g',
        quantity: '',
        type: ingredientType.meat,
        season: [],
      });

      const validatedRecipes = applyMappingsToRecipes(recipes, persistedMappingsOf(state), 4);

      expect(validatedRecipes[0]!.tags).toHaveLength(0);
    });

    it('preserves recipe metadata', () => {
      const recipes = [
        createMockRecipe('Test Recipe', [{ id: 1, name: 'Italian' }], [{ name: 'Chicken' }]),
      ];
      const state = initializeBatchValidation(recipes);

      addTagMapping(state, 'Italian', { id: 1, name: 'Italian' });
      addIngredientMapping(state, 'Chicken', {
        id: 1,
        name: 'Chicken',
        unit: 'g',
        quantity: '',
        type: ingredientType.meat,
        season: [],
      });

      const validatedRecipes = applyMappingsToRecipes(recipes, persistedMappingsOf(state), 4);

      expect(validatedRecipes[0]!.title).toBe('Test Recipe');
      expect(validatedRecipes[0]!.description).toBe('Test Recipe description');
      expect(validatedRecipes[0]!.persons).toBe(4);
      expect(validatedRecipes[0]!.time).toBe(30);
    });

    it('handles multiple recipes', () => {
      const recipes = [
        createMockRecipe('Recipe 1', [{ id: 1, name: 'Italian' }], [{ name: 'Chicken' }]),
        createMockRecipe('Recipe 2', [{ id: 2, name: 'Quick' }], [{ name: 'Tomato' }]),
      ];
      const state = initializeBatchValidation(recipes);

      addTagMapping(state, 'Italian', { id: 1, name: 'Italian' });
      addTagMapping(state, 'Quick', { id: 3, name: 'Quick' });
      addIngredientMapping(state, 'Chicken', {
        id: 1,
        name: 'Chicken',
        unit: 'g',
        quantity: '',
        type: ingredientType.meat,
        season: [],
      });
      addIngredientMapping(state, 'Tomato', {
        id: 2,
        name: 'Tomato',
        unit: 'piece',
        quantity: '',
        type: ingredientType.vegetable,
        season: [],
      });

      const validatedRecipes = applyMappingsToRecipes(recipes, persistedMappingsOf(state), 4);

      expect(validatedRecipes).toHaveLength(2);
      expect(validatedRecipes[0]!.title).toBe('Recipe 1');
      expect(validatedRecipes[1]!.title).toBe('Recipe 2');
    });

    it('uses defaultPersons instead of recipe persons', () => {
      const recipes = [
        {
          ...createMockRecipe('Test Recipe', [{ id: 1, name: 'Italian' }], [{ name: 'Chicken' }]),
          persons: 2,
        },
      ];
      const state = initializeBatchValidation(recipes);

      addTagMapping(state, 'Italian', { id: 1, name: 'Italian' });
      addIngredientMapping(state, 'Chicken', {
        id: 1,
        name: 'Chicken',
        unit: 'g',
        quantity: '',
        type: ingredientType.meat,
        season: [],
      });

      const validatedRecipes = applyMappingsToRecipes(recipes, persistedMappingsOf(state), 4);

      expect(validatedRecipes[0]!.persons).toBe(4);
    });

    it('scales ingredient quantities when recipe.persons differs from defaultPersons (ratio > 1)', () => {
      const recipes = [
        {
          ...createMockRecipe('Test Recipe', [], [{ name: 'Chicken', quantity: '100', unit: 'g' }]),
          persons: 2,
        },
      ];
      const state = initializeBatchValidation(recipes);

      addIngredientMapping(state, 'Chicken', {
        id: 1,
        name: 'Chicken',
        unit: 'g',
        quantity: '',
        type: ingredientType.meat,
        season: [],
      });

      const validatedRecipes = applyMappingsToRecipes(recipes, persistedMappingsOf(state), 4);

      expect(validatedRecipes[0]!.ingredients[0]!.quantity).toBe('200');
    });

    it('scales ingredient quantities when recipe.persons differs from defaultPersons (ratio < 1)', () => {
      const recipes = [
        {
          ...createMockRecipe('Test Recipe', [], [{ name: 'Chicken', quantity: '100', unit: 'g' }]),
          persons: 4,
        },
      ];
      const state = initializeBatchValidation(recipes);

      addIngredientMapping(state, 'Chicken', {
        id: 1,
        name: 'Chicken',
        unit: 'g',
        quantity: '',
        type: ingredientType.meat,
        season: [],
      });

      const validatedRecipes = applyMappingsToRecipes(recipes, persistedMappingsOf(state), 2);

      expect(validatedRecipes[0]!.ingredients[0]!.quantity).toBe('50');
    });

    it('does not scale when recipe.persons equals defaultPersons', () => {
      const recipes = [
        {
          ...createMockRecipe('Test Recipe', [], [{ name: 'Chicken', quantity: '100', unit: 'g' }]),
          persons: 4,
        },
      ];
      const state = initializeBatchValidation(recipes);

      addIngredientMapping(state, 'Chicken', {
        id: 1,
        name: 'Chicken',
        unit: 'g',
        quantity: '',
        type: ingredientType.meat,
        season: [],
      });

      const validatedRecipes = applyMappingsToRecipes(recipes, persistedMappingsOf(state), 4);

      expect(validatedRecipes[0]!.ingredients[0]!.quantity).toBe('100');
    });

    it('does not scale when recipe.persons is 0', () => {
      const recipes = [
        {
          ...createMockRecipe('Test Recipe', [], [{ name: 'Chicken', quantity: '100', unit: 'g' }]),
          persons: 0,
        },
      ];
      const state = initializeBatchValidation(recipes);

      addIngredientMapping(state, 'Chicken', {
        id: 1,
        name: 'Chicken',
        unit: 'g',
        quantity: '',
        type: ingredientType.meat,
        season: [],
      });

      const validatedRecipes = applyMappingsToRecipes(recipes, persistedMappingsOf(state), 4);

      expect(validatedRecipes[0]!.ingredients[0]!.quantity).toBe('100');
    });

    it('preserves null/empty quantity when scaling', () => {
      const recipes = [
        {
          ...createMockRecipe('Test Recipe', [], [{ name: 'Chicken', quantity: '', unit: 'g' }]),
          persons: 2,
        },
      ];
      const state = initializeBatchValidation(recipes);

      addIngredientMapping(state, 'Chicken', {
        id: 1,
        name: 'Chicken',
        unit: 'g',
        quantity: '',
        type: ingredientType.meat,
        season: [],
      });

      const validatedRecipes = applyMappingsToRecipes(recipes, persistedMappingsOf(state), 4);

      expect(validatedRecipes[0]!.ingredients[0]!.quantity).toBe('');
    });

    it('scales across multiple ingredients in same recipe', () => {
      const recipes = [
        {
          ...createMockRecipe(
            'Test Recipe',
            [],
            [
              { name: 'Chicken', quantity: '100', unit: 'g' },
              { name: 'Tomato', quantity: '200', unit: 'g' },
            ]
          ),
          persons: 2,
        },
      ];
      const state = initializeBatchValidation(recipes);

      addIngredientMapping(state, 'Chicken', {
        id: 1,
        name: 'Chicken',
        unit: 'g',
        quantity: '',
        type: ingredientType.meat,
        season: [],
      });
      addIngredientMapping(state, 'Tomato', {
        id: 2,
        name: 'Tomato',
        unit: 'g',
        quantity: '',
        type: ingredientType.vegetable,
        season: [],
      });

      const validatedRecipes = applyMappingsToRecipes(recipes, persistedMappingsOf(state), 4);

      expect(validatedRecipes[0]!.ingredients[0]!.quantity).toBe('200');
      expect(validatedRecipes[0]!.ingredients[1]!.quantity).toBe('400');
    });

    it('scales quantities independently per recipe when multiple recipes have different person counts', () => {
      const recipe1 = {
        ...createMockRecipe('Recipe 1', [], [{ name: 'Chicken', quantity: '100', unit: 'g' }]),
        persons: 2,
      };
      const recipe2 = {
        ...createMockRecipe('Recipe 2', [], [{ name: 'Chicken', quantity: '100', unit: 'g' }]),
        persons: 4,
      };
      const state = initializeBatchValidation([recipe1, recipe2]);

      addIngredientMapping(state, 'Chicken', {
        id: 1,
        name: 'Chicken',
        unit: 'g',
        quantity: '',
        type: ingredientType.meat,
        season: [],
      });

      const validatedRecipes = applyMappingsToRecipes(
        [recipe1, recipe2],
        persistedMappingsOf(state),
        4
      );

      expect(validatedRecipes[0]!.ingredients[0]!.quantity).toBe('200');
      expect(validatedRecipes[1]!.ingredients[0]!.quantity).toBe('100');
    });

    it('scales with a non-integer ratio (factor 1.5)', () => {
      const recipes = [
        {
          ...createMockRecipe('Test Recipe', [], [{ name: 'Chicken', quantity: '100', unit: 'g' }]),
          persons: 2,
        },
      ];
      const state = initializeBatchValidation(recipes);

      addIngredientMapping(state, 'Chicken', {
        id: 1,
        name: 'Chicken',
        unit: 'g',
        quantity: '',
        type: ingredientType.meat,
        season: [],
      });

      const validatedRecipes = applyMappingsToRecipes(recipes, persistedMappingsOf(state), 3);

      expect(validatedRecipes[0]!.ingredients[0]!.quantity).toBe('150');
    });

    it('keeps each recipe own quantity and note instead of the mapping ones', () => {
      const recipeWithQuantity = createMockRecipe(
        'With quantity',
        [],
        [{ name: 'Basil', quantity: '10', unit: 'g' }]
      );
      recipeWithQuantity.ingredients[0]!.note = 'fresh';
      const recipeWithoutQuantity = createMockRecipe(
        'Without quantity',
        [],
        [{ name: 'Basil', quantity: '', unit: 'g' }]
      );
      const recipes = [recipeWithQuantity, recipeWithoutQuantity];
      const state = initializeBatchValidation(recipes);

      addIngredientMapping(state, 'Basil', {
        id: 1,
        name: 'Basil',
        unit: 'g',
        quantity: '10',
        note: 'fresh',
        type: ingredientType.spice,
        season: [],
      });

      const validatedRecipes = applyMappingsToRecipes(recipes, persistedMappingsOf(state), 4);

      expect(validatedRecipes[0]!.ingredients[0]).toEqual(
        expect.objectContaining({ quantity: '10', note: 'fresh' })
      );
      expect(validatedRecipes[1]!.ingredients[0]!.quantity).toBe('');
      expect(validatedRecipes[1]!.ingredients[0]!.note).toBeUndefined();
    });

    it('preserves quantity as-is when recipe.persons is 0', () => {
      const recipes = [
        {
          ...createMockRecipe('Test Recipe', [], [{ name: 'Chicken', quantity: '100', unit: 'g' }]),
          persons: 0,
        },
      ];
      const state = initializeBatchValidation(recipes);

      addIngredientMapping(state, 'Chicken', {
        id: 1,
        name: 'Chicken',
        unit: 'g',
        quantity: '100',
        type: ingredientType.meat,
        season: [],
      });

      const validatedRecipes = applyMappingsToRecipes(recipes, persistedMappingsOf(state), 4);

      expect(validatedRecipes[0]!.ingredients[0]!.quantity).toBe('100');
    });
  });

  describe('getValidationProgress', () => {
    it('returns zero validated counts before any mappings added', () => {
      const recipes = [
        createMockRecipe(
          'Test',
          [{ id: 1, name: 'Italian' }],
          [{ name: 'Chicken' }, { name: 'Tomato' }]
        ),
      ];
      const state = initializeBatchValidation(recipes);

      const progress = getValidationProgress(state);

      expect(progress.totalIngredients).toBe(2);
      expect(progress.validatedIngredients).toBe(0);
      expect(progress.remainingIngredients).toBe(2);
      expect(progress.totalTags).toBe(1);
      expect(progress.validatedTags).toBe(0);
      expect(progress.remainingTags).toBe(1);
    });

    it('updates after adding mappings', () => {
      const recipes = [
        createMockRecipe('Test', [{ id: 1, name: 'NewTag' }], [{ name: 'NewIngredient' }]),
      ];
      const state = initializeBatchValidation(recipes);

      let progress = getValidationProgress(state);
      expect(progress.remainingIngredients).toBe(1);
      expect(progress.remainingTags).toBe(1);

      addIngredientMapping(state, 'NewIngredient', {
        id: 100,
        name: 'Validated',
        unit: 'g',
        quantity: '',
        type: ingredientType.vegetable,
        season: [],
      });
      addTagMapping(state, 'NewTag', { id: 100, name: 'Validated Tag' });

      progress = getValidationProgress(state);
      expect(progress.validatedIngredients).toBe(1);
      expect(progress.validatedTags).toBe(1);
    });

    it('reflects total unique items across all recipes', () => {
      const recipes = [
        createMockRecipe('Recipe 1', [{ id: 1, name: 'Italian' }], [{ name: 'Chicken' }]),
        createMockRecipe('Recipe 2', [{ id: 1, name: 'Italian' }], [{ name: 'Tomato' }]),
      ];
      const state = initializeBatchValidation(recipes);

      const progress = getValidationProgress(state);

      expect(progress.totalIngredients).toBe(2);
      expect(progress.totalTags).toBe(1);
    });
  });
});

describe('persistDraftMappings', () => {
  const database = RecipeDatabase.getInstance();
  const addTag = (tag: TagDraft) => database.addTag(tag);
  const addIngredient = (ingredient: IngredientDraft) => database.addIngredient(ingredient);
  const draftFlour: IngredientDraft = {
    name: 'Flour',
    unit: 'g',
    quantity: '200',
    note: 'sifted',
    type: ingredientType.cereal,
    season: [],
  };

  beforeEach(async () => {
    await database.init();
  });

  afterEach(async () => {
    await database.closeAndReset();
  });

  test('returns empty mappings without inserting when given empty maps', async () => {
    const result = await persistDraftMappings(
      { tagMappings: new Map(), ingredientMappings: new Map() },
      addTag,
      addIngredient
    );

    expect(result.tagMappings.size).toBe(0);
    expect(result.ingredientMappings.size).toBe(0);
    expect(database.get_tags()).toEqual([]);
    expect(database.get_ingredients()).toEqual([]);
  });

  test('keeps entries that already have an id without inserting them', async () => {
    const existingTag = await database.addTag({ name: 'Italian' });
    const existingIngredient = await database.addIngredient(draftFlour);

    const result = await persistDraftMappings(
      {
        tagMappings: new Map([['italian', existingTag]]),
        ingredientMappings: new Map([['flour', existingIngredient]]),
      },
      addTag,
      addIngredient
    );

    expect(result.tagMappings.get('italian')).toEqual(existingTag);
    expect(result.ingredientMappings.get('flour')).toEqual(existingIngredient);
    expect(database.get_tags()).toHaveLength(1);
    expect(database.get_ingredients()).toHaveLength(1);
  });

  test('inserts a draft tag and writes its id back', async () => {
    const result = await persistDraftMappings(
      { tagMappings: new Map([['dessert', { name: 'Dessert' }]]), ingredientMappings: new Map() },
      addTag,
      addIngredient
    );

    const insertedTag = database.get_tags().find(tag => tag.name === 'Dessert');
    expect(insertedTag).toBeDefined();
    expect(result.tagMappings.get('dessert')).toEqual(insertedTag);
  });

  test('inserts one tag for several keys resolving to the same normalized draft name', async () => {
    const result = await persistDraftMappings(
      {
        tagMappings: new Map<string, TagDraft>([
          ['dessert', { name: 'Dessert' }],
          ['desserts', { name: ' dessert ' }],
        ]),
        ingredientMappings: new Map(),
      },
      addTag,
      addIngredient
    );

    expect(database.get_tags()).toHaveLength(1);
    expect(result.tagMappings.get('dessert')!.id).toBe(result.tagMappings.get('desserts')!.id);
  });

  test('reuses the id of an existing ingredient sharing the draft normalized name', async () => {
    const existingFlour = await database.addIngredient(draftFlour);

    const result = await persistDraftMappings(
      {
        tagMappings: new Map(),
        ingredientMappings: new Map<string, IngredientDraft>([
          ['flours', { ...draftFlour, name: 'flour', quantity: '50' }],
          ['flour', existingFlour],
        ]),
      },
      addTag,
      addIngredient
    );

    expect(database.get_ingredients()).toHaveLength(1);
    expect(result.ingredientMappings.get('flours')!.id).toBe(existingFlour.id);
  });

  test('reuses the id of an existing tag sharing the draft normalized name', async () => {
    const existingDessert = await database.addTag({ name: 'Dessert' });

    const result = await persistDraftMappings(
      {
        tagMappings: new Map<string, TagDraft>([
          ['dessert', existingDessert],
          ['desserts', { name: 'dessert' }],
        ]),
        ingredientMappings: new Map(),
      },
      addTag,
      addIngredient
    );

    expect(database.get_tags()).toHaveLength(1);
    expect(result.tagMappings.get('desserts')!.id).toBe(existingDessert.id);
  });

  test('inserts a draft ingredient once and maps every occurrence to the inserted row', async () => {
    const result = await persistDraftMappings(
      {
        tagMappings: new Map(),
        ingredientMappings: new Map([
          ['flour', draftFlour],
          ['flours', { ...draftFlour, quantity: '50', note: undefined }],
        ]),
      },
      addTag,
      addIngredient
    );

    expect(database.get_ingredients()).toHaveLength(1);
    const insertedId = database.get_ingredients()[0]!.id;
    expect(result.ingredientMappings.get('flour')!.id).toBe(insertedId);
    expect(result.ingredientMappings.get('flours')).toBe(result.ingredientMappings.get('flour'));
  });

  test('rejects without inserting anything when the only tag insert fails', async () => {
    const failingAddTag = jest.fn().mockRejectedValue(new Error('insert failed'));
    const addIngredientSpy = jest.fn(addIngredient);

    await expect(
      persistDraftMappings(
        {
          tagMappings: new Map([['dessert', { name: 'Dessert' }]]),
          ingredientMappings: new Map([['flour', draftFlour]]),
        },
        failingAddTag,
        addIngredientSpy
      )
    ).rejects.toThrow('insert failed');

    expect(database.get_tags()).toEqual([]);
    expect(database.get_ingredients()).toEqual([]);
    expect(addIngredientSpy).not.toHaveBeenCalled();
  });

  test('keeps the first tag and stops before ingredients when the second tag insert fails', async () => {
    const addTagFailingOnSecondCall = jest
      .fn(addTag)
      .mockImplementationOnce(addTag)
      .mockRejectedValueOnce(new Error('second insert failed'));
    const addIngredientSpy = jest.fn(addIngredient);

    await expect(
      persistDraftMappings(
        {
          tagMappings: new Map<string, TagDraft>([
            ['dessert', { name: 'Dessert' }],
            ['italian', { name: 'Italian' }],
          ]),
          ingredientMappings: new Map([['flour', draftFlour]]),
        },
        addTagFailingOnSecondCall,
        addIngredientSpy
      )
    ).rejects.toThrow('second insert failed');

    expect(addTagFailingOnSecondCall).toHaveBeenCalledTimes(2);
    expect(database.get_tags().map(tag => tag.name)).toEqual(['Dessert']);
    expect(database.get_ingredients()).toEqual([]);
    expect(addIngredientSpy).not.toHaveBeenCalled();
  });

  test('maps deduped drafts to the persisted row', async () => {
    const flourAsCondimentInKg: IngredientDraft = {
      ...draftFlour,
      unit: 'kg',
      quantity: '1',
      note: 'bulk',
      type: ingredientType.condiment,
    };

    const result = await persistDraftMappings(
      {
        tagMappings: new Map<string, TagDraft>([
          ['dessert', { name: 'Dessert' }],
          ['desserts', { name: ' dessert ' }],
        ]),
        ingredientMappings: new Map([
          ['flour', draftFlour],
          ['flour powder', flourAsCondimentInKg],
        ]),
      },
      addTag,
      addIngredient
    );

    const [persistedTag] = database.get_tags();
    const [persistedFlour] = database.get_ingredients();
    expect(result.tagMappings.get('desserts')).toEqual(persistedTag);
    expect(result.ingredientMappings.get('flour powder')!.id).toBe(persistedFlour!.id);
    expect(result.ingredientMappings.get('flour powder')).toBe(
      result.ingredientMappings.get('flour')
    );
  });

  test('inserts same-name ingredient drafts once with the first draft fields', async () => {
    const addIngredientSpy = jest.fn(addIngredient);
    const flourAsCondimentInKg: IngredientDraft = {
      ...draftFlour,
      unit: 'kg',
      type: ingredientType.condiment,
    };

    const result = await persistDraftMappings(
      {
        tagMappings: new Map(),
        ingredientMappings: new Map([
          ['flour', draftFlour],
          ['flour powder', flourAsCondimentInKg],
        ]),
      },
      addTag,
      addIngredientSpy
    );

    expect(addIngredientSpy).toHaveBeenCalledTimes(1);
    expect(addIngredientSpy).toHaveBeenCalledWith(draftFlour);
    expect(database.get_ingredients()).toHaveLength(1);
    expect(database.get_ingredients()[0]!.type).toBe(ingredientType.cereal);
    expect(database.get_ingredients()[0]!.unit).toBe('g');
    expect(result.ingredientMappings.get('flour')!.id).toBe(
      result.ingredientMappings.get('flour powder')!.id
    );
  });

  test('inserts accent variants of a draft name as separate rows', async () => {
    const addIngredientSpy = jest.fn(addIngredient);

    const result = await persistDraftMappings(
      {
        tagMappings: new Map(),
        ingredientMappings: new Map([
          ['crème', { ...draftFlour, name: 'Crème' }],
          ['creme', { ...draftFlour, name: 'Creme' }],
        ]),
      },
      addTag,
      addIngredientSpy
    );

    expect(addIngredientSpy).toHaveBeenCalledTimes(2);
    expect(database.get_ingredients().map(ingredient => ingredient.name)).toEqual([
      'Crème',
      'Creme',
    ]);
    expect(result.ingredientMappings.get('crème')!.id).not.toBe(
      result.ingredientMappings.get('creme')!.id
    );
  });

  test('inserts a tag and an ingredient sharing a name as distinct rows', async () => {
    const result = await persistDraftMappings(
      {
        tagMappings: new Map([['chocolate', { name: 'Chocolate' }]]),
        ingredientMappings: new Map([['chocolate', { ...draftFlour, name: 'Chocolate' }]]),
      },
      addTag,
      addIngredient
    );

    expect(database.get_tags().map(tag => tag.name)).toEqual(['Chocolate']);
    expect(database.get_ingredients().map(ingredient => ingredient.name)).toEqual(['Chocolate']);
    expect(result.tagMappings.get('chocolate')!.id).toBe(database.get_tags()[0]!.id);
    expect(result.ingredientMappings.get('chocolate')!.id).toBe(database.get_ingredients()[0]!.id);
  });

  test('waits for each tag insert to resolve before starting the next one', async () => {
    let resolveFirstInsert: (tag: tagTableElement) => void = () => undefined;
    const deferredAddTag = jest
      .fn<Promise<tagTableElement>, [TagDraft]>()
      .mockImplementationOnce(
        () =>
          new Promise<tagTableElement>(resolve => {
            resolveFirstInsert = resolve;
          })
      )
      .mockResolvedValueOnce({ id: 2, name: 'Italian' });

    const pendingPersist = persistDraftMappings(
      {
        tagMappings: new Map<string, TagDraft>([
          ['dessert', { name: 'Dessert' }],
          ['italian', { name: 'Italian' }],
        ]),
        ingredientMappings: new Map(),
      },
      deferredAddTag,
      addIngredient
    );
    await Promise.resolve();
    await Promise.resolve();

    expect(deferredAddTag).toHaveBeenCalledTimes(1);

    resolveFirstInsert({ id: 1, name: 'Dessert' });
    const result = await pendingPersist;

    expect(deferredAddTag).toHaveBeenCalledTimes(2);
    expect(result.tagMappings.get('dessert')!.id).toBe(1);
    expect(result.tagMappings.get('italian')!.id).toBe(2);
  });
});
