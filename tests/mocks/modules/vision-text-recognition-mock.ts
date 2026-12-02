import TextRecognition, { TextRecognitionResult } from '@react-native-ml-kit/text-recognition';

export const mockRecognizeTextWithVision = jest.fn<Promise<TextRecognitionResult>, [string]>(uri =>
  TextRecognition.recognize(uri)
);

export const visionTextRecognitionMock = {
  recognizeTextWithVision: mockRecognizeTextWithVision,
};

export const mockVisionNativeRecognize = jest.fn();

export const visionTextRecognitionNativeModuleMock = {
  __esModule: true,
  default: { recognize: mockVisionNativeRecognize },
};
