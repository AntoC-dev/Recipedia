import { TextRecognitionResult } from '@react-native-ml-kit/text-recognition';
import type { VisionRecognition } from '@app/modules/vision-text-recognition/src/types';
import { FormIngredientElement, preparationStepElement } from '@customTypes/DatabaseElementTypes';
import { nutritionObject } from '@customTypes/OCRTypes';
import { buildVisionResult } from '@data/ocrMocks/builders';
import ingredientsNamesVision from '@data/ocrMocks/vision/quitoque-v2/ingredients_names.json';
import personsAndTimeVision from '@data/ocrMocks/vision/quitoque-v2/personsAndTime.json';
import titleVision from '@data/ocrMocks/vision/quitoque-v2/title.json';
import titleRotatedVision from '@data/ocrMocks/vision/quitoque-v2/titleRotated.json';
import descriptionVision from '@data/ocrMocks/vision/quitoque-v2/description.json';
import nutritionVision from '@data/ocrMocks/vision/quitoque-v2/nutrition.json';
import preparationVision from '@data/ocrMocks/vision/quitoque-v2/preparation.json';

export const iosNamesVisionRecognition: VisionRecognition = ingredientsNamesVision;

export const iosNamesOcrResult = buildVisionResult(iosNamesVisionRecognition);

