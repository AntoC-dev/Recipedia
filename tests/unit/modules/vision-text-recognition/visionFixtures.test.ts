import fs from 'fs';
import path from 'path';
import { z } from 'zod';
import type { VisionRecognition } from '@app/modules/vision-text-recognition/src/types';

const visionRecognitionSchema: z.ZodType<VisionRecognition> = z.strictObject({
  paragraphs: z.array(
    z.strictObject({
      text: z.string(),
      lines: z.array(z.strictObject({ text: z.string() })),
    })
  ),
});

const fixturesDir = path.join(__dirname, '../../../data/ocrMocks/vision');
const fixtures = fs
  .readdirSync(fixturesDir, { recursive: true, encoding: 'utf8' })
  .filter(file => file.endsWith('.json'))
  .sort();

describe('Vision fixtures recorded on the simulator', () => {
  it('covers every recipe card crop', () => {
    expect(fixtures).toEqual([
      'hellofresh/description.json',
      'hellofresh/ingredients_names.json',
      'hellofresh/preparation.json',
      'hellofresh/tags.json',
      'hellofresh/title.json',
      'quitoque-v1/image.json',
      'quitoque-v1/ingredients_names.json',
      'quitoque-v1/personsAndTime.json',
      'quitoque-v1/preparation.json',
      'quitoque-v1/title.json',
      'quitoque-v2/description.json',
      'quitoque-v2/ingredients_names.json',
      'quitoque-v2/nutrition.json',
      'quitoque-v2/personsAndTime.json',
      'quitoque-v2/preparation.json',
      'quitoque-v2/title.json',
      'quitoque-v2/titleRotated.json',
      'quitoque-v3/description.json',
      'quitoque-v3/ingredients_names.json',
      'quitoque-v3/personsAndTime.json',
      'quitoque-v3/preparation.json',
      'quitoque-v3/title.json',
    ]);
  });

  it.each(fixtures)('%s has exactly the native module output shape', fixture => {
    const recognition = JSON.parse(fs.readFileSync(path.join(fixturesDir, fixture), 'utf8'));

    expect(visionRecognitionSchema.safeParse(recognition).error).toBeUndefined();
  });

  it('rejects a renamed field', () => {
    const renamed = { paragraphs: [{ transcript: 'Riz', lines: [{ text: 'Riz' }] }] };

    expect(visionRecognitionSchema.safeParse(renamed).success).toBe(false);
  });
});
