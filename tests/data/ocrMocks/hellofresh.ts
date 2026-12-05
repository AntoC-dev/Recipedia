import { TextRecognitionResult } from '@react-native-ml-kit/text-recognition';
import type { VisionRecognition } from '@app/modules/vision-text-recognition/src/types';
import {
  FormIngredientElement,
  preparationStepElement,
  TagDraft,
} from '@customTypes/DatabaseElementTypes';
import { buildVisionResult } from '@data/ocrMocks/builders';
import ingredientsNamesVision from '@data/ocrMocks/vision/hellofresh/ingredients_names.json';
import preparationVision from '@data/ocrMocks/vision/hellofresh/preparation.json';
import titleVision from '@data/ocrMocks/vision/hellofresh/title.json';
import descriptionVision from '@data/ocrMocks/vision/hellofresh/description.json';
import tagsVision from '@data/ocrMocks/vision/hellofresh/tags.json';

export const iosNamesVisionRecognition: VisionRecognition = ingredientsNamesVision;

export const iosNamesOcrResult = buildVisionResult(iosNamesVisionRecognition);

export const androidNamesOcrResult: TextRecognitionResult = {
  blocks: [
    {
      recognizedLanguages: [{ languageCode: 'und' }],
      frame: { top: 22, height: 26, left: 50, width: 137 },
      lines: [
        {
          recognizedLanguages: [{ languageCode: 'tr' }],
          elements: [
            {
              frame: { top: 26, height: 22, left: 50, width: 34 },
              cornerPoints: [
                { y: 28, x: 50 },
                { y: 26, x: 84 },
                { y: 46, x: 84 },
                { y: 48, x: 50 },
              ],
              text: 'Riz',
            },
            {
              frame: { top: 23, height: 24, left: 91, width: 96 },
              cornerPoints: [
                { y: 26, x: 91 },
                { y: 23, x: 187 },
                { y: 44, x: 187 },
                { y: 47, x: 91 },
              ],
              text: 'basmati',
            },
          ],
          frame: { top: 22, height: 26, left: 50, width: 137 },
          cornerPoints: [
            { y: 27, x: 50 },
            { y: 22, x: 187 },
            { y: 43, x: 187 },
            { y: 48, x: 50 },
          ],
          text: 'Riz basmati',
        },
      ],
      cornerPoints: [
        { y: 27, x: 50 },
        { y: 22, x: 187 },
        { y: 43, x: 187 },
        { y: 48, x: 50 },
      ],
      text: 'Riz basmati',
    },
    {
      recognizedLanguages: [{ languageCode: 'und' }],
      frame: { top: 72, height: 27, left: 47, width: 159 },
      lines: [
        {
          recognizedLanguages: [{ languageCode: 'fr' }],
          elements: [
            {
              frame: { top: 72, height: 27, left: 47, width: 85 },
              cornerPoints: [
                { y: 72, x: 47 },
                { y: 72, x: 132 },
                { y: 99, x: 132 },
                { y: 99, x: 47 },
              ],
              text: 'Oignon',
            },
            {
              frame: { top: 72, height: 27, left: 136, width: 70 },
              cornerPoints: [
                { y: 72, x: 136 },
                { y: 72, x: 206 },
                { y: 99, x: 206 },
                { y: 99, x: 136 },
              ],
              text: 'jaune',
            },
          ],
          frame: { top: 72, height: 27, left: 47, width: 159 },
          cornerPoints: [
            { y: 72, x: 47 },
            { y: 72, x: 206 },
            { y: 99, x: 206 },
            { y: 99, x: 47 },
          ],
          text: 'Oignon jaune',
        },
      ],
      cornerPoints: [
        { y: 72, x: 47 },
        { y: 72, x: 206 },
        { y: 99, x: 206 },
        { y: 99, x: 47 },
      ],
      text: 'Oignon jaune',
    },
    {
      recognizedLanguages: [{ languageCode: 'und' }],
      frame: { top: 113, height: 31, left: 54, width: 80 },
      lines: [
        {
          recognizedLanguages: [{ languageCode: 'it' }],
          elements: [
            {
              frame: { top: 113, height: 31, left: 54, width: 80 },
              cornerPoints: [
                { y: 116, x: 54 },
                { y: 113, x: 134 },
                { y: 141, x: 134 },
                { y: 144, x: 54 },
              ],
              text: 'Carotte',
            },
          ],
          frame: { top: 113, height: 31, left: 54, width: 80 },
          cornerPoints: [
            { y: 116, x: 54 },
            { y: 113, x: 134 },
            { y: 141, x: 134 },
            { y: 144, x: 54 },
          ],
          text: 'Carotte',
        },
      ],
      cornerPoints: [
        { y: 116, x: 54 },
        { y: 113, x: 134 },
        { y: 141, x: 134 },
        { y: 144, x: 54 },
      ],
      text: 'Carotte',
    },
    {
      recognizedLanguages: [{ languageCode: 'und' }],
      frame: { top: 162, height: 24, left: 38, width: 101 },
      lines: [
        {
          recognizedLanguages: [{ languageCode: 'fr' }],
          elements: [
            {
              frame: { top: 162, height: 24, left: 38, width: 101 },
              cornerPoints: [
                { y: 165, x: 38 },
                { y: 162, x: 139 },
                { y: 183, x: 139 },
                { y: 186, x: 38 },
              ],
              text: 'Poireau*',
            },
          ],
          frame: { top: 162, height: 24, left: 38, width: 101 },
          cornerPoints: [
            { y: 165, x: 38 },
            { y: 162, x: 139 },
            { y: 183, x: 139 },
            { y: 186, x: 38 },
          ],
          text: 'Poireau*',
        },
      ],
      cornerPoints: [
        { y: 165, x: 38 },
        { y: 162, x: 139 },
        { y: 183, x: 139 },
        { y: 186, x: 38 },
      ],
      text: 'Poireau*',
    },
    {
      recognizedLanguages: [{ languageCode: 'und' }],
      frame: { top: 208, height: 24, left: 34, width: 135 },
      lines: [
        {
          recognizedLanguages: [{ languageCode: 'fr' }],
          elements: [
            {
              frame: { top: 208, height: 24, left: 34, width: 135 },
              cornerPoints: [
                { y: 210, x: 34 },
                { y: 208, x: 169 },
                { y: 230, x: 169 },
                { y: 232, x: 34 },
              ],
              text: 'Ciboulette*',
            },
          ],
          frame: { top: 208, height: 24, left: 34, width: 135 },
          cornerPoints: [
            { y: 210, x: 34 },
            { y: 208, x: 169 },
            { y: 230, x: 169 },
            { y: 232, x: 34 },
          ],
          text: 'Ciboulette*',
        },
      ],
      cornerPoints: [
        { y: 210, x: 34 },
        { y: 208, x: 169 },
        { y: 230, x: 169 },
        { y: 232, x: 34 },
      ],
      text: 'Ciboulette*',
    },
    {
      recognizedLanguages: [{ languageCode: 'und' }],
      frame: { top: 255, height: 26, left: 30, width: 145 },
      lines: [
        {
          recognizedLanguages: [{ languageCode: 'fr' }],
          elements: [
            {
              frame: { top: 256, height: 25, left: 30, width: 86 },
              cornerPoints: [
                { y: 259, x: 30 },
                { y: 256, x: 116 },
                { y: 278, x: 116 },
                { y: 281, x: 30 },
              ],
              text: 'Gousse',
            },
            {
              frame: { top: 255, height: 24, left: 124, width: 51 },
              cornerPoints: [
                { y: 257, x: 124 },
                { y: 255, x: 175 },
                { y: 277, x: 175 },
                { y: 279, x: 124 },
              ],
              text: "d'ail",
            },
          ],
          frame: { top: 255, height: 26, left: 30, width: 145 },
          cornerPoints: [
            { y: 259, x: 30 },
            { y: 255, x: 175 },
            { y: 277, x: 175 },
            { y: 281, x: 30 },
          ],
          text: "Gousse d'ail",
        },
      ],
      cornerPoints: [
        { y: 259, x: 30 },
        { y: 255, x: 175 },
        { y: 277, x: 175 },
        { y: 281, x: 30 },
      ],
      text: "Gousse d'ail",
    },
    {
      recognizedLanguages: [{ languageCode: 'und' }],
      frame: { top: 300, height: 36, left: 28, width: 204 },
      lines: [
        {
          recognizedLanguages: [{ languageCode: 'fr' }],
          elements: [
            {
              frame: { top: 302, height: 34, left: 28, width: 132 },
              cornerPoints: [
                { y: 307, x: 28 },
                { y: 302, x: 160 },
                { y: 331, x: 160 },
                { y: 336, x: 28 },
              ],
              text: 'Gingembre',
            },
            {
              frame: { top: 300, height: 31, left: 168, width: 64 },
              cornerPoints: [
                { y: 303, x: 168 },
                { y: 300, x: 232 },
                { y: 328, x: 232 },
                { y: 331, x: 168 },
              ],
              text: 'frais',
            },
          ],
          frame: { top: 300, height: 36, left: 28, width: 204 },
          cornerPoints: [
            { y: 307, x: 28 },
            { y: 300, x: 232 },
            { y: 329, x: 232 },
            { y: 336, x: 28 },
          ],
          text: 'Gingembre frais',
        },
      ],
      cornerPoints: [
        { y: 307, x: 28 },
        { y: 300, x: 232 },
        { y: 329, x: 232 },
        { y: 336, x: 28 },
      ],
      text: 'Gingembre frais',
    },
    {
      recognizedLanguages: [{ languageCode: 'und' }],
      frame: { top: 349, height: 36, left: 25, width: 265 },
      lines: [
        {
          recognizedLanguages: [{ languageCode: 'fi' }],
          elements: [
            {
              frame: { top: 353, height: 32, left: 25, width: 71 },
              cornerPoints: [
                { y: 355, x: 25 },
                { y: 353, x: 96 },
                { y: 383, x: 96 },
                { y: 385, x: 25 },
              ],
              text: 'Sauce',
            },
            {
              frame: { top: 353, height: 30, left: 104, width: 50 },
              cornerPoints: [
                { y: 354, x: 104 },
                { y: 353, x: 154 },
                { y: 382, x: 154 },
                { y: 383, x: 104 },
              ],
              text: 'soja',
            },
            {
              frame: { top: 352, height: 30, left: 162, width: 36 },
              cornerPoints: [
                { y: 353, x: 162 },
                { y: 352, x: 198 },
                { y: 381, x: 198 },
                { y: 382, x: 162 },
              ],
              text: '11)',
            },
            {
              frame: { top: 351, height: 30, left: 207, width: 39 },
              cornerPoints: [
                { y: 352, x: 207 },
                { y: 351, x: 246 },
                { y: 380, x: 246 },
                { y: 381, x: 207 },
              ],
              text: '13)',
            },
            {
              frame: { top: 350, height: 30, left: 253, width: 37 },
              cornerPoints: [
                { y: 351, x: 253 },
                { y: 350, x: 290 },
                { y: 379, x: 290 },
                { y: 380, x: 253 },
              ],
              text: '15)',
            },
          ],
          frame: { top: 349, height: 36, left: 25, width: 265 },
          cornerPoints: [
            { y: 355, x: 25 },
            { y: 349, x: 290 },
            { y: 379, x: 290 },
            { y: 385, x: 25 },
          ],
          text: 'Sauce soja 11) 13) 15)',
        },
      ],
      cornerPoints: [
        { y: 355, x: 25 },
        { y: 349, x: 290 },
        { y: 379, x: 290 },
        { y: 385, x: 25 },
      ],
      text: 'Sauce soja 11) 13) 15)',
    },
    {
      recognizedLanguages: [{ languageCode: 'und' }],
      frame: { top: 402, height: 27, left: 25, width: 228 },
      lines: [
        {
          recognizedLanguages: [{ languageCode: 'fr' }],
          elements: [
            {
              frame: { top: 402, height: 27, left: 25, width: 62 },
              cornerPoints: [
                { y: 402, x: 25 },
                { y: 402, x: 87 },
                { y: 429, x: 87 },
                { y: 429, x: 25 },
              ],
              text: 'Huile',
            },
            {
              frame: { top: 402, height: 27, left: 94, width: 30 },
              cornerPoints: [
                { y: 402, x: 94 },
                { y: 402, x: 124 },
                { y: 429, x: 124 },
                { y: 429, x: 94 },
              ],
              text: 'de',
            },
            {
              frame: { top: 402, height: 27, left: 130, width: 94 },
              cornerPoints: [
                { y: 402, x: 130 },
                { y: 402, x: 224 },
                { y: 429, x: 224 },
                { y: 429, x: 130 },
              ],
              text: 'sésame',
            },
            {
              frame: { top: 402, height: 27, left: 230, width: 23 },
              cornerPoints: [
                { y: 402, x: 230 },
                { y: 402, x: 253 },
                { y: 429, x: 253 },
                { y: 429, x: 230 },
              ],
              text: '3)',
            },
          ],
          frame: { top: 402, height: 27, left: 25, width: 228 },
          cornerPoints: [
            { y: 402, x: 25 },
            { y: 402, x: 253 },
            { y: 429, x: 253 },
            { y: 429, x: 25 },
          ],
          text: 'Huile de sésame 3)',
        },
      ],
      cornerPoints: [
        { y: 402, x: 25 },
        { y: 402, x: 253 },
        { y: 429, x: 253 },
        { y: 429, x: 25 },
      ],
      text: 'Huile de sésame 3)',
    },
    {
      recognizedLanguages: [{ languageCode: 'und' }],
      frame: { top: 449, height: 33, left: 24, width: 183 },
      lines: [
        {
          recognizedLanguages: [{ languageCode: 'fr' }],
          elements: [
            {
              frame: { top: 451, height: 31, left: 24, width: 50 },
              cornerPoints: [
                { y: 452, x: 24 },
                { y: 451, x: 74 },
                { y: 481, x: 74 },
                { y: 482, x: 24 },
              ],
              text: 'Filet',
            },
            {
              frame: { top: 451, height: 30, left: 81, width: 29 },
              cornerPoints: [
                { y: 452, x: 81 },
                { y: 451, x: 110 },
                { y: 480, x: 110 },
                { y: 481, x: 81 },
              ],
              text: 'de',
            },
            {
              frame: { top: 449, height: 32, left: 119, width: 88 },
              cornerPoints: [
                { y: 451, x: 119 },
                { y: 449, x: 207 },
                { y: 479, x: 207 },
                { y: 481, x: 119 },
              ],
              text: 'poulet*',
            },
          ],
          frame: { top: 449, height: 33, left: 24, width: 183 },
          cornerPoints: [
            { y: 452, x: 24 },
            { y: 449, x: 207 },
            { y: 479, x: 207 },
            { y: 482, x: 24 },
          ],
          text: 'Filet de poulet*',
        },
      ],
      cornerPoints: [
        { y: 452, x: 24 },
        { y: 449, x: 207 },
        { y: 479, x: 207 },
        { y: 482, x: 24 },
      ],
      text: 'Filet de poulet*',
    },
    {
      recognizedLanguages: [{ languageCode: 'und' }],
      frame: { top: 499, height: 30, left: 23, width: 133 },
      lines: [
        {
          recognizedLanguages: [{ languageCode: 'sw' }],
          elements: [
            {
              frame: { top: 499, height: 30, left: 23, width: 104 },
              cornerPoints: [
                { y: 501, x: 23 },
                { y: 499, x: 127 },
                { y: 527, x: 127 },
                { y: 529, x: 23 },
              ],
              text: 'Gomasio',
            },
            {
              frame: { top: 499, height: 28, left: 135, width: 21 },
              cornerPoints: [
                { y: 500, x: 135 },
                { y: 499, x: 156 },
                { y: 526, x: 156 },
                { y: 527, x: 135 },
              ],
              text: '3)',
            },
          ],
          frame: { top: 499, height: 30, left: 23, width: 133 },
          cornerPoints: [
            { y: 501, x: 23 },
            { y: 499, x: 156 },
            { y: 527, x: 156 },
            { y: 529, x: 23 },
          ],
          text: 'Gomasio 3)',
        },
      ],
      cornerPoints: [
        { y: 501, x: 23 },
        { y: 499, x: 156 },
        { y: 527, x: 156 },
        { y: 529, x: 23 },
      ],
      text: 'Gomasio 3)',
    },
  ],
  text: "Riz basmati\nOignon jaune\nCarotte\nPoireau*\nCiboulette*\nGousse d'ail\nGingembre frais\nSauce soja 11) 13) 15)\nHuile de sésame 3)\nFilet de poulet*\nGomasio 3)",
};

