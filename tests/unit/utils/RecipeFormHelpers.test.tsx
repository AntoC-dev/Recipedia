import {
  buildRecipeDescriptionProps,
  buildRecipeImageProps,
  buildRecipeNutritionProps,
  buildRecipePersonsProps,
  buildRecipeSourceUrlProps,
  buildRecipeTagsProps,
  buildRecipeTimeProps,
  buildRecipeTitleProps,
  convertModeFromProps,
  getMissingFieldsErrorContent,
  getServingsScaledFrom,
  getValidationButtonConfig,
  IMAGE_BUTTON_CONFIG,
  isPreparationStepBlank,
  scaleRecipeForSave,
} from '@utils/RecipeFormHelpers';
import { recipeStateType } from '@customTypes/ScreenTypes';
import {
  recipeColumnsNames,
  ingredientType,
  recipeTableElement,
} from '@customTypes/DatabaseElementTypes';
import { defaultValueNumber } from '@utils/Constants';
import { Icons } from '@assets/Icons';

describe('RecipeFormHelpers', () => {
  describe('convertModeFromProps', () => {
    test('converts readOnly mode correctly', () => {
      expect(convertModeFromProps('readOnly')).toBe(recipeStateType.readOnly);
    });

    test('converts edit mode correctly', () => {
      expect(convertModeFromProps('edit')).toBe(recipeStateType.edit);
    });

    test('converts addManually mode correctly', () => {
      expect(convertModeFromProps('addManually')).toBe(recipeStateType.addManual);
    });

    test('converts addFromPic mode correctly', () => {
      expect(convertModeFromProps('addFromPic')).toBe(recipeStateType.addOCR);
    });

    test('converts addFromScrape mode correctly', () => {
      expect(convertModeFromProps('addFromScrape')).toBe(recipeStateType.addScrape);
    });
  });

  describe('getServingsScaledFrom', () => {
    test('returns the entered count when it differs from the default', () => {
      expect(getServingsScaledFrom(2, 4)).toBe(2);
    });

    test('returns undefined when entered equals the default', () => {
      expect(getServingsScaledFrom(4, 4)).toBeUndefined();
    });

    test('returns undefined when entered is zero', () => {
      expect(getServingsScaledFrom(0, 4)).toBeUndefined();
    });

    test('returns undefined when entered is negative', () => {
      expect(getServingsScaledFrom(-3, 4)).toBeUndefined();
    });
  });

  describe('scaleRecipeForSave', () => {
    const baseRecipe: recipeTableElement = {
      id: 1,
      image_Source: 'test.jpg',
      title: 'Test Recipe',
      description: 'Test',
      tags: [],
      persons: 4,
      ingredients: [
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
          type: ingredientType.sugar,
          season: [],
        },
      ],
      season: [],
      preparation: [],
      time: 30,
    };

    test('returns unchanged recipe when persons match default', () => {
      const result = scaleRecipeForSave(baseRecipe, 4);
      expect(result).toBe(baseRecipe);
    });

    test('returns unchanged recipe when persons is 0', () => {
      const zeroPersonsRecipe = { ...baseRecipe, persons: 0 };
      const result = scaleRecipeForSave(zeroPersonsRecipe, 4);
      expect(result).toBe(zeroPersonsRecipe);
    });

    test('returns unchanged recipe when persons is negative', () => {
      const negativePersonsRecipe = { ...baseRecipe, persons: -1 };
      const result = scaleRecipeForSave(negativePersonsRecipe, 4);
      expect(result).toBe(negativePersonsRecipe);
    });

    test('scales ingredients down when recipe has more persons than default', () => {
      const morePersonsRecipe = { ...baseRecipe, persons: 8 };
      const result = scaleRecipeForSave(morePersonsRecipe, 4);

      expect(result.persons).toBe(4);
      expect(result.ingredients[0]!.quantity).toBe('100');
      expect(result.ingredients[1]!.quantity).toBe('50');
    });

    test('scales ingredients up when recipe has fewer persons than default', () => {
      const fewerPersonsRecipe = { ...baseRecipe, persons: 2 };
      const result = scaleRecipeForSave(fewerPersonsRecipe, 4);

      expect(result.persons).toBe(4);
      expect(result.ingredients[0]!.quantity).toBe('400');
      expect(result.ingredients[1]!.quantity).toBe('200');
    });

    test('handles ingredients without quantity', () => {
      const recipeWithNoQuantity: recipeTableElement = {
        ...baseRecipe,
        persons: 2,
        ingredients: [
          {
            id: 1,
            name: 'Salt',
            unit: 'pinch',
            quantity: undefined,
            type: ingredientType.condiment,
            season: [],
          },
        ],
      };
      const result = scaleRecipeForSave(recipeWithNoQuantity, 4);

      expect(result.ingredients[0]!.quantity).toBeUndefined();
    });
  });

  describe('getMissingFieldsErrorContent', () => {
    const mockT = (key: string) => key;

    test('returns singular title and content for single missing element', () => {
      const result = getMissingFieldsErrorContent(['Image'], mockT);
      expect(result.title).toBe('alerts.missingElements.titleSingular');
      expect(result.content).toContain('Image');
    });

    test('returns plural title and content for multiple missing elements', () => {
      const result = getMissingFieldsErrorContent(['Image', 'Title', 'Ingredients'], mockT);
      expect(result.title).toBe('alerts.missingElements.titlePlural');
      expect(result.content).toContain('Image');
      expect(result.content).toContain('Title');
      expect(result.content).toContain('Ingredients');
    });

    test('uses special nutrition message for nutrition field', () => {
      const result = getMissingFieldsErrorContent(['alerts.missingElements.nutrition'], mockT);
      expect(result.content).toBe('alerts.missingElements.messageSingularNutrition');
    });

    test('uses singular beginning+ending message for non-nutrition single element', () => {
      const result = getMissingFieldsErrorContent(['Title'], mockT);
      expect(result.content).toContain('alerts.missingElements.messageSingularBeginning');
      expect(result.content).toContain('Title');
      expect(result.content).toContain('alerts.missingElements.messageSingularEnding');
    });

    test('formats plural content with bullet list', () => {
      const result = getMissingFieldsErrorContent(['Field1', 'Field2'], mockT);
      expect(result.content).toContain('\n\t- Field1');
      expect(result.content).toContain('\n\t- Field2');
    });

    test('returns plural for exactly 2 elements', () => {
      const result = getMissingFieldsErrorContent(['A', 'B'], mockT);
      expect(result.title).toBe('alerts.missingElements.titlePlural');
    });
  });

  describe('getValidationButtonConfig', () => {
    const mockT = (key: string) => key;

    test('returns readOnly config for readOnly mode', () => {
      const result = getValidationButtonConfig(recipeStateType.readOnly, mockT);
      expect(result.text).toBe('validateReadOnly');
      expect(result.type).toBe('readOnly');
    });

    test('returns edit config for edit mode', () => {
      const result = getValidationButtonConfig(recipeStateType.edit, mockT);
      expect(result.text).toBe('validateEdit');
      expect(result.type).toBe('edit');
    });

    test('returns add config for addManual mode', () => {
      const result = getValidationButtonConfig(recipeStateType.addManual, mockT);
      expect(result.text).toBe('validateAdd');
      expect(result.type).toBe('add');
    });

    test('returns add config for addOCR mode', () => {
      const result = getValidationButtonConfig(recipeStateType.addOCR, mockT);
      expect(result.text).toBe('validateAdd');
      expect(result.type).toBe('add');
    });

    test('returns add config for addScrape mode', () => {
      const result = getValidationButtonConfig(recipeStateType.addScrape, mockT);
      expect(result.text).toBe('validateAdd');
      expect(result.type).toBe('add');
    });
  });

  describe('buildRecipeImageProps', () => {
    test('returns undefined button for readOnly mode', () => {
      const result = buildRecipeImageProps({
        stackMode: recipeStateType.readOnly,
        recipeImage: 'image.jpg',
      });
      expect(result.imgUri).toBe('image.jpg');
      expect(result.overlayButton).toBeUndefined();
    });

    test('returns camera icon for edit mode', () => {
      const result = buildRecipeImageProps({
        stackMode: recipeStateType.edit,
        recipeImage: 'image.jpg',
      });
      expect(result.overlayButton).toEqual({
        icon: Icons.cameraIcon,
        labelKey: 'recipe.roundButton.photo',
      });
    });

    test('returns camera icon for addManual mode', () => {
      const result = buildRecipeImageProps({
        stackMode: recipeStateType.addManual,
        recipeImage: 'image.jpg',
      });
      expect(result.overlayButton?.icon).toBe(Icons.cameraIcon);
    });

    test('returns scan icon for addOCR mode', () => {
      const result = buildRecipeImageProps({
        stackMode: recipeStateType.addOCR,
        recipeImage: 'image.jpg',
      });
      expect(result.overlayButton).toEqual({
        icon: Icons.scanImageIcon,
        labelKey: 'recipe.roundButton.scan',
      });
    });

    test('returns camera icon for addScrape mode', () => {
      const result = buildRecipeImageProps({
        stackMode: recipeStateType.addScrape,
        recipeImage: 'image.jpg',
      });
      expect(result.overlayButton?.icon).toBe(Icons.cameraIcon);
    });

    test('forwards onCrop', () => {
      const onCrop = jest.fn();
      const result = buildRecipeImageProps({
        stackMode: recipeStateType.edit,
        recipeImage: 'image.jpg',
        onCrop,
      });
      expect(result.onCrop).toBe(onCrop);
    });
  });

  describe('buildRecipeTitleProps', () => {
    const mockT = (key: string) => key;
    const mockSetTitle = jest.fn();

    test('returns headline style for readOnly mode', () => {
      const result = buildRecipeTitleProps({
        stackMode: recipeStateType.readOnly,
        recipeTitle: 'Test Title',
        setRecipeTitle: mockSetTitle,
        t: mockT,
      });
      expect(result.rootText.style).toBe('headline');
      expect(result.rootText.value).toBe('Test Title');
      expect(result.addOrEditProps).toBeUndefined();
    });

    test('returns editable props for edit mode', () => {
      const result = buildRecipeTitleProps({
        stackMode: recipeStateType.edit,
        recipeTitle: 'Test Title',
        setRecipeTitle: mockSetTitle,
        t: mockT,
      });
      expect(result.rootText.style).toBe('title');
      expect(result.rootText.value).toBe('title');
      expect(result.addOrEditProps?.editType).toBe('editable');
    });

    test('addOCR empty title without onManuallyFill falls back to editable input', () => {
      const result = buildRecipeTitleProps({
        stackMode: recipeStateType.addOCR,
        recipeTitle: '',
        setRecipeTitle: jest.fn(),
        t: mockT,
      });
      expect(result.addOrEditProps?.editType).toBe('editable');
    });

    test('addOCR empty title add props forward onManuallyFill as manuallyFill', () => {
      const onManuallyFill = jest.fn();
      const result = buildRecipeTitleProps({
        stackMode: recipeStateType.addOCR,
        recipeTitle: '',
        setRecipeTitle: jest.fn(),
        onManuallyFill,
        t: mockT,
      });
      expect(result.addOrEditProps).toEqual(
        expect.objectContaining({ editType: 'add', manuallyFill: onManuallyFill })
      );
    });

    test('returns add props for addOCR mode with empty title', () => {
      const result = buildRecipeTitleProps({
        stackMode: recipeStateType.addOCR,
        recipeTitle: '',
        setRecipeTitle: mockSetTitle,
        onManuallyFill: jest.fn(),
        t: mockT,
      });
      expect(result.addOrEditProps?.editType).toBe('add');
    });

    test('returns editable props for addOCR mode with existing title', () => {
      const result = buildRecipeTitleProps({
        stackMode: recipeStateType.addOCR,
        recipeTitle: 'Existing Title',
        setRecipeTitle: mockSetTitle,
        t: mockT,
      });
      expect(result.addOrEditProps?.editType).toBe('editable');
    });

    test('returns add props for addOCR mode with whitespace-only title', () => {
      const result = buildRecipeTitleProps({
        stackMode: recipeStateType.addOCR,
        recipeTitle: '   ',
        setRecipeTitle: mockSetTitle,
        onManuallyFill: jest.fn(),
        t: mockT,
      });
      expect(result.addOrEditProps?.editType).toBe('add');
    });

    test('returns editable props for addOCR mode with empty title when forceEditable', () => {
      const result = buildRecipeTitleProps({
        stackMode: recipeStateType.addOCR,
        recipeTitle: '',
        setRecipeTitle: mockSetTitle,
        t: mockT,
        forceEditable: true,
      });
      expect(result.addOrEditProps?.editType).toBe('editable');
    });

    test('returns editable props for addOCR mode with whitespace-only title when forceEditable', () => {
      const result = buildRecipeTitleProps({
        stackMode: recipeStateType.addOCR,
        recipeTitle: '   ',
        setRecipeTitle: mockSetTitle,
        t: mockT,
        forceEditable: true,
      });
      expect(result.addOrEditProps?.editType).toBe('editable');
    });

    test('addOCR add mode targets the title scan field', () => {
      const result = buildRecipeTitleProps({
        stackMode: recipeStateType.addOCR,
        recipeTitle: '',
        setRecipeTitle: mockSetTitle,
        onManuallyFill: jest.fn(),
        t: mockT,
      });
      expect(result.addOrEditProps?.editType).toBe('add');
      expect(result.addOrEditProps?.scanField).toBe(recipeColumnsNames.title);
    });

    test('returns editable props for addManual mode', () => {
      const result = buildRecipeTitleProps({
        stackMode: recipeStateType.addManual,
        recipeTitle: 'My Recipe',
        setRecipeTitle: mockSetTitle,
        t: mockT,
      });
      expect(result.addOrEditProps?.editType).toBe('editable');
    });

    test('returns editable props for addScrape mode', () => {
      const result = buildRecipeTitleProps({
        stackMode: recipeStateType.addScrape,
        recipeTitle: 'Scraped Title',
        setRecipeTitle: mockSetTitle,
        t: mockT,
      });
      expect(result.addOrEditProps?.editType).toBe('editable');
    });
  });

  describe('scanField on editable field props', () => {
    const mockT = (key: string) => key;
    const editableModes = [
      recipeStateType.addOCR,
      recipeStateType.edit,
      recipeStateType.addManual,
      recipeStateType.addScrape,
    ];
    const buildTitle = (stackMode: recipeStateType) =>
      buildRecipeTitleProps({
        stackMode,
        recipeTitle: 'Existing Title',
        setRecipeTitle: jest.fn(),
        t: mockT,
      }).addOrEditProps;
    const buildDescription = (stackMode: recipeStateType) =>
      buildRecipeDescriptionProps({
        stackMode,
        recipeDescription: 'Some description',
        setRecipeDescription: jest.fn(),
        t: mockT,
      }).addOrEditProps;
    const buildPersons = (stackMode: recipeStateType) =>
      buildRecipePersonsProps({
        stackMode,
        recipePersons: 4,
        setRecipePersons: jest.fn(),
        t: mockT,
      }).numberProps;
    const buildTime = (stackMode: recipeStateType) =>
      buildRecipeTimeProps({
        stackMode,
        recipeTime: 30,
        setRecipeTime: jest.fn(),
        t: mockT,
      }).numberProps;

    describe.each([
      ['title', buildTitle, recipeColumnsNames.title],
      ['description', buildDescription, recipeColumnsNames.description],
      ['persons', buildPersons, recipeColumnsNames.persons],
      ['time', buildTime, recipeColumnsNames.time],
    ] as const)('%s', (_name, build, column) => {
      test.each(editableModes)('targets its column in %s mode', mode => {
        const props = build(mode);
        expect(props?.editType).toBe('editable');
        expect(props?.editType !== 'read' && props?.scanField).toBe(column);
      });
    });
  });

  describe('buildRecipeDescriptionProps', () => {
    const mockT = (key: string) => key;
    const mockSetDescription = jest.fn();

    test('returns readOnly with paragraph style for readOnly mode', () => {
      const result = buildRecipeDescriptionProps({
        stackMode: recipeStateType.readOnly,
        recipeDescription: 'A tasty recipe',
        setRecipeDescription: mockSetDescription,
        t: mockT,
      });
      expect(result.rootText.style).toBe('paragraph');
      expect(result.rootText.value).toBe('A tasty recipe');
      expect(result.addOrEditProps).toBeUndefined();
    });

    test('returns the bare description label as header in edit mode', () => {
      const result = buildRecipeDescriptionProps({
        stackMode: recipeStateType.edit,
        recipeDescription: 'A tasty recipe',
        setRecipeDescription: mockSetDescription,
        t: mockT,
      });
      expect(result.rootText.style).toBe('title');
      expect(result.rootText.value).toBe('description');
    });

    test('addOCR empty description without onManuallyFill falls back to editable input', () => {
      const result = buildRecipeDescriptionProps({
        stackMode: recipeStateType.addOCR,
        recipeDescription: '',
        setRecipeDescription: jest.fn(),
        t: mockT,
      });
      expect(result.addOrEditProps?.editType).toBe('editable');
    });

    test('addOCR empty description add props forward onManuallyFill as manuallyFill', () => {
      const onManuallyFill = jest.fn();
      const result = buildRecipeDescriptionProps({
        stackMode: recipeStateType.addOCR,
        recipeDescription: '',
        setRecipeDescription: jest.fn(),
        onManuallyFill,
        t: mockT,
      });
      expect(result.addOrEditProps).toEqual(
        expect.objectContaining({ editType: 'add', manuallyFill: onManuallyFill })
      );
    });

    test('forceEditable keeps an empty addOCR description editable', () => {
      const result = buildRecipeDescriptionProps({
        stackMode: recipeStateType.addOCR,
        recipeDescription: '',
        setRecipeDescription: jest.fn(),
        forceEditable: true,
        t: mockT,
      });
      expect(result.addOrEditProps?.editType).toBe('editable');
    });

    test('returns add editType for addOCR mode with empty description', () => {
      const result = buildRecipeDescriptionProps({
        stackMode: recipeStateType.addOCR,
        recipeDescription: '',
        setRecipeDescription: mockSetDescription,
        onManuallyFill: jest.fn(),
        t: mockT,
      });
      expect(result.addOrEditProps?.editType).toBe('add');
    });

    test('addOCR add mode targets the description scan field', () => {
      const result = buildRecipeDescriptionProps({
        stackMode: recipeStateType.addOCR,
        recipeDescription: '',
        setRecipeDescription: mockSetDescription,
        onManuallyFill: jest.fn(),
        t: mockT,
      });
      expect(result.addOrEditProps?.editType).toBe('add');
      expect(result.addOrEditProps?.scanField).toBe(recipeColumnsNames.description);
    });

    test('returns add editType for addOCR mode with whitespace description', () => {
      const result = buildRecipeDescriptionProps({
        stackMode: recipeStateType.addOCR,
        recipeDescription: '   ',
        setRecipeDescription: mockSetDescription,
        onManuallyFill: jest.fn(),
        t: mockT,
      });
      expect(result.addOrEditProps?.editType).toBe('add');
    });

    test('returns editable editType for addOCR mode with existing description', () => {
      const result = buildRecipeDescriptionProps({
        stackMode: recipeStateType.addOCR,
        recipeDescription: 'Some description',
        setRecipeDescription: mockSetDescription,
        t: mockT,
      });
      expect(result.addOrEditProps?.editType).toBe('editable');
    });

    test('returns editable editType for edit mode', () => {
      const result = buildRecipeDescriptionProps({
        stackMode: recipeStateType.edit,
        recipeDescription: 'Description',
        setRecipeDescription: mockSetDescription,
        t: mockT,
      });
      expect(result.addOrEditProps?.editType).toBe('editable');
    });

    test('returns editable editType for addManual mode', () => {
      const result = buildRecipeDescriptionProps({
        stackMode: recipeStateType.addManual,
        recipeDescription: 'Description',
        setRecipeDescription: mockSetDescription,
        t: mockT,
      });
      expect(result.addOrEditProps?.editType).toBe('editable');
    });

    test('returns editable editType for addScrape mode', () => {
      const result = buildRecipeDescriptionProps({
        stackMode: recipeStateType.addScrape,
        recipeDescription: 'Scraped description',
        setRecipeDescription: mockSetDescription,
        t: mockT,
      });
      expect(result.addOrEditProps?.editType).toBe('editable');
    });
  });

  describe('buildRecipeTagsProps', () => {
    const mockAddTag = jest.fn();
    const mockRemoveTag = jest.fn();
    const mockMoveTag = jest.fn();
    const mockTags = [{ id: 1, name: 'Italian' }];

    test('returns readOnly type for readOnly mode', () => {
      const result = buildRecipeTagsProps({
        stackMode: recipeStateType.readOnly,
        recipeTags: mockTags,
        randomTags: ['Lunch'],
        addTag: mockAddTag,
        removeTag: mockRemoveTag,
        moveTag: mockMoveTag,
      });
      expect(result.type).toBe('readOnly');
    });

    test('returns addOrEdit type for edit mode', () => {
      const result = buildRecipeTagsProps({
        stackMode: recipeStateType.edit,
        recipeTags: mockTags,
        randomTags: ['Lunch'],
        addTag: mockAddTag,
        removeTag: mockRemoveTag,
        moveTag: mockMoveTag,
      });
      expect(result.type).toBe('addOrEdit');
    });

    test('returns addOrEdit type for addOCR mode', () => {
      const result = buildRecipeTagsProps({
        stackMode: recipeStateType.addOCR,
        recipeTags: mockTags,
        randomTags: ['Lunch'],
        addTag: mockAddTag,
        removeTag: mockRemoveTag,
        moveTag: mockMoveTag,
      });
      expect(result.type).toBe('addOrEdit');
    });

    test('returns addOrEdit type for addManual mode', () => {
      const result = buildRecipeTagsProps({
        stackMode: recipeStateType.addManual,
        recipeTags: mockTags,
        randomTags: ['Lunch'],
        addTag: mockAddTag,
        removeTag: mockRemoveTag,
        moveTag: mockMoveTag,
      });
      expect(result.type).toBe('addOrEdit');
    });

    test.each([
      recipeStateType.edit,
      recipeStateType.addOCR,
      recipeStateType.addManual,
      recipeStateType.addScrape,
    ])('forwards tag callbacks and names in %s mode', stackMode => {
      const result = buildRecipeTagsProps({
        stackMode,
        recipeTags: mockTags,
        randomTags: ['Lunch'],
        addTag: mockAddTag,
        removeTag: mockRemoveTag,
        moveTag: mockMoveTag,
      });
      expect(result).toEqual(
        expect.objectContaining({
          type: 'addOrEdit',
          tagsList: ['Italian'],
          addNewTag: mockAddTag,
          removeTag: mockRemoveTag,
          moveTag: mockMoveTag,
        })
      );
    });

    test('omits moveTag in readOnly mode', () => {
      const result = buildRecipeTagsProps({
        stackMode: recipeStateType.readOnly,
        recipeTags: mockTags,
        randomTags: ['Lunch'],
        addTag: mockAddTag,
        removeTag: mockRemoveTag,
        moveTag: mockMoveTag,
      });
      expect(result).toEqual({ type: 'readOnly', tagsList: ['Italian'] });
    });
  });

  describe('buildRecipePersonsProps', () => {
    const mockT = (key: string) => key;
    const mockSetPersons = jest.fn();

    test('returns read type for readOnly mode', () => {
      const result = buildRecipePersonsProps({
        stackMode: recipeStateType.readOnly,
        recipePersons: 4,
        setRecipePersons: mockSetPersons,
        t: mockT,
      });
      expect(result.numberProps.editType).toBe('read');
    });

    test('returns editable type for edit mode', () => {
      const result = buildRecipePersonsProps({
        stackMode: recipeStateType.edit,
        recipePersons: 4,
        setRecipePersons: mockSetPersons,
        t: mockT,
      });
      expect(result.numberProps.editType).toBe('editable');
    });

    test('returns editable type for addOCR mode', () => {
      const result = buildRecipePersonsProps({
        stackMode: recipeStateType.addOCR,
        recipePersons: defaultValueNumber,
        setRecipePersons: mockSetPersons,
        t: mockT,
      });
      expect(result.numberProps.editType).toBe('add');
    });

    test('returns editable type for addOCR mode with existing value', () => {
      const result = buildRecipePersonsProps({
        stackMode: recipeStateType.addOCR,
        recipePersons: 4,
        setRecipePersons: mockSetPersons,
        t: mockT,
      });
      expect(result.numberProps.editType).toBe('editable');
    });

    test('returns editable type for addManual mode', () => {
      const result = buildRecipePersonsProps({
        stackMode: recipeStateType.addManual,
        recipePersons: 4,
        setRecipePersons: mockSetPersons,
        t: mockT,
      });
      expect(result.numberProps.editType).toBe('editable');
    });

    test('returns editable type for addScrape mode', () => {
      const result = buildRecipePersonsProps({
        stackMode: recipeStateType.addScrape,
        recipePersons: 2,
        setRecipePersons: mockSetPersons,
        t: mockT,
      });
      expect(result.numberProps.editType).toBe('editable');
    });

    test('addOCR add mode targets the persons scan field', () => {
      const result = buildRecipePersonsProps({
        stackMode: recipeStateType.addOCR,
        recipePersons: defaultValueNumber,
        setRecipePersons: mockSetPersons,
        t: mockT,
      });
      expect(result.numberProps.editType).toBe('add');
      expect(result.numberProps.editType !== 'read' && result.numberProps.scanField).toBe(
        recipeColumnsNames.persons
      );
    });

    test('addOCR add mode manuallyFill calls setRecipePersons with 0', () => {
      const result = buildRecipePersonsProps({
        stackMode: recipeStateType.addOCR,
        recipePersons: defaultValueNumber,
        setRecipePersons: mockSetPersons,
        t: mockT,
      });
      if (result.numberProps.editType === 'add') {
        result.numberProps.manuallyFill();
        expect(mockSetPersons).toHaveBeenCalledWith(0);
      }
    });
  });

  describe('buildRecipeTimeProps', () => {
    const mockT = (key: string) => key;
    const mockSetTime = jest.fn();

    test('returns read editType for readOnly mode', () => {
      const result = buildRecipeTimeProps({
        stackMode: recipeStateType.readOnly,
        recipeTime: 30,
        setRecipeTime: mockSetTime,
        t: mockT,
      });
      expect(result.numberProps.editType).toBe('read');
    });

    test('returns add editType for addOCR mode with default value', () => {
      const result = buildRecipeTimeProps({
        stackMode: recipeStateType.addOCR,
        recipeTime: defaultValueNumber,
        setRecipeTime: mockSetTime,
        t: mockT,
      });
      expect(result.numberProps.editType).toBe('add');
    });

    test('addOCR add mode targets the time scan field', () => {
      const result = buildRecipeTimeProps({
        stackMode: recipeStateType.addOCR,
        recipeTime: defaultValueNumber,
        setRecipeTime: mockSetTime,
        t: mockT,
      });
      expect(result.numberProps.editType).toBe('add');
      expect(result.numberProps.editType !== 'read' && result.numberProps.scanField).toBe(
        recipeColumnsNames.time
      );
    });

    test('manuallyFill callback in addOCR mode calls setRecipeTime with 0', () => {
      const result = buildRecipeTimeProps({
        stackMode: recipeStateType.addOCR,
        recipeTime: defaultValueNumber,
        setRecipeTime: mockSetTime,
        t: mockT,
      });
      if (result.numberProps.editType === 'add') {
        result.numberProps.manuallyFill();
        expect(mockSetTime).toHaveBeenCalledWith(0);
      }
    });

    test('returns editable editType for addOCR mode with existing value', () => {
      const result = buildRecipeTimeProps({
        stackMode: recipeStateType.addOCR,
        recipeTime: 30,
        setRecipeTime: mockSetTime,
        t: mockT,
      });
      expect(result.numberProps.editType).toBe('editable');
    });

    test('returns editable editType for edit mode', () => {
      const result = buildRecipeTimeProps({
        stackMode: recipeStateType.edit,
        recipeTime: 45,
        setRecipeTime: mockSetTime,
        t: mockT,
      });
      expect(result.numberProps.editType).toBe('editable');
    });

    test('returns editable editType for addManual mode', () => {
      const result = buildRecipeTimeProps({
        stackMode: recipeStateType.addManual,
        recipeTime: 20,
        setRecipeTime: mockSetTime,
        t: mockT,
      });
      expect(result.numberProps.editType).toBe('editable');
    });

    test('returns editable editType for addScrape mode', () => {
      const result = buildRecipeTimeProps({
        stackMode: recipeStateType.addScrape,
        recipeTime: 15,
        setRecipeTime: mockSetTime,
        t: mockT,
      });
      expect(result.numberProps.editType).toBe('editable');
    });
  });

  describe('buildRecipeNutritionProps', () => {
    const mockSetNutrition = jest.fn();
    const mockNutrition = {
      energyKcal: 200,
      energyKj: 840,
      fat: 10,
      saturatedFat: 3,
      carbohydrates: 25,
      sugars: 5,
      fiber: 3,
      protein: 8,
      salt: 0.5,
      portionWeight: 150,
    };

    test('returns readOnly mode for readOnly state', () => {
      const result = buildRecipeNutritionProps({
        stackMode: recipeStateType.readOnly,
        recipeNutrition: mockNutrition,
        setRecipeNutrition: mockSetNutrition,
        parentTestId: 'Recipe',
      });
      expect(result.mode).toBe(recipeStateType.readOnly);
    });

    test('returns edit mode with change handler for edit state', () => {
      const result = buildRecipeNutritionProps({
        stackMode: recipeStateType.edit,
        recipeNutrition: mockNutrition,
        setRecipeNutrition: mockSetNutrition,
        parentTestId: 'Recipe',
      });
      expect(result.mode).toBe(recipeStateType.edit);
      expect(result.onNutritionChange).toBe(mockSetNutrition);
    });

    test('returns addOCR mode with change handler for addOCR state', () => {
      const result = buildRecipeNutritionProps({
        stackMode: recipeStateType.addOCR,
        recipeNutrition: undefined,
        setRecipeNutrition: mockSetNutrition,
        parentTestId: 'Recipe',
      });
      expect(result.mode).toBe(recipeStateType.addOCR);
      expect(result.onNutritionChange).toBe(mockSetNutrition);
    });

    test('returns addManual mode with change handler for addManual state', () => {
      const result = buildRecipeNutritionProps({
        stackMode: recipeStateType.addManual,
        recipeNutrition: mockNutrition,
        setRecipeNutrition: mockSetNutrition,
        parentTestId: 'Recipe',
      });
      expect(result.mode).toBe(recipeStateType.addManual);
      expect(result.onNutritionChange).toBe(mockSetNutrition);
    });

    test('returns addScrape mode with change handler for addScrape state', () => {
      const result = buildRecipeNutritionProps({
        stackMode: recipeStateType.addScrape,
        recipeNutrition: mockNutrition,
        setRecipeNutrition: mockSetNutrition,
        parentTestId: 'Recipe',
      });
      expect(result.mode).toBe(recipeStateType.addScrape);
      expect(result.onNutritionChange).toBe(mockSetNutrition);
    });

    test('passes parentTestId to props', () => {
      const result = buildRecipeNutritionProps({
        stackMode: recipeStateType.readOnly,
        recipeNutrition: undefined,
        setRecipeNutrition: mockSetNutrition,
        parentTestId: 'MyTestId',
      });
      expect(result.parentTestId).toBe('MyTestId');
    });
  });

  describe('IMAGE_BUTTON_CONFIG', () => {
    test('has undefined for readOnly mode', () => {
      expect(IMAGE_BUTTON_CONFIG[recipeStateType.readOnly]).toBeUndefined();
    });

    test.each([recipeStateType.edit, recipeStateType.addManual, recipeStateType.addScrape])(
      'has camera icon and photo label for %s mode',
      mode => {
        expect(IMAGE_BUTTON_CONFIG[mode]).toEqual({
          icon: Icons.cameraIcon,
          labelKey: 'recipe.roundButton.photo',
        });
      }
    );

    test('has scan icon and scan label for addOCR mode', () => {
      expect(IMAGE_BUTTON_CONFIG[recipeStateType.addOCR]).toEqual({
        icon: Icons.scanImageIcon,
        labelKey: 'recipe.roundButton.scan',
      });
    });
  });

  describe('buildRecipeSourceUrlProps', () => {
    const mockOnCopied = jest.fn();
    const testUrl = 'https://www.hellofresh.fr/recipes/test-recipe';

    test('returns undefined for edit mode', () => {
      const result = buildRecipeSourceUrlProps({
        stackMode: recipeStateType.edit,
        sourceUrl: testUrl,
        onCopied: mockOnCopied,
      });
      expect(result).toBeUndefined();
    });

    test('returns undefined for addManual mode', () => {
      const result = buildRecipeSourceUrlProps({
        stackMode: recipeStateType.addManual,
        sourceUrl: testUrl,
        onCopied: mockOnCopied,
      });
      expect(result).toBeUndefined();
    });

    test('returns undefined for addOCR mode', () => {
      const result = buildRecipeSourceUrlProps({
        stackMode: recipeStateType.addOCR,
        sourceUrl: testUrl,
        onCopied: mockOnCopied,
      });
      expect(result).toBeUndefined();
    });

    test('returns undefined for addScrape mode', () => {
      const result = buildRecipeSourceUrlProps({
        stackMode: recipeStateType.addScrape,
        sourceUrl: testUrl,
        onCopied: mockOnCopied,
      });
      expect(result).toBeUndefined();
    });

    test('returns undefined when sourceUrl is undefined', () => {
      const result = buildRecipeSourceUrlProps({
        stackMode: recipeStateType.readOnly,
        sourceUrl: undefined,
        onCopied: mockOnCopied,
      });
      expect(result).toBeUndefined();
    });

    test('returns undefined when sourceUrl is empty string', () => {
      const result = buildRecipeSourceUrlProps({
        stackMode: recipeStateType.readOnly,
        sourceUrl: '',
        onCopied: mockOnCopied,
      });
      expect(result).toBeUndefined();
    });

    test('returns undefined when sourceUrl is whitespace only', () => {
      const result = buildRecipeSourceUrlProps({
        stackMode: recipeStateType.readOnly,
        sourceUrl: '   ',
        onCopied: mockOnCopied,
      });
      expect(result).toBeUndefined();
    });

    test('returns correct props for readOnly mode with valid sourceUrl', () => {
      const result = buildRecipeSourceUrlProps({
        stackMode: recipeStateType.readOnly,
        sourceUrl: testUrl,
        onCopied: mockOnCopied,
      });
      expect(result).toEqual({
        sourceUrl: testUrl,
        onCopied: mockOnCopied,
      });
    });
  });
});

