/**
 * OcrRecognition - On-device text recognition (ML Kit on Android, Apple Vision on iOS) that corrects
 * its own unreliable reads
 *
 * Recognizer output is sensitive to how the input image was produced. Its entry point,
 * {@link readImageText}:
 *
 * 1. Runs a first recognition pass directly on the input file, with no re-encoding.
 * 2. Re-runs recognition on overlapping horizontal strips when the text was read sideways
 *    (typically a narrow column of short lines merged into one vertical "word").
 *
 * The strip retry needs pixel dimensions and a cropable source, so the input is rendered lazily,
 * only when a retry is required. Every returned frame and corner point is expressed in the
 * coordinates of the input image, so callers can keep sorting and grouping by position. Apple
 * Vision reports no geometry, so its results are never retried and keep Vision's reading order.
 */

import { File } from 'expo-file-system';
import { ImageManipulator, ImageManipulatorContext, SaveFormat } from 'expo-image-manipulator';
import {
  CornerPoints,
  Frame,
  Point,
  TextBlock,
  TextLine,
  TextRecognitionResult,
} from '@react-native-ml-kit/text-recognition';
import { ImageSize } from '@utils/imageResize';
import { recognizeOnDevice } from '@utils/TextRecognizer';
import { ocrLogger } from '@utils/logger';
import { epochMillis } from '@utils/time';

/**
 * A line whose frame lies closer than this fraction of its own height to an inner strip edge is
 * considered cut by that edge. ML Kit frames a half-visible line a few pixels inside the edge
 * rather than on it, so a fixed pixel tolerance would not scale with the text size.
 */
const CUT_EDGE_TOLERANCE_RATIO = 0.5;

type OcrImage = ImageSize & { uri: string };

type OcrStrip = { originY: number; height: number };

type Geometry = { frame?: Frame; cornerPoints?: CornerPoints };

type PlacedLine = {
  line: TextLine;
  stripIndex: number;
  groupKey: string;
  edgeDistance: number;
  recognizedLanguages: TextBlock['recognizedLanguages'];
};

async function renderToPng(context: ImageManipulatorContext): Promise<OcrImage> {
  const imageRef = await context.renderAsync();
  try {
    const { uri, width, height } = await imageRef.saveAsync({ format: SaveFormat.PNG });
    ocrLogger.debug('OCR rendered PNG', { uri, width, height });
    return { uri, width, height };
  } finally {
    imageRef.release();
  }
}

function deleteRenderedImage(uri: string): void {
  try {
    new File(uri).delete();
  } catch (error) {
    ocrLogger.debug('OCR rendered PNG not deleted', { uri, error: String(error) });
  }
}

/**
 * Renders a manipulation to a lossless PNG, runs a callback on it and always deletes the PNG
 * afterwards. Failing to delete is not fatal since the file lives in the cache directory, which the
 * OS purges eventually.
 */
async function withRenderedPng<T>(
  context: ImageManipulatorContext,
  run: (image: OcrImage) => Promise<T>
): Promise<T> {
  const image = await renderToPng(context);
  try {
    return await run(image);
  } finally {
    deleteRenderedImage(image.uri);
  }
}

/**
 * Tells whether a set of corner points describes text running more vertically than horizontally.
 *
 * ML Kit orders corner points clockwise from the top-left of the text, so the first edge follows
 * the reading direction.
 *
 * @param cornerPoints - Corner points of a recognized line
 * @returns True when the reading direction is closer to vertical than to horizontal
 */
export function isSideways(cornerPoints: CornerPoints): boolean {
  const [start, end] = cornerPoints;
  return Math.abs(end.y - start.y) > Math.abs(end.x - start.x);
}

function linesOf(result: TextRecognitionResult): TextLine[] {
  return result.blocks.flatMap(block => block.lines);
}

/**
 * Tells whether most recognized lines were read sideways.
 *
 * @param result - ML Kit recognition result
 * @returns True when more than half of the lines with corner points run vertically
 */
export function hasSidewaysText(result: TextRecognitionResult): boolean {
  const oriented = linesOf(result).filter(line => line.cornerPoints !== undefined);
  const sideways = oriented.filter(line => isSideways(line.cornerPoints!));
  return sideways.length * 2 > oriented.length;
}

