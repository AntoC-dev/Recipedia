import { TextRecognitionResult } from '@react-native-ml-kit/text-recognition';
import type { VisionRecognition } from '@app/modules/vision-text-recognition/src/types';
import { FormIngredientElement, preparationStepElement } from '@customTypes/DatabaseElementTypes';
import { buildVisionResult } from '@data/ocrMocks/builders';
import ingredientsNamesVision from '@data/ocrMocks/vision/quitoque-v3/ingredients_names.json';
import personsAndTimeVision from '@data/ocrMocks/vision/quitoque-v3/personsAndTime.json';
import titleVision from '@data/ocrMocks/vision/quitoque-v3/title.json';
import descriptionVision from '@data/ocrMocks/vision/quitoque-v3/description.json';
import preparationVision from '@data/ocrMocks/vision/quitoque-v3/preparation.json';

export const iosNamesVisionRecognition: VisionRecognition = ingredientsNamesVision;

export const iosNamesOcrResult = buildVisionResult(iosNamesVisionRecognition);

export const androidNamesOcrResult: TextRecognitionResult = {
  blocks: [
    {
      recognizedLanguages: [{ languageCode: 'und' }],
      frame: { top: 12, height: 42, left: 14, width: 174 },
      lines: [
        {
          recognizedLanguages: [{ languageCode: 'it' }],
          elements: [
            {
              frame: { top: 12, height: 42, left: 14, width: 174 },
              cornerPoints: [
                { y: 12, x: 14 },
                { y: 12, x: 188 },
                { y: 54, x: 188 },
                { y: 54, x: 14 },
              ],
              text: 'carotte',
            },
          ],
          frame: { top: 12, height: 42, left: 14, width: 174 },
          cornerPoints: [
            { y: 12, x: 14 },
            { y: 12, x: 188 },
            { y: 54, x: 188 },
            { y: 54, x: 14 },
          ],
          text: 'carotte',
        },
      ],
      cornerPoints: [
        { y: 12, x: 14 },
        { y: 12, x: 188 },
        { y: 54, x: 188 },
        { y: 54, x: 14 },
      ],
      text: 'carotte',
    },
    {
      recognizedLanguages: [{ languageCode: 'und' }],
      frame: { top: 77, height: 129, left: 5, width: 274 },
      lines: [
        {
          recognizedLanguages: [{ languageCode: 'fr' }],
          elements: [
            {
              frame: { top: 77, height: 54, left: 6, width: 272 },
              cornerPoints: [
                { y: 82, x: 6 },
                { y: 77, x: 278 },
                { y: 126, x: 278 },
                { y: 131, x: 6 },
              ],
              text: 'citronnelle',
            },
          ],
          frame: { top: 77, height: 54, left: 6, width: 272 },
          cornerPoints: [
            { y: 82, x: 6 },
            { y: 77, x: 278 },
            { y: 126, x: 278 },
            { y: 131, x: 6 },
          ],
          text: 'citronnelle',
        },
        {
          recognizedLanguages: [{ languageCode: 'fr' }],
          elements: [
            {
              frame: { top: 155, height: 50, left: 6, width: 192 },
              cornerPoints: [
                { y: 158, x: 6 },
                { y: 155, x: 198 },
                { y: 202, x: 198 },
                { y: 205, x: 6 },
              ],
              text: 'cébette',
            },
          ],
          frame: { top: 155, height: 50, left: 6, width: 192 },
          cornerPoints: [
            { y: 158, x: 6 },
            { y: 155, x: 198 },
            { y: 202, x: 198 },
            { y: 205, x: 6 },
          ],
          text: 'cébette',
        },
      ],
      cornerPoints: [
        { y: 81, x: 5 },
        { y: 77, x: 278 },
        { y: 202, x: 279 },
        { y: 206, x: 6 },
      ],
      text: 'citronnelle\ncébette',
    },
    {
      recognizedLanguages: [{ languageCode: 'und' }],
      frame: { top: 230, height: 61, left: 6, width: 294 },
      lines: [
        {
          recognizedLanguages: [{ languageCode: 'fr' }],
          elements: [
            {
              frame: { top: 235, height: 56, left: 6, width: 178 },
              cornerPoints: [
                { y: 243, x: 6 },
                { y: 235, x: 182 },
                { y: 283, x: 184 },
                { y: 291, x: 8 },
              ],
              text: 'gousse',
            },
            {
              frame: { top: 230, height: 52, left: 202, width: 98 },
              cornerPoints: [
                { y: 235, x: 202 },
                { y: 230, x: 298 },
                { y: 277, x: 300 },
                { y: 282, x: 204 },
              ],
              text: "d'ail",
            },
          ],
          frame: { top: 230, height: 61, left: 6, width: 294 },
          cornerPoints: [
            { y: 243, x: 6 },
            { y: 230, x: 298 },
            { y: 278, x: 300 },
            { y: 291, x: 8 },
          ],
          text: "gousse d'ail",
        },
      ],
      cornerPoints: [
        { y: 243, x: 6 },
        { y: 230, x: 298 },
        { y: 278, x: 300 },
        { y: 291, x: 8 },
      ],
      text: "gousse d'ail",
    },
    {
      recognizedLanguages: [{ languageCode: 'und' }],
      frame: { top: 306, height: 283, left: 11, width: 403 },
      lines: [
        {
          recognizedLanguages: [{ languageCode: 'es' }],
          elements: [
            {
              frame: { top: 308, height: 54, left: 14, width: 70 },
              cornerPoints: [
                { y: 308, x: 14 },
                { y: 308, x: 84 },
                { y: 362, x: 84 },
                { y: 362, x: 14 },
              ],
              text: 'lait',
            },
            {
              frame: { top: 308, height: 54, left: 102, width: 62 },
              cornerPoints: [
                { y: 308, x: 102 },
                { y: 308, x: 164 },
                { y: 362, x: 164 },
                { y: 362, x: 102 },
              ],
              text: 'de',
            },
            {
              frame: { top: 308, height: 54, left: 182, width: 120 },
              cornerPoints: [
                { y: 308, x: 182 },
                { y: 308, x: 302 },
                { y: 362, x: 302 },
                { y: 362, x: 182 },
              ],
              text: 'coco',
            },
            {
              frame: { top: 308, height: 54, left: 322, width: 92 },
              cornerPoints: [
                { y: 308, x: 322 },
                { y: 308, x: 414 },
                { y: 362, x: 414 },
                { y: 362, x: 322 },
              ],
              text: '(ml)',
            },
          ],
          frame: { top: 308, height: 54, left: 14, width: 400 },
          cornerPoints: [
            { y: 308, x: 14 },
            { y: 308, x: 414 },
            { y: 362, x: 414 },
            { y: 362, x: 14 },
          ],
          text: 'lait de coco (ml)',
        },
        {
          recognizedLanguages: [{ languageCode: 'hr' }],
          elements: [
            {
              frame: { top: 386, height: 56, left: 16, width: 166 },
              cornerPoints: [
                { y: 386, x: 16 },
                { y: 386, x: 182 },
                { y: 442, x: 182 },
                { y: 442, x: 16 },
              ],
              text: 'ojgnon',
            },
            {
              frame: { top: 386, height: 56, left: 198, width: 144 },
              cornerPoints: [
                { y: 386, x: 198 },
                { y: 386, x: 342 },
                { y: 442, x: 342 },
                { y: 442, x: 198 },
              ],
              text: 'jaune',
            },
          ],
          frame: { top: 386, height: 56, left: 16, width: 326 },
          cornerPoints: [
            { y: 386, x: 16 },
            { y: 386, x: 342 },
            { y: 442, x: 342 },
            { y: 442, x: 16 },
          ],
          text: 'ojgnon jaune',
        },
        {
          recognizedLanguages: [{ languageCode: 'fr' }],
          elements: [
            {
              frame: { top: 460, height: 54, left: 16, width: 184 },
              cornerPoints: [
                { y: 460, x: 16 },
                { y: 460, x: 200 },
                { y: 514, x: 200 },
                { y: 514, x: 16 },
              ],
              text: 'poireau',
            },
          ],
          frame: { top: 460, height: 54, left: 16, width: 184 },
          cornerPoints: [
            { y: 460, x: 16 },
            { y: 460, x: 200 },
            { y: 514, x: 200 },
            { y: 514, x: 16 },
          ],
          text: 'poireau',
        },
        {
          recognizedLanguages: [{ languageCode: 'fr' }],
          elements: [
            {
              frame: { top: 534, height: 55, left: 12, width: 98 },
              cornerPoints: [
                { y: 536, x: 12 },
                { y: 534, x: 110 },
                { y: 587, x: 110 },
                { y: 589, x: 12 },
              ],
              text: 'pois',
            },
            {
              frame: { top: 530, height: 57, left: 129, width: 191 },
              cornerPoints: [
                { y: 534, x: 129 },
                { y: 530, x: 320 },
                { y: 583, x: 320 },
                { y: 587, x: 129 },
              ],
              text: 'chiches',
            },
          ],
          frame: { top: 530, height: 59, left: 12, width: 308 },
          cornerPoints: [
            { y: 536, x: 12 },
            { y: 530, x: 320 },
            { y: 583, x: 320 },
            { y: 589, x: 12 },
          ],
          text: 'pois chiches',
        },
      ],
      cornerPoints: [
        { y: 308, x: 11 },
        { y: 306, x: 413 },
        { y: 587, x: 414 },
        { y: 589, x: 12 },
      ],
      text: 'lait de coco (ml)\nojgnon jaune\npoireau\npois chiches',
    },
    {
      recognizedLanguages: [{ languageCode: 'und' }],
      frame: { top: 611, height: 290, left: 13, width: 648 },
      lines: [
        {
          recognizedLanguages: [{ languageCode: 'pt' }],
          elements: [
            {
              frame: { top: 613, height: 58, left: 15, width: 226 },
              cornerPoints: [
                { y: 613, x: 15 },
                { y: 613, x: 241 },
                { y: 671, x: 241 },
                { y: 671, x: 15 },
              ],
              text: 'conserve',
            },
            {
              frame: { top: 613, height: 58, left: 260, width: 44 },
              cornerPoints: [
                { y: 613, x: 260 },
                { y: 613, x: 304 },
                { y: 671, x: 304 },
                { y: 671, x: 260 },
              ],
              text: '(g',
            },
            {
              frame: { top: 613, height: 58, left: 322, width: 214 },
              cornerPoints: [
                { y: 613, x: 322 },
                { y: 613, x: 536 },
                { y: 671, x: 536 },
                { y: 671, x: 322 },
              ],
              text: 'égoutté)',
            },
            {
              frame: { top: 613, height: 58, left: 559, width: 80 },
              cornerPoints: [
                { y: 613, x: 559 },
                { y: 613, x: 639 },
                { y: 671, x: 639 },
                { y: 671, x: 559 },
              ],
              text: 'Bio',
            },
          ],
          frame: { top: 613, height: 58, left: 15, width: 624 },
          cornerPoints: [
            { y: 613, x: 15 },
            { y: 613, x: 639 },
            { y: 671, x: 639 },
            { y: 671, x: 15 },
          ],
          text: 'conserve (g égoutté) Bio',
        },
        {
          recognizedLanguages: [{ languageCode: 'fr' }],
          elements: [
            {
              frame: { top: 688, height: 59, left: 15, width: 141 },
              cornerPoints: [
                { y: 688, x: 15 },
                { y: 688, x: 156 },
                { y: 747, x: 156 },
                { y: 747, x: 15 },
              ],
              text: 'purée',
            },
            {
              frame: { top: 688, height: 59, left: 176, width: 59 },
              cornerPoints: [
                { y: 688, x: 176 },
                { y: 688, x: 235 },
                { y: 747, x: 235 },
                { y: 747, x: 176 },
              ],
              text: 'de',
            },
            {
              frame: { top: 688, height: 59, left: 254, width: 210 },
              cornerPoints: [
                { y: 688, x: 254 },
                { y: 688, x: 464 },
                { y: 747, x: 464 },
                { y: 747, x: 254 },
              ],
              text: 'tomates',
            },
            {
              frame: { top: 688, height: 59, left: 484, width: 59 },
              cornerPoints: [
                { y: 688, x: 484 },
                { y: 688, x: 543 },
                { y: 747, x: 543 },
                { y: 747, x: 484 },
              ],
              text: '(g)',
            },
          ],
          frame: { top: 688, height: 59, left: 15, width: 528 },
          cornerPoints: [
            { y: 688, x: 15 },
            { y: 688, x: 543 },
            { y: 747, x: 543 },
            { y: 747, x: 15 },
          ],
          text: 'purée de tomates (g)',
        },
        {
          recognizedLanguages: [{ languageCode: 'tr' }],
          elements: [
            {
              frame: { top: 762, height: 55, left: 13, width: 57 },
              cornerPoints: [
                { y: 762, x: 14 },
                { y: 762, x: 70 },
                { y: 817, x: 69 },
                { y: 817, x: 13 },
              ],
              text: 'riz',
            },
            {
              frame: { top: 762, height: 56, left: 90, width: 197 },
              cornerPoints: [
                { y: 762, x: 91 },
                { y: 763, x: 287 },
                { y: 818, x: 286 },
                { y: 817, x: 90 },
              ],
              text: 'basmati',
            },
            {
              frame: { top: 764, height: 56, left: 307, width: 59 },
              cornerPoints: [
                { y: 764, x: 308 },
                { y: 764, x: 366 },
                { y: 820, x: 365 },
                { y: 820, x: 307 },
              ],
              text: '(g)',
            },
            {
              frame: { top: 765, height: 56, left: 388, width: 80 },
              cornerPoints: [
                { y: 765, x: 389 },
                { y: 765, x: 468 },
                { y: 821, x: 467 },
                { y: 821, x: 388 },
              ],
              text: 'Bio',
            },
          ],
          frame: { top: 761, height: 60, left: 13, width: 455 },
          cornerPoints: [
            { y: 761, x: 14 },
            { y: 765, x: 468 },
            { y: 821, x: 467 },
            { y: 817, x: 13 },
          ],
          text: 'riz basmati (g) Bio',
        },
        {
          recognizedLanguages: [{ languageCode: 'fr' }],
          elements: [
            {
              frame: { top: 837, height: 64, left: 16, width: 150 },
              cornerPoints: [
                { y: 837, x: 16 },
                { y: 837, x: 166 },
                { y: 901, x: 166 },
                { y: 901, x: 16 },
              ],
              text: 'épices',
            },
            {
              frame: { top: 837, height: 64, left: 183, width: 265 },
              cornerPoints: [
                { y: 837, x: 183 },
                { y: 837, x: 448 },
                { y: 901, x: 448 },
                { y: 901, x: 183 },
              ],
              text: 'Cachemire',
            },
            {
              frame: { top: 837, height: 64, left: 474, width: 187 },
              cornerPoints: [
                { y: 837, x: 474 },
                { y: 837, x: 661 },
                { y: 901, x: 661 },
                { y: 901, x: 474 },
              ],
              text: '(sachet)',
            },
          ],
          frame: { top: 837, height: 64, left: 16, width: 645 },
          cornerPoints: [
            { y: 837, x: 16 },
            { y: 837, x: 661 },
            { y: 901, x: 661 },
            { y: 901, x: 16 },
          ],
          text: 'épices Cachemire (sachet)',
        },
      ],
      cornerPoints: [
        { y: 611, x: 14 },
        { y: 612, x: 661 },
        { y: 901, x: 660 },
        { y: 900, x: 13 },
      ],
      text: 'conserve (g égoutté) Bio\npurée de tomates (g)\nriz basmati (g) Bio\népices Cachemire (sachet)',
    },
  ],
  text: "carotte\ncitronnelle\ncébette\ngousse d'ail\nlait de coco (ml)\nojgnon jaune\npoireau\npois chiches\nconserve (g égoutté) Bio\npurée de tomates (g)\nriz basmati (g) Bio\népices Cachemire (sachet)",
};

