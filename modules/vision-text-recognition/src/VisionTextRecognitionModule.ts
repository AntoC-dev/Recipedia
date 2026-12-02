import { NativeModule, requireOptionalNativeModule } from 'expo-modules-core';
import type { VisionRecognition } from './types';

/**
 * Native module interface for Apple Vision text recognition (iOS only).
 */
declare class VisionTextRecognitionModuleType extends NativeModule {
  /**
   * Reads the paragraphs and lines of an image file with Vision's document recognition.
   * @param uri - Image path or `file://` URI.
   * @returns The recognized paragraphs and their lines, in reading order.
   * @throws A `CodedError` coded `ERR_UNREADABLE_IMAGE` or `ERR_RECOGNITION_FAILED`.
   */
  recognize(uri: string): Promise<VisionRecognition>;
}

/** The native module, or null on platforms that do not ship it (Android, web). */
export default requireOptionalNativeModule<VisionTextRecognitionModuleType>(
  'VisionTextRecognition'
);
