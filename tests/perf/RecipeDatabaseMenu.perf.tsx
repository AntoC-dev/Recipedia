import { measureAsyncFunction } from 'reassure';
import { RecipeDatabase } from '@utils/RecipeDatabase';
import { computeShoppingList } from '@utils/ShoppingComputation';
import { performanceRecipes } from '@assets/datasets/performance/recipes';
import { performanceIngredients } from '@assets/datasets/performance/ingredients';
import { performanceTags } from '@assets/datasets/performance/tags';

jest.mock('@utils/i18n', () => require('@mocks/utils/i18n-mock').i18nMock());

const RUNS = 10;
const MENU_SIZE = 50;
const MENU_ADDITIONS_PER_RUN = 20;
const PURCHASE_TOGGLES_PER_RUN = 600;

describe('RecipeDatabase menu and shopping write performance', () => {
  const database = RecipeDatabase.getInstance();

  const seed = async () => {
    await database.init();
    await database.addMultipleIngredients(performanceIngredients);
    await database.addMultipleTags(performanceTags);
    await database.addMultipleRecipes(performanceRecipes);
  };

  const teardown = async () => {
    await database.closeAndReset();
  };

  const fillMenu = async () => {
    for (const recipe of database.get_recipes().slice(0, MENU_SIZE)) {
      await database.addRecipeToMenu(recipe);
    }
  };

  const shoppingItemNames = () =>
    computeShoppingList(
      database.get_menu(),
      database.get_recipes(),
      database.get_purchasedIngredients()
    ).map(item => item.name);

  const purchaseEveryShoppingItem = async () => {
    for (const name of shoppingItemNames()) {
      await database.setPurchased(name, true);
    }
  };

  const fillMenuWithPurchases = async () => {
    await fillMenu();
    await purchaseEveryShoppingItem();
  };

  beforeEach(seed);
  afterEach(teardown);

  test(`addRecipeToMenu adds ${MENU_ADDITIONS_PER_RUN} recipes to a ${MENU_SIZE} recipe menu with purchases`, async () => {
    const additions = database.get_recipes().slice(MENU_SIZE, MENU_SIZE + MENU_ADDITIONS_PER_RUN);

    await measureAsyncFunction(
      async () => {
        for (const recipe of additions) {
          await database.addRecipeToMenu(recipe);
        }
      },
      {
        runs: RUNS,
        beforeEach: async () => {
          await database.clearMenu();
          await fillMenuWithPurchases();
        },
      }
    );
  });

  test(`toggleMenuItemCooked cooks every recipe of a ${MENU_SIZE} recipe menu, pruning purchases`, async () => {
    await fillMenu();

    await measureAsyncFunction(
      async () => {
        for (const menuItem of database.get_menu()) {
          await database.toggleMenuItemCooked(menuItem.id);
        }
      },
      {
        runs: RUNS,
        beforeEach: async () => {
          for (const menuItem of database.get_menu().filter(item => item.isCooked)) {
            await database.toggleMenuItemCooked(menuItem.id);
          }
          await purchaseEveryShoppingItem();
        },
      }
    );
  });

  test(`removeFromMenu empties a ${MENU_SIZE} recipe menu one recipe at a time, pruning purchases`, async () => {
    await measureAsyncFunction(
      async () => {
        for (const menuItem of [...database.get_menu()]) {
          await database.removeFromMenu(menuItem.id);
        }
      },
      { runs: RUNS, beforeEach: fillMenuWithPurchases }
    );
  });

  test('removeFromMenu of the last uncooked recipe prunes every purchase', async () => {
    await measureAsyncFunction(
      async () => {
        await database.removeFromMenu(database.get_menu()[0]!.id);
      },
      {
        runs: RUNS,
        beforeEach: async () => {
          await database.addRecipeToMenu(database.get_recipes()[0]!);
          await purchaseEveryShoppingItem();
        },
      }
    );
  });

  test(`clearMenu empties a ${MENU_SIZE} recipe menu`, async () => {
    await measureAsyncFunction(
      async () => {
        await database.clearMenu();
      },
      { runs: RUNS, beforeEach: fillMenu }
    );
  });

  test(`setPurchased toggles shopping items ${PURCHASE_TOGGLES_PER_RUN} times`, async () => {
    await fillMenu();
    const itemNames = shoppingItemNames();
    let purchased = false;

    await measureAsyncFunction(
      async () => {
        purchased = !purchased;
        for (let i = 0; i < PURCHASE_TOGGLES_PER_RUN; i += 1) {
          await database.setPurchased(itemNames[i % itemNames.length]!, purchased);
        }
      },
      { runs: RUNS }
    );
  });

  test(`clearPurchasedIngredients resets every purchase of a ${MENU_SIZE} recipe menu`, async () => {
    await fillMenu();

    await measureAsyncFunction(
      async () => {
        await database.clearPurchasedIngredients();
      },
      { runs: RUNS, beforeEach: purchaseEveryShoppingItem }
    );
  });
});
