import { measureAsyncFunction } from 'reassure';
import { RecipeDatabase } from '@utils/RecipeDatabase';
import { loadFirstLaunchDataset } from '@utils/datasetInitializer';

jest.mock('@utils/i18n', () => require('@mocks/utils/i18n-mock').i18nMock());

describe('First launch dataset initialization performance', () => {
  const database = RecipeDatabase.getInstance();
  const originalDatasetType = process.env.EXPO_PUBLIC_DATASET_TYPE;

  beforeAll(() => {
    process.env.EXPO_PUBLIC_DATASET_TYPE = 'performance';
  });

  afterAll(() => {
    if (originalDatasetType === undefined) {
      delete process.env.EXPO_PUBLIC_DATASET_TYPE;
    } else {
      process.env.EXPO_PUBLIC_DATASET_TYPE = originalDatasetType;
    }
  });

  afterEach(async () => {
    await database.closeAndReset();
  });

  test('loadFirstLaunchDataset seeds the power-user dataset into an empty database', async () => {
    await measureAsyncFunction(loadFirstLaunchDataset, {
      runs: 5,
      beforeEach: async () => {
        await database.closeAndReset();
        await database.init();
      },
    });
  });
});