export const quantitiesOcrResult: TextRecognitionResult = {
  blocks: [
    {
      recognizedLanguages: [{ languageCode: 'und' }],
      frame: { top: 19, height: 193, left: 86, width: 32 },
      lines: [
        {
          recognizedLanguages: [{ languageCode: 'und-Latn' }],
          elements: [
            {
              frame: { top: 19, height: 193, left: 86, width: 32 },
              cornerPoints: [
                { y: 19, x: 114 },
                { y: 212, x: 118 },
                { y: 212, x: 90 },
                { y: 19, x: 86 },
              ],
              text: 'HHH',
            },
          ],
          frame: { top: 19, height: 193, left: 86, width: 32 },
          cornerPoints: [
            { y: 19, x: 114 },
            { y: 212, x: 118 },
            { y: 212, x: 90 },
            { y: 19, x: 86 },
          ],
          text: 'HHH',
        },
      ],
      cornerPoints: [
        { y: 19, x: 114 },
        { y: 212, x: 118 },
        { y: 212, x: 90 },
        { y: 19, x: 86 },
      ],
      text: 'HHH',
    },
  ],
  text: 'HHH',
};

export const androidQuantitiesImageSize = { width: 218, height: 946 };

export const androidQuantitiesStripOcrResults: {
  originY: number;
  result: TextRecognitionResult;
}[] = [
  {
    originY: 0,
    result: {
      blocks: [
        {
          recognizedLanguages: [{ languageCode: 'und' }],
          frame: { top: 19, height: 43, left: 90, width: 26 },
          lines: [
            {
              recognizedLanguages: [{ languageCode: 'und-Latn' }],
              elements: [
                {
                  frame: { top: 19, height: 43, left: 90, width: 26 },
                  cornerPoints: [
                    { y: 19, x: 91 },
                    { y: 19, x: 116 },
                    { y: 62, x: 115 },
                    { y: 62, x: 90 },
                  ],
                  text: '1',
                },
              ],
              frame: { top: 19, height: 43, left: 90, width: 26 },
              cornerPoints: [
                { y: 19, x: 91 },
                { y: 19, x: 116 },
                { y: 62, x: 115 },
                { y: 62, x: 90 },
              ],
              text: '1',
            },
          ],
          cornerPoints: [
            { y: 19, x: 91 },
            { y: 19, x: 116 },
            { y: 62, x: 115 },
            { y: 62, x: 90 },
          ],
          text: '1',
        },
        {
          recognizedLanguages: [{ languageCode: 'und' }],
          frame: { top: 94, height: 45, left: 91, width: 26 },
          lines: [
            {
              recognizedLanguages: [{ languageCode: 'und-Latn' }],
              elements: [
                {
                  frame: { top: 94, height: 45, left: 91, width: 26 },
                  cornerPoints: [
                    { y: 94, x: 91 },
                    { y: 94, x: 117 },
                    { y: 139, x: 117 },
                    { y: 139, x: 91 },
                  ],
                  text: '1',
                },
              ],
              frame: { top: 94, height: 45, left: 91, width: 26 },
              cornerPoints: [
                { y: 94, x: 91 },
                { y: 94, x: 117 },
                { y: 139, x: 117 },
                { y: 139, x: 91 },
              ],
              text: '1',
            },
          ],
          cornerPoints: [
            { y: 94, x: 91 },
            { y: 94, x: 117 },
            { y: 139, x: 117 },
            { y: 139, x: 91 },
          ],
          text: '1',
        },
        {
          recognizedLanguages: [{ languageCode: 'und' }],
          frame: { top: 168, height: 47, left: 89, width: 27 },
          lines: [
            {
              recognizedLanguages: [{ languageCode: 'und-Latn' }],
              elements: [
                {
                  frame: { top: 168, height: 47, left: 89, width: 27 },
                  cornerPoints: [
                    { y: 171, x: 89 },
                    { y: 168, x: 112 },
                    { y: 212, x: 116 },
                    { y: 215, x: 93 },
                  ],
                  text: '1',
                },
              ],
              frame: { top: 168, height: 47, left: 89, width: 27 },
              cornerPoints: [
                { y: 171, x: 89 },
                { y: 168, x: 112 },
                { y: 212, x: 116 },
                { y: 215, x: 93 },
              ],
              text: '1',
            },
          ],
          cornerPoints: [
            { y: 171, x: 89 },
            { y: 168, x: 112 },
            { y: 212, x: 116 },
            { y: 215, x: 93 },
          ],
          text: '1',
        },
      ],
      text: '1\n1\n1',
    },
  },
  {
    originY: 109,
    result: {
      blocks: [
        {
          recognizedLanguages: [{ languageCode: 'und' }],
          frame: { top: 61, height: 44, left: 91, width: 26 },
          lines: [
            {
              recognizedLanguages: [{ languageCode: 'und-Latn' }],
              elements: [
                {
                  frame: { top: 61, height: 44, left: 91, width: 26 },
                  cornerPoints: [
                    { y: 61, x: 91 },
                    { y: 61, x: 117 },
                    { y: 105, x: 117 },
                    { y: 105, x: 91 },
                  ],
                  text: '1',
                },
              ],
              frame: { top: 61, height: 44, left: 91, width: 26 },
              cornerPoints: [
                { y: 61, x: 91 },
                { y: 61, x: 117 },
                { y: 105, x: 117 },
                { y: 105, x: 91 },
              ],
              text: '1',
            },
          ],
          cornerPoints: [
            { y: 61, x: 91 },
            { y: 61, x: 117 },
            { y: 105, x: 117 },
            { y: 105, x: 91 },
          ],
          text: '1',
        },
        {
          recognizedLanguages: [{ languageCode: 'und' }],
          frame: { top: 136, height: 47, left: 89, width: 27 },
          lines: [
            {
              recognizedLanguages: [{ languageCode: 'und-Latn' }],
              elements: [
                {
                  frame: { top: 136, height: 47, left: 89, width: 27 },
                  cornerPoints: [
                    { y: 139, x: 89 },
                    { y: 136, x: 112 },
                    { y: 180, x: 116 },
                    { y: 183, x: 93 },
                  ],
                  text: '1',
                },
              ],
              frame: { top: 136, height: 47, left: 89, width: 27 },
              cornerPoints: [
                { y: 139, x: 89 },
                { y: 136, x: 112 },
                { y: 180, x: 116 },
                { y: 183, x: 93 },
              ],
              text: '1',
            },
          ],
          cornerPoints: [
            { y: 139, x: 89 },
            { y: 136, x: 112 },
            { y: 180, x: 116 },
            { y: 183, x: 93 },
          ],
          text: '1',
        },
      ],
      text: '1\n1',
    },
  },
  {
    originY: 218,
    result: {
      blocks: [
        {
          recognizedLanguages: [{ languageCode: 'und' }],
          frame: { top: 28, height: 45, left: 91, width: 27 },
          lines: [
            {
              recognizedLanguages: [{ languageCode: 'und-Latn' }],
              elements: [
                {
                  frame: { top: 28, height: 45, left: 91, width: 27 },
                  cornerPoints: [
                    { y: 28, x: 91 },
                    { y: 28, x: 118 },
                    { y: 73, x: 118 },
                    { y: 73, x: 91 },
                  ],
                  text: '1',
                },
              ],
              frame: { top: 28, height: 45, left: 91, width: 27 },
              cornerPoints: [
                { y: 28, x: 91 },
                { y: 28, x: 118 },
                { y: 73, x: 118 },
                { y: 73, x: 91 },
              ],
              text: '1',
            },
          ],
          cornerPoints: [
            { y: 28, x: 91 },
            { y: 28, x: 118 },
            { y: 73, x: 118 },
            { y: 73, x: 91 },
          ],
          text: '1',
        },
        {
          recognizedLanguages: [{ languageCode: 'und' }],
          frame: { top: 101, height: 48, left: 53, width: 100 },
          lines: [
            {
              recognizedLanguages: [{ languageCode: 'und-Latn' }],
              elements: [
                {
                  frame: { top: 101, height: 48, left: 53, width: 100 },
                  cornerPoints: [
                    { y: 103, x: 53 },
                    { y: 101, x: 153 },
                    { y: 147, x: 153 },
                    { y: 149, x: 53 },
                  ],
                  text: '200',
                },
              ],
              frame: { top: 101, height: 48, left: 53, width: 100 },
              cornerPoints: [
                { y: 103, x: 53 },
                { y: 101, x: 153 },
                { y: 147, x: 153 },
                { y: 149, x: 53 },
              ],
              text: '200',
            },
          ],
          cornerPoints: [
            { y: 103, x: 53 },
            { y: 101, x: 153 },
            { y: 147, x: 153 },
            { y: 149, x: 53 },
          ],
          text: '200',
        },
      ],
      text: '1\n200',
    },
  },
  {
    originY: 327,
    result: {
      blocks: [
        {
          recognizedLanguages: [{ languageCode: 'und' }],
          frame: { top: 0, height: 40, left: 54, width: 101 },
          lines: [
            {
              recognizedLanguages: [{ languageCode: 'und-Latn' }],
              elements: [
                {
                  frame: { top: 0, height: 40, left: 54, width: 101 },
                  cornerPoints: [
                    { y: 0, x: 54 },
                    { y: 0, x: 155 },
                    { y: 40, x: 155 },
                    { y: 40, x: 54 },
                  ],
                  text: '200',
                },
              ],
              frame: { top: 0, height: 40, left: 54, width: 101 },
              cornerPoints: [
                { y: 0, x: 54 },
                { y: 0, x: 155 },
                { y: 40, x: 155 },
                { y: 40, x: 54 },
              ],
              text: '200',
            },
          ],
          cornerPoints: [
            { y: 0, x: 54 },
            { y: 0, x: 155 },
            { y: 40, x: 155 },
            { y: 40, x: 54 },
          ],
          text: '200',
        },
        {
          recognizedLanguages: [{ languageCode: 'und' }],
          frame: { top: 71, height: 45, left: 93, width: 25 },
          lines: [
            {
              recognizedLanguages: [{ languageCode: 'und-Latn' }],
              elements: [
                {
                  frame: { top: 71, height: 45, left: 93, width: 25 },
                  cornerPoints: [
                    { y: 71, x: 93 },
                    { y: 71, x: 118 },
                    { y: 116, x: 118 },
                    { y: 116, x: 93 },
                  ],
                  text: '1',
                },
              ],
              frame: { top: 71, height: 45, left: 93, width: 25 },
              cornerPoints: [
                { y: 71, x: 93 },
                { y: 71, x: 118 },
                { y: 116, x: 118 },
                { y: 116, x: 93 },
              ],
              text: '1',
            },
          ],
          cornerPoints: [
            { y: 71, x: 93 },
            { y: 71, x: 118 },
            { y: 116, x: 118 },
            { y: 116, x: 93 },
          ],
          text: '1',
        },
        {
          recognizedLanguages: [{ languageCode: 'und' }],
          frame: { top: 147, height: 45, left: 93, width: 26 },
          lines: [
            {
              recognizedLanguages: [{ languageCode: 'und-Latn' }],
              elements: [
                {
                  frame: { top: 147, height: 45, left: 93, width: 26 },
                  cornerPoints: [
                    { y: 147, x: 93 },
                    { y: 147, x: 119 },
                    { y: 192, x: 119 },
                    { y: 192, x: 93 },
                  ],
                  text: '1',
                },
              ],
              frame: { top: 147, height: 45, left: 93, width: 26 },
              cornerPoints: [
                { y: 147, x: 93 },
                { y: 147, x: 119 },
                { y: 192, x: 119 },
                { y: 192, x: 93 },
              ],
              text: '1',
            },
          ],
          cornerPoints: [
            { y: 147, x: 93 },
            { y: 147, x: 119 },
            { y: 192, x: 119 },
            { y: 192, x: 93 },
          ],
          text: '1',
        },
      ],
      text: '200\n1\n1',
    },
  },
  {
    originY: 436,
    result: {
      blocks: [
        {
          recognizedLanguages: [{ languageCode: 'und' }],
          frame: { top: 38, height: 45, left: 93, width: 26 },
          lines: [
            {
              recognizedLanguages: [{ languageCode: 'und-Latn' }],
              elements: [
                {
                  frame: { top: 38, height: 45, left: 93, width: 26 },
                  cornerPoints: [
                    { y: 38, x: 93 },
                    { y: 38, x: 119 },
                    { y: 83, x: 119 },
                    { y: 83, x: 93 },
                  ],
                  text: '1',
                },
              ],
              frame: { top: 38, height: 45, left: 93, width: 26 },
              cornerPoints: [
                { y: 38, x: 93 },
                { y: 38, x: 119 },
                { y: 83, x: 119 },
                { y: 83, x: 93 },
              ],
              text: '1',
            },
          ],
          cornerPoints: [
            { y: 38, x: 93 },
            { y: 38, x: 119 },
            { y: 83, x: 119 },
            { y: 83, x: 93 },
          ],
          text: '1',
        },
        {
          recognizedLanguages: [{ languageCode: 'und' }],
          frame: { top: 153, height: 46, left: 58, width: 99 },
          lines: [
            {
              recognizedLanguages: [{ languageCode: 'und-Latn' }],
              elements: [
                {
                  frame: { top: 153, height: 46, left: 58, width: 99 },
                  cornerPoints: [
                    { y: 153, x: 58 },
                    { y: 153, x: 157 },
                    { y: 199, x: 157 },
                    { y: 199, x: 58 },
                  ],
                  text: '100',
                },
              ],
              frame: { top: 153, height: 46, left: 58, width: 99 },
              cornerPoints: [
                { y: 153, x: 58 },
                { y: 153, x: 157 },
                { y: 199, x: 157 },
                { y: 199, x: 58 },
              ],
              text: '100',
            },
          ],
          cornerPoints: [
            { y: 153, x: 58 },
            { y: 153, x: 157 },
            { y: 199, x: 157 },
            { y: 199, x: 58 },
          ],
          text: '100',
        },
      ],
      text: '1\n100',
    },
  },
  {
    originY: 545,
    result: {
      blocks: [
        {
          recognizedLanguages: [{ languageCode: 'und' }],
          frame: { top: 41, height: 48, left: 58, width: 97 },
          lines: [
            {
              recognizedLanguages: [{ languageCode: 'und-Latn' }],
              elements: [
                {
                  frame: { top: 41, height: 48, left: 58, width: 97 },
                  cornerPoints: [
                    { y: 43, x: 58 },
                    { y: 41, x: 155 },
                    { y: 87, x: 155 },
                    { y: 89, x: 58 },
                  ],
                  text: '100',
                },
              ],
              frame: { top: 41, height: 48, left: 58, width: 97 },
              cornerPoints: [
                { y: 43, x: 58 },
                { y: 41, x: 155 },
                { y: 87, x: 155 },
                { y: 89, x: 58 },
              ],
              text: '100',
            },
          ],
          cornerPoints: [
            { y: 43, x: 58 },
            { y: 41, x: 155 },
            { y: 87, x: 155 },
            { y: 89, x: 58 },
          ],
          text: '100',
        },
        {
          recognizedLanguages: [{ languageCode: 'und' }],
          frame: { top: 157, height: 49, left: 58, width: 96 },
          lines: [
            {
              recognizedLanguages: [{ languageCode: 'und-Latn' }],
              elements: [
                {
                  frame: { top: 157, height: 49, left: 58, width: 96 },
                  cornerPoints: [
                    { y: 160, x: 58 },
                    { y: 157, x: 153 },
                    { y: 203, x: 154 },
                    { y: 206, x: 59 },
                  ],
                  text: '125',
                },
              ],
              frame: { top: 157, height: 49, left: 58, width: 96 },
              cornerPoints: [
                { y: 160, x: 58 },
                { y: 157, x: 153 },
                { y: 203, x: 154 },
                { y: 206, x: 59 },
              ],
              text: '125',
            },
          ],
          cornerPoints: [
            { y: 160, x: 58 },
            { y: 157, x: 153 },
            { y: 203, x: 154 },
            { y: 206, x: 59 },
          ],
          text: '125',
        },
      ],
      text: '100\n125',
    },
  },
  {
    originY: 654,
    result: {
      blocks: [
        {
          recognizedLanguages: [{ languageCode: 'und' }],
          frame: { top: 48, height: 124, left: 58, width: 98 },
          lines: [
            {
              recognizedLanguages: [{ languageCode: 'und-Latn' }],
              elements: [
                {
                  frame: { top: 49, height: 46, left: 59, width: 95 },
                  cornerPoints: [
                    { y: 50, x: 59 },
                    { y: 49, x: 154 },
                    { y: 94, x: 154 },
                    { y: 95, x: 59 },
                  ],
                  text: '125',
                },
              ],
              frame: { top: 49, height: 46, left: 59, width: 95 },
              cornerPoints: [
                { y: 50, x: 59 },
                { y: 49, x: 154 },
                { y: 94, x: 154 },
                { y: 95, x: 59 },
              ],
              text: '125',
            },
            {
              recognizedLanguages: [{ languageCode: 'und-Latn' }],
              elements: [
                {
                  frame: { top: 123, height: 49, left: 59, width: 98 },
                  cornerPoints: [
                    { y: 126, x: 59 },
                    { y: 123, x: 156 },
                    { y: 169, x: 157 },
                    { y: 172, x: 60 },
                  ],
                  text: '150',
                },
              ],
              frame: { top: 123, height: 49, left: 59, width: 98 },
              cornerPoints: [
                { y: 126, x: 59 },
                { y: 123, x: 156 },
                { y: 169, x: 157 },
                { y: 172, x: 60 },
              ],
              text: '150',
            },
          ],
          cornerPoints: [
            { y: 50, x: 58 },
            { y: 48, x: 155 },
            { y: 170, x: 156 },
            { y: 172, x: 59 },
          ],
          text: '125\n150',
        },
      ],
      text: '125\n150',
    },
  },
  {
    originY: 728,
    result: {
      blocks: [
        {
          recognizedLanguages: [{ languageCode: 'und' }],
          frame: { top: 49, height: 126, left: 58, width: 103 },
          lines: [
            {
              recognizedLanguages: [{ languageCode: 'und-Latn' }],
              elements: [
                {
                  frame: { top: 51, height: 48, left: 59, width: 98 },
                  cornerPoints: [
                    { y: 54, x: 59 },
                    { y: 51, x: 156 },
                    { y: 96, x: 157 },
                    { y: 99, x: 60 },
                  ],
                  text: '150',
                },
              ],
              frame: { top: 51, height: 48, left: 59, width: 98 },
              cornerPoints: [
                { y: 54, x: 59 },
                { y: 51, x: 156 },
                { y: 96, x: 157 },
                { y: 99, x: 60 },
              ],
              text: '150',
            },
            {
              recognizedLanguages: [{ languageCode: 'und-Latn' }],
              elements: [
                {
                  frame: { top: 128, height: 45, left: 95, width: 25 },
                  cornerPoints: [
                    { y: 130, x: 95 },
                    { y: 128, x: 118 },
                    { y: 171, x: 120 },
                    { y: 173, x: 97 },
                  ],
                  text: '1',
                },
              ],
              frame: { top: 128, height: 45, left: 95, width: 25 },
              cornerPoints: [
                { y: 130, x: 95 },
                { y: 128, x: 118 },
                { y: 171, x: 120 },
                { y: 173, x: 97 },
              ],
              text: '1',
            },
          ],
          cornerPoints: [
            { y: 54, x: 58 },
            { y: 49, x: 156 },
            { y: 170, x: 161 },
            { y: 175, x: 63 },
          ],
          text: '150\n1',
        },
      ],
      text: '150\n1',
    },
  },
];