/**
 * Splits a tall image into square strips that overlap by half a strip.
 *
 * The strip side equals the image width, so each strip has the aspect ratio ML Kit reads
 * upright text best in. Half-strip overlap guarantees that any line shorter than half a strip
 * lies entirely inside at least one strip.
 *
 * @param image - Image dimensions
 * @returns Strips covering the whole image, a single strip when the image is not taller than wide,
 * or no strip when a dimension is not positive
 */
export function computeStrips(image: ImageSize): OcrStrip[] {
  const side = image.width;
  if (side <= 0 || image.height <= 0) {
    return [];
  }
  if (image.height <= side) {
    return [{ originY: 0, height: image.height }];
  }
  const stride = side / 2;
  const strips: OcrStrip[] = [];
  for (let originY = 0; originY + side < image.height; originY += stride) {
    strips.push({ originY: Math.round(originY), height: Math.round(side) });
  }
  const lastOriginY = image.height - Math.round(side);
  if (strips[strips.length - 1]?.originY !== lastOriginY) {
    strips.push({ originY: lastOriginY, height: Math.round(side) });
  }
  return strips;
}

/**
 * Applies a vertical offset to every frame and corner point of a recognition result, including its
 * blocks, lines and elements.
 *
 * @param result - Result to offset
 * @param offsetY - Offset added to every vertical position
 * @returns The offset result
 */
export function offsetResult(
  result: TextRecognitionResult,
  offsetY: number
): TextRecognitionResult {
  const mapPoint = ({ x, y }: Point): Point => ({ x, y: y + offsetY });
  const mapFrame = (frame: Frame): Frame => ({ ...frame, top: frame.top + offsetY });
  const mapCorners = ([a, b, c, d]: CornerPoints): CornerPoints => [
    mapPoint(a),
    mapPoint(b),
    mapPoint(c),
    mapPoint(d),
  ];
  const mapGeometry = <T extends Geometry>(item: T): T => ({
    ...item,
    frame: item.frame && mapFrame(item.frame),
    cornerPoints: item.cornerPoints && mapCorners(item.cornerPoints),
  });
  return {
    ...result,
    blocks: result.blocks.map(block => ({
      ...mapGeometry(block),
      lines: block.lines.map(line => ({
        ...mapGeometry(line),
        elements: line.elements.map(element => mapGeometry(element)),
      })),
    })),
  };
}

/**
 * Measures how far a line is from the edges of a strip that cut through the image.
 *
 * @param frame - Frame of the line in full-image coordinates
 * @param strip - Strip the line was recognized in
 * @param imageHeight - Height of the full image
 * @returns Distance in pixels to the nearest inner strip edge, or Infinity when the strip has none
 * near the line
 */
function distanceToCutEdge(frame: Frame, strip: OcrStrip, imageHeight: number): number {
  const stripBottom = strip.originY + strip.height;
  const toTop = strip.originY > 0 ? frame.top - strip.originY : Infinity;
  const toBottom = stripBottom < imageHeight ? stripBottom - (frame.top + frame.height) : Infinity;
  return Math.min(toTop, toBottom);
}

function isNearCutEdge(edgeDistance: number, frame: Frame): boolean {
  return edgeDistance < frame.height * CUT_EDGE_TOLERANCE_RATIO;
}

/**
 * Tells whether another strip contains a line fully and away from its own inner edges, meaning
 * that strip had the chance to read the whole line.
 *
 * @param frame - Frame of the line in full-image coordinates
 * @param stripIndex - Index of the strip the line was recognized in
 * @param strips - All strips of the image
 * @param imageHeight - Height of the full image
 * @returns True when some other strip fully and safely contains the line
 */
function isCoveredByAnotherStrip(
  frame: Frame,
  stripIndex: number,
  strips: OcrStrip[],
  imageHeight: number
): boolean {
  return strips.some((strip, index) => {
    const fitsInStrip =
      frame.top >= strip.originY && frame.top + frame.height <= strip.originY + strip.height;
    return (
      index !== stripIndex &&
      fitsInStrip &&
      !isNearCutEdge(distanceToCutEdge(frame, strip, imageHeight), frame)
    );
  });
}

