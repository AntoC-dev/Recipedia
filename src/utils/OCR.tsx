/**
 * OCR (Optical Character Recognition) - Advanced text extraction from recipe images
 *
 * This module provides sophisticated OCR capabilities specifically designed for recipe recognition.
 * It uses ML Kit text recognition to extract and parse various recipe components from images,
 * including ingredients with quantities, preparation steps, cooking times, and serving sizes.
 *
 * Key Features:
 * - Structured ingredient parsing with automatic quantity scaling
 * - Multi-person serving detection and conversion
 * - Step-by-step preparation instruction extraction
 * - Smart text parsing with error correction
 * - Support for various recipe formats and layouts
 *
 * @example
 * ```typescript
 * // Extract recipe title from image
 * const title = await recognizeText(imageUri, recipeColumnsNames.title);
 *
 * // Extract structured ingredients
 * const ingredients = await recognizeText(imageUri, recipeColumnsNames.ingredients);
 *
 * // Extract complete field data
 * const result = await extractFieldFromImage(uri, recipeColumnsNames.ingredients, currentState);
 * ```
 */

import {
  FormIngredientElement,
  preparationStepElement,
  recipeColumnsNames,
  tagTableElement,
} from '@customTypes/DatabaseElementTypes';
import {
  OCR_FUZZY_THRESHOLD,
  nutritionObject,
  NutritionTerms,
  OcrKeys,
  per100gKey,
  perPortionKey,
} from '@customTypes/OCRTypes';
import {
  findParentheticals,
  indexOfFirstAsciiLetter,
  isAsciiLetter,
  isDigit,
  isLetter,
  isUppercaseLetter,
  lowercaseFirstLetterAfterSymbols,
  parsePersonMarker,
} from '@utils/TextParsing';

import { TextBlock, TextRecognitionResult } from '@react-native-ml-kit/text-recognition';
import { scaleQuantityForPersons } from '@utils/Quantity';
import { isArrayOfNumber, isArrayOfType, isString } from '@utils/TypeCheckingFunctions';
import { defaultValueNumber } from '@utils/Constants';
import { ocrLogger } from '@utils/logger';
import { readImageText } from '@utils/OcrRecognition';
import i18n, { DEFAULT_LANGUAGE } from '@utils/i18n';
import { buildPhraseIndex, FuzzyIndex, fuzzyHasMatch } from '@utils/FuzzyIndex';
import {
  extractMeasurements,
  Measurement,
  MeasurementVocabulary,
  pairMeasurementsIntoRows,
  PersonsTimeRow,
} from '@utils/OCRMeasurements';

type TermSearchIndex = FuzzyIndex;

/**
 * Constants for ingredient parsing heuristics
 *
 * These values are tuned based on observed OCR behavior differences between iOS and Android.
 * iOS's ML Kit tends to return blocks in different orders than Android.
 */
const INGREDIENT_PARSING = {
  /**
   * If the first person marker (e.g., "2p") appears within this many lines from the start,
   * it likely indicates iOS reversed block order (quantities before ingredient names).
   * Android typically has all ingredient names before any person markers.
   */
  REVERSED_ORDER_THRESHOLD: 3,

  /** Quantities above this value without units are considered suspicious (possible parsing error) */
  SUSPICIOUS_QUANTITY_THRESHOLD: 10,
} as const;

/** Type representing person count and cooking time extracted from OCR */
export type personAndTimeObject = PersonsTimeRow;
/** Field names of {@link personAndTimeObject}, used to drive OCR field extraction. */
export const keysPersonsAndTimeObject = Object.keys({
  person: 0,
  time: 0,
} as personAndTimeObject) as (keyof personAndTimeObject)[];

/** Type representing a tag extracted from OCR */
export type tagObject = {
  /** Database ID when the tag already exists, `undefined` for a newly scanned tag */
  id?: string;
  /** Tag label as read from the image */
  name: string;
};
/** Field names of {@link tagObject}, used to drive OCR field extraction. */
export const keysTagObject = Object.keys({
  name: '',
} as tagObject) as (keyof tagObject)[];

/** Type representing ingredient quantity for a specific number of persons */
export type ingredientQuantityPerPersons = {
  /** Serving count this quantity applies to */
  persons: number;
  /** Quantity as a string to preserve fractional and textual amounts */
  quantity: string;
};

/** Type representing an ingredient with multiple quantity specifications */
export type ingredientObject = {
  /** Ingredient name as read from the image */
  name: string;
  /** Unit of measurement (g, ml, cups, …) */
  unit: string;
  /** Quantity broken down per serving count, supporting multi-column labels */
  quantityPerPersons: ingredientQuantityPerPersons[];
  /** Optional usage note from additional parentheticals */
  note?: string;
};
/** Field names of {@link ingredientObject} (excluding `note`), used to drive OCR field extraction. */
export const keysIngredientObject = Object.keys({
  name: '',
  unit: '',
  quantityPerPersons: [],
} as Omit<ingredientObject, 'note'>) as (keyof ingredientObject)[];

/** Function type for handling OCR warnings */
export type WarningHandler = (message: string) => void;

/**
 * Union of all valid OCR modal target field identifiers.
 *
 * Extends `recipeColumnsNames` with two ingredient-specific targets that bypass
 * the structured `recognizeText` pipeline and use dedicated extraction functions.
 */
export type OcrModalTarget = recipeColumnsNames | 'ingredientNames' | 'ingredientQuantities';

/**
 * Partial recipe slice returned by {@link extractFieldFromImage}, keyed by the
 * field(s) a given extraction produced. Absent keys mean the field was not
 * targeted or yielded nothing usable.
 */
export type ExtractedFieldData = Partial<{
  recipeImage: string;
  recipeTitle: string;
  recipeDescription: string;
  recipeTags: tagTableElement[];
  recipePreparation: preparationStepElement[];
  recipePersons: number;
  recipeTime: number;
  recipeIngredients: FormIngredientElement[];
  recipeNutrition: nutritionObject;
  ingredientNames: { name: string; unit: string }[];
  ingredientQuantities: string[];
}>;

/**
 * Non-blocking feedback outcome of an OCR field extraction, so the UI can
 * surface a snackbar without inspecting the raw payload.
 *
 * - `success`: usable data was extracted for the field.
 * - `empty`: the image yielded no usable data for the requested field.
 * - `mismatch`: a quantity-only scan whose extracted count does not line up
 *   with the ingredient rows already on the form, so quantities cannot be
 *   paired one-to-one.
 */
export type OcrFieldStatus = 'empty' | 'mismatch' | 'success';

function hasUsableOcrData(result: ExtractedFieldData): boolean {
  return Object.values(result).some(value => {
    if (value === undefined || value === null) return false;
    if (Array.isArray(value)) return value.length > 0;
    if (typeof value === 'string') return value.length > 0;
    return true;
  });
}

/**
 * Derives a non-blocking feedback status from an OCR extraction result.
 *
 * `ingredientQuantities` scans are special-cased: an empty payload is `empty`,
 * and a non-empty payload whose length differs from the ingredient rows
 * already on the form is `mismatch` (the quantities cannot be paired
 * one-to-one, including when no rows exist yet). Every other field is `success`
 * when the payload carries any usable value and `empty` otherwise.
 *
 * @param field - The OCR target that was extracted.
 * @param result - The payload returned by {@link extractFieldFromImage}.
 * @param currentIngredientCount - Ingredient rows currently on the form, used
 *   only to validate `ingredientQuantities` alignment.
 * @returns The feedback status for the extraction.
 */
export function computeOcrFieldStatus(
  field: OcrModalTarget,
  result: ExtractedFieldData,
  currentIngredientCount: number
): OcrFieldStatus {
  if (field === 'ingredientQuantities') {
    const quantities = result.ingredientQuantities ?? [];
    if (quantities.length === 0) return 'empty';
    if (quantities.length !== currentIngredientCount) return 'mismatch';
    return 'success';
  }
  return hasUsableOcrData(result) ? 'success' : 'empty';
}

