import { Platform } from 'react-native';
import TextRecognition, { TextRecognitionResult } from '@react-native-ml-kit/text-recognition';
import { mockRecognizeTextWithVision } from '@mocks/modules/vision-text-recognition-mock';
import { canScanIngredientQuantities, recognizeOnDevice } from '@utils/TextRecognizer';

const mockMlKitRecognize = TextRecognition.recognize as jest.Mock;

const recognitionResult: TextRecognitionResult = { text: 'Farine', blocks: [] };

const originalOS = Platform.OS;
const setPlatform = (os: typeof Platform.OS) =>
  Object.defineProperty(Platform, 'OS', { value: os, configurable: true });

afterEach(() => setPlatform(originalOS));

describe('recognizeOnDevice', () => {
  test('uses Apple Vision on iOS', async () => {
    setPlatform('ios');
    mockRecognizeTextWithVision.mockResolvedValueOnce(recognitionResult);

    await expect(recognizeOnDevice('file:///photo.jpg')).resolves.toBe(recognitionResult);
    expect(mockRecognizeTextWithVision).toHaveBeenCalledWith('file:///photo.jpg');
    expect(mockMlKitRecognize).not.toHaveBeenCalled();
  });

  test('uses ML Kit on Android', async () => {
    setPlatform('android');
    mockMlKitRecognize.mockResolvedValueOnce(recognitionResult);

    await expect(recognizeOnDevice('file:///photo.jpg')).resolves.toBe(recognitionResult);
    expect(mockMlKitRecognize).toHaveBeenCalledWith('file:///photo.jpg');
    expect(mockRecognizeTextWithVision).not.toHaveBeenCalled();
  });
});

describe('canScanIngredientQuantities', () => {
  test('is false on iOS', () => {
    setPlatform('ios');

    expect(canScanIngredientQuantities()).toBe(false);
  });

  test('is true on Android', () => {
    setPlatform('android');

    expect(canScanIngredientQuantities()).toBe(true);
  });
});