export const androidNamesOcrResult: TextRecognitionResult = {
  blocks: [
    {
      recognizedLanguages: [{ languageCode: 'und' }],
      frame: { top: 21, height: 81, left: 52, width: 397 },
      lines: [
        {
          recognizedLanguages: [{ languageCode: 'fr' }],
          elements: [
            {
              frame: { top: 21, height: 34, left: 52, width: 182 },
              cornerPoints: [
                { y: 21, x: 52 },
                { y: 21, x: 234 },
                { y: 55, x: 234 },
                { y: 55, x: 52 },
              ],
              text: 'cacahuètes',
            },
            {
              frame: { top: 21, height: 34, left: 240, width: 120 },
              cornerPoints: [
                { y: 21, x: 240 },
                { y: 21, x: 360 },
                { y: 55, x: 360 },
                { y: 55, x: 240 },
              ],
              text: 'grillées',
            },
            {
              frame: { top: 21, height: 34, left: 369, width: 39 },
              cornerPoints: [
                { y: 21, x: 369 },
                { y: 21, x: 408 },
                { y: 55, x: 408 },
                { y: 55, x: 369 },
              ],
              text: '(g)',
            },
          ],
          frame: { top: 21, height: 34, left: 52, width: 356 },
          cornerPoints: [
            { y: 21, x: 52 },
            { y: 21, x: 408 },
            { y: 55, x: 408 },
            { y: 55, x: 52 },
          ],
          text: 'cacahuètes grillées (g)',
        },
        {
          recognizedLanguages: [{ languageCode: 'es' }],
          elements: [
            {
              frame: { top: 66, height: 36, left: 67, width: 157 },
              cornerPoints: [
                { y: 66, x: 67 },
                { y: 66, x: 224 },
                { y: 102, x: 224 },
                { y: 102, x: 67 },
              ],
              text: 'concentré',
            },
            {
              frame: { top: 66, height: 36, left: 219, width: 39 },
              cornerPoints: [
                { y: 66, x: 219 },
                { y: 66, x: 258 },
                { y: 102, x: 258 },
                { y: 102, x: 219 },
              ],
              text: 'de',
            },
            {
              frame: { top: 66, height: 36, left: 267, width: 135 },
              cornerPoints: [
                { y: 66, x: 267 },
                { y: 66, x: 402 },
                { y: 102, x: 402 },
                { y: 102, x: 267 },
              ],
              text: 'tomates',
            },
            {
              frame: { top: 66, height: 36, left: 410, width: 39 },
              cornerPoints: [
                { y: 66, x: 410 },
                { y: 66, x: 449 },
                { y: 102, x: 449 },
                { y: 102, x: 410 },
              ],
              text: '(g)',
            },
          ],
          frame: { top: 66, height: 36, left: 67, width: 382 },
          cornerPoints: [
            { y: 66, x: 67 },
            { y: 66, x: 449 },
            { y: 102, x: 449 },
            { y: 102, x: 67 },
          ],
          text: 'concentré de tomates (g)',
        },
      ],
      cornerPoints: [
        { y: 21, x: 52 },
        { y: 21, x: 449 },
        { y: 102, x: 449 },
        { y: 102, x: 52 },
      ],
      text: 'cacahuètes grillées (g)\nconcentré de tomates (g)',
    },
    {
      recognizedLanguages: [{ languageCode: 'und' }],
      frame: { top: 112, height: 84, left: 47, width: 242 },
      lines: [
        {
          recognizedLanguages: [{ languageCode: 'fr' }],
          elements: [
            {
              frame: { top: 112, height: 35, left: 47, width: 61 },
              cornerPoints: [
                { y: 112, x: 47 },
                { y: 112, x: 108 },
                { y: 147, x: 108 },
                { y: 147, x: 47 },
              ],
              text: 'filet',
            },
            {
              frame: { top: 112, height: 35, left: 126, width: 29 },
              cornerPoints: [
                { y: 112, x: 126 },
                { y: 112, x: 155 },
                { y: 147, x: 155 },
                { y: 147, x: 126 },
              ],
              text: 'de',
            },
            {
              frame: { top: 112, height: 35, left: 162, width: 106 },
              cornerPoints: [
                { y: 112, x: 162 },
                { y: 112, x: 268 },
                { y: 147, x: 268 },
                { y: 147, x: 162 },
              ],
              text: 'poulet',
            },
          ],
          frame: { top: 112, height: 35, left: 47, width: 221 },
          cornerPoints: [
            { y: 112, x: 47 },
            { y: 112, x: 268 },
            { y: 147, x: 268 },
            { y: 147, x: 47 },
          ],
          text: 'filet de poulet',
        },
        {
          recognizedLanguages: [{ languageCode: 'en' }],
          elements: [
            {
              frame: { top: 157, height: 39, left: 49, width: 166 },
              cornerPoints: [
                { y: 157, x: 49 },
                { y: 157, x: 215 },
                { y: 196, x: 215 },
                { y: 196, x: 49 },
              ],
              text: 'gingembre',
            },
            {
              frame: { top: 157, height: 39, left: 227, width: 62 },
              cornerPoints: [
                { y: 157, x: 227 },
                { y: 157, x: 289 },
                { y: 196, x: 289 },
                { y: 196, x: 227 },
              ],
              text: '(cm)',
            },
          ],
          frame: { top: 157, height: 39, left: 49, width: 240 },
          cornerPoints: [
            { y: 157, x: 49 },
            { y: 157, x: 289 },
            { y: 196, x: 289 },
            { y: 196, x: 49 },
          ],
          text: 'gingembre (cm)',
        },
      ],
      cornerPoints: [
        { y: 112, x: 47 },
        { y: 112, x: 289 },
        { y: 196, x: 289 },
        { y: 196, x: 47 },
      ],
      text: 'filet de poulet\ngingembre (cm)',
    },
    {
      recognizedLanguages: [{ languageCode: 'und' }],
      frame: { top: 203, height: 37, left: 31, width: 187 },
      lines: [
        {
          recognizedLanguages: [{ languageCode: 'und-Latn' }],
          elements: [
            {
              frame: { top: 203, height: 37, left: 31, width: 187 },
              cornerPoints: [
                { y: 210, x: 31 },
                { y: 203, x: 217 },
                { y: 233, x: 218 },
                { y: 240, x: 32 },
              ],
              text: "gOussed'ail",
            },
          ],
          frame: { top: 203, height: 37, left: 31, width: 187 },
          cornerPoints: [
            { y: 210, x: 31 },
            { y: 203, x: 217 },
            { y: 233, x: 218 },
            { y: 240, x: 32 },
          ],
          text: "gOussed'ail",
        },
      ],
      cornerPoints: [
        { y: 210, x: 31 },
        { y: 203, x: 217 },
        { y: 233, x: 218 },
        { y: 240, x: 32 },
      ],
      text: "gOussed'ail",
    },
    {
      recognizedLanguages: [{ languageCode: 'und' }],
      frame: { top: 252, height: 34, left: 29, width: 263 },
      lines: [
        {
          recognizedLanguages: [{ languageCode: 'es' }],
          elements: [
            {
              frame: { top: 252, height: 34, left: 29, width: 52 },
              cornerPoints: [
                { y: 252, x: 29 },
                { y: 252, x: 81 },
                { y: 286, x: 81 },
                { y: 286, x: 29 },
              ],
              text: 'lait',
            },
            {
              frame: { top: 252, height: 34, left: 88, width: 40 },
              cornerPoints: [
                { y: 252, x: 88 },
                { y: 252, x: 128 },
                { y: 286, x: 128 },
                { y: 286, x: 88 },
              ],
              text: 'de',
            },
            {
              frame: { top: 252, height: 34, left: 136, width: 76 },
              cornerPoints: [
                { y: 252, x: 136 },
                { y: 252, x: 212 },
                { y: 286, x: 212 },
                { y: 286, x: 136 },
              ],
              text: 'cOco',
            },
            {
              frame: { top: 252, height: 34, left: 221, width: 71 },
              cornerPoints: [
                { y: 252, x: 221 },
                { y: 252, x: 292 },
                { y: 286, x: 292 },
                { y: 286, x: 221 },
              ],
              text: '(mL)',
            },
          ],
          frame: { top: 252, height: 34, left: 29, width: 263 },
          cornerPoints: [
            { y: 252, x: 29 },
            { y: 252, x: 292 },
            { y: 286, x: 292 },
            { y: 286, x: 29 },
          ],
          text: 'lait de cOco (mL)',
        },
      ],
      cornerPoints: [
        { y: 252, x: 29 },
        { y: 252, x: 292 },
        { y: 286, x: 292 },
        { y: 286, x: 29 },
      ],
      text: 'lait de cOco (mL)',
    },
    {
      recognizedLanguages: [{ languageCode: 'und' }],
      frame: { top: 300, height: 34, left: 23, width: 210 },
      lines: [
        {
          recognizedLanguages: [{ languageCode: 'fr' }],
          elements: [
            {
              frame: { top: 300, height: 34, left: 23, width: 112 },
              cornerPoints: [
                { y: 300, x: 23 },
                { y: 300, x: 135 },
                { y: 334, x: 135 },
                { y: 334, x: 23 },
              ],
              text: 'oignon',
            },
            {
              frame: { top: 300, height: 34, left: 140, width: 93 },
              cornerPoints: [
                { y: 300, x: 140 },
                { y: 300, x: 233 },
                { y: 334, x: 233 },
                { y: 334, x: 140 },
              ],
              text: 'jaune',
            },
          ],
          frame: { top: 300, height: 34, left: 23, width: 210 },
          cornerPoints: [
            { y: 300, x: 23 },
            { y: 300, x: 233 },
            { y: 334, x: 233 },
            { y: 334, x: 23 },
          ],
          text: 'oignon jaune',
        },
      ],
      cornerPoints: [
        { y: 300, x: 23 },
        { y: 300, x: 233 },
        { y: 334, x: 233 },
        { y: 334, x: 23 },
      ],
      text: 'oignon jaune',
    },
    {
      recognizedLanguages: [{ languageCode: 'und' }],
      frame: { top: 349, height: 79, left: 14, width: 300 },
      lines: [
        {
          recognizedLanguages: [{ languageCode: 'fr' }],
          elements: [
            {
              frame: { top: 349, height: 32, left: 37, width: 93 },
              cornerPoints: [
                { y: 349, x: 37 },
                { y: 349, x: 130 },
                { y: 381, x: 130 },
                { y: 381, x: 37 },
              ],
              text: 'oignon',
            },
            {
              frame: { top: 349, height: 32, left: 149, width: 136 },
              cornerPoints: [
                { y: 349, x: 149 },
                { y: 349, x: 285 },
                { y: 381, x: 285 },
                { y: 381, x: 149 },
              ],
              text: 'nouveau',
            },
          ],
          frame: { top: 349, height: 32, left: 37, width: 248 },
          cornerPoints: [
            { y: 349, x: 37 },
            { y: 349, x: 285 },
            { y: 381, x: 285 },
            { y: 381, x: 37 },
          ],
          text: 'oignon nouveau',
        },
        {
          recognizedLanguages: [{ languageCode: 'tr' }],
          elements: [
            {
              frame: { top: 394, height: 34, left: 14, width: 40 },
              cornerPoints: [
                { y: 394, x: 14 },
                { y: 394, x: 54 },
                { y: 428, x: 54 },
                { y: 428, x: 14 },
              ],
              text: 'riz',
            },
            {
              frame: { top: 394, height: 34, left: 64, width: 130 },
              cornerPoints: [
                { y: 394, x: 64 },
                { y: 394, x: 194 },
                { y: 428, x: 194 },
                { y: 428, x: 64 },
              ],
              text: 'basmati',
            },
            {
              frame: { top: 394, height: 34, left: 204, width: 38 },
              cornerPoints: [
                { y: 394, x: 204 },
                { y: 394, x: 242 },
                { y: 428, x: 242 },
                { y: 428, x: 204 },
              ],
              text: '(g)',
            },
            {
              frame: { top: 394, height: 34, left: 258, width: 56 },
              cornerPoints: [
                { y: 394, x: 258 },
                { y: 394, x: 314 },
                { y: 428, x: 314 },
                { y: 428, x: 258 },
              ],
              text: 'Bio',
            },
          ],
          frame: { top: 394, height: 34, left: 14, width: 300 },
          cornerPoints: [
            { y: 394, x: 14 },
            { y: 394, x: 314 },
            { y: 428, x: 314 },
            { y: 428, x: 14 },
          ],
          text: 'riz basmati (g) Bio',
        },
      ],
      cornerPoints: [
        { y: 349, x: 14 },
        { y: 349, x: 314 },
        { y: 428, x: 314 },
        { y: 428, x: 14 },
      ],
      text: 'oignon nouveau\nriz basmati (g) Bio',
    },
  ],
  text: "cacahuètes grillées (g)\nconcentré de tomates (g)\nfilet de poulet\ngingembre (cm)\ngOussed'ail\nlait de cOco (mL)\noignon jaune\noignon nouveau\nriz basmati (g) Bio",
};