/**
 * Recognizes and extracts text from an image based on the specified recipe field type
 *
 * Uses ML Kit text recognition to extract text from images and processes it according
 * to the expected field type (title, ingredients, preparation steps, etc.).
 *
 * @param imageUri - URI path to the image to process
 * @param fieldName - Type of recipe field to extract (title, ingredients, etc.)
 * @returns Promise resolving to extracted and processed data specific to field type
 *
 * @example
 * ```typescript
 * // Extract title as string
 * const title = await recognizeText(imageUri, recipeColumnsNames.title);
 *
 * // Extract ingredients as structured objects
 * const ingredients = await recognizeText(imageUri, recipeColumnsNames.ingredients);
 *
 * // Extract preparation steps as array
 * const steps = await recognizeText(imageUri, recipeColumnsNames.preparation);
 * ```
 */
export async function recognizeText(imageUri: string, fieldName: recipeColumnsNames) {
  try {
    ocrLogger.debug('recognizeText started', { imageUri, fieldName });
    const ocr = await readImageText(imageUri);
    ocrLogger.debug('recognizeText read image', {
      fieldName,
      blockCount: ocr.blocks.length,
      textLength: ocr.text.length,
    });
    switch (fieldName) {
      // TODO should be really use OCR for these ?
      case recipeColumnsNames.time:
        return transformOCRInTime(ocr);
      case recipeColumnsNames.persons:
        return transformOCRInPersons(ocr);
      case recipeColumnsNames.title:
      case recipeColumnsNames.description:
        return tranformOCRInOneString(ocr);
      case recipeColumnsNames.preparation:
        return tranformOCRInPreparation(ocr);
      case recipeColumnsNames.ingredients:
        return tranformOCRInIngredients(ocr);
      case recipeColumnsNames.tags:
        return tranformOCRInTags(ocr);
      case recipeColumnsNames.nutrition:
        return transformOCRInNutrition(ocr);
      case recipeColumnsNames.image:
        ocrLogger.error('Image field should not be processed through OCR', { fieldName });
        return '';
      default:
        ocrLogger.error('Unrecognized field type for OCR processing', { fieldName });
        return '';
    }
  } catch (e) {
    ocrLogger.error('OCR text recognition failed', { imageUri, fieldName, error: e });
    return '';
  }
}

/**
 * Converts OCR text blocks into a flat array of strings
 *
 * Takes an array of text blocks from ML Kit and extracts all line texts,
 * flattening the nested structure into a single array of strings.
 *
 * @param ocrBloc - Array of text blocks from ML Kit OCR result
 * @returns Flat array containing all text lines from the blocks
 */
function convertBlockOnArrayOfString(ocrBloc: TextBlock[]): string[] {
  return ocrBloc.map(block => block.lines.map(line => line.text)).flat();
}

/**
 * Transforms OCR result into a single string by replacing newlines with spaces
 *
 * @param ocr - Text recognition result from ML Kit
 * @returns Single string with newlines replaced by spaces
 * @todo Add option to convert to uppercase
 */
function tranformOCRInOneString(ocr: TextRecognitionResult): string {
  return ocr.text.replaceAll('\n', ' ');
}

/**
 * Transforms OCR result into an array of tag objects
 *
 * Extracts individual words from OCR text and converts them into tag objects.
 * Filters out empty strings and creates tag elements with names.
 *
 * @param ocr - Text recognition result from ML Kit
 * @returns Array of tag table elements
 */
function tranformOCRInTags(ocr: TextRecognitionResult): tagTableElement[] {
  return ocr.blocks
    .map(block => block.lines.map(line => line.text).join(' '))
    .join(' ')
    .split(' ')
    .filter(tag => tag.length > 0)
    .map(tag => {
      return {
        name: tag,
      } as tagTableElement;
    });
}

/**
 * Returns the lone value when a single one was read, the whole list otherwise
 *
 * @param values - Values read from OCR
 * @returns Single number when only one was found, otherwise the array of numbers
 */
function singleNumberOrArray(values: number[]): number | number[] {
  return values.length > 1 ? values : (values[0] ?? NaN);
}

/**
 * Builds the serving/time vocabulary for the active language
 *
 * Resolves persons and time terms independently: each falls back to
 * {@link DEFAULT_LANGUAGE}'s card OCR terms when the active language is
 * missing or empty for that list, and to an empty list when even the
 * default language has nothing — there is no in-code vocabulary here.
 * Adding a language is therefore purely a translation-file change.
 *
 * @returns Vocabulary resolved from i18n, one list at a time
 */
function getMeasurementVocabulary(): MeasurementVocabulary {
  const activeTerms = getCardOcrTerms(i18n.language);
  const personsTerms = activeTerms?.personsSuffix;
  const timeTerms = activeTerms?.timeSuffix;
  if (personsTerms?.length && timeTerms?.length) {
    return { personsTerms, timeTerms };
  }

  const fallbackTerms = getCardOcrTerms(DEFAULT_LANGUAGE);
  return {
    personsTerms: personsTerms?.length ? personsTerms : (fallbackTerms?.personsSuffix ?? []),
    timeTerms: timeTerms?.length ? timeTerms : (fallbackTerms?.timeSuffix ?? []),
  };
}

/**
 * Reads every serving count and cooking time printed on the card, pairing them into rows
 *
 * Lines are sorted top to bottom before parsing. Both recognizer layouts are
 * supported: one line per column ("2 pers." then "25 min") and whole rows
 * merged into a single line ("2 pers. 25 min").
 *
 * @param ocr - Text recognition result
 * @returns Sorted OCR lines, every measurement read, and the rows they pair into
 */
function readPersonsAndTimeFromOCR(ocr: TextRecognitionResult): {
  lines: string[];
  measurements: Measurement[];
  rows: PersonsTimeRow[];
} {
  const lines = ocr.blocks
    .flatMap(block => block.lines)
    .sort((a, b) => (a.frame?.top ?? 0) - (b.frame?.top ?? 0))
    .map(line => line.text);

  ocrLogger.debug('Persons and time OCR lines', { blockCount: ocr.blocks.length, lines });

  const measurements = extractMeasurements(lines, getMeasurementVocabulary());
  return { lines, measurements, rows: pairMeasurementsIntoRows(measurements) };
}

/**
 * Returns the values read, or logs and returns the default number when none were found
 *
 * @param values - Values of the scanned field
 * @param lines - OCR lines the values were read from, logged on failure
 * @returns Number, array of numbers, or the default number
 */
function numbersOrDefault(values: number[], lines: string[]): number | number[] {
  if (values.length > 0) {
    return singleNumberOrArray(values);
  }
  ocrLogger.error('Unable to convert OCR text to number', { elementsToConvert: lines });
  return defaultValueNumber;
}

/**
 * Transforms OCR result into serving counts
 *
 * Returns person-time rows when the card pairs them, otherwise only the
 * serving counts, so a persons-only scan never fills the time.
 *
 * @param ocr - Text recognition result
 * @returns Number, array of numbers, or array of person-time objects
 */
function transformOCRInPersons(
  ocr: TextRecognitionResult
): number | number[] | personAndTimeObject[] {
  const { lines, measurements, rows } = readPersonsAndTimeFromOCR(ocr);
  if (rows.length > 0) {
    return rows;
  }
  return numbersOrDefault(
    measurements.filter(m => m.kind === 'persons').map(m => m.value),
    lines
  );
}

/**
 * Transforms OCR result into cooking times
 *
 * Returns person-time rows when the card pairs them, otherwise only the
 * cooking times, so a time-only scan never fills the persons.
 *
 * @param ocr - Text recognition result
 * @returns Number, array of numbers, or array of person-time objects
 */
function transformOCRInTime(ocr: TextRecognitionResult): number | number[] | personAndTimeObject[] {
  const { lines, measurements, rows } = readPersonsAndTimeFromOCR(ocr);
  if (rows.length > 0) {
    return rows;
  }
  return numbersOrDefault(
    measurements.filter(m => m.kind === 'time').map(m => m.value),
    lines
  );
}

/**
 * Transforms OCR result into structured preparation steps
 *
 * Parses recipe preparation instructions from OCR text, handling various formats:
 * - Numbered steps with titles and descriptions
 * - Multi-block steps where numbers and content are separate
 * - Steps with titles in one block and descriptions in following blocks
 *
 * @param ocr - Text recognition result from ML Kit
 * @returns Array of preparation step elements sorted by step order
 */