/**
 * Tells whether two placed lines, from different strips, are the same line seen twice.
 *
 * Lines must overlap horizontally. Two whole lines must each contain the other's vertical center;
 * a line truncated by a strip edge only has to overlap the other vertically, since its frame covers
 * just the visible part of the line.
 *
 * @param a - First placed line
 * @param b - Second placed line
 * @returns True when both describe the same line
 */
function isSameLine(a: PlacedLine, b: PlacedLine): boolean {
  const frameA = a.line.frame!;
  const frameB = b.line.frame!;
  const overlapsHorizontally =
    frameA.left < frameB.left + frameB.width && frameB.left < frameA.left + frameA.width;
  if (!overlapsHorizontally) {
    return false;
  }
  if (isNearCutEdge(a.edgeDistance, frameA) || isNearCutEdge(b.edgeDistance, frameB)) {
    return frameA.top < frameB.top + frameB.height && frameB.top < frameA.top + frameA.height;
  }
  const centerOf = (frame: Frame) => frame.top + frame.height / 2;
  const contains = (frame: Frame, y: number) => y >= frame.top && y <= frame.top + frame.height;
  return contains(frameA, centerOf(frameB)) && contains(frameB, centerOf(frameA));
}

function buildBlock(placed: PlacedLine[]): TextBlock {
  const lines = placed.map(({ line }) => line).sort((a, b) => a.frame!.top - b.frame!.top);
  const top = Math.min(...lines.map(line => line.frame!.top));
  const left = Math.min(...lines.map(line => line.frame!.left));
  const bottom = Math.max(...lines.map(line => line.frame!.top + line.frame!.height));
  const right = Math.max(...lines.map(line => line.frame!.left + line.frame!.width));
  return {
    text: lines.map(line => line.text).join('\n'),
    frame: { top, left, width: right - left, height: bottom - top },
    recognizedLanguages: placed[0]!.recognizedLanguages,
    lines,
  };
}

/**
 * Merges the results recognized in overlapping strips into one result in full-image coordinates.
 *
 * Lines without a frame are dropped since their position, and so their duplicates, cannot be
 * known. A line within half its own height from an inner strip edge
 * may be truncated: it is dropped when another strip fully contains it, and kept otherwise, so a
 * line too tall to fit safely in any strip is never lost. A line seen in two different strips is
 * kept once, the copy farthest from its strip's inner edges, staying in the block of the copy seen
 * first. Two lines of the same strip are never merged, even on the same row. Kept lines stay
 * grouped in the block ML Kit gave them, and blocks are ordered top to bottom.
 *
 * @param stripResults - Recognition result of each strip, paired with its strip
 * @param imageHeight - Height of the full image
 * @returns The merged result
 */
export function mergeStripResults(
  stripResults: { strip: OcrStrip; result: TextRecognitionResult }[],
  imageHeight: number
): TextRecognitionResult {
  const strips = stripResults.map(({ strip }) => strip);
  const kept: PlacedLine[] = [];
  stripResults.forEach(({ strip, result }, stripIndex) => {
    offsetResult(result, strip.originY).blocks.forEach((block, blockIndex) => {
      for (const line of block.lines) {
        if (line.frame === undefined) {
          continue;
        }
        const edgeDistance = distanceToCutEdge(line.frame, strip, imageHeight);
        if (
          isNearCutEdge(edgeDistance, line.frame) &&
          isCoveredByAnotherStrip(line.frame, stripIndex, strips, imageHeight)
        ) {
          continue;
        }
        const candidate: PlacedLine = {
          line,
          stripIndex,
          groupKey: `${stripIndex}:${blockIndex}`,
          edgeDistance,
          recognizedLanguages: block.recognizedLanguages,
        };
        const duplicateIndex = kept.findIndex(
          existing => existing.stripIndex !== stripIndex && isSameLine(existing, candidate)
        );
        const duplicate = kept[duplicateIndex];
        if (duplicate === undefined) {
          kept.push(candidate);
        } else if (candidate.edgeDistance > duplicate.edgeDistance) {
          kept[duplicateIndex] = { ...candidate, groupKey: duplicate.groupKey };
        }
      }
    });
  });

  const groups = new Map<string, PlacedLine[]>();
  for (const placed of kept) {
    const group = groups.get(placed.groupKey);
    if (group === undefined) {
      groups.set(placed.groupKey, [placed]);
    } else {
      group.push(placed);
    }
  }
  const blocks = [...groups.values()].map(buildBlock).sort((a, b) => a.frame!.top - b.frame!.top);
  return { text: blocks.map(block => block.text).join('\n'), blocks };
}

