import { recognizeTextWithVision } from '@app/modules/vision-text-recognition/src/recognizeTextWithVision';
import { mockVisionNativeRecognize } from '@mocks/modules/vision-text-recognition-mock';
import type { VisionRecognition } from '@app/modules/vision-text-recognition/src/types';

const recognition: VisionRecognition = {
  paragraphs: [
    { text: 'Farine Sucre', lines: [{ text: 'Farine' }, { text: 'Sucre' }] },
    { text: 'Lait', lines: [{ text: 'Lait' }] },
  ],
};

describe('recognizeTextWithVision', () => {
  test('passes the uri to the native module', async () => {
    mockVisionNativeRecognize.mockResolvedValueOnce({ paragraphs: [] });

    await recognizeTextWithVision('file:///photo.jpg');

    expect(mockVisionNativeRecognize).toHaveBeenCalledWith('file:///photo.jpg');
  });

  test('returns each native paragraph as a block of its lines, in Vision order', async () => {
    mockVisionNativeRecognize.mockResolvedValueOnce(recognition);

    const result = await recognizeTextWithVision('file:///photo.jpg');

    expect(result).toEqual({
      text: 'Farine Sucre\nLait',
      blocks: [
        {
          text: 'Farine Sucre',
          recognizedLanguages: [],
          lines: [
            { text: 'Farine', elements: [], recognizedLanguages: [] },
            { text: 'Sucre', elements: [], recognizedLanguages: [] },
          ],
        },
        {
          text: 'Lait',
          recognizedLanguages: [],
          lines: [{ text: 'Lait', elements: [], recognizedLanguages: [] }],
        },
      ],
    });
  });

  test('returns an empty result when Vision reads no paragraph', async () => {
    mockVisionNativeRecognize.mockResolvedValueOnce({ paragraphs: [] });

    expect(await recognizeTextWithVision('file:///blank.jpg')).toEqual({ text: '', blocks: [] });
  });

  test('propagates native error codes', async () => {
    mockVisionNativeRecognize.mockRejectedValueOnce(
      Object.assign(new Error('Text recognition failed'), {
        code: 'ERR_RECOGNITION_FAILED',
      })
    );

    await expect(recognizeTextWithVision('file:///photo.jpg')).rejects.toMatchObject({
      code: 'ERR_RECOGNITION_FAILED',
    });
  });

  test('propagates native errors', async () => {
    mockVisionNativeRecognize.mockRejectedValueOnce(new Error('Cannot read image'));

    await expect(recognizeTextWithVision('file:///missing.jpg')).rejects.toThrow(
      'Cannot read image'
    );
  });

  test('throws when the native module is unavailable', async () => {
    jest.resetModules();
    jest.doMock('@app/modules/vision-text-recognition/src/VisionTextRecognitionModule', () => ({
      __esModule: true,
      default: null,
    }));
    const { recognizeTextWithVision: recognizeWithoutModule } = jest.requireActual<
      typeof import('@app/modules/vision-text-recognition/src/recognizeTextWithVision')
    >('@app/modules/vision-text-recognition/src/recognizeTextWithVision');

    await expect(recognizeWithoutModule('file:///photo.jpg')).rejects.toThrow(
      'not available on this platform'
    );
  });
});