function tranformOCRInPreparation(ocr: TextRecognitionResult): preparationStepElement[] {
  const steps: { step: preparationStepElement; order: number }[] = [];
  let pendingStepNumbers: number[] = [];
  let currentStep: preparationStepElement | null = null;

  const startStep = (order: number, step: preparationStepElement) => {
    pendingStepNumbers = pendingStepNumbers.filter(pending => pending !== order);
    steps.push({ step, order });
    return step;
  };

  for (const block of ocr.blocks) {
    const text = block.text.trim();
    if (!text) {
      continue;
    }

    const marker = extractStepMarker(text);
    const stepMarker =
      marker &&
      isPlausibleStepNumber(
        marker.stepNumber,
        steps.map(({ order }) => order),
        pendingStepNumbers
      )
        ? marker
        : null;

    if (!hasTextContent(text)) {
      if (stepMarker && !pendingStepNumbers.includes(stepMarker.stepNumber)) {
        pendingStepNumbers.push(stepMarker.stepNumber);
      }
    } else if (stepMarker) {
      currentStep = startStep(stepMarker.stepNumber, parseStepContent(stepMarker.content));
    } else if (pendingStepNumbers.length > 0 && looksLikeTitle(text)) {
      currentStep = startStep(Math.min(...pendingStepNumbers), {
        title: formatTitle(text),
        description: '',
      });
    } else if (currentStep) {
      const separator = currentStep.description ? '\n' : '';
      currentStep.description += separator + text;
    }
  }

  return steps.sort((a, b) => a.order - b.order).map(item => item.step);
}

const maxStepNumberDigits = 2;
const maxStepNumberGap = 2;
const stepNumberPunctuation = ['.', ')', ':'];

/**
 * Extracts the step number a text block starts with, and the content after it
 *
 * A leading number is a step number only when it is followed by a step marker:
 * end of block, ".", ")" or ":" (not a decimal or a clock time), or a
 * capitalized title word. Ranges ("12-14 min"), decimals ("1,5 l") and
 * numbers followed by a lowercase word ("30 ml d'eau", "3 gousses") are
 * quantities, whatever their unit.
 *
 * @param text - Text to extract step number from
 * @returns Step number and the text after its marker, or null if the block does not start a step
 */
function extractStepMarker(text: string): { stepNumber: number; content: string } | null {
  let digitCount = 0;
  while (digitCount <= maxStepNumberDigits && isDigit(text[digitCount])) {
    digitCount++;
  }
  if (digitCount === 0 || digitCount > maxStepNumberDigits) {
    return null;
  }

  const afterNumber = text.slice(digitCount);
  const marker = afterNumber.trimStart();
  const isFollowedBySpace = marker.length < afterNumber.length;
  const stepNumber = Number(text.slice(0, digitCount));

  if (marker.length === 0) {
    return { stepNumber, content: '' };
  }
  if (stepNumberPunctuation.includes(marker[0]!) && !isDigit(marker[1])) {
    return { stepNumber, content: marker.slice(1).trimStart() };
  }
  if (isFollowedBySpace && isUppercaseLetter(marker[0])) {
    return { stepNumber, content: marker };
  }
  return null;
}

/**
 * Checks if a step number fits the steps already found in the same scan
 *
 * Step numbers come in a short sequence, possibly out of order across columns,
 * so a new one must not repeat a known number and must stay close to the
 * highest one. A number waiting for a title can be claimed by a numbered block.
 * The first number of a scan is always accepted, so a scan covering only the
 * second half of a recipe still works.
 *
 * @param stepNumber - Candidate step number
 * @param usedStepNumbers - Step numbers of the steps already created
 * @param pendingStepNumbers - Standalone step numbers still waiting for a title
 * @returns True if the candidate can be a step number
 */
function isPlausibleStepNumber(
  stepNumber: number,
  usedStepNumbers: number[],
  pendingStepNumbers: number[]
): boolean {
  if (pendingStepNumbers.includes(stepNumber)) {
    return true;
  }
  const knownStepNumbers = [...usedStepNumbers, ...pendingStepNumbers];
  if (knownStepNumbers.length === 0) {
    return true;
  }
  if (knownStepNumbers.includes(stepNumber)) {
    return false;
  }
  return stepNumber <= Math.max(...knownStepNumbers) + maxStepNumberGap;
}

/**
 * Splits step content into a title (first line) and a description (other lines)
 *
 * @param content - Step text without its step number marker
 * @returns Object containing formatted title and description
 */
function parseStepContent(content: string): preparationStepElement {
  const [firstLine, ...remainingLines] = content.split('\n');
  return {
    title: formatTitle(firstLine!),
    description: formatDescription(remainingLines.join('\n')),
  };
}

/**
 * Formats a title by capitalizing only the first letter
 *
 * @param title - Raw title text
 * @returns Formatted title with proper capitalization
 */
function formatTitle(title: string): string {
  return convertToLowerCaseExceptFirstLetter(title.trim());
}

/**
 * Formats a description by normalizing the first letter to lowercase
 *
 * Preserves structure while ensuring consistent capitalization.
 * Handles accented characters and maintains non-word prefixes.
 *
 * @param description - Raw description text
 * @returns Formatted description with normalized first letter
 */
function formatDescription(description: string): string {
  return lowercaseFirstLetterAfterSymbols(description);
}

/**
 * Checks if text contains any alphabetic characters
 *
 * @param text - Text to check
 * @returns True if text contains letters
 */
function hasTextContent(text: string): boolean {
  return indexOfFirstAsciiLetter(text) !== -1;
}

/**
 * Checks if text looks like a preparation step title
 *
 * Titles are typically short phrases that:
 * - Don't start with bullets (•) or periods
 * - Don't contain line breaks
 * - Don't end with a period
 * - Don't contain numbers (measurements like "12-14 min")
 * - Start with a capital letter
 *
 * @param text - Text to check
 * @returns True if text appears to be a step title
 */
function looksLikeTitle(text: string): boolean {
  return (
    text.length < 50 &&
    text.length > 3 &&
    !text.startsWith('•') &&
    !text.startsWith('.') &&
    !text.includes('\n') &&
    !text.endsWith('.') &&
    ![...text].some(isDigit) &&
    isUppercaseLetter(text[0])
  );
}

type groupType = { person: string; quantity: string[] };

/** Person marker token with the serving count it reads as */
type PersonMarker = { marker: string; persons: number };

/** Result of separating markers from quantities in token stream */
type ParsedTokens = {
  markers: PersonMarker[];
  quantities: string[];
};

/** Information about marker ordering */
type MarkerOrderInfo = {
  sortedMarkers: string[];
  isOutOfOrder: boolean;
};

/**
 * Separates person markers from quantity values in a token stream
 *
 * Person markers (e.g., "2p", "3p") indicate serving sizes, while quantities
 * are the ingredient amounts. Tokens containing spaces are split into separate values.
 *
 * @param tokens - Array of string tokens from ingredient data
 * @returns Object containing separated markers and quantities arrays
 */
function separateMarkersAndQuantities(tokens: string[]): ParsedTokens {
  const markers: PersonMarker[] = [];
  const quantities: string[] = [];

  for (const token of tokens) {
    const persons = parsePersonMarker(token);
    if (persons !== undefined) {
      markers.push({ marker: token, persons });
    } else if (token.includes(' ')) {
      // Split space-separated values into individual quantities
      quantities.push(...token.split(' '));
    } else {
      quantities.push(token);
    }
  }

  return { markers, quantities };
}

/**
 * Analyzes the order of person markers and detects iOS out-of-order cases
 *
 * iOS OCR sometimes returns markers out of order (e.g., "5p", "3p", "2p", "4p" instead
 * of "2p", "3p", "4p", "5p"). This function detects this and provides sorted markers.
 *
 * @param markers - Person markers with their serving counts, in OCR order (e.g., "5p", "3p", "2p", "4p")
 * @returns Object with sorted markers and boolean indicating if reordering was needed
 */
function analyzeMarkerOrder(markers: PersonMarker[]): MarkerOrderInfo {
  const sortedMarkers = [...markers]
    .sort((a, b) => a.persons - b.persons)
    .map(({ marker }) => marker);

  const isOutOfOrder = markers.some(({ marker }, i) => marker !== sortedMarkers[i]);

  return { sortedMarkers, isOutOfOrder };
}

/**
 * Builds ingredient groups for iOS out-of-order markers case
 *
 * When iOS returns markers out of order (e.g., "5p", "3p", "2p", "4p"), the quantities
 * are still in their original positions. This function redistributes quantities to
 * match the sorted marker order by looking up each marker's original position.
 *
 * @param markers - Original markers in order they were found in OCR
 * @param sortedMarkers - Markers sorted by person count
 * @param allQuantities - All quantity values extracted from tokens
 * @param nIngredients - Expected number of quantities per group
 * @returns Array of grouped ingredient data with quantities redistributed
 */