export const expectedIngredientNames: FormIngredientElement[] = [
  { name: 'carotte', unit: '' },
  { name: 'citronnelle', unit: '' },
  { name: 'cébette', unit: '' },
  { name: "gousse d'ail", unit: '' },
  { name: 'lait de coco', unit: 'ml' },
  { name: 'ojgnon jaune', unit: '' },
  { name: 'poireau', unit: '' },
  { name: 'pois chiches', unit: '' },
  { name: 'conserve  Bio', unit: 'g égoutté' },
  { name: 'purée de tomates', unit: 'g' },
  { name: 'riz basmati  Bio', unit: 'g' },
  { name: 'épices Cachemire', unit: 'sachet' },
];

export const expectedQuantities: string[] = [
  '1',
  '1',
  '1',
  '1',
  '200',
  '1',
  '1',
  '100',
  '125',
  '150',
  '1',
];

export const expectedIosIngredientNames: FormIngredientElement[] = [
  { name: 'carotte', unit: '' },
  { name: 'citronnelle', unit: '' },
  { name: 'cébette', unit: '' },
  { name: "gousse d'ail", unit: '' },
  { name: 'lait de coco', unit: 'ml' },
  { name: 'oignon jaune', unit: '' },
  { name: 'poireau', unit: '' },
  { name: 'pois chiches', unit: '' },
  { name: 'conserve  Bio', unit: 'g égoutté' },
  { name: 'purée de tomates', unit: 'g' },
  { name: 'riz basmati  Bio', unit: 'g' },
  { name: 'épices Cachemire', unit: 'sachet' },
];