export const quantitiesOcrResult: TextRecognitionResult = {
  blocks: [
    {
      recognizedLanguages: [{ languageCode: 'und' }],
      frame: { top: 363, height: 28, left: 121, width: 50 },
      lines: [
        {
          recognizedLanguages: [{ languageCode: 'und-Latn' }],
          elements: [
            {
              frame: { top: 363, height: 28, left: 121, width: 50 },
              cornerPoints: [
                { y: 363, x: 121 },
                { y: 363, x: 171 },
                { y: 391, x: 171 },
                { y: 391, x: 121 },
              ],
              text: '0.5',
            },
          ],
          frame: { top: 363, height: 28, left: 121, width: 50 },
          cornerPoints: [
            { y: 363, x: 121 },
            { y: 363, x: 171 },
            { y: 391, x: 171 },
            { y: 391, x: 121 },
          ],
          text: '0.5',
        },
      ],
      cornerPoints: [
        { y: 363, x: 121 },
        { y: 363, x: 171 },
        { y: 391, x: 171 },
        { y: 391, x: 121 },
      ],
      text: '0.5',
    },
    {
      recognizedLanguages: [{ languageCode: 'und' }],
      frame: { top: 412, height: 28, left: 115, width: 62 },
      lines: [
        {
          recognizedLanguages: [{ languageCode: 'und-Latn' }],
          elements: [
            {
              frame: { top: 412, height: 28, left: 115, width: 62 },
              cornerPoints: [
                { y: 412, x: 115 },
                { y: 412, x: 177 },
                { y: 440, x: 177 },
                { y: 440, x: 115 },
              ],
              text: '150',
            },
          ],
          frame: { top: 412, height: 28, left: 115, width: 62 },
          cornerPoints: [
            { y: 412, x: 115 },
            { y: 412, x: 177 },
            { y: 440, x: 177 },
            { y: 440, x: 115 },
          ],
          text: '150',
        },
      ],
      cornerPoints: [
        { y: 412, x: 115 },
        { y: 412, x: 177 },
        { y: 440, x: 177 },
        { y: 440, x: 115 },
      ],
      text: '150',
    },
  ],
  text: '0.5\n150',
};