function buildGroupsForOutOfOrderMarkers(
  markers: string[],
  sortedMarkers: string[],
  allQuantities: string[],
  nIngredients: number
): groupType[] {
  const groups: groupType[] = [];

  for (const sortedMarker of sortedMarkers) {
    const originalIndex = markers.indexOf(sortedMarker);
    const startIdx = originalIndex * nIngredients;
    const quantities = allQuantities.slice(startIdx, startIdx + nIngredients);

    while (quantities.length < nIngredients) {
      quantities.push('');
    }

    groups.push({ person: sortedMarker, quantity: quantities });
  }

  return groups;
}

/**
 * Builds ingredient groups using sequential accumulation (Android case)
 *
 * Processes tokens sequentially, accumulating quantities as they appear between
 * markers. This handles cases where quantity counts may vary due to space-split
 * tokens or OCR inconsistencies.
 *
 * @param tokens - Original token array from ingredient data
 * @param nIngredients - Expected number of quantities per group
 * @returns Array of grouped ingredient data
 */
function buildGroupsSequentially(tokens: string[], nIngredients: number): groupType[] {
  const groups: groupType[] = [];
  let group: groupType = { person: '', quantity: [] };

  for (const token of tokens) {
    if (parsePersonMarker(token) !== undefined) {
      if (group.person.length > 0) {
        while (group.quantity.length < nIngredients) {
          group.quantity.push('');
        }
        groups.push(group);
        group = { person: '', quantity: [] };
      }
      group.person = token;
    } else {
      if (token.includes(' ')) {
        group.quantity.push(...token.split(' '));
      }
      group.quantity.push(token);
    }
  }

  if (group.person.length > 0) {
    groups.push(group);
  }

  return groups;
}

/** Result of detecting block order in ingredient data */
type BlockOrderResult = {
  ingredientNames: string[];
  dataTokens: string[];
  isReversed: boolean;
};

/**
 * Tells whether a line carries one of the persons suffixes as its own word.
 *
 * The suffix must start the word it appears in, so an ingredient name that
 * merely embeds a suffix ("Fruit preserves" contains "serves") is not mistaken
 * for a person marker.
 */
function startsAPersonsSuffix(line: string, suffixes: string[]): boolean {
  return suffixes.some(suffix => {
    if (!suffix) return false;
    for (let at = line.indexOf(suffix); at !== -1; at = line.indexOf(suffix, at + 1)) {
      if (at === 0 || !isLetter(line[at - 1])) return true;
    }
    return false;
  });
}

/**
 * Preprocesses OCR lines for ingredient parsing
 *
 * Performs several cleaning operations:
 * - Removes box header lines (e.g., "Dans votre box", "In your box")
 * - Converts person suffixes (e.g., "pers.") to "p" for marker detection
 * - Filters empty lines
 *
 * @param ocr - Text recognition result from ML Kit
 * @returns Cleaned array of text lines
 */
function preprocessIngredientLines(ocr: TextRecognitionResult): string[] {
  const lines: string[] = [];
  const ocrLines = ocr.blocks.flatMap(block => block.lines);
  const cardTerms = getCardOcrTerms(i18n.language);

  const boxHeaders = cardTerms?.boxHeaders ?? [];
  const personsSuffixes = cardTerms?.personsSuffix ?? [];

  const firstLineText = ocrLines[0]?.text.toLowerCase();
  if (firstLineText && boxHeaders.some(header => firstLineText.includes(header.toLowerCase()))) {
    ocrLines.shift();
  }

  for (const line of ocrLines) {
    const trimmed = line.text.trim();
    if (!trimmed) continue;

    if (startsAPersonsSuffix(trimmed, personsSuffixes)) {
      lines[lines.length - 1] += 'p';
    } else {
      lines.push(trimmed);
    }
  }

  return lines;
}

/**
 * Detects block order and splits lines into ingredient names and data tokens
 *
 * iOS OCR sometimes returns blocks in reversed order (quantities/markers before
 * ingredient names). This function detects this by checking if the first person
 * marker appears early in the data, and if ingredient names appear after it.
 *
 * @param lines - Preprocessed OCR lines
 * @returns Object with ingredient names, data tokens, and whether order was reversed
 */
function detectBlockOrder(lines: string[]): BlockOrderResult | null {
  const headerBoundary = lines.findIndex(line => parsePersonMarker(line) !== undefined);

  if (headerBoundary === -1) {
    return null;
  }

  // Check if this is reversed order (quantities before names)
  // If first person marker appears early, check if ingredient names come after
  if (headerBoundary < INGREDIENT_PARSING.REVERSED_ORDER_THRESHOLD) {
    const firstIngredientNameIndex = lines.findIndex(line =>
      findParentheticals(line).some(group => group.length > 2)
    );

    if (firstIngredientNameIndex > headerBoundary) {
      return {
        ingredientNames: lines.slice(firstIngredientNameIndex),
        dataTokens: lines.slice(headerBoundary, firstIngredientNameIndex),
        isReversed: true,
      };
    }
  }

  return {
    ingredientNames: lines.slice(0, headerBoundary),
    dataTokens: lines.slice(headerBoundary),
    isReversed: false,
  };
}

/**
 * Transforms OCR results into structured ingredient objects
 *
 * Parses complex ingredient tables that include headers (ingredient names with units)
 * followed by data rows with person counts and quantities. Handles OCR inconsistencies
 * by detecting and correcting misplaced elements and merging multi-line ingredients.
 *
 * @param ocr - ML Kit text recognition result
 * @returns Array of structured ingredient objects with quantities per person count
 */
function tranformOCRInIngredients(ocr: TextRecognitionResult): ingredientObject[] {
  const lines = preprocessIngredientLines(ocr);

  ocrLogger.debug('Ingredient OCR raw blocks', {
    blockCount: ocr.blocks.length,
    blocks: ocr.blocks.map((b, i) => ({
      blockIndex: i,
      text: b.text,
      lines: b.lines.map(l => l.text),
    })),
  });
  ocrLogger.debug('Ingredient OCR preprocessed lines', { lines });

  const blockOrder = detectBlockOrder(lines);

  ocrLogger.debug('Ingredient OCR block order detection', {
    hasBlockOrder: !!blockOrder,
    isReversed: blockOrder?.isReversed,
    ingredientNames: blockOrder?.ingredientNames,
    dataTokens: blockOrder?.dataTokens,
  });

  if (!blockOrder) {
    ocrLogger.debug('Ingredient OCR: using parseIngredientsNoHeader fallback');
    return parseIngredientsNoHeader(lines);
  }

  const { ingredientNames, dataTokens } = blockOrder;

  const ingredientsOCR = parseIngredientLines(ingredientNames);
  const groups = getIngredientsGroups(dataTokens, ingredientsOCR.length);

  adjustForSuspiciousData(groups, ingredientsOCR);
  assignQuantitiesToIngredients(groups, ingredientsOCR);

  return ingredientsOCR;
}

/**
 * Parses ingredient name lines into structured ingredient objects.
 *
 * Each line may optionally contain a measurement unit in the first parenthetical
 * and notes in subsequent parentheticals.
 * Example: "Flour (g) (organic)" → name="Flour", unit="g", note="organic"
 *
 * @param lines - Array of ingredient text lines, one per ingredient
 * @returns Array of ingredient objects with parsed names, units, and optional notes
 */
function parseIngredientLines(lines: string[]): ingredientObject[] {
  return lines.map(line => {
    const parentheticals = findParentheticals(line);
    if (parentheticals.length === 0) {
      return {
        name: line.trim(),
        unit: '',
        quantityPerPersons: [],
      };
    }

    const unit = parentheticals[0]!.slice(1, -1).trim();
    const additionalParentheticals = parentheticals
      .slice(1)
      .map(p => p.slice(1, -1).trim())
      .filter(p => p.length > 0);
    const note =
      additionalParentheticals.length > 0 ? additionalParentheticals.join(', ') : undefined;

    let name = line;
    for (const p of parentheticals) {
      name = name.replace(p, '');
    }
    name = name.trim();

    return {
      name,
      unit,
      quantityPerPersons: [],
      ...(note && { note }),
    };
  });
}