export const iosPersonsAndTimeVisionRecognition: VisionRecognition = personsAndTimeVision;

export const iosPersonsAndTimeOcrResult = buildVisionResult(iosPersonsAndTimeVisionRecognition);

export const expectedIosTime = 40;

export const iosTitleVisionRecognition: VisionRecognition = titleVision;

export const expectedIosTitle = 'CURRY DE POIS CHICHES ET POIREAU AUX ÉPICES CACHEMIRE';

export const iosDescriptionVisionRecognition: VisionRecognition = descriptionVision;

export const expectedIosDescription =
  "Coupez le poireau en 4 dans la longueur sans aller au bout. Lavez-les sous un filet d'eau en écartant les feuilles pour bien éliminer la terre.";

export const iosPreparationVisionRecognition: VisionRecognition = preparationVision;

export const expectedIosPreparation: preparationStepElement[] = [
  {
    title: 'La préparation',
    description:
      "• Émincez l'oignon.\n• Épluchez et coupez la carotte en demi-rondelles.\n• Coupez et retirez la base du poireau.\nIncisez-le en deux dans la longueur et rincez-le soigneusement. Émincez-le.\n• Retirez la partie racine de la citronnelle (5 cm environ). Émincez finement le reste.\n• Pressez ou hachez l'ail.\n• Egouttez et rincez les pois chiches.",
  },
  {
    title: 'Le curry',
    description:
      "• Dans une sauteuse, faites chauffer un filet d'huile de cuisson à feu moyen à vif.\nFaites revenir l'oignon, le poireau, la carotte, l'ail, la citronnelle et les épices cachemire 10 min environ. Salez, poivrez.\nAstuce : Ne remuez pas les légumes immédiatement après les avoir déposés dans la sauteuse, laissez-les caraméliser quelques minutes pour obtenir une belle couleur dorée.\n• Au bout des 10 min, ajoutez le lait de coco et laissez mijoter 10 min à couvert.\n• Ajoutez la purée de tomates et les pois chiches égouttés et poursuivez la cuisson 10 min.\nSalez, poivrez.\n• Goûtez et rectifiez l'assaisonnement si nécessaire.\n• En parallèle, faites cuire le riz.",
  },
  {
    title: 'Le riz',
    description:
      "• Portez à ébullition une casserole d'eau salée.\nFaites cuire le riz selon les indications du paquet.\n• Pendant ce temps, retirez la base de la cébette et émincez-la.\nParsemez-la sur le curry au moment de servir.",
  },
];
