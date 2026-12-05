import { TextRecognitionResult } from '@react-native-ml-kit/text-recognition';
import type { VisionRecognition } from '@app/modules/vision-text-recognition/src/types';
import { FormIngredientElement, preparationStepElement } from '@customTypes/DatabaseElementTypes';
import { buildVisionResult } from '@data/ocrMocks/builders';
import ingredientsNamesVision from '@data/ocrMocks/vision/quitoque-v1/ingredients_names.json';
import personsAndTimeVision from '@data/ocrMocks/vision/quitoque-v1/personsAndTime.json';
import preparationVision from '@data/ocrMocks/vision/quitoque-v1/preparation.json';
import titleVision from '@data/ocrMocks/vision/quitoque-v1/title.json';
import dishPhotoVision from '@data/ocrMocks/vision/quitoque-v1/image.json';

export const iosNamesVisionRecognition: VisionRecognition = ingredientsNamesVision;

export const iosNamesOcrResult = buildVisionResult(iosNamesVisionRecognition);

export const androidNamesOcrResult: TextRecognitionResult = {
  blocks: [
    {
      recognizedLanguages: [{ languageCode: 'und' }],
      frame: { top: 17, height: 43, left: 33, width: 143 },
      lines: [
        {
          recognizedLanguages: [{ languageCode: 'it' }],
          elements: [
            {
              frame: { top: 17, height: 43, left: 33, width: 143 },
              cornerPoints: [
                { y: 23, x: 33 },
                { y: 17, x: 175 },
                { y: 54, x: 176 },
                { y: 60, x: 34 },
              ],
              text: 'carotte',
            },
          ],
          frame: { top: 17, height: 43, left: 33, width: 143 },
          cornerPoints: [
            { y: 23, x: 33 },
            { y: 17, x: 175 },
            { y: 54, x: 176 },
            { y: 60, x: 34 },
          ],
          text: 'carotte',
        },
      ],
      cornerPoints: [
        { y: 23, x: 33 },
        { y: 17, x: 175 },
        { y: 54, x: 176 },
        { y: 60, x: 34 },
      ],
      text: 'carotte',
    },
    {
      recognizedLanguages: [{ languageCode: 'und' }],
      frame: { top: 70, height: 53, left: 16, width: 291 },
      lines: [
        {
          recognizedLanguages: [{ languageCode: 'fr' }],
          elements: [
            {
              frame: { top: 77, height: 46, left: 16, width: 121 },
              cornerPoints: [
                { y: 82, x: 16 },
                { y: 77, x: 136 },
                { y: 118, x: 137 },
                { y: 123, x: 17 },
              ],
              text: 'cumin',
            },
            {
              frame: { top: 70, height: 48, left: 149, width: 158 },
              cornerPoints: [
                { y: 77, x: 149 },
                { y: 70, x: 306 },
                { y: 111, x: 307 },
                { y: 118, x: 150 },
              ],
              text: '(sachet)',
            },
          ],
          frame: { top: 70, height: 53, left: 16, width: 291 },
          cornerPoints: [
            { y: 82, x: 16 },
            { y: 70, x: 306 },
            { y: 111, x: 307 },
            { y: 123, x: 17 },
          ],
          text: 'cumin (sachet)',
        },
      ],
      cornerPoints: [
        { y: 82, x: 16 },
        { y: 70, x: 306 },
        { y: 111, x: 307 },
        { y: 123, x: 17 },
      ],
      text: 'cumin (sachet)',
    },
    {
      recognizedLanguages: [{ languageCode: 'und' }],
      frame: { top: 132, height: 104, left: 18, width: 177 },
      lines: [
        {
          recognizedLanguages: [{ languageCode: 'fr' }],
          elements: [
            {
              frame: { top: 134, height: 46, left: 36, width: 156 },
              cornerPoints: [
                { y: 141, x: 36 },
                { y: 134, x: 191 },
                { y: 173, x: 192 },
                { y: 180, x: 37 },
              ],
              text: 'merguez',
            },
          ],
          frame: { top: 134, height: 46, left: 36, width: 156 },
          cornerPoints: [
            { y: 141, x: 36 },
            { y: 134, x: 191 },
            { y: 173, x: 192 },
            { y: 180, x: 37 },
          ],
          text: 'merguez',
        },
        {
          recognizedLanguages: [{ languageCode: 'und-Latn' }],
          elements: [
            {
              frame: { top: 190, height: 46, left: 21, width: 106 },
              cornerPoints: [
                { y: 197, x: 21 },
                { y: 190, x: 125 },
                { y: 229, x: 127 },
                { y: 236, x: 23 },
              ],
              text: 'navet',
            },
          ],
          frame: { top: 190, height: 46, left: 21, width: 106 },
          cornerPoints: [
            { y: 197, x: 21 },
            { y: 190, x: 125 },
            { y: 229, x: 127 },
            { y: 236, x: 23 },
          ],
          text: 'navet',
        },
      ],
      cornerPoints: [
        { y: 142, x: 18 },
        { y: 132, x: 191 },
        { y: 226, x: 195 },
        { y: 236, x: 22 },
      ],
      text: 'merguez\nnavet',
    },
    {
      recognizedLanguages: [{ languageCode: 'und' }],
      frame: { top: 238, height: 57, left: 10, width: 543 },
      lines: [
        {
          recognizedLanguages: [{ languageCode: 'fr' }],
          elements: [
            {
              frame: { top: 248, height: 47, left: 10, width: 171 },
              cornerPoints: [
                { y: 254, x: 10 },
                { y: 248, x: 180 },
                { y: 289, x: 181 },
                { y: 295, x: 11 },
              ],
              text: 'pommes',
            },
            {
              frame: { top: 247, height: 42, left: 189, width: 50 },
              cornerPoints: [
                { y: 249, x: 189 },
                { y: 247, x: 238 },
                { y: 287, x: 239 },
                { y: 289, x: 190 },
              ],
              text: 'de',
            },
            {
              frame: { top: 243, height: 45, left: 249, width: 104 },
              cornerPoints: [
                { y: 247, x: 249 },
                { y: 243, x: 352 },
                { y: 284, x: 353 },
                { y: 288, x: 250 },
              ],
              text: 'terre',
            },
            {
              frame: { top: 240, height: 45, left: 361, width: 134 },
              cornerPoints: [
                { y: 244, x: 361 },
                { y: 240, x: 494 },
                { y: 281, x: 495 },
                { y: 285, x: 362 },
              ],
              text: 'jaunes',
            },
            {
              frame: { top: 238, height: 42, left: 507, width: 46 },
              cornerPoints: [
                { y: 240, x: 507 },
                { y: 238, x: 552 },
                { y: 278, x: 553 },
                { y: 280, x: 508 },
              ],
              text: '(g)',
            },
          ],
          frame: { top: 238, height: 57, left: 10, width: 543 },
          cornerPoints: [
            { y: 254, x: 10 },
            { y: 238, x: 552 },
            { y: 279, x: 553 },
            { y: 295, x: 11 },
          ],
          text: 'pommes de terre jaunes (g)',
        },
      ],
      cornerPoints: [
        { y: 254, x: 10 },
        { y: 238, x: 552 },
        { y: 279, x: 553 },
        { y: 295, x: 11 },
      ],
      text: 'pommes de terre jaunes (g)',
    },
  ],
  text: 'carotte\ncumin (sachet)\nmerguez\nnavet\npommes de terre jaunes (g)',
};