/**
 * Groups ingredient tokens by person count and quantities
 *
 * Parses tokens from ingredient table data, grouping them by person markers (e.g., "2p")
 * and collecting associated quantity values. Handles iOS where markers may appear
 * out of order by detecting and redistributing quantities.
 *
 * @param tokens - Array of string tokens from ingredient data
 * @param nIngredients - Expected number of ingredients per group
 * @returns Array of grouped ingredient data
 */
function getIngredientsGroups(tokens: string[], nIngredients: number): groupType[] {
  const { markers: personMarkers, quantities: allQuantities } =
    separateMarkersAndQuantities(tokens);
  const { sortedMarkers, isOutOfOrder } = analyzeMarkerOrder(personMarkers);
  const markers = personMarkers.map(({ marker }) => marker);

  let groups: groupType[];

  if (isOutOfOrder) {
    groups = buildGroupsForOutOfOrderMarkers(markers, sortedMarkers, allQuantities, nIngredients);
  } else {
    groups = buildGroupsSequentially(tokens, nIngredients);
  }

  return groups;
}

/**
 * Checks if an ingredient quantity seems suspicious or incorrectly parsed
 *
 * Identifies potentially problematic ingredient data:
 * - Empty quantities
 * - Large numbers (>10) without units, which might indicate parsing errors
 *
 * @param quantity - Quantity string to check
 * @param unit - Unit string associated with the quantity
 * @returns True if the ingredient data seems suspicious
 */
function isIngredientSuspicious(quantity: string, unit: string): boolean {
  if (quantity.length === 0) {
    return true;
  }
  const digitsAndDots = [...quantity].filter(char => isDigit(char) || char === '.').join('');
  const num = parseFloat(digitsAndDots);
  return unit === '' && num > INGREDIENT_PARSING.SUSPICIOUS_QUANTITY_THRESHOLD;
}

/**
 * Finds the first suspicious ingredient in a group
 *
 * Scans through a group's quantities to find the first ingredient that appears
 * to have suspicious or incorrectly parsed data.
 *
 * @param group - Group containing person count and quantities
 * @param ingredients - Array of ingredient objects with units
 * @returns Index of first suspicious ingredient, or -1 if none found
 */
function isSuspiciousGroup(group: groupType, ingredients: ingredientObject[]): number {
  for (let i = 0; i < ingredients.length; i++) {
    const quantityStr = group.quantity[i] || '';
    if (isIngredientSuspicious(quantityStr, ingredients[i]!.unit)) {
      return i;
    }
  }
  return -1;
}

/**
 * Checks if ingredients can be merged at the suspicious index
 *
 * Verifies that merging won't create additional suspicious entries
 * by checking if subsequent ingredients are valid.
 *
 * @param indexFirstSuspicious - Index of first suspicious ingredient
 * @param firstGroup - First group to check quantities against
 * @param ingredients - Array of ingredient objects
 * @returns True if merge is safe
 */
function canMergeIngredients(
  indexFirstSuspicious: number,
  firstGroup: groupType,
  ingredients: ingredientObject[]
): boolean {
  if (indexFirstSuspicious === firstGroup.quantity.length) {
    return false;
  }

  for (
    let i = indexFirstSuspicious + 1;
    i < firstGroup.quantity.length && i < ingredients.length;
    i++
  ) {
    if (isIngredientSuspicious(firstGroup.quantity[i]!, ingredients[i]!.unit)) {
      return false;
    }
  }

  return true;
}

/**
 * Merges two adjacent ingredients by combining their names and units
 *
 * Used to fix OCR errors where a single ingredient was split across
 * multiple lines.
 *
 * @param ingredients - Array of ingredients to modify (mutated in place)
 * @param index - Index of first ingredient to merge
 * @returns True if merge was successful
 */
function mergeAdjacentIngredients(ingredients: ingredientObject[], index: number): boolean {
  const current = ingredients[index];
  const next = ingredients[index + 1];

  if (!current || !next) {
    return false;
  }

  current.name += ' ' + next.name;
  current.unit += next.unit;
  ingredients.splice(index + 1, 1);

  return true;
}

/**
 * Adjusts groups and ingredients for suspicious data patterns
 *
 * When OCR incorrectly splits ingredients across lines, this function:
 * 1. Detects suspicious quantity patterns in the first group
 * 2. Merges adjacent ingredients to fix the split
 * 3. Removes remaining suspicious groups
 *
 * @param groups - Array of groups (mutated in place - suspicious ones removed)
 * @param ingredients - Array of ingredients (mutated in place - merges applied)
 */
function adjustForSuspiciousData(groups: groupType[], ingredients: ingredientObject[]): void {
  if (groups.length === 0) {
    return;
  }

  const firstGroup = groups[0]!;
  let indexFirstSuspicious = isSuspiciousGroup(firstGroup, ingredients);

  while (indexFirstSuspicious > -1) {
    if (canMergeIngredients(indexFirstSuspicious, firstGroup, ingredients)) {
      if (!mergeAdjacentIngredients(ingredients, indexFirstSuspicious)) {
        break;
      }
    } else {
      ocrLogger.warn('Cannot merge ingredients - breaking loop', {
        ingredient1: ingredients[indexFirstSuspicious]?.name || 'unknown',
        ingredient2: ingredients[indexFirstSuspicious + 1]?.name || 'unknown',
      });
      break;
    }
    indexFirstSuspicious = isSuspiciousGroup(firstGroup, ingredients);
  }

  // Remove remaining suspicious groups (after index 0)
  let groupIndex = 1;
  while (groupIndex < groups.length) {
    if (isSuspiciousGroup(groups[groupIndex]!, ingredients) === -1) {
      groupIndex++;
    } else {
      groups.splice(groupIndex, 1);
    }
  }
}

/**
 * Assigns quantity values from groups to ingredient objects
 *
 * Maps each group's quantities to the corresponding ingredients,
 * creating the quantityPerPersons array for each ingredient.
 *
 * @param groups - Array of groups with person markers and quantities
 * @param ingredients - Array of ingredients to populate (mutated in place)
 */
function assignQuantitiesToIngredients(groups: groupType[], ingredients: ingredientObject[]): void {
  groups.forEach(g => {
    const persons = parsePersonMarker(g.person) ?? NaN;

    for (let i = 0; i < ingredients.length; i++) {
      ingredients[i]!.quantityPerPersons.push({
        persons,
        quantity: g.quantity[i] ?? '',
      });
    }
  });
}

/**
 * Converts string to lowercase except for the first letter
 *
 * Finds the first alphabetic character and capitalizes it while converting
 * the rest of the string to lowercase.
 *
 * @param str - String to convert
 * @returns String with first letter capitalized and rest lowercase
 */
function convertToLowerCaseExceptFirstLetter(str: string) {
  const firstLetterIndex = indexOfFirstAsciiLetter(str);
  return str.charAt(firstLetterIndex).toUpperCase() + str.slice(firstLetterIndex + 1).toLowerCase();
}

/**
 * Extracts and processes a specific recipe field from an image
 *
 * High-level function that combines OCR text recognition with field-specific processing
 * and validation. Handles automatic quantity scaling, state merging, and error reporting.
 *
 * @param uri - URI path to the image to process
 * @param field - Specific recipe field to extract
 * @param currentState - Current recipe state for merging and scaling
 * @param onWarn - Optional warning handler for processing issues
 * @returns Promise resolving to partial recipe object with extracted field
 *
 * @example
 * ```typescript
 * const currentState = {
 *   recipePreparation: [],
 *   recipePersons: 4,
 *   recipeTags: [],
 *   recipeIngredients: []
 * };
 *
 * const result = await extractFieldFromImage(
 *   imageUri,
 *   recipeColumnsNames.ingredients,
 *   currentState,
 *   (warning) => console.warn(warning)
 * );
 *
 * if (result.recipeIngredients) {
 *   // Ingredients extracted and scaled to current serving size
 *   console.log(`Extracted ${result.recipeIngredients.length} ingredients`);
 * }
 * ```
 */
