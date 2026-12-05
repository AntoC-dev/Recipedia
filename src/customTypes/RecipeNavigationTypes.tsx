/**
 * RecipeNavigationTypes - Type definitions for Recipe screen navigation
 *
 * Defines the navigation parameter types for the Recipe screen, including
 * all possible modes and their associated data requirements.
 *
 * @module customTypes/RecipeNavigationTypes
 */

import {
  FormIngredientElement,
  nutritionTableElement,
  recipeTableElement,
  TagDraft,
} from '@customTypes/DatabaseElementTypes';
import type { RecipeSection } from '@utils/recipeSections';

/**
 * All possible mode values for Recipe screen navigation.
 *
 * - 'readOnly': View an existing recipe without editing
 * - 'edit': Modify an existing recipe
 * - 'addManually': Create a new recipe by manual input
 * - 'addFromPic': Create a new recipe using OCR from an image
 * - 'addFromScrape': Create a new recipe from scraped website data
 */
export type RecipeMode = 'readOnly' | 'edit' | 'addManually' | 'addFromPic' | 'addFromScrape';

/**
 * Base interface for all Recipe screen navigation parameters.
 *
 * All recipe prop types must include a mode that determines
 * the screen's behavior and available actions.
 */
export interface BaseRecipeProp {
  /** The operational mode for the Recipe screen */
  mode: RecipeMode;
}

/**
 * Navigation parameters for viewing an existing recipe in read-only mode.
 *
 * Includes the recipe data to display. User can view details and add
 * ingredients to shopping list but cannot modify the recipe.
 */
export interface ReadRecipeProp extends BaseRecipeProp {
  mode: 'readOnly';
  /** The recipe to display */
  recipe: recipeTableElement;
}

/**
 * Navigation parameters for editing an existing recipe.
 *
 * Includes the recipe data to edit. User can modify all fields
 * and save changes to the database.
 */
export interface EditRecipeProp extends BaseRecipeProp {
  mode: 'edit';
  /** The recipe to edit */
  recipe: recipeTableElement;
}

/**
 * Navigation parameters for creating a new recipe manually.
 *
 * Opens an empty form for the user to fill in all recipe details
 * by hand.
 */
export interface AddManuallyProp extends BaseRecipeProp {
  mode: 'addManually';
}

/**
 * Navigation parameters for creating a new recipe from an image using OCR.
 *
 * Opens a form with OCR capabilities to extract recipe data from
 * the provided image.
 */
export interface AddFromPicProp extends BaseRecipeProp {
  mode: 'addFromPic';
  /** URI of the image to use for OCR extraction */
  imgUri: string;
}

/**
 * Type for scraped recipe data passed to the Recipe screen.
 * Uses FormIngredientElement[] for ingredients since they need validation.
 */
export type ScrapedRecipeData = Omit<
  Partial<recipeTableElement>,
  'ingredients' | 'nutrition' | 'tags'
> & {
  ingredients?: FormIngredientElement[];
  tags?: TagDraft[];
  nutrition?: nutritionTableElement;
};

/**
 * Navigation parameters for creating a new recipe from scraped website data.
 *
 * Opens a form pre-filled with recipe data extracted from a website URL.
 * User can review and edit all fields before saving.
 */
export interface AddFromScrapeProp extends BaseRecipeProp {
  mode: 'addFromScrape';
  /** Partial recipe data extracted from the website */
  scrapedData: ScrapedRecipeData;
  /** Original URL that was scraped */
  sourceUrl: string;
}

/**
 * Discriminated union type for Recipe screen navigation parameters.
 *
 * Uses the `mode` field as discriminator to determine which additional
 * properties are available. TypeScript can narrow the type based on
 * the mode value.
 *
 * Used by `RecipeFormScreen` to multiplex initial-defaults selection on
 * `mode` before mounting RHF's `FormProvider`.
 */
export type RecipePropType =
  ReadRecipeProp | EditRecipeProp | AddManuallyProp | AddFromPicProp | AddFromScrapeProp;

/**
 * Per-route navigation param types — one entry per `Stack.Screen` registered
 * in `RootNavigator`. They are intentionally narrower than `RecipePropType`:
 * each route knows its own mode so the discriminant is implicit in the
 * route name.
 */
export type RecipeViewParams = {
  recipe: recipeTableElement;
  /**
   * Serving count the user entered before saving, when the save normalized the
   * recipe's quantities to the stored default. Set by the post-save pop back
   * from `RecipeEdit`; drives the "quantities were scaled" notice.
   */
  scaledFromServings?: number;
  /**
   * Section the edit form showed when the user left it. `RecipeView` scrolls it
   * into view once, then clears it.
   */
  scrollSection?: RecipeSection;
};
export type RecipeEditParams = {
  recipe: recipeTableElement;
  /** Section the view showed when Edit was pressed; the form opens scrolled to it. */
  scrollSection?: RecipeSection;
};
export type RecipeAddManualParams = undefined;
export type RecipeAddOcrParams = { imgUri: string };
export type RecipeAddScrapeParams = { scrapedData: ScrapedRecipeData; sourceUrl: string };
