import {
  computeOcrFieldStatus,
  extractFieldFromImage,
  recognizeIngredientNames,
  recognizeText,
} from '@utils/OCR';
import { recipeColumnsNames } from '@customTypes/DatabaseElementTypes';
import {
  mockRecognizeTextWithVision,
  mockVisionNativeRecognize,
} from '@mocks/modules/vision-text-recognition-mock';
import type { VisionRecognition } from '@app/modules/vision-text-recognition/src/types';
import * as hellofresh from '@data/ocrMocks/hellofresh';
import * as quitoqueV1 from '@data/ocrMocks/quitoque-v1';
import * as quitoqueV2 from '@data/ocrMocks/quitoque-v2';
import * as quitoqueV3 from '@data/ocrMocks/quitoque-v3';

jest.mock('@utils/i18n', () => require('@mocks/utils/i18n-mock').i18nMock());

const { recognizeTextWithVision } = jest.requireActual<
  typeof import('@app/modules/vision-text-recognition/src/recognizeTextWithVision')
>('@app/modules/vision-text-recognition/src/recognizeTextWithVision');

function readWithVision(recognition: VisionRecognition) {
  mockVisionNativeRecognize.mockResolvedValue(recognition);
  mockRecognizeTextWithVision.mockImplementation(recognizeTextWithVision);
}

afterEach(() => mockRecognizeTextWithVision.mockReset());

describe.each([
  ['hellofresh', hellofresh.iosNamesVisionRecognition, hellofresh.expectedIosIngredientNames],
  ['quitoque-v1', quitoqueV1.iosNamesVisionRecognition, quitoqueV1.expectedIosIngredientNames],
  ['quitoque-v2', quitoqueV2.iosNamesVisionRecognition, quitoqueV2.expectedIosIngredientNames],
  ['quitoque-v3', quitoqueV3.iosNamesVisionRecognition, quitoqueV3.expectedIosIngredientNames],
])('ingredient names read by Apple Vision on %s', (_card, recognition, expectedNames) => {
  test('parses every ingredient name and unit', async () => {
    readWithVision(recognition);

    expect(await recognizeIngredientNames('file://names.jpg')).toEqual(expectedNames);
  });
});

describe.each([
  [
    'quitoque-v1',
    quitoqueV1.iosPersonsAndTimeVisionRecognition,
    quitoqueV1.expectedIosPersonsAndTime,
  ],
  [
    'quitoque-v2',
    quitoqueV2.iosPersonsAndTimeVisionRecognition,
    quitoqueV2.expectedIosPersonsAndTime,
  ],
  ['quitoque-v3', quitoqueV3.iosPersonsAndTimeVisionRecognition, quitoqueV3.expectedIosTime],
])('persons and time read by Apple Vision on %s', (_card, recognition, expected) => {
  test('reads the time of each serving count', async () => {
    readWithVision(recognition);

    expect(await recognizeText('file://persons-time.jpg', recipeColumnsNames.time)).toEqual(
      expected
    );
  });
});

describe.each([
  ['hellofresh', hellofresh.iosPreparationVisionRecognition, hellofresh.expectedIosPreparation],
  ['quitoque-v1', quitoqueV1.iosPreparationVisionRecognition, quitoqueV1.expectedIosPreparation],
  ['quitoque-v2', quitoqueV2.iosPreparationVisionRecognition, quitoqueV2.expectedIosPreparation],
  ['quitoque-v3', quitoqueV3.iosPreparationVisionRecognition, quitoqueV3.expectedIosPreparation],
])('preparation read by Apple Vision on %s', (_card, recognition, expectedSteps) => {
  test('splits the steps in reading order across columns', async () => {
    readWithVision(recognition);

    expect(await recognizeText('file://preparation.jpg', recipeColumnsNames.preparation)).toEqual(
      expectedSteps
    );
  });
});

describe.each([
  ['hellofresh', hellofresh.iosTitleVisionRecognition, hellofresh.expectedIosTitle],
  ['quitoque-v1', quitoqueV1.iosTitleVisionRecognition, quitoqueV1.expectedIosTitle],
  ['quitoque-v2', quitoqueV2.iosTitleVisionRecognition, quitoqueV2.expectedIosTitle],
  ['quitoque-v2 rotated', quitoqueV2.iosTitleRotatedVisionRecognition, quitoqueV2.expectedIosTitle],
  ['quitoque-v3', quitoqueV3.iosTitleVisionRecognition, quitoqueV3.expectedIosTitle],
])('title read by Apple Vision on %s', (_card, recognition, expectedTitle) => {
  test('joins the title lines into one string', async () => {
    readWithVision(recognition);

    expect(await recognizeText('file://title.jpg', recipeColumnsNames.title)).toEqual(
      expectedTitle
    );
  });
});

describe.each([
  ['hellofresh', hellofresh.iosDescriptionVisionRecognition, hellofresh.expectedIosDescription],
  ['quitoque-v2', quitoqueV2.iosDescriptionVisionRecognition, quitoqueV2.expectedIosDescription],
  ['quitoque-v3', quitoqueV3.iosDescriptionVisionRecognition, quitoqueV3.expectedIosDescription],
])('description read by Apple Vision on %s', (_card, recognition, expectedDescription) => {
  test('joins the description lines into one string', async () => {
    readWithVision(recognition);

    expect(await recognizeText('file://description.jpg', recipeColumnsNames.description)).toEqual(
      expectedDescription
    );
  });
});

describe('tags read by Apple Vision on hellofresh', () => {
  test('reads each tag', async () => {
    readWithVision(hellofresh.iosTagsVisionRecognition);

    expect(await recognizeText('file://tags.jpg', recipeColumnsNames.tags)).toEqual(
      hellofresh.expectedIosTags
    );
  });
});

describe('nutrition read by Apple Vision on quitoque-v2', () => {
  test('reads every nutrition value', async () => {
    readWithVision(quitoqueV2.iosNutritionVisionRecognition);

    expect(await recognizeText('file://nutrition.jpg', recipeColumnsNames.nutrition)).toEqual(
      quitoqueV2.expectedIosNutrition
    );
  });
});

describe('dish photo read by Apple Vision on quitoque-v1', () => {
  test('reports no recipe data for the title', async () => {
    readWithVision(quitoqueV1.iosDishPhotoVisionRecognition);

    const extracted = await extractFieldFromImage('file://image.jpg', recipeColumnsNames.title, {
      recipePreparation: [],
      recipePersons: 0,
      recipeTags: [],
      recipeIngredients: [],
    });

    expect(computeOcrFieldStatus(recipeColumnsNames.title, extracted, 0)).toBe('empty');
  });
});