export async function extractFieldFromImage(
  uri: string,
  field: OcrModalTarget,
  currentState: {
    recipePreparation: preparationStepElement[];
    recipePersons: number;
    recipeTags: tagTableElement[];
    recipeIngredients: FormIngredientElement[];
  },
  onWarn: WarningHandler = msg => ocrLogger.warn('OCR extraction warning', { message: msg })
): Promise<ExtractedFieldData> {
  if (field === 'ingredientNames') {
    const names = await recognizeIngredientNames(uri);
    return { ingredientNames: names };
  }

  if (field === 'ingredientQuantities') {
    const quantities = await recognizeIngredientQuantities(uri);
    return { ingredientQuantities: quantities };
  }

  if (field === recipeColumnsNames.image) {
    return { recipeImage: uri };
  }

  const ocrResult = await recognizeText(uri, field);
  const warn = (msg: string) =>
    onWarn(msg + ` {uri: ${uri},field: ${field},ocrResult: ${ocrResult} }`);
  // TODO to implement OCR for tags ?
  switch (field) {
    case recipeColumnsNames.title:
      if (isString(ocrResult)) {
        return { recipeTitle: ocrResult as string };
      } else {
        warn('Expected string for title');
        return {};
      }
    case recipeColumnsNames.description:
      if (isString(ocrResult)) {
        return { recipeDescription: ocrResult as string };
      } else {
        warn('Expected string for description');
        return {};
      }
    case recipeColumnsNames.preparation:
      if (Array.isArray(ocrResult) && ocrResult.length > 0) {
        return {
          recipePreparation: [
            ...currentState.recipePreparation,
            ...(ocrResult as preparationStepElement[]),
          ],
        };
      } else {
        warn('Expected non empty array of preparation steps for preparation');
        return {};
      }
    case recipeColumnsNames.persons:
    case recipeColumnsNames.time: {
      const isPersons = field === recipeColumnsNames.persons;
      let value: number | undefined;
      if (typeof ocrResult === 'number') {
        value = ocrResult;
      } else if (Array.isArray(ocrResult) && ocrResult.length > 0) {
        if (isArrayOfNumber(ocrResult)) {
          value = ocrResult[0] as number;
        } else if (isArrayOfType(ocrResult, keysPersonsAndTimeObject)) {
          const row = ocrResult[0] as personAndTimeObject;
          value = isPersons ? row.person : row.time;
        }
      }
      if (value === undefined || value === defaultValueNumber) {
        warn('Could not parse persons/time field');
        return {};
      }
      return isPersons ? { recipePersons: value } : { recipeTime: value };
    }
    case recipeColumnsNames.ingredients:
      if (
        Array.isArray(ocrResult) &&
        ocrResult.length > 0 &&
        isArrayOfType(ocrResult, keysIngredientObject)
      ) {
        let idQuantityToSearch: number;
        let ocrPersonsCount: number;
        let targetPersonsCount = currentState.recipePersons;

        if (currentState.recipePersons > 0) {
          const foundPersonIndex = (ocrResult[0] as ingredientObject).quantityPerPersons.findIndex(
            p => Number(p.persons) === currentState.recipePersons
          );
          if (foundPersonIndex !== -1) {
            idQuantityToSearch = foundPersonIndex;
            ocrPersonsCount = currentState.recipePersons;
          } else {
            idQuantityToSearch = 0;
            ocrPersonsCount = (ocrResult[idQuantityToSearch] as ingredientObject)
              .quantityPerPersons[idQuantityToSearch]!.persons;
            warn(
              `Couldn't find exact match for persons (${currentState.recipePersons}) in ingredient. Using ${ocrPersonsCount} and scaling to ${targetPersonsCount}.`
            );
          }
        } else {
          idQuantityToSearch = 0;
          ocrPersonsCount = (ocrResult[idQuantityToSearch] as ingredientObject).quantityPerPersons[
            idQuantityToSearch
          ]!.persons;
          targetPersonsCount = ocrPersonsCount;
          warn(
            `Couldn't find exact match for persons in ingredient. Using first available : ${ocrPersonsCount}.`
          );
        }

        return {
          recipeIngredients: [
            ...currentState.recipeIngredients,
            ...(ocrResult as ingredientObject[]).map(ingredient => {
              return {
                name: ingredient.name,
                unit: ingredient.unit,
                quantity: scaleQuantityForPersons(
                  ingredient.quantityPerPersons[idQuantityToSearch]!.quantity,
                  ocrPersonsCount,
                  targetPersonsCount
                ),
                ...(ingredient.note && { note: ingredient.note }),
              };
            }),
          ],
        };
      }
      warn('Expected non empty array of ingredient objects');
      return {};
    case recipeColumnsNames.tags:
      if (
        Array.isArray(ocrResult) &&
        ocrResult.length > 0 &&
        isArrayOfType<tagTableElement>(ocrResult, keysTagObject)
      ) {
        return {
          recipeTags: [...currentState.recipeTags, ...(ocrResult as tagTableElement[])],
        };
      } else {
        warn('Expected non empty array of strings for tags');
        return {};
      }
    case recipeColumnsNames.nutrition:
      if (ocrResult && typeof ocrResult === 'object' && !Array.isArray(ocrResult)) {
        return {
          recipeNutrition: ocrResult as nutritionObject,
        };
      } else {
        warn('Expected nutrition object for nutrition field');
        return {};
      }
    default:
      ocrLogger.error('Unrecognized field in extractFieldFromImage', { field });
      return {};
  }
}

/**
 * Parses ingredients from OCR text when no clear header structure is detected
 *
 * Fallback parsing method that assumes ingredients are organized in two sections:
 * the first half contains ingredient names, the second half contains quantities with units.
 * This handles cases where ingredient tables don't have clear headers or person markers.
 *
 * On iOS, ML Kit may return quantity blocks before name blocks (opposite of Android).
 * This is detected by checking if the first "name" line starts with a digit, in which
 * case the two halves are swapped before pairing.
 *
 * @param lines - Array of text lines from ingredient OCR
 * @returns Array of ingredient objects with names, quantities, and units
 *
 * @example
 * ```typescript
 * // Input lines: ["Flour", "Sugar", "Salt", "2 cups", "1 tsp", "1 pinch"]
 * // Returns: [
 * //   { name: "Flour", unit: "cups", quantityPerPersons: [{ persons: -1, quantity: "2" }] },
 * //   { name: "Sugar", unit: "tsp", quantityPerPersons: [{ persons: -1, quantity: "1" }] }
 * // ]
 * ```
 */
export function parseIngredientsNoHeader(lines: string[]): ingredientObject[] {
  if (!lines.length) {
    return [];
  }

  const mid = Math.floor(lines.length / 2);

  let nameLines = lines.slice(0, mid);
  let quantityLines = lines.slice(mid);

  if (nameLines.length > 0 && isDigit(nameLines[0]![0])) {
    [nameLines, quantityLines] = [quantityLines, nameLines];
  }

  const result: ingredientObject[] = [];

  for (let i = 0; i < Math.min(nameLines.length, quantityLines.length); i++) {
    const [quantity, unit] = quantityLines[i]!.split(' ');
    const quantityPerPersons: ingredientQuantityPerPersons[] = [
      {
        persons: -1,
        quantity: quantity ?? '',
      },
    ];

    result.push({
      name: nameLines[i]!,
      unit: unit ?? '',
      quantityPerPersons: quantityPerPersons,
    });
  }

  return result;
}

/**
 * Recognizes ingredient names and units from an image.
 *
 * Runs ML Kit text recognition on the provided image and extracts ingredient
 * names with their units using the existing header-parsing pipeline.
 * Returns an empty array when the image yields no text blocks.
 *
 * @param imageUri - URI of the image to process
 * @returns Promise resolving to an array of `{ name, unit }` objects
 */
export async function recognizeIngredientNames(
  imageUri: string
): Promise<{ name: string; unit: string }[]> {
  try {
    const ocr = await readImageText(imageUri);
    ocrLogger.debug('Ingredient names OCR blocks', {
      blockCount: ocr.blocks.length,
      blocks: ocr.blocks.map((b, i) => ({
        index: i,
        top: b.frame?.top,
        lines: b.lines.map(l => l.text),
      })),
    });
    if (ocr.blocks.length === 0) {
      return [];
    }
    const lines = preprocessIngredientLines(ocr);
    const parsed = parseIngredientLines(lines).map(({ name, unit }) => ({ name, unit }));
    ocrLogger.debug('Ingredient names parsed', {
      count: parsed.length,
      names: parsed.map(r => r.name),
    });
    return parsed;
  } catch (error) {
    ocrLogger.error('recognizeIngredientNames failed', { error });
    return [];
  }
}

