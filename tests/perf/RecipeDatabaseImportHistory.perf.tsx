import { measureAsyncFunction } from 'reassure';
import { RecipeDatabase } from '@utils/RecipeDatabase';
import { chunkArray } from '@utils/chunk';
import { performanceRecipes } from '@assets/datasets/performance/recipes';
import { performanceIngredients } from '@assets/datasets/performance/ingredients';
import { performanceTags } from '@assets/datasets/performance/tags';

jest.mock('@utils/i18n', () => require('@mocks/utils/i18n-mock').i18nMock());

const RUNS = 20;
const PROVIDER = 'hellofresh';
const RECORD_BATCH_SIZE = 500;
const FORGET_BATCH_SIZE = 200;
const BATCHES_PER_RUN = 10;
const HISTORY_SIZE = 4000;

function recipeUrls(prefix: string, count: number): string[] {
  return Array.from({ length: count }, (_, i) => `https://example.com/${prefix}-${i}`);
}

function dismissedRecipes(prefix: string, count: number) {
  return recipeUrls(prefix, count).map((url, i) => ({
    url,
    title: `Dismissed recipe ${prefix} ${i}`,
    imageUrl: `${url}.jpg`,
  }));
}

describe('RecipeDatabase import history write performance', () => {
  const database = RecipeDatabase.getInstance();

  const seed = async () => {
    await database.init();
    await database.addMultipleIngredients(performanceIngredients);
    await database.addMultipleTags(performanceTags);
    await database.addMultipleRecipes(performanceRecipes);
    await database.markUrlsAsSeen(PROVIDER, recipeUrls('history', HISTORY_SIZE));
    await database.markRecipesAsDismissed(PROVIDER, dismissedRecipes('history', HISTORY_SIZE));
  };

  const teardown = async () => {
    await database.closeAndReset();
  };

  beforeEach(seed);
  afterEach(teardown);

  test(`markUrlsAsSeen records ${BATCHES_PER_RUN} batches of ${RECORD_BATCH_SIZE} new urls over ${HISTORY_SIZE} seen`, async () => {
    const newUrls = recipeUrls('seen', RECORD_BATCH_SIZE * BATCHES_PER_RUN);
    const newBatches = chunkArray(newUrls, RECORD_BATCH_SIZE);

    await measureAsyncFunction(
      async () => {
        for (const batch of newBatches) {
          await database.markUrlsAsSeen(PROVIDER, batch);
        }
      },
      {
        runs: RUNS,
        beforeEach: async () => {
          await database.removeFromSeenHistory(PROVIDER, newUrls);
        },
      }
    );
  });

  test(`markRecipesAsDismissed records ${BATCHES_PER_RUN} batches of ${RECORD_BATCH_SIZE} recipes over ${HISTORY_SIZE} dismissed`, async () => {
    const newRecipes = dismissedRecipes('dismissed', RECORD_BATCH_SIZE * BATCHES_PER_RUN);
    const newBatches = chunkArray(newRecipes, RECORD_BATCH_SIZE);
    const newUrls = newRecipes.map(recipe => recipe.url);

    await measureAsyncFunction(
      async () => {
        for (const batch of newBatches) {
          await database.markRecipesAsDismissed(PROVIDER, batch);
        }
      },
      {
        runs: RUNS,
        beforeEach: async () => {
          await database.restoreDismissedRecipes(PROVIDER, newUrls);
        },
      }
    );
  });

  test(`removeFromSeenHistory forgets ${BATCHES_PER_RUN} batches of ${FORGET_BATCH_SIZE} urls of ${HISTORY_SIZE} seen`, async () => {
    const forgottenUrls = recipeUrls('history', FORGET_BATCH_SIZE * BATCHES_PER_RUN);
    const forgottenBatches = chunkArray(forgottenUrls, FORGET_BATCH_SIZE);

    await measureAsyncFunction(
      async () => {
        for (const batch of forgottenBatches) {
          await database.removeFromSeenHistory(PROVIDER, batch);
        }
      },
      {
        runs: RUNS,
        beforeEach: async () => {
          await database.markUrlsAsSeen(PROVIDER, forgottenUrls);
        },
      }
    );
  });

  test(`restoreDismissedRecipes restores ${BATCHES_PER_RUN} batches of ${FORGET_BATCH_SIZE} of ${HISTORY_SIZE} dismissed`, async () => {
    const restored = dismissedRecipes('history', FORGET_BATCH_SIZE * BATCHES_PER_RUN);
    const restoredBatches = chunkArray(
      restored.map(recipe => recipe.url),
      FORGET_BATCH_SIZE
    );

    await measureAsyncFunction(
      async () => {
        for (const batch of restoredBatches) {
          await database.restoreDismissedRecipes(PROVIDER, batch);
        }
      },
      {
        runs: RUNS,
        beforeEach: async () => {
          await database.markRecipesAsDismissed(PROVIDER, restored);
        },
      }
    );
  });
});