/**
 * Recognizes text strip by strip and merges the strips back together.
 *
 * Strips are processed one after the other because each one decodes the full image, so running
 * them concurrently multiplies peak memory.
 *
 * @param image - Rendered image
 * @returns The merged result in full-image coordinates, or undefined when the image cannot be split
 * into more than one strip, since a single strip would only re-read the same image
 */
async function recognizeInStrips(image: OcrImage): Promise<TextRecognitionResult | undefined> {
  const strips = computeStrips(image);
  if (strips.length < 2) {
    return undefined;
  }
  ocrLogger.debug('OCR recognizing in strips', { stripCount: strips.length });
  const stripResults: { strip: OcrStrip; result: TextRecognitionResult }[] = [];
  for (const strip of strips) {
    const context = ImageManipulator.manipulate(image.uri);
    context.crop({ originX: 0, originY: strip.originY, width: image.width, height: strip.height });
    const result = await withRenderedPng(context, ({ uri }) => recognizeOnDevice(uri));
    stripResults.push({ strip, result });
  }
  return mergeStripResults(stripResults, image.height);
}

function uprightLineCount(result: TextRecognitionResult): number {
  return linesOf(result).filter(
    line => line.cornerPoints === undefined || !isSideways(line.cornerPoints)
  ).length;
}

/**
 * Retries a first pass that read its text sideways on overlapping strips of the image.
 *
 * @param uri - URI of the image, with its file scheme
 * @param firstPass - Result of the first pass
 * @returns The strip result when it reads strictly more upright lines, otherwise the first pass
 */
async function retryIfSideways(
  uri: string,
  firstPass: TextRecognitionResult
): Promise<TextRecognitionResult> {
  if (!hasSidewaysText(firstPass)) {
    ocrLogger.debug('OCR first pass reliable, no retry needed');
    return firstPass;
  }
  const stripped = await withRenderedPng(ImageManipulator.manipulate(uri), recognizeInStrips);
  if (stripped === undefined) {
    ocrLogger.debug('OCR image cannot be split into strips, keeping first pass');
    return firstPass;
  }
  const firstPassScore = uprightLineCount(firstPass);
  const retryScore = uprightLineCount(stripped);
  const keepRetry = retryScore > firstPassScore;
  ocrLogger.debug('OCR strips retry compared with first pass', {
    firstPassScore,
    retryScore,
    kept: keepRetry ? 'strips' : 'firstPass',
  });
  return keepRetry ? stripped : firstPass;
}

/**
 * Recognizes text in an image, correcting sideways reads.
 *
 * The first pass runs directly on the input file. Only when it read its text sideways is the image
 * rendered to a lossless PNG and retried on overlapping strips; the strip result is kept only when
 * it reads more upright lines than the first pass. A retry that fails never discards the first
 * pass: the failure is logged and the first pass is returned.
 *
 * @param imageUri - URI of the image to recognize, with or without its file scheme
 * @returns The most reliable recognition result, in the input image coordinates
 */
export async function readImageText(imageUri: string): Promise<TextRecognitionResult> {
  const uri = imageUri.startsWith('file://') ? imageUri : `file://${imageUri}`;
  const startedAt = epochMillis();
  const firstPass = await recognizeOnDevice(uri);
  ocrLogger.debug('OCR first pass done', {
    uri,
    blocks: firstPass.blocks.length,
    lines: linesOf(firstPass).length,
    durationMs: epochMillis() - startedAt,
  });

  try {
    const result = await retryIfSideways(uri, firstPass);
    ocrLogger.info('OCR image read', {
      keptRetry: result !== firstPass,
      lines: linesOf(result).length,
      durationMs: epochMillis() - startedAt,
    });
    return result;
  } catch (error) {
    ocrLogger.warn('OCR retry failed, keeping first pass', {
      uri,
      error: String(error),
      durationMs: epochMillis() - startedAt,
    });
    return firstPass;
  }
}
