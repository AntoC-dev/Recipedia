/** One line of text read by Vision. */
export type VisionLine = {
  text: string;
};

/** One paragraph of a Vision document, with its transcript and lines in reading order. */
export type VisionParagraph = {
  text: string;
  lines: VisionLine[];
};

/** Raw result of the native Vision module: paragraphs in Vision's reading order. */
export type VisionRecognition = {
  paragraphs: VisionParagraph[];
};
