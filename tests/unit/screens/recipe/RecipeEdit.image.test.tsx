import './recipeEditMocks';
import { fireEvent, waitFor } from '@testing-library/react-native';
import { resetPreventRemove } from '@mocks/deps/react-navigation-mock';
import { testRecipes } from '@test-data/recipesDataset';
import { RecipeDatabase } from '@utils/RecipeDatabase';
import { EditRecipeProp } from '@customTypes/RecipeNavigationTypes';
import * as FileGestion from '@utils/FileGestion';

import { mockNavigation, renderRoute, setupDb, teardownDb } from './recipeTestHelpers';

describe('RecipeEdit', () => {
  let mockRouteEdit: EditRecipeProp;
  let dbInstance: ReturnType<typeof RecipeDatabase.getInstance>;

  beforeEach(async () => {
    resetPreventRemove();
    dbInstance = await setupDb();
    mockRouteEdit = { mode: 'edit', recipe: { ...testRecipes[6]! } } as EditRecipeProp;
  });

  afterEach(async () => {
    await teardownDb();
  });

  describe('image handling', () => {
    test('pressing image button opens the modal', async () => {
      const { getByTestId, queryByTestId } = await renderRoute(mockRouteEdit);

      expect(queryByTestId('ModalImageSelect')).toBeNull();
      await fireEvent.press(getByTestId('RecipeImage::OpenModal'));
      await waitFor(() => expect(getByTestId('ModalImageSelect')).toBeTruthy());
    });

    test('modal has autoSelect=true in edit mode', async () => {
      const { getByTestId } = await renderRoute(mockRouteEdit);

      await fireEvent.press(getByTestId('RecipeImage::OpenModal'));

      await waitFor(() => {
        expect(getByTestId('ModalImageSelect::AutoSelect').props.children).toBe('true');
      });
    });

    test('onSelectFunction updates recipeImage', async () => {
      const { getByTestId } = await renderRoute(mockRouteEdit);

      expect(getByTestId('RecipeImage::ImgUri').props.children).toBe(
        mockRouteEdit.recipe.image_Source
      );

      await fireEvent.press(getByTestId('RecipeImage::OpenModal'));
      await waitFor(() => expect(getByTestId('ModalImageSelect')).toBeTruthy());
      await fireEvent.press(getByTestId('ModalImageSelect::Select'));

      await waitFor(() => {
        expect(getByTestId('RecipeImage::ImgUri').props.children).toBe('mock-image-uri');
      });
    });

    test('modal closes after a selection', async () => {
      const { getByTestId, queryByTestId } = await renderRoute(mockRouteEdit);

      await fireEvent.press(getByTestId('RecipeImage::OpenModal'));
      await waitFor(() => expect(getByTestId('ModalImageSelect')).toBeTruthy());

      await fireEvent.press(getByTestId('ModalImageSelect::Select'));

      await waitFor(() => expect(queryByTestId('ModalImageSelect')).toBeNull());
    });

    test('dismissing the modal does not change the image', async () => {
      const { getByTestId, queryByTestId } = await renderRoute(mockRouteEdit);

      const originalImage = mockRouteEdit.recipe.image_Source;

      await fireEvent.press(getByTestId('RecipeImage::OpenModal'));
      await waitFor(() => expect(getByTestId('ModalImageSelect')).toBeTruthy());

      await fireEvent.press(getByTestId('ModalImageSelect::Dismiss'));

      await waitFor(() => expect(queryByTestId('ModalImageSelect')).toBeNull());
      expect(getByTestId('RecipeImage::ImgUri').props.children).toBe(originalImage);
    });

    test('onImagesUpdated appends a URI to the modal list', async () => {
      const { getByTestId } = await renderRoute(mockRouteEdit);

      await fireEvent.press(getByTestId('RecipeImage::OpenModal'));
      await waitFor(() => expect(getByTestId('ModalImageSelect')).toBeTruthy());

      const imagesBefore = JSON.parse(getByTestId('ModalImageSelect::Images').props.children);
      expect(imagesBefore).toHaveLength(0);

      await fireEvent.press(getByTestId('ModalImageSelect::AddImage'));

      await waitFor(() => {
        const imagesAfter = JSON.parse(getByTestId('ModalImageSelect::Images').props.children);
        expect(imagesAfter).toContain('new-mock-image-uri');
      });
    });

    test('saves new image before clearing cache', async () => {
      const clearCacheMock = FileGestion.clearCache as jest.Mock;
      const editRecipeSpy = jest.spyOn(dbInstance, 'editRecipe');

      const recipeWithNoImage: EditRecipeProp = {
        mode: 'edit',
        recipe: { ...testRecipes[1]!, image_Source: '' },
      };
      const { getByTestId } = await renderRoute(recipeWithNoImage);

      await fireEvent.press(getByTestId('RecipeImage::OpenModal'));
      await waitFor(() => expect(getByTestId('ModalImageSelect')).toBeTruthy());
      await fireEvent.press(getByTestId('ModalImageSelect::Select'));
      await waitFor(() =>
        expect(getByTestId('RecipeImage::ImgUri').props.children).toBe('mock-image-uri')
      );

      await fireEvent.press(getByTestId('Recipe::AppBar::Validate'));

      await waitFor(() => expect(editRecipeSpy).toHaveBeenCalled());

      const editCallOrder = editRecipeSpy.mock.invocationCallOrder[0];
      const clearCacheCallOrder = clearCacheMock.mock.invocationCallOrder[0]!;
      expect(editCallOrder).toBeLessThan(clearCacheCallOrder);

      editRecipeSpy.mockRestore();
    });

    test('editRecipe is called when the image changes', async () => {
      const editRecipeSpy = jest.spyOn(dbInstance, 'editRecipe');
      const { getByTestId } = await renderRoute(mockRouteEdit);

      await fireEvent.press(getByTestId('RecipeImage::OpenModal'));
      await waitFor(() => expect(getByTestId('ModalImageSelect')).toBeTruthy());
      await fireEvent.press(getByTestId('ModalImageSelect::Select'));
      await waitFor(() =>
        expect(getByTestId('RecipeImage::ImgUri').props.children).toBe('mock-image-uri')
      );

      await fireEvent.press(getByTestId('Recipe::AppBar::Validate'));

      await waitFor(() => expect(editRecipeSpy).toHaveBeenCalled());
      editRecipeSpy.mockRestore();
    });

    test('editRecipe is not called when validating an unchanged recipe', async () => {
      const editRecipeSpy = jest.spyOn(dbInstance, 'editRecipe');
      const route: EditRecipeProp = { mode: 'edit', recipe: { ...testRecipes[0]! } };
      const { getByTestId } = await renderRoute(route);

      await fireEvent.press(getByTestId('Recipe::AppBar::Validate'));

      await waitFor(() => expect(mockNavigation.dispatch).toHaveBeenCalled());
      expect(editRecipeSpy).not.toHaveBeenCalled();
      editRecipeSpy.mockRestore();
    });

    test('displays permanent image URI after editing with a temporary image', async () => {
      const { isTemporaryImageUri } = require('@utils/FileGestion');
      (isTemporaryImageUri as jest.Mock).mockImplementation(
        (uri: string) => uri === 'mock-image-uri'
      );
      const permanentUri = '/mock/directory/saved_image.jpg';

      const recipeWithNoImage: EditRecipeProp = {
        mode: 'edit',
        recipe: { ...testRecipes[1]!, image_Source: '' },
      };
      const { getByTestId } = await renderRoute(recipeWithNoImage);

      await fireEvent.press(getByTestId('RecipeImage::OpenModal'));
      await waitFor(() => expect(getByTestId('ModalImageSelect')).toBeTruthy());
      await fireEvent.press(getByTestId('ModalImageSelect::Select'));
      await waitFor(() =>
        expect(getByTestId('RecipeImage::ImgUri').props.children).toBe('mock-image-uri')
      );

      await fireEvent.press(getByTestId('Recipe::AppBar::Validate'));

      await waitFor(() => {
        expect(getByTestId('RecipeImage::ImgUri').props.children).toBe(permanentUri);
      });

      (isTemporaryImageUri as jest.Mock).mockReturnValue(false);
    });

    test('editValidation does not crash when editRecipe throws', async () => {
      const editRecipeSpy = jest
        .spyOn(dbInstance, 'editRecipe')
        .mockRejectedValue(new Error('DB error'));
      const { getByTestId } = await renderRoute(mockRouteEdit);

      await fireEvent.press(getByTestId('RecipeImage::OpenModal'));
      await waitFor(() => expect(getByTestId('ModalImageSelect')).toBeTruthy());
      await fireEvent.press(getByTestId('ModalImageSelect::Select'));
      await waitFor(() =>
        expect(getByTestId('RecipeImage::ImgUri').props.children).toBe('mock-image-uri')
      );

      await fireEvent.press(getByTestId('Recipe::AppBar::Validate'));

      await waitFor(() => {
        expect(editRecipeSpy).toHaveBeenCalled();
      });

      expect(mockNavigation.dispatch).not.toHaveBeenCalled();

      editRecipeSpy.mockRestore();
    });

    test('completes the save without an error dialog when the post-save form sync throws', async () => {
      const savedRecipe = { ...testRecipes[0]! };
      Object.defineProperty(savedRecipe, 'image_Source', {
        get() {
          throw new Error('form sync boom');
        },
      });
      const editRecipeSpy = jest.spyOn(dbInstance, 'editRecipe').mockResolvedValue(savedRecipe);

      const { getByTestId } = await renderRoute({ mode: 'edit', recipe: { ...testRecipes[0]! } });

      await fireEvent(getByTestId('RecipeTitle::SetTextToEdit'), 'press', 'Synced Title');
      await fireEvent.press(getByTestId('Recipe::AppBar::Validate'));

      await waitFor(() => {
        expect(mockNavigation.dispatch).toHaveBeenCalled();
      });
      expect(getByTestId('Recipe::Alert::IsVisible').props.children).toBe(false);

      editRecipeSpy.mockRestore();
    });

    test('calls clearCache after editRecipe', async () => {
      const clearCacheMock = FileGestion.clearCache as jest.Mock;
      const editRecipeSpy = jest.spyOn(dbInstance, 'editRecipe');

      const { getByTestId } = await renderRoute({
        mode: 'edit',
        recipe: { ...testRecipes[0]! },
      });

      await fireEvent(
        getByTestId('RecipeTitle::SetTextToEdit'),
        'press',
        'Modified Title For Ordering'
      );
      await fireEvent.press(getByTestId('Recipe::AppBar::Validate'));

      await waitFor(() => {
        expect(editRecipeSpy).toHaveBeenCalled();
        expect(clearCacheMock).toHaveBeenCalled();
      });

      expect(clearCacheMock.mock.invocationCallOrder[0]).toBeGreaterThan(
        editRecipeSpy.mock.invocationCallOrder[0]!
      );

      editRecipeSpy.mockRestore();
    });
  });
});