export const quantitiesOcrResult: TextRecognitionResult = {
  blocks: [
    {
      recognizedLanguages: [{ languageCode: 'und' }],
      frame: { top: 12, height: 25, left: 57, width: 65 },
      lines: [
        {
          recognizedLanguages: [{ languageCode: 'und-Latn' }],
          elements: [
            {
              frame: { top: 12, height: 25, left: 57, width: 65 },
              cornerPoints: [
                { y: 12, x: 59 },
                { y: 15, x: 122 },
                { y: 37, x: 120 },
                { y: 34, x: 57 },
              ],
              text: '140g',
            },
          ],
          frame: { top: 12, height: 25, left: 57, width: 65 },
          cornerPoints: [
            { y: 12, x: 59 },
            { y: 15, x: 122 },
            { y: 37, x: 120 },
            { y: 34, x: 57 },
          ],
          text: '140g',
        },
      ],
      cornerPoints: [
        { y: 12, x: 59 },
        { y: 15, x: 122 },
        { y: 37, x: 120 },
        { y: 34, x: 57 },
      ],
      text: '140g',
    },
    {
      recognizedLanguages: [{ languageCode: 'und' }],
      frame: { top: 54, height: 28, left: 46, width: 83 },
      lines: [
        {
          recognizedLanguages: [{ languageCode: 'fr' }],
          elements: [
            {
              frame: { top: 56, height: 26, left: 46, width: 11 },
              cornerPoints: [
                { y: 57, x: 46 },
                { y: 56, x: 57 },
                { y: 81, x: 57 },
                { y: 82, x: 46 },
              ],
              text: '1',
            },
            {
              frame: { top: 54, height: 27, left: 66, width: 63 },
              cornerPoints: [
                { y: 56, x: 66 },
                { y: 54, x: 129 },
                { y: 79, x: 129 },
                { y: 81, x: 66 },
              ],
              text: 'pièce',
            },
          ],
          frame: { top: 54, height: 28, left: 46, width: 83 },
          cornerPoints: [
            { y: 56, x: 46 },
            { y: 54, x: 129 },
            { y: 80, x: 129 },
            { y: 82, x: 46 },
          ],
          text: '1 pièce',
        },
      ],
      cornerPoints: [
        { y: 56, x: 46 },
        { y: 54, x: 129 },
        { y: 80, x: 129 },
        { y: 82, x: 46 },
      ],
      text: '1 pièce',
    },
    {
      recognizedLanguages: [{ languageCode: 'und' }],
      frame: { top: 103, height: 27, left: 45, width: 85 },
      lines: [
        {
          recognizedLanguages: [{ languageCode: 'fr' }],
          elements: [
            {
              frame: { top: 103, height: 27, left: 45, width: 12 },
              cornerPoints: [
                { y: 103, x: 45 },
                { y: 103, x: 57 },
                { y: 130, x: 57 },
                { y: 130, x: 45 },
              ],
              text: '1',
            },
            {
              frame: { top: 103, height: 27, left: 66, width: 64 },
              cornerPoints: [
                { y: 103, x: 66 },
                { y: 103, x: 130 },
                { y: 130, x: 130 },
                { y: 130, x: 66 },
              ],
              text: 'pièce',
            },
          ],
          frame: { top: 103, height: 27, left: 45, width: 85 },
          cornerPoints: [
            { y: 103, x: 45 },
            { y: 103, x: 130 },
            { y: 130, x: 130 },
            { y: 130, x: 45 },
          ],
          text: '1 pièce',
        },
      ],
      cornerPoints: [
        { y: 103, x: 45 },
        { y: 103, x: 130 },
        { y: 130, x: 130 },
        { y: 130, x: 45 },
      ],
      text: '1 pièce',
    },
    {
      recognizedLanguages: [{ languageCode: 'und' }],
      frame: { top: 149, height: 28, left: 44, width: 85 },
      lines: [
        {
          recognizedLanguages: [{ languageCode: 'fr' }],
          elements: [
            {
              frame: { top: 149, height: 28, left: 44, width: 12 },
              cornerPoints: [
                { y: 149, x: 44 },
                { y: 149, x: 56 },
                { y: 177, x: 56 },
                { y: 177, x: 44 },
              ],
              text: '1',
            },
            {
              frame: { top: 149, height: 28, left: 65, width: 64 },
              cornerPoints: [
                { y: 149, x: 65 },
                { y: 149, x: 129 },
                { y: 177, x: 129 },
                { y: 177, x: 65 },
              ],
              text: 'pièce',
            },
          ],
          frame: { top: 149, height: 28, left: 44, width: 85 },
          cornerPoints: [
            { y: 149, x: 44 },
            { y: 149, x: 129 },
            { y: 177, x: 129 },
            { y: 177, x: 44 },
          ],
          text: '1 pièce',
        },
      ],
      cornerPoints: [
        { y: 149, x: 44 },
        { y: 149, x: 129 },
        { y: 177, x: 129 },
        { y: 177, x: 44 },
      ],
      text: '1 pièce',
    },
    {
      recognizedLanguages: [{ languageCode: 'und' }],
      frame: { top: 198, height: 25, left: 67, width: 36 },
      lines: [
        {
          recognizedLanguages: [{ languageCode: 'und-Latn' }],
          elements: [
            {
              frame: { top: 198, height: 25, left: 67, width: 36 },
              cornerPoints: [
                { y: 198, x: 68 },
                { y: 199, x: 103 },
                { y: 223, x: 102 },
                { y: 222, x: 67 },
              ],
              text: '3g',
            },
          ],
          frame: { top: 198, height: 25, left: 67, width: 36 },
          cornerPoints: [
            { y: 198, x: 68 },
            { y: 199, x: 103 },
            { y: 223, x: 102 },
            { y: 222, x: 67 },
          ],
          text: '3g',
        },
      ],
      cornerPoints: [
        { y: 198, x: 68 },
        { y: 199, x: 103 },
        { y: 223, x: 102 },
        { y: 222, x: 67 },
      ],
      text: '3g',
    },
    {
      recognizedLanguages: [{ languageCode: 'und' }],
      frame: { top: 242, height: 29, left: 42, width: 83 },
      lines: [
        {
          recognizedLanguages: [{ languageCode: 'fr' }],
          elements: [
            {
              frame: { top: 243, height: 28, left: 42, width: 10 },
              cornerPoints: [
                { y: 244, x: 42 },
                { y: 243, x: 52 },
                { y: 270, x: 52 },
                { y: 271, x: 42 },
              ],
              text: '1',
            },
            {
              frame: { top: 242, height: 28, left: 62, width: 63 },
              cornerPoints: [
                { y: 243, x: 62 },
                { y: 242, x: 125 },
                { y: 269, x: 125 },
                { y: 270, x: 62 },
              ],
              text: 'pièce',
            },
          ],
          frame: { top: 242, height: 29, left: 42, width: 83 },
          cornerPoints: [
            { y: 243, x: 42 },
            { y: 242, x: 125 },
            { y: 270, x: 125 },
            { y: 271, x: 42 },
          ],
          text: '1 pièce',
        },
      ],
      cornerPoints: [
        { y: 243, x: 42 },
        { y: 242, x: 125 },
        { y: 270, x: 125 },
        { y: 271, x: 42 },
      ],
      text: '1 pièce',
    },
    {
      recognizedLanguages: [{ languageCode: 'und' }],
      frame: { top: 295, height: 20, left: 54, width: 57 },
      lines: [
        {
          recognizedLanguages: [{ languageCode: 'und-Latn' }],
          elements: [
            {
              frame: { top: 295, height: 20, left: 54, width: 13 },
              cornerPoints: [
                { y: 295, x: 54 },
                { y: 295, x: 67 },
                { y: 315, x: 67 },
                { y: 315, x: 54 },
              ],
              text: '2',
            },
            {
              frame: { top: 295, height: 20, left: 76, width: 35 },
              cornerPoints: [
                { y: 295, x: 76 },
                { y: 295, x: 111 },
                { y: 315, x: 111 },
                { y: 315, x: 76 },
              ],
              text: 'cm',
            },
          ],
          frame: { top: 295, height: 20, left: 54, width: 57 },
          cornerPoints: [
            { y: 295, x: 54 },
            { y: 295, x: 111 },
            { y: 315, x: 111 },
            { y: 315, x: 54 },
          ],
          text: '2 cm',
        },
      ],
      cornerPoints: [
        { y: 295, x: 54 },
        { y: 295, x: 111 },
        { y: 315, x: 111 },
        { y: 315, x: 54 },
      ],
      text: '2 cm',
    },
    {
      recognizedLanguages: [{ languageCode: 'und' }],
      frame: { top: 339, height: 24, left: 48, width: 66 },
      lines: [
        {
          recognizedLanguages: [{ languageCode: 'und-Latn' }],
          elements: [
            {
              frame: { top: 340, height: 23, left: 48, width: 27 },
              cornerPoints: [
                { y: 341, x: 48 },
                { y: 340, x: 75 },
                { y: 362, x: 75 },
                { y: 363, x: 48 },
              ],
              text: '40',
            },
            {
              frame: { top: 340, height: 22, left: 85, width: 29 },
              cornerPoints: [
                { y: 341, x: 85 },
                { y: 340, x: 114 },
                { y: 361, x: 114 },
                { y: 362, x: 85 },
              ],
              text: 'ml',
            },
          ],
          frame: { top: 339, height: 24, left: 48, width: 66 },
          cornerPoints: [
            { y: 341, x: 48 },
            { y: 339, x: 114 },
            { y: 361, x: 114 },
            { y: 363, x: 48 },
          ],
          text: '40 ml',
        },
      ],
      cornerPoints: [
        { y: 341, x: 48 },
        { y: 339, x: 114 },
        { y: 361, x: 114 },
        { y: 363, x: 48 },
      ],
      text: '40 ml',
    },
    {
      recognizedLanguages: [{ languageCode: 'und' }],
      frame: { top: 390, height: 22, left: 49, width: 66 },
      lines: [
        {
          recognizedLanguages: [{ languageCode: 'und-Latn' }],
          elements: [
            {
              frame: { top: 390, height: 22, left: 49, width: 28 },
              cornerPoints: [
                { y: 390, x: 49 },
                { y: 390, x: 77 },
                { y: 412, x: 77 },
                { y: 412, x: 49 },
              ],
              text: '10',
            },
            {
              frame: { top: 390, height: 22, left: 86, width: 29 },
              cornerPoints: [
                { y: 390, x: 86 },
                { y: 390, x: 115 },
                { y: 412, x: 115 },
                { y: 412, x: 86 },
              ],
              text: 'ml',
            },
          ],
          frame: { top: 390, height: 22, left: 49, width: 66 },
          cornerPoints: [
            { y: 390, x: 49 },
            { y: 390, x: 115 },
            { y: 412, x: 115 },
            { y: 412, x: 49 },
          ],
          text: '10 ml',
        },
      ],
      cornerPoints: [
        { y: 390, x: 49 },
        { y: 390, x: 115 },
        { y: 412, x: 115 },
        { y: 412, x: 49 },
      ],
      text: '10 ml',
    },
    {
      recognizedLanguages: [{ languageCode: 'und' }],
      frame: { top: 436, height: 32, left: 37, width: 87 },
      lines: [
        {
          recognizedLanguages: [{ languageCode: 'fr' }],
          elements: [
            {
              frame: { top: 440, height: 28, left: 37, width: 13 },
              cornerPoints: [
                { y: 441, x: 37 },
                { y: 440, x: 49 },
                { y: 467, x: 50 },
                { y: 468, x: 38 },
              ],
              text: '2',
            },
            {
              frame: { top: 436, height: 31, left: 58, width: 66 },
              cornerPoints: [
                { y: 439, x: 58 },
                { y: 436, x: 123 },
                { y: 464, x: 124 },
                { y: 467, x: 59 },
              ],
              text: 'pièce',
            },
          ],
          frame: { top: 436, height: 32, left: 37, width: 87 },
          cornerPoints: [
            { y: 440, x: 37 },
            { y: 436, x: 123 },
            { y: 464, x: 124 },
            { y: 468, x: 38 },
          ],
          text: '2 pièce',
        },
      ],
      cornerPoints: [
        { y: 440, x: 37 },
        { y: 436, x: 123 },
        { y: 464, x: 124 },
        { y: 468, x: 38 },
      ],
      text: '2 pièce',
    },
    {
      recognizedLanguages: [{ languageCode: 'und' }],
      frame: { top: 492, height: 19, left: 58, width: 47 },
      lines: [
        {
          recognizedLanguages: [{ languageCode: 'und-Latn' }],
          elements: [
            {
              frame: { top: 492, height: 19, left: 58, width: 12 },
              cornerPoints: [
                { y: 492, x: 58 },
                { y: 492, x: 70 },
                { y: 511, x: 70 },
                { y: 511, x: 58 },
              ],
              text: '2',
            },
            {
              frame: { top: 492, height: 19, left: 79, width: 26 },
              cornerPoints: [
                { y: 492, x: 79 },
                { y: 492, x: 105 },
                { y: 511, x: 105 },
                { y: 511, x: 79 },
              ],
              text: 'cc',
            },
          ],
          frame: { top: 492, height: 19, left: 58, width: 47 },
          cornerPoints: [
            { y: 492, x: 58 },
            { y: 492, x: 105 },
            { y: 511, x: 105 },
            { y: 511, x: 58 },
          ],
          text: '2 cc',
        },
      ],
      cornerPoints: [
        { y: 492, x: 58 },
        { y: 492, x: 105 },
        { y: 511, x: 105 },
        { y: 511, x: 58 },
      ],
      text: '2 cc',
    },
  ],
  text: '140g\n1 pièce\n1 pièce\n1 pièce\n3g\n1 pièce\n2 cm\n40 ml\n10 ml\n2 pièce\n2 cc',
};

