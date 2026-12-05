/**
 * TextRecognizer - Platform-specific on-device text recognition
 *
 * iOS uses Apple Vision (`modules/vision-text-recognition`), Android uses Google ML Kit. Both
 * return ML Kit's result shape so OCR parsers stay platform-agnostic.
 */

import { Platform } from 'react-native';
import TextRecognition, { TextRecognitionResult } from '@react-native-ml-kit/text-recognition';
import { recognizeTextWithVision } from '@app/modules/vision-text-recognition';

/**
 * Recognizes text in an image with the platform's recognizer.
 *
 * @param uri - URI of the image, with its file scheme
 * @returns Recognition result in ML Kit's shape
 */
export function recognizeOnDevice(uri: string): Promise<TextRecognitionResult> {
  if (Platform.OS === 'ios') {
    return recognizeTextWithVision(uri);
  }
  return TextRecognition.recognize(uri);
}

/**
 * Tells whether the platform's recognizer reads ingredient quantity columns reliably enough for the
 * app to offer scanning them.
 *
 * Apple Vision misses the lone digits of narrow quantity columns, so on iOS quantities are left to
 * manual entry while ingredient names stay scannable. ML Kit on Android reads them.
 *
 * @returns False on iOS, true on Android
 */
export function canScanIngredientQuantities(): boolean {
  return Platform.OS !== 'ios';
}
