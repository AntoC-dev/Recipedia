/**
 * TextParsing - Recipe text parsing vocabulary
 *
 * This module is the app's shared vocabulary for parsing and encoding recipe
 * text content: the separators used to encode ingredient/note data into flat
 * strings, and the character-level helpers used to pull quantities, units, and
 * words back out of free-form recipe text (OCR output, pasted ingredient
 * lines, imported recipe data, etc.).
 *
 * @example
 * ```typescript
 * import { isDigit, textSeparator } from '@utils/TextParsing';
 *
 * const startsWithQuantity = isDigit(ingredientText[0]);
 * const [name, quantity] = encoded.split(textSeparator);
 * ```
 */

/** Text separator for parsing recipe text content */
export const textSeparator = '--';

/** Unity separator for combining text elements */
export const unitySeparator = '@@';

/** Encoding separator for text processing */
export const EncodingSeparator = '__';

/** Note separator for ingredient usage context in encoded recipes */
export const noteSeparator = '%%';

/**
 * Checks if a character is an ASCII digit
 *
 * @param char - Character to check, undefined past the end of a string
 * @returns True for "0" to "9"
 */
export function isDigit(char: string | undefined): boolean {
  return char !== undefined && char >= '0' && char <= '9';
}

/**
 * Checks if a character is an unaccented ASCII letter
 *
 * @param char - Character to check, undefined past the end of a string
 * @returns True for "a" to "z" and "A" to "Z"
 */
export function isAsciiLetter(char: string | undefined): boolean {
  return char !== undefined && ((char >= 'a' && char <= 'z') || (char >= 'A' && char <= 'Z'));
}

/**
 * Finds the first unaccented ASCII letter of a text
 *
 * @param text - Text to search
 * @returns Index of that letter, or -1 when the text has none
 */
export function indexOfFirstAsciiLetter(text: string): number {
  for (let at = 0; at < text.length; at++) {
    if (isAsciiLetter(text[at])) return at;
  }
  return -1;
}

/**
 * Checks if a character is a letter of any alphabet with upper and lower case forms
 *
 * Accented and non-Latin cased letters ("é", "ß", "Ω") count; digits,
 * punctuation and whitespace do not.
 *
 * @param char - Character to check, undefined past the end of a string
 * @returns True when the character has distinct upper and lower case forms
 */
export function isLetter(char: string | undefined): boolean {
  return char !== undefined && char.toLowerCase() !== char.toUpperCase();
}

/**
 * Returns every parenthesized group of a text, parentheses included
 *
 * A group runs from an opening parenthesis to the next closing one, so nested
 * opening parentheses belong to the group they appear in.
 *
 * @param text - Text to search, e.g. "Flour (g) (organic)"
 * @returns The groups in reading order, e.g. ["(g)", "(organic)"]
 */
export function findParentheticals(text: string): string[] {
  const groups: string[] = [];
  let open = text.indexOf('(');
  while (open !== -1) {
    const close = text.indexOf(')', open + 1);
    if (close === -1) break;
    groups.push(text.slice(open, close + 1));
    open = text.indexOf('(', close + 1);
  }
  return groups;
}

/**
 * Checks if a character is an uppercase letter, accented and non-Latin ones included
 *
 * @param char - Character to check, undefined past the end of a string
 * @returns True when the character changes once lowercased
 */
export function isUppercaseLetter(char: string | undefined): boolean {
  return char !== undefined && char !== char.toLowerCase();
}

/**
 * Lowercases a text's first letter when only symbols precede it
 *
 * Leading characters that are neither letters nor digits are kept as they are.
 * A text whose first letter or digit is not an uppercase letter is returned
 * unchanged.
 *
 * @param text - Text to normalize, e.g. "• Mix"
 * @returns The text with that letter lowercased, e.g. "• mix"
 */
export function lowercaseFirstLetterAfterSymbols(text: string): string {
  for (let at = 0; at < text.length; at++) {
    const char = text[at]!;
    if (isUppercaseLetter(char)) {
      return text.slice(0, at) + char.toLowerCase() + text.slice(at + 1);
    }
    if (isLetter(char) || isDigit(char)) return text;
  }
  return text;
}

/**
 * Reads the serving count of a person marker ending a text, like "2p", "3 p" or "4P "
 *
 * @param text - Text to read
 * @returns The digits right before the final "p", or undefined when the text does not end with a marker
 */
export function parsePersonMarker(text: string): number | undefined {
  const trimmed = text.trimEnd();
  const last = trimmed[trimmed.length - 1];
  if (last !== 'p' && last !== 'P') return undefined;
  const beforeMarker = trimmed.slice(0, -1).trimEnd();
  let digitsStart = beforeMarker.length;
  while (digitsStart > 0 && isDigit(beforeMarker[digitsStart - 1])) digitsStart--;
  if (digitsStart === beforeMarker.length) return undefined;
  return parseInt(beforeMarker.slice(digitsStart), 10);
}

/**
 * Splits a text into number tokens and word tokens, dropping whitespace
 *
 * A number is a run of digits, optionally followed by one "." or "," decimal
 * part ("2,5"). A word is any run of characters that are neither digits nor
 * whitespace, punctuation included ("pers.").
 *
 * @param text - Text to split, e.g. "2 pers. 25min"
 * @returns The tokens in reading order, e.g. ["2", "pers.", "25", "min"]
 */
export function splitNumbersAndWords(text: string): string[] {
  const tokens: string[] = [];
  let at = 0;
  while (at < text.length) {
    const start = at;
    if (isDigit(text[at])) {
      while (isDigit(text[at])) at++;
      if ((text[at] === '.' || text[at] === ',') && isDigit(text[at + 1])) {
        at++;
        while (isDigit(text[at])) at++;
      }
      tokens.push(text.slice(start, at));
    } else if (text[at]!.trim() === '') {
      at++;
    } else {
      while (at < text.length && !isDigit(text[at]) && text[at]!.trim() !== '') at++;
      tokens.push(text.slice(start, at));
    }
  }
  return tokens;
}