export const expectedIngredientNames: FormIngredientElement[] = [
  { name: 'Riz basmati', unit: '' },
  { name: 'Oignon jaune', unit: '' },
  { name: 'Carotte', unit: '' },
  { name: 'Poireau*', unit: '' },
  { name: 'Ciboulette*', unit: '' },
  { name: "Gousse d'ail", unit: '' },
  { name: 'Gingembre frais', unit: '' },
  { name: 'Sauce soja 11) 13) 15)', unit: '' },
  { name: 'Huile de sésame 3)', unit: '' },
  { name: 'Filet de poulet*', unit: '' },
  { name: 'Gomasio 3)', unit: '' },
];

export const expectedQuantities: string[] = [
  '140g',
  '1 pièce',
  '1 pièce',
  '1 pièce',
  '3g',
  '1 pièce',
  '2 cm',
  '40 ml',
  '10 ml',
  '2 pièce',
  '2 cc',
];

export const expectedIosIngredientNames: FormIngredientElement[] = [
  {
    name: 'Riz basmati',
    unit: '',
  },
  {
    name: 'Oignon jaune',
    unit: '',
  },
  {
    name: 'Carotte*',
    unit: '',
  },
  {
    name: 'Poireau*',
    unit: '',
  },
  {
    name: 'Ciboulette*',
    unit: '',
  },
  {
    name: "Gousse d'ail",
    unit: '',
  },
  {
    name: 'Gingembre frais*',
    unit: '',
  },
  {
    name: 'Sauce soja 11) 13) 15)',
    unit: '',
  },
  {
    name: 'Huile de sésame 3)',
    unit: '',
  },
  {
    name: 'Filet de poulet*',
    unit: '',
  },
  {
    name: 'Gomasio 3)',
    unit: '',
  },
];

