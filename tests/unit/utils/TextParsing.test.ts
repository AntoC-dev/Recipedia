import {
  findParentheticals,
  indexOfFirstAsciiLetter,
  isAsciiLetter,
  isDigit,
  isLetter,
  isUppercaseLetter,
  lowercaseFirstLetterAfterSymbols,
  parsePersonMarker,
  splitNumbersAndWords,
} from '@utils/TextParsing';

describe('TextParsing', () => {
  describe('isDigit', () => {
    test.each(['0', '5', '9'])('accepts %p', char => {
      expect(isDigit(char)).toBe(true);
    });

    test.each(['a', ' ', '٣', '½', '', undefined])('rejects %p', char => {
      expect(isDigit(char)).toBe(false);
    });
  });

  describe('isAsciiLetter', () => {
    test.each(['a', 'z', 'A', 'Z'])('accepts %p', char => {
      expect(isAsciiLetter(char)).toBe(true);
    });

    test.each(['é', 'É', '[', '_', '`', '^', '1', ' ', '', undefined])('rejects %p', char => {
      expect(isAsciiLetter(char)).toBe(false);
    });
  });

  describe('indexOfFirstAsciiLetter', () => {
    test.each([
      ['abc', 0],
      ['12 g', 3],
      ['• Étape b', 3],
      ['', -1],
      ['123 ...', -1],
      ['éàü', -1],
    ])('finds the first letter of %p at %p', (text, index) => {
      expect(indexOfFirstAsciiLetter(text)).toBe(index);
    });
  });

  describe('isLetter', () => {
    test.each(['a', 'Z', 'é', 'É', 'ß', 'Ω', 'ж'])('accepts %p', char => {
      expect(isLetter(char)).toBe(true);
    });

    test.each(['1', '.', ' ', '\n', '\t', '-', '€', '', undefined])('rejects %p', char => {
      expect(isLetter(char)).toBe(false);
    });
  });

  describe('isUppercaseLetter', () => {
    test.each(['A', 'Z', 'É', 'Œ', 'Ω'])('accepts %p', char => {
      expect(isUppercaseLetter(char)).toBe(true);
    });

    test.each(['a', 'é', '1', '×', ' ', '', undefined])('rejects %p', char => {
      expect(isUppercaseLetter(char)).toBe(false);
    });
  });

  describe('findParentheticals', () => {
    test.each([
      ['Flour (g) (organic)', ['(g)', '(organic)']],
      ['Butter', []],
      ['', []],
      ['Salt ()', ['()']],
      ['a ((b) c)', ['((b)']],
      ['open (only', []],
      ['close) (g)', ['(g)']],
      ['Crème (cl)\n(fraîche)', ['(cl)', '(fraîche)']],
    ])('finds groups of %p', (text, groups) => {
      expect(findParentheticals(text)).toEqual(groups);
    });
  });

  describe('lowercaseFirstLetterAfterSymbols', () => {
    test.each([
      ['Mix well', 'mix well'],
      ['• Mix', '• mix'],
      ['Étaler la pâte', 'étaler la pâte'],
      ['  \n\tAdd', '  \n\tadd'],
      ['ÀB', 'àB'],
      ['À.', 'à.'],
      ['already lower', 'already lower'],
      ['1 Add', '1 Add'],
      ['Œufs', 'œufs'],
      ['_Mix', '_mix'],
      ['• ×', '• ×'],
      ['• Þ', '• þ'],
      ['• É.', '• é.'],
      ['', ''],
      ['...', '...'],
    ])('normalizes %p into %p', (text, normalized) => {
      expect(lowercaseFirstLetterAfterSymbols(text)).toBe(normalized);
    });
  });

  describe('parsePersonMarker', () => {
    test.each([
      ['2p', 2],
      ['3 p', 3],
      ['4P', 4],
      ['12p  ', 12],
      ['5\tp\n', 5],
      ['Flour 2p', 2],
      ['a12 p', 12],
    ])('reads %p as %p', (text, persons) => {
      expect(parsePersonMarker(text)).toBe(persons);
    });

    test.each(['p', '2', '2pe', 'Soup', 'é p', '', '   ', '2 personnes'])('rejects %p', text => {
      expect(parsePersonMarker(text)).toBeUndefined();
    });
  });

  describe('splitNumbersAndWords', () => {
    test.each([
      ['2 pers. 25min', ['2', 'pers.', '25', 'min']],
      ['2,5 l', ['2,5', 'l']],
      ['1.5.3', ['1.5', '.', '3']],
      ['12,a', ['12', ',a']],
      ['5 pers. > 30 min', ['5', 'pers.', '>', '30', 'min']],
      ['\t4\npersonnes ', ['4', 'personnes']],
      ['préparation 10', ['préparation', '10']],
      ['', []],
      [' \n\t', []],
    ])('splits %p', (text, tokens) => {
      expect(splitNumbersAndWords(text)).toEqual(tokens);
    });
  });
});