export const quantitiesOcrResult: TextRecognitionResult = {
  blocks: [
    {
      recognizedLanguages: [{ languageCode: 'und' }],
      frame: { top: 221, height: 33, left: 113, width: 19 },
      lines: [
        {
          recognizedLanguages: [{ languageCode: 'und-Latn' }],
          elements: [
            {
              frame: { top: 221, height: 33, left: 113, width: 19 },
              cornerPoints: [
                { y: 221, x: 113 },
                { y: 221, x: 132 },
                { y: 254, x: 132 },
                { y: 254, x: 113 },
              ],
              text: '1',
            },
          ],
          frame: { top: 221, height: 33, left: 113, width: 19 },
          cornerPoints: [
            { y: 221, x: 113 },
            { y: 221, x: 132 },
            { y: 254, x: 132 },
            { y: 254, x: 113 },
          ],
          text: '1',
        },
      ],
      cornerPoints: [
        { y: 221, x: 113 },
        { y: 221, x: 132 },
        { y: 254, x: 132 },
        { y: 254, x: 113 },
      ],
      text: '1',
    },
    {
      recognizedLanguages: [{ languageCode: 'und' }],
      frame: { top: 277, height: 35, left: 81, width: 79 },
      lines: [
        {
          recognizedLanguages: [{ languageCode: 'und-Latn' }],
          elements: [
            {
              frame: { top: 277, height: 35, left: 81, width: 79 },
              cornerPoints: [
                { y: 277, x: 81 },
                { y: 277, x: 160 },
                { y: 312, x: 160 },
                { y: 312, x: 81 },
              ],
              text: '400',
            },
          ],
          frame: { top: 277, height: 35, left: 81, width: 79 },
          cornerPoints: [
            { y: 277, x: 81 },
            { y: 277, x: 160 },
            { y: 312, x: 160 },
            { y: 312, x: 81 },
          ],
          text: '400',
        },
      ],
      cornerPoints: [
        { y: 277, x: 81 },
        { y: 277, x: 160 },
        { y: 312, x: 160 },
        { y: 312, x: 81 },
      ],
      text: '400',
    },
  ],
  text: '1\n400',
};