export const expectedIngredientNames: FormIngredientElement[] = [
  { name: 'cacahuètes grillées', unit: 'g' },
  { name: 'concentré de tomates', unit: 'g' },
  { name: 'filet de poulet', unit: '' },
  { name: 'gingembre', unit: 'cm' },
  { name: "gOussed'ail", unit: '' },
  { name: 'lait de cOco', unit: 'mL' },
  { name: 'oignon jaune', unit: '' },
  { name: 'oignon nouveau', unit: '' },
  { name: 'riz basmati  Bio', unit: 'g' },
];

export const expectedQuantities: string[] = ['0.5', '150'];

export const expectedIosIngredientNames: FormIngredientElement[] = [
  {
    name: 'cacahuètes grillées',
    unit: 'g',
  },
  {
    name: 'concentré de tomates',
    unit: 'g',
  },
  {
    name: 'filet de poulet *',
    unit: '',
  },
  {
    name: 'gingembre  $',
    unit: 'cm',
  },
  {
    name: "gousse d'ail",
    unit: '',
  },
  {
    name: 'lait de coco',
    unit: 'mL',
  },
  {
    name: 'oignon jaune',
    unit: '',
  },
  {
    name: 'oignon nouveau e',
    unit: '',
  },
  {
    name: 'riz basmati  Bio',
    unit: 'g',
  },
];

