import type {
  TextBlock,
  TextLine,
  TextRecognitionResult,
} from '@react-native-ml-kit/text-recognition';
import VisionTextRecognitionModule from './VisionTextRecognitionModule';
import type { VisionLine, VisionParagraph, VisionRecognition } from './types';

function toTextLine(line: VisionLine): TextLine {
  return { text: line.text, elements: [], recognizedLanguages: [] };
}

function toTextBlock(paragraph: VisionParagraph): TextBlock {
  return {
    text: paragraph.text,
    lines: paragraph.lines.map(toTextLine),
    recognizedLanguages: [],
  };
}

/**
 * Converts a Vision recognition into ML Kit's result shape.
 *
 * Each Vision paragraph becomes a block holding its lines, in Vision's reading order; block text is
 * Vision's paragraph transcript. No geometry is reported: Vision already orders the text and
 * handles the image orientation.
 *
 * @param recognition - Result of the native module
 * @returns ML Kit-shaped recognition result, without frames or corner points
 */
export function toTextRecognitionResult(recognition: VisionRecognition): TextRecognitionResult {
  const blocks = recognition.paragraphs.map(toTextBlock);
  return { text: blocks.map(block => block.text).join('\n'), blocks };
}

/**
 * Recognizes text in an image with Apple Vision and returns it in ML Kit's result shape.
 *
 * Each Vision paragraph is a block, in Vision's reading order, so ML Kit consumers work unchanged.
 *
 * @param uri - Image path or `file://` URI
 * @returns ML Kit-shaped recognition result, without frames or corner points
 * @throws When the native module is not available on this platform, or with an `ERR_UNREADABLE_IMAGE` or
 *   `ERR_RECOGNITION_FAILED` code when the image cannot be read or recognized
 */
export async function recognizeTextWithVision(uri: string): Promise<TextRecognitionResult> {
  if (!VisionTextRecognitionModule) {
    throw new Error('VisionTextRecognition native module is not available on this platform');
  }
  const recognition = await VisionTextRecognitionModule.recognize(uri);
  return toTextRecognitionResult(recognition);
}