describe('withScan wiring', () => {
  const t = (key: string) => key;
  const editableModes = [
    recipeStateType.edit,
    recipeStateType.addManual,
    recipeStateType.addScrape,
    recipeStateType.addOCR,
  ];
  const numberWithScan = (numberProps: { editType: string; withScan?: boolean }) =>
    numberProps.editType === 'read' ? undefined : numberProps.withScan;

  const withScanBuilders: [string, (stackMode: recipeStateType) => boolean | undefined][] = [
    [
      'title',
      stackMode =>
        buildRecipeTitleProps({
          stackMode,
          recipeTitle: 'Title',
          setRecipeTitle: jest.fn(),
          t,
        }).addOrEditProps?.withScan,
    ],
    [
      'empty title',
      stackMode =>
        buildRecipeTitleProps({
          stackMode,
          recipeTitle: '',
          setRecipeTitle: jest.fn(),
          onManuallyFill: jest.fn(),
          t,
        }).addOrEditProps?.withScan,
    ],
    [
      'description',
      stackMode =>
        buildRecipeDescriptionProps({
          stackMode,
          recipeDescription: 'Text',
          setRecipeDescription: jest.fn(),
          t,
        }).addOrEditProps?.withScan,
    ],
    [
      'empty description',
      stackMode =>
        buildRecipeDescriptionProps({
          stackMode,
          recipeDescription: '',
          setRecipeDescription: jest.fn(),
          onManuallyFill: jest.fn(),
          t,
        }).addOrEditProps?.withScan,
    ],
    [
      'persons',
      stackMode =>
        numberWithScan(
          buildRecipePersonsProps({
            stackMode,
            recipePersons: 4,
            setRecipePersons: jest.fn(),
            t,
          }).numberProps
        ),
    ],
    [
      'default persons',
      stackMode =>
        numberWithScan(
          buildRecipePersonsProps({
            stackMode,
            recipePersons: defaultValueNumber,
            setRecipePersons: jest.fn(),
            t,
          }).numberProps
        ),
    ],
    [
      'time',
      stackMode =>
        numberWithScan(
          buildRecipeTimeProps({ stackMode, recipeTime: 30, setRecipeTime: jest.fn(), t })
            .numberProps
        ),
    ],
    [
      'default time',
      stackMode =>
        numberWithScan(
          buildRecipeTimeProps({
            stackMode,
            recipeTime: defaultValueNumber,
            setRecipeTime: jest.fn(),
            t,
          }).numberProps
        ),
    ],
    [
      'tags',
      stackMode => {
        const props = buildRecipeTagsProps({
          stackMode,
          recipeTags: [],
          randomTags: [],
          addTag: jest.fn(),
          removeTag: jest.fn(),
          moveTag: jest.fn(),
        });
        return props.type === 'addOrEdit' ? props.withScan : undefined;
      },
    ],
    [
      'nutrition',
      stackMode =>
        buildRecipeNutritionProps({
          stackMode,
          recipeNutrition: undefined,
          setRecipeNutrition: jest.fn(),
          parentTestId: 'Recipe',
        }).withScan,
    ],
  ];

  describe.each(withScanBuilders)('%s', (_name, getWithScan) => {
    test.each(editableModes)('sets withScan only in addOCR mode (%s)', stackMode => {
      expect(getWithScan(stackMode)).toBe(stackMode === recipeStateType.addOCR);
    });
  });
});

describe('isPreparationStepBlank', () => {
  test.each([
    ['both fields are empty', { title: '', description: '' }],
    ['both fields are whitespace only', { title: '  ', description: '\n\t ' }],
  ])('is blank when %s', (_, step) => {
    expect(isPreparationStepBlank(step)).toBe(true);
  });

  test.each([
    ['only the title is filled', { title: 'Boil', description: '' }],
    ['only the description is filled', { title: '', description: 'Boil water' }],
    [
      'the description is a single character surrounded by spaces',
      { title: '', description: '  a  ' },
    ],
  ])('is not blank when %s', (_, step) => {
    expect(isPreparationStepBlank(step)).toBe(false);
  });
});