export const iosPreparationVisionRecognition: VisionRecognition = preparationVision;

export const iosPreparationOcrResult = buildVisionResult(iosPreparationVisionRecognition);

export const expectedIosPreparation: preparationStepElement[] = [
  {
    title: 'Cuire le riz',
    description:
      "• Veillez à bien respecter les quantités indiquées à gauche pour préparer votre recette!\n• Portez une casserole d'eau salée à ébullition et faites-y cuire le riz\n12-14 min.\n• Égouttez-le et réservez-le à couvert.",
  },
  {
    title: 'Cuire les légumes',
    description:
      "• Pendant ce temps, coupez l'oignon en fines demi-lunes. Épluchez et râpez la carotte. Coupez le poireau en quatre dans l'épaisseur, lavez-le bien, puis ciselez-le finement.\n• Faites chauffer un filet d'huile d'olive à feu moyen-vif dans un wok ou une sauteuse. Faites-y revenir les légumes 4-6 min à couvert.\nRemuez régulièrement.\nCONSEIL : Vous pouvez faire cuire les légumes plus longtemps si vous les préférez fondants.",
  },
  {
    title: 'Faire la sauce',
    description:
      "• Pendant ce temps, ciselez la ciboulette et l'ail séparément.\n• Râpez le gingembre (si vous le souhaitez avec la peau).\n• Dans un bol, mélangez l'ail et le gingembre avec la sauce soja (voir CONSEIL), l'huile de sésame et, par personne: 1 cs de sucre et 30 ml d'eau.\n• Coupez le poulet en 3 aiguillettes.",
  },
  {
    title: 'Finir et servir',
    description:
      "• Faites chauffer un filet d'huile d'olive dans une poêle à feu moyen-vif et faites-y cuire le poulet 2-4 min.\n• Ajoutez la sauce et laissez-la réduire 1-2 min à feu vif, ou jusqu'à ce qu'elle soit légèrement nappante (ajoutez un peu d'eau si besoin).\n• Servez le riz dans des assiettes creuses et disposez les légumes et le poulet par-dessus avec la sauce.\n• Saupoudrez de ciboulette et de gomasio.",
  },
];

export const iosTitleVisionRecognition: VisionRecognition = titleVision;

export const expectedIosTitle =
  'Aiguillettes de poulet façon teriyaki avec des légumes poêlés & du riz basmati';

export const iosDescriptionVisionRecognition: VisionRecognition = descriptionVision;

export const expectedIosDescription =
  "La sauce teriyaki est un emblème de la cuisine japonaise ! Cette sauce vient du mot « Teri » qui signifie « lustre » et « Yaki » qui signifie « grill ». Elle est généralement utilisée sur des pièces de viande ou brochettes afin d'apporter un goût sucré et caramélisé, Ici, nous la cuisinons avec du poulet ainsi que des légumes sautés, le tout saupoudré de gomasio pour rester dans l'esprit japonais et apporter du croquant.";

export const iosTagsVisionRecognition: VisionRecognition = tagsVision;

export const expectedIosTags: TagDraft[] = [
  { name: '650kcal' },
  { name: 'Familial' },
  { name: 'Rapido' },
];