export const expectedIngredientNames: FormIngredientElement[] = [
  { name: 'carotte', unit: '' },
  { name: 'cumin', unit: 'sachet' },
  { name: 'merguez', unit: '' },
  { name: 'navet', unit: '' },
  { name: 'pommes de terre jaunes', unit: 'g' },
];

export const expectedQuantities: string[] = ['1', '400'];

export const expectedIosIngredientNames: FormIngredientElement[] = [
  {
    name: 'carotte',
    unit: '',
  },
  {
    name: 'cumin',
    unit: 'sachet',
  },
  {
    name: 'merguez',
    unit: '',
  },
  {
    name: 'navet',
    unit: '',
  },
  {
    name: 'pommes de terre jaunes',
    unit: 'g',
  },
];

/**
 * Servings/time matrix as Apple Vision RecognizeDocumentsRequest returns it, captured on the iOS 26 simulator
 * against `tests/assets/tajineMerguez/personsAndTime.jpg`. Each line carries a serving count and
 * its own time, unlike the per-column blocks Android returns.
 */
export const iosPersonsAndTimeVisionRecognition: VisionRecognition = personsAndTimeVision;

export const iosPersonsAndTimeOcrResult = buildVisionResult(iosPersonsAndTimeVisionRecognition);

/** Servings paired with the time printed alongside them on the card. */
export const expectedIosPersonsAndTime = [
  { person: 2, time: 25 },
  { person: 3, time: 25 },
  { person: 4, time: 30 },
  { person: 5, time: 30 },
];

export const iosPreparationVisionRecognition: VisionRecognition = preparationVision;

export const iosPreparationOcrResult = buildVisionResult(iosPreparationVisionRecognition);

export const expectedIosPreparation: preparationStepElement[] = [
  {
    title: 'Avant de commencer',
    description:
      "Lisez toutes les étapes, sortez les ingrédients et ustensiles nécessaires et rincez les fruits et légumes !\nN'hésitez pas à utiliser une grande sauteuse ou deux (pour 4 et 5 personnes) pour réaliser le tajine. Il est préférable que les ingrédients ne se chevauchent pas trop.\nLa chaleur sera ainsi mieux répartie et les ingrédients cuiront plus rapidement !",
  },
  {
    title: 'Le tajine',
    description:
      "Dans une sauteuse, faites chauffer un filet d'huile de cuisson à feu moyen à vif.\nCoupez les merguez en 4.\nFaites-les revenir avec le cumin 2 à 3 min environ.\nCoupez les pommes de terre, la carotte et le navet en dés (2 cm environ).\nAjoutez-les à la sauteuse et versez de l'eau chaude de façon à tout juste les couvrir.\nSalez, poivrez. Poursuivez la cuisson 20 à 25 min environ et couvrez pour accélérer la cuisson.\nSurveuillez et ajoutez de l'eau s'il n'y en a plus.\nServez sans attendre le tajine de merguez au cumin.",
  },
];

export const iosTitleVisionRecognition: VisionRecognition = titleVision;

export const expectedIosTitle = 'TAJINE DE MERGUEZ AU CUMIN';

export const iosDishPhotoVisionRecognition: VisionRecognition = dishPhotoVision;