/**
 * Recognizes ingredient quantities from an image.
 *
 * Runs ML Kit text recognition on the provided image and extracts each
 * non-empty text line as a raw quantity string (e.g. "200", "1.5", "100 g").
 * Returns an empty array when the image yields no text blocks or on error.
 *
 * @param imageUri - URI of the image to process
 * @returns Promise resolving to an array of quantity strings, one per non-empty line
 */
export async function recognizeIngredientQuantities(imageUri: string): Promise<string[]> {
  try {
    const ocr = await readImageText(imageUri);
    ocrLogger.debug('Ingredient quantities OCR blocks', {
      blockCount: ocr.blocks.length,
      blocks: ocr.blocks.map((b, i) => ({
        index: i,
        top: b.frame?.top,
        lines: b.lines.map(l => ({ text: l.text, top: l.frame?.top })),
      })),
    });
    const result = ocr.blocks
      .flatMap(block => block.lines)
      .sort((a, b) => (a.frame?.top ?? 0) - (b.frame?.top ?? 0))
      .map(line => line.text.trim())
      .filter(text => text.length > 0);
    ocrLogger.debug('Ingredient quantities parsed', { count: result.length, quantities: result });
    return result;
  } catch (error) {
    ocrLogger.error('recognizeIngredientQuantities failed', { error });
    return [];
  }
}

function replaceLeadingIReadAsOne(text: string): string {
  return text.startsWith('I') && isDigit(text[1]) ? `1${text.slice(1)}` : text;
}

/**
 * Parses and validates nutrition values from OCR text
 *
 * Cleans OCR text and extracts numeric nutrition values with validation:
 * - Removes parentheses and normalizes whitespace
 * - Corrects common OCR errors (like 'I' instead of '1')
 * - Validates numeric ranges and format
 * - Rounds to 2 decimal places
 *
 * @param ocrText - Raw OCR text containing nutrition value
 * @returns Parsed nutrition value or undefined if invalid
 */
function parseNutritionValue(ocrText: string): number | undefined {
  const MAX_NUTRITION_VALUE = 10000;
  const DECIMAL_PRECISION = 100;

  let cleanedText = ocrText.trim();
  cleanedText = findParentheticals(cleanedText).reduce(
    (remaining, group) => remaining.replace(group, ''),
    cleanedText
  );
  cleanedText = cleanedText
    .split('')
    .map(char => (char.trim() === '' ? ' ' : char))
    .join('')
    .split(' ')
    .filter(Boolean)
    .join(' ');
  cleanedText = replaceLeadingIReadAsOne(cleanedText);

  const chars = cleanedText.split('');
  const hasLettersBetweenDigits = chars.some(
    (char, index) =>
      isDigit(char) && isAsciiLetter(chars[index + 1]) && chars.slice(index + 2).some(isDigit)
  );
  if (isAsciiLetter(chars[0]) || hasLettersBetweenDigits) {
    return undefined;
  }

  let numericPart = cleanedText;
  if (isAsciiLetter(chars[chars.length - 1])) {
    const lastNonLetterIndex = chars.findLastIndex(char => !isAsciiLetter(char));
    numericPart = cleanedText.slice(0, lastNonLetterIndex + 1).trim();
  } else if (cleanedText.length > 1) {
    numericPart = cleanedText.substring(0, cleanedText.length - 1);
  } else {
    return undefined;
  }

  const normalizedDecimal = numericPart.replace(',', '.');

  if (![...normalizedDecimal].every(char => isDigit(char) || char === '.' || char === ' ')) {
    return undefined;
  }

  const parsedNumber = parseFloat(normalizedDecimal);
  if (isNaN(parsedNumber) || parsedNumber < 0 || parsedNumber > MAX_NUTRITION_VALUE) {
    return undefined;
  }

  return Math.round(parsedNumber * DECIMAL_PRECISION) / DECIMAL_PRECISION;
}

/** OCR terms for recipe card parsing from i18n */
type CardOcrTerms = {
  boxHeaders: string[];
  personsSuffix: string[];
  timeSuffix: string[];
};

/**
 * Retrieves recipe card OCR terms for the specified language from i18n
 *
 * @param language - Language code to get card terms for
 * @returns Card OCR terms object or undefined if not found/error
 */
function getCardOcrTerms(language: string): CardOcrTerms | undefined {
  try {
    const result = i18n.getResource(language, 'translation', 'recipe.cardOcr');
    if (result && typeof result === 'object') {
      return result as CardOcrTerms;
    }
  } catch (error) {
    ocrLogger.error('i18n card OCR terms failed', { error });
    return undefined;
  }
  return undefined;
}

/**
 * Retrieves nutrition terms for the specified language from i18n
 *
 * @param language - Language code to get nutrition terms for
 * @returns Nutrition terms object or undefined if not found/error
 */
function getNutritionTermsForLanguage(language: string) {
  try {
    const result = i18n.getResource(language, 'translation', 'recipe.nutrition.ocr');
    if (result && typeof result === 'object') {
      return result;
    }
  } catch (error) {
    ocrLogger.error('i18n nutrition terms failed', { error });
    return undefined;
  }
}

/**
 * Normalizes common OCR errors in text
 *
 * Fixes common OCR misrecognitions:
 * - Capital O read as 0 in numbers (e.g., "10Og" -> "100g")
 * - Capital O surrounded by digits
 *
 * @param text - Raw OCR text to normalize
 * @returns Normalized text with OCR errors corrected
 */
function normalizeOcrErrors(text: string): string {
  const afterDigits = [...text].map((char, index, chars) =>
    char === 'O' && isDigit(chars[index - 1]) ? '0' : char
  );
  return afterDigits
    .map((char, index, chars) => (char === 'O' && isDigit(chars[index + 1]) ? '0' : char))
    .join('');
}

/**
 * Finds and merges "per 100g" indicator lines in nutrition text
 *
 * Searches for nutrition table headers indicating "per 100g" values using fuzzy matching.
 * Merges consecutive lines that together form a complete "per 100g" term.
 *
 * @param lines - Array of text lines from nutrition table
 * @param nutritionTerms - Localized nutrition terminology
 * @returns Index of the merged "per 100g" line, or -1 if not found
 */
function findAndMergePer100gLines(lines: string[], nutritionTerms: NutritionTerms): number {
  const per100gTerms = nutritionTerms[per100gKey];
  const per100gIndex = buildPhraseIndex(per100gTerms, OCR_FUZZY_THRESHOLD);

  for (let i = 0; i < lines.length; i++) {
    const normalizedLine = normalizeOcrErrors(lines[i]!.toLowerCase());
    if (fuzzyHasMatch(per100gIndex, normalizedLine)) {
      let endIndex = i;

      while (endIndex + 1 < lines.length) {
        const currentMerged = lines.slice(i, endIndex + 2).join(' ');
        const normalizedMerged = normalizeOcrErrors(currentMerged.toLowerCase());
        if (fuzzyHasMatch(per100gIndex, normalizedMerged)) {
          endIndex++;
        } else {
          break;
        }
      }

      if (endIndex > i) {
        const mergedLine = lines.slice(i, endIndex + 1).join(' ');
        lines.splice(i, endIndex - i + 1, mergedLine);
      }

      return i;
    }
  }

  return -1;
}

/**
 * Creates MiniSearch indices for nutrition term matching
 *
 * Builds a fuzzy search index for each nutrition term type, excluding
 * special keys like "per100g" and "perPortion".
 *
 * @param nutritionTerms - Localized nutrition terminology
 * @returns Record of search indices keyed by nutrition term type
 */
function createNutritionTermIndices(
  nutritionTerms: NutritionTerms
): Record<OcrKeys, TermSearchIndex> {
  const indices = {} as Record<OcrKeys, TermSearchIndex>;

  for (const [termKey, termValue] of Object.entries(nutritionTerms)) {
    if (termKey !== per100gKey && termKey !== perPortionKey) {
      indices[termKey as OcrKeys] = buildPhraseIndex(termValue, OCR_FUZZY_THRESHOLD);
    }
  }

  return indices;
}

/**
 * Checks if a line matches any known nutrition term
 */
function isNutritionLabel(
  line: string,
  nutritionTermIndices: Record<OcrKeys, TermSearchIndex>
): boolean {
  for (const [key, index] of Object.entries(nutritionTermIndices)) {
    if (key !== per100gKey && key !== perPortionKey && fuzzyHasMatch(index, line.toLowerCase())) {
      return true;
    }
  }
  return false;
}

