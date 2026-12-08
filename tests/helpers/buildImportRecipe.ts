import { ConvertedImportRecipe } from '@customTypes/BulkImportTypes';

export function buildImportRecipe(
  title: string,
  tagNames: string[],
  ingredientNames: string[]
): ConvertedImportRecipe {
  return {
    title,
    description: `${title} description`,
    imageUrl: 'https://example.com/image.jpg',
    persons: 4,
    time: 30,
    tags: tagNames.map(name => ({ name })),
    ingredients: ingredientNames.map(name => ({ name, quantity: '100', unit: 'g' })),
    preparation: [{ title: 'Step 1', description: 'Cook it' }],
    sourceUrl: `https://example.com/${title.toLowerCase().replace(/\s/g, '-')}`,
    sourceProvider: 'hellofresh',
  };
}