export const iosPersonsAndTimeVisionRecognition: VisionRecognition = personsAndTimeVision;

export const iosPersonsAndTimeOcrResult = buildVisionResult(iosPersonsAndTimeVisionRecognition);

export const expectedIosPersonsAndTime: { person: number; time: number }[] = [
  { person: 2, time: 30 },
  { person: 3, time: 35 },
  { person: 4, time: 40 },
  { person: 5, time: 45 },
];

export const iosTitleVisionRecognition: VisionRecognition = titleVision;

export const iosTitleRotatedVisionRecognition: VisionRecognition = titleRotatedVision;

export const expectedIosTitle = 'POULET SAUCE SATAY (CACAHUÈTES ET LAIT DE COCO)';

export const iosDescriptionVisionRecognition: VisionRecognition = descriptionVision;

export const expectedIosDescription =
  "La sauce satay est une sauce d'Asie du Sud-Est à base de cacahuètes, ail et gingembre ! Reproduisez-la pour accompagner notre poulet français !";

export const iosNutritionVisionRecognition: VisionRecognition = nutritionVision;

export const expectedIosNutrition: nutritionObject = {
  energyKcal: 218,
  energyKj: 911,
  fat: 8.53,
  saturatedFat: 0.46,
  carbohydrates: 24.37,
  sugars: 2.92,
  fiber: 0.81,
  protein: 9.93,
  salt: 0.65,
};

export const iosPreparationVisionRecognition: VisionRecognition = preparationVision;

export const expectedIosPreparation: preparationStepElement[] = [
  {
    title: 'Le poulet',
    description:
      "Salez et poivrez les filets de poulet.\nDans une sauteuse, faites chauffer un filet d'huile de cuisson à feu moyen à vif.\nSaisissez les filets de poulet 2 à 3 min de chaque côté puis réservez-les sur une assiette.",
  },
  {
    title: 'La sauce satay',
    description:
      "Dans le bol d'un mixeur, déposez les cacahuètes, le lait de coco et le concentré de tomates. Mixez jusqu'à obtention d'une sauce homogène.\nAstuce : ajoutez de l'eau pour une sauce plus liquide.\nÉmincez l'oignon. Épluchez et hachez finement le gingembre et l'ail.\nDans la même sauteuse que le poulet, faites chauffer de nouveau un filet d'huile de cuisson à feu moyen à vif.\nFaites revenir l'oignon, l'ail et le gingembre 2 min.\nAu bout des 2 min, ajoutez la sauce aux cacahuètes et mélangez 1 à 2 min.\nGoûtez et rectifiez l'assaisonnement si nécessaire.",
  },
  {
    title: 'Le poulet sauce satay',
    description:
      "Une fois la sauce cuite, replacez le poulet dans la sauteuse.\nCouvrez et poursuivez la cuisson 10 à 15 min jusqu'à ce qu'il soit cuit à cœur (la chair n'est plus rose).\nGoûtez et rectifiez l'assaisonnement si nécessaire.\nSuggestion : ajoutez de l'eau pour une sauce plus liquide.\nEn parallèle, faites cuire le riz.",
  },
  {
    title: 'Le riz',
    description:
      "Portez une casserole d'eau salée à ébullition.\nFaites cuire le riz selon les indications du paquet.\nRetirez la base de l'oignon nouveau et émincez-le.\nDégustez sans attendre votre poulet sauce satay accompagné du riz !\nParsemez-le d'oignon nouveau.",
  },
];