/**
 * Filters lines to extract nutrition labels from OCR text
 *
 * Searches through lines to find lines that match known nutrition terms.
 * Handles both Android (labels before per100g) and iOS (labels after per100g) block orders.
 *
 * @param lines - Array of text lines from nutrition table
 * @param per100gIndex - Index of the "per 100g" indicator line
 * @param nutritionTermIndices - Search indices for nutrition term matching
 * @returns Array of filtered nutrition label lines
 */
function filterNutritionLabels(
  lines: string[],
  per100gIndex: number,
  nutritionTermIndices: Record<OcrKeys, TermSearchIndex>
): string[] {
  // First try: search before per100g (Android case)
  const linesBeforePer100g = lines.slice(0, per100gIndex + 1);
  let filteredLines = linesBeforePer100g.filter(item =>
    isNutritionLabel(item, nutritionTermIndices)
  );

  // If no labels found before per100g, search after it (iOS case)
  if (filteredLines.length === 0) {
    const linesAfterPer100g = lines.slice(per100gIndex + 1);
    filteredLines = linesAfterPer100g.filter(item => isNutritionLabel(item, nutritionTermIndices));
  }

  return duplicateEnergyLabelIfNeeded(filteredLines, nutritionTermIndices);
}

/**
 * Extracts nutrition values from lines following the "per 100g" indicator
 *
 * Gets the value lines that correspond to nutrition labels, stopping at
 * "per portion" indicator if found (indicating two-column format).
 * Filters out nutrition labels to handle iOS case where labels come after per100g.
 *
 * @param lines - Array of text lines from nutrition table
 * @param per100gIndex - Index of the "per 100g" indicator line
 * @param nutritionTerms - Localized nutrition terminology
 * @param nutritionTermIndices - Search indices for nutrition term matching
 * @returns Array of nutrition value lines
 */
function extractNutritionValues(
  lines: string[],
  per100gIndex: number,
  nutritionTerms: NutritionTerms,
  nutritionTermIndices: Record<OcrKeys, TermSearchIndex>
): string[] {
  const linesAfterPer100g = lines.slice(per100gIndex + 1);

  const perPortionTerms = nutritionTerms['perPortion'];
  const perPortionIdx = buildPhraseIndex(perPortionTerms, OCR_FUZZY_THRESHOLD);

  const perPortionIndex = linesAfterPer100g.findIndex(line => {
    return fuzzyHasMatch(perPortionIdx, line.toLowerCase());
  });

  let valueCandidates: string[];
  if (perPortionIndex !== -1) {
    valueCandidates = linesAfterPer100g.slice(0, perPortionIndex);
  } else {
    valueCandidates = linesAfterPer100g;
  }

  // Filter out lines that are nutrition labels (for iOS case where labels come after per100g)
  return valueCandidates.filter(line => !isNutritionLabel(line, nutritionTermIndices));
}

/**
 * Duplicates energy label if only one is found to handle both kcal and kJ values
 *
 * Nutrition tables often show energy in both kcal and kJ but may only have one
 * "Energy" label. This function duplicates the energy label when needed.
 *
 * @param nutritionLabels - Array of nutrition label strings
 * @param nutritionTermIndices - Search indices for nutrition term matching
 * @returns Array with energy label duplicated if necessary
 */
function duplicateEnergyLabelIfNeeded(
  nutritionLabels: string[],
  nutritionTermIndices: Record<OcrKeys, TermSearchIndex>
): string[] {
  const labelsWithPossibleDuplicate = [...nutritionLabels];
  const kcalIndex = nutritionTermIndices['energyKcal'];
  const kjIndex = nutritionTermIndices['energyKj'];

  let energyLabelCount = 0;
  let firstEnergyIndex = -1;

  for (let i = 0; i < labelsWithPossibleDuplicate.length; i++) {
    const lower = labelsWithPossibleDuplicate[i]!.toLowerCase();
    if (fuzzyHasMatch(kcalIndex, lower) || fuzzyHasMatch(kjIndex, lower)) {
      energyLabelCount++;
      firstEnergyIndex = i;
    }
  }

  if (energyLabelCount === 1) {
    const duplicatedEnergyLabel = labelsWithPossibleDuplicate[firstEnergyIndex]!;
    labelsWithPossibleDuplicate.splice(firstEnergyIndex + 1, 0, duplicatedEnergyLabel);
  }

  return labelsWithPossibleDuplicate;
}

/**
 * Parses nutrition labels and values into a structured nutrition object
 *
 * Matches labels to known nutrition terms and parses corresponding values.
 * Handles special logic for energy values (kcal vs kJ) by using value magnitude
 * to distinguish between them.
 *
 * @param nutritionLabels - Array of nutrition label strings
 * @param nutritionValues - Array of nutrition value strings
 * @param nutritionTermIndices - Search indices for nutrition term matching
 * @returns Structured nutrition object with parsed values
 */
function parseNutritionLabelsAndValues(
  nutritionLabels: string[],
  nutritionValues: string[],
  nutritionTermIndices: Record<OcrKeys, TermSearchIndex>
): nutritionObject {
  const parsedNutritionObject: nutritionObject = {};

  const energyCalKey: OcrKeys = 'energyKcal';
  const energyJoulKey: OcrKeys = 'energyKj';

  for (let i = 0; i < nutritionLabels.length; i++) {
    const label = nutritionLabels[i]!.toLowerCase();
    const value = nutritionValues[i]?.toLowerCase() || '';

    let labelKey: OcrKeys | undefined;
    for (const [key, index] of Object.entries(nutritionTermIndices)) {
      if (fuzzyHasMatch(index, label)) {
        labelKey = key as OcrKeys;
        break;
      }
    }

    if (!labelKey) {
      ocrLogger.info(`Label ${label} not found in nutrition terms`);
      continue;
    }

    const valueParsed = parseNutritionValue(value);
    if (!valueParsed) {
      ocrLogger.info(`Value ${value} could not be converted to number`);
      continue;
    }

    if (labelKey !== energyCalKey && labelKey !== energyJoulKey) {
      parsedNutritionObject[labelKey as keyof nutritionObject] = valueParsed;
    } else {
      if (parsedNutritionObject[energyCalKey]) {
        if (valueParsed < parsedNutritionObject[energyCalKey]) {
          parsedNutritionObject[energyJoulKey] = parsedNutritionObject[energyCalKey];
          parsedNutritionObject[energyCalKey] = valueParsed;
        } else {
          parsedNutritionObject[energyJoulKey] = valueParsed;
        }
      } else if (parsedNutritionObject[energyJoulKey]) {
        if (valueParsed > parsedNutritionObject[energyJoulKey]) {
          parsedNutritionObject[energyCalKey] = parsedNutritionObject[energyJoulKey];
          parsedNutritionObject[energyJoulKey] = valueParsed;
        } else {
          parsedNutritionObject[energyCalKey] = valueParsed;
        }
      } else {
        parsedNutritionObject[valueParsed < 1000 ? energyCalKey : energyJoulKey] = valueParsed;
      }
    }
  }

  return parsedNutritionObject;
}

/**
 * Transforms OCR result into a structured nutrition object
 *
 * Main function for processing nutrition table OCR results. Extracts nutrition
 * labels and values from structured nutrition tables, handling various formats
 * and language-specific terms.
 *
 * @param ocr - Text recognition result from ML Kit
 * @returns Structured nutrition object with parsed nutrition data
 */
function transformOCRInNutrition(ocr: TextRecognitionResult): nutritionObject {
  const originalLines = convertBlockOnArrayOfString(ocr.blocks);

  const nutritionTerms = getNutritionTermsForLanguage(i18n.language);
  if (!nutritionTerms) {
    return {};
  }

  const nutritionSearches = createNutritionTermIndices(nutritionTerms as NutritionTerms);
  const per100gIndex = findAndMergePer100gLines(originalLines, nutritionTerms as NutritionTerms);

  if (per100gIndex === -1) {
    return {};
  }

  const extractedLabels = filterNutritionLabels(originalLines, per100gIndex, nutritionSearches);
  const extractedValues = extractNutritionValues(
    originalLines,
    per100gIndex,
    nutritionTerms as NutritionTerms,
    nutritionSearches
  );

  if (extractedValues.length < extractedLabels.length) {
    return {};
  }
  const matchingValues = extractedValues.slice(0, extractedLabels.length);

  return parseNutritionLabelsAndValues(extractedLabels, matchingValues, nutritionSearches);
}
