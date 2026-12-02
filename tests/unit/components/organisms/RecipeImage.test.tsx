import { act, fireEvent } from '@testing-library/react-native';
import { ImageButtonConfig, RecipeImage } from '@components/organisms/RecipeImage';
import React from 'react';
import { recipeColumnsNames } from '@customTypes/DatabaseElementTypes';
import { IconName, Icons } from '@assets/Icons';
import {
  IMAGE_MODAL_TARGET_TEST_ID,
  renderWithRecipeDialogs,
} from '@mocks/context/RecipeDialogsHarness';

jest.mock('@components/atomic/RoundButton', () => ({
  RoundButton: require('@mocks/components/atomic/RoundButton-mock').roundButtonMock,
}));

describe('RecipeImage Component', () => {
  const sampleImageUri = 'https://example.com/recipe-image.jpg';
  const emptyImageUri = '';
  const sampleOverlayButton: ImageButtonConfig = {
    icon: 'camera',
    labelKey: 'recipe.roundButton.photo',
  };

  const renderRecipeImage = async (overrideProps = {}) => {
    const defaultProps = {
      imgUri: sampleImageUri,
      overlayButton: sampleOverlayButton,
      ...overrideProps,
    };

    return renderWithRecipeDialogs(<RecipeImage {...defaultProps} />);
  };

  const assertContainerStructure = (
    getByTestId: any,
    queryByTestId: any,
    expectedImageSource: string = sampleImageUri,
    expectImage: boolean = true
  ) => {
    const image = getByTestId('RecipeImage::Image');
    if (expectImage && expectedImageSource.length > 0) {
      expect(image.props.source).toEqual([{ uri: expectedImageSource }]);
      expect(image.props.style.opacity).toBe(1);
    } else {
      expect(image.props.style.opacity).toBe(0);
    }
    expect(queryByTestId('RecipeImage::Placeholder')).toBeNull();
  };

  const assertButtonStructure = (
    getByTestId: any,
    queryByTestId: any,
    shouldExist: boolean = true,
    expectedIcon: IconName = sampleOverlayButton.icon
  ) => {
    if (shouldExist) {
      expect(getByTestId('RecipeImage::RoundButton::Icon').props.children).toEqual(expectedIcon);
    } else {
      expect(queryByTestId('RecipeImage::RoundButton')).toBeNull();
    }
  };

  const simulateImageLoadSuccess = async (getByTestId: any) => {
    const onLoad = getByTestId('RecipeImage::Image').props.onLoad;
    if (onLoad) {
      await act(() => {
        onLoad({ nativeEvent: {} });
      });
    }
  };

  const simulateImageLoadError = async (getByTestId: any) => {
    const onError = getByTestId('RecipeImage::Image').props.onError;
    if (onError) {
      await act(() => {
        onError({ nativeEvent: {} });
      });
    }
  };

  test('renders with valid image URI and button in top-right position initially', async () => {
    const { getByTestId, queryByTestId } = await renderRecipeImage();

    assertContainerStructure(getByTestId, queryByTestId);
    assertButtonStructure(getByTestId, queryByTestId);
  });

  test('handles image load success and positions button in top-right corner', async () => {
    const { getByTestId, queryByTestId } = await renderRecipeImage();

    assertContainerStructure(getByTestId, queryByTestId);
    assertButtonStructure(getByTestId, queryByTestId);

    await simulateImageLoadSuccess(getByTestId);

    assertButtonStructure(getByTestId, queryByTestId);
    expect(getByTestId(IMAGE_MODAL_TARGET_TEST_ID)).toHaveTextContent('none');
  });

  test('handles image load error and positions button in center', async () => {
    const { getByTestId, queryByTestId } = await renderRecipeImage();

    assertContainerStructure(getByTestId, queryByTestId);
    assertButtonStructure(getByTestId, queryByTestId);

    await simulateImageLoadError(getByTestId);

    assertContainerStructure(getByTestId, queryByTestId, sampleImageUri, false);
    assertButtonStructure(getByTestId, queryByTestId);
    expect(getByTestId(IMAGE_MODAL_TARGET_TEST_ID)).toHaveTextContent('none');
  });

  test('renders without button when overlayButton is not provided', async () => {
    const { getByTestId, queryByTestId } = await renderRecipeImage({ overlayButton: undefined });

    assertContainerStructure(getByTestId, queryByTestId);
    assertButtonStructure(getByTestId, queryByTestId, false);

    await simulateImageLoadSuccess(getByTestId);
    assertButtonStructure(getByTestId, queryByTestId, false);

    await simulateImageLoadError(getByTestId);
    expect(getByTestId('RecipeImage::Image').props.style.opacity).toBe(0);
    expect(queryByTestId('RecipeImage::Placeholder')).toBeTruthy();
    assertButtonStructure(getByTestId, queryByTestId, false);
  });

  test('shows the placeholder without overlay button when there is no image', async () => {
    const { queryByTestId } = await renderRecipeImage({
      imgUri: emptyImageUri,
      overlayButton: undefined,
    });

    expect(queryByTestId('RecipeImage::Placeholder')).toBeTruthy();
  });

  test('handles empty image URI correctly', async () => {
    const { getByTestId, queryByTestId } = await renderRecipeImage({ imgUri: emptyImageUri });

    assertContainerStructure(getByTestId, queryByTestId, emptyImageUri, false);
    assertButtonStructure(getByTestId, queryByTestId, true);

    await fireEvent.press(getByTestId('RecipeImage::RoundButton::OnPressFunction'));
    expect(getByTestId(IMAGE_MODAL_TARGET_TEST_ID)).toHaveTextContent(recipeColumnsNames.image);
  });

  test('handles multiple image load state changes correctly', async () => {
    const { getByTestId, queryByTestId } = await renderRecipeImage();

    assertContainerStructure(getByTestId, queryByTestId);
    assertButtonStructure(getByTestId, queryByTestId);

    await simulateImageLoadSuccess(getByTestId);
    assertButtonStructure(getByTestId, queryByTestId);

    await simulateImageLoadError(getByTestId);
    assertContainerStructure(getByTestId, queryByTestId, sampleImageUri, false);
    assertButtonStructure(getByTestId, queryByTestId);

    await fireEvent.press(getByTestId('RecipeImage::RoundButton::OnPressFunction'));
    expect(getByTestId(IMAGE_MODAL_TARGET_TEST_ID)).toHaveTextContent(recipeColumnsNames.image);
  });

  test('passes different button icons correctly', async () => {
    const customOverlayButton: ImageButtonConfig = {
      icon: 'image-edit',
      labelKey: 'recipe.roundButton.photo',
    };
    const { getByTestId, queryByTestId } = await renderRecipeImage({
      overlayButton: customOverlayButton,
    });

    assertContainerStructure(getByTestId, queryByTestId);
    assertButtonStructure(getByTestId, queryByTestId, true, customOverlayButton.icon);

    await fireEvent.press(getByTestId('RecipeImage::RoundButton::OnPressFunction'));
    expect(getByTestId(IMAGE_MODAL_TARGET_TEST_ID)).toHaveTextContent(recipeColumnsNames.image);
  });

  test('handles different image URIs and maintains state correctly', async () => {
    const { getByTestId, queryByTestId, rerender } = await renderRecipeImage();

    assertContainerStructure(getByTestId, queryByTestId);

    const newImageUri = 'https://example.com/new-recipe-image.jpg';
    await rerender(<RecipeImage imgUri={newImageUri} overlayButton={sampleOverlayButton} />);

    assertContainerStructure(getByTestId, queryByTestId, newImageUri);
    assertButtonStructure(getByTestId, queryByTestId);

    await rerender(<RecipeImage imgUri={emptyImageUri} overlayButton={sampleOverlayButton} />);

    assertContainerStructure(getByTestId, queryByTestId, emptyImageUri, false);
    assertButtonStructure(getByTestId, queryByTestId);
  });

  test('shows the translated button label when there is no image', async () => {
    const { getByTestId } = await renderRecipeImage({ imgUri: emptyImageUri });

    expect(getByTestId('RecipeImage::RoundButton::Label').props.children).toEqual(
      'recipe.roundButton.photo'
    );
    expect(getByTestId('RecipeImage::RoundButton::HideLabel').props.children).toEqual('false');
  });

  test('hides the button label once the image loads', async () => {
    const { getByTestId } = await renderRecipeImage({ imgUri: emptyImageUri });

    await simulateImageLoadSuccess(getByTestId);

    expect(getByTestId('RecipeImage::RoundButton::HideLabel').props.children).toEqual('true');
  });

  test('hides the button label when an image uri is provided', async () => {
    const { getByTestId } = await renderRecipeImage();

    expect(getByTestId('RecipeImage::RoundButton::HideLabel').props.children).toEqual('true');
  });

  test('handles rapid image load state changes without errors', async () => {
    const { getByTestId, queryByTestId } = await renderRecipeImage();

    await simulateImageLoadSuccess(getByTestId);
    await simulateImageLoadError(getByTestId);

    assertContainerStructure(getByTestId, queryByTestId, sampleImageUri, false);
    assertButtonStructure(getByTestId, queryByTestId);

    await fireEvent.press(getByTestId('RecipeImage::RoundButton::OnPressFunction'));
    expect(getByTestId(IMAGE_MODAL_TARGET_TEST_ID)).toHaveTextContent(recipeColumnsNames.image);
  });

  test('shows placeholder after load error', async () => {
    const { getByTestId, queryByTestId } = await renderRecipeImage();

    assertContainerStructure(getByTestId, queryByTestId);

    await simulateImageLoadSuccess(getByTestId);
    assertContainerStructure(getByTestId, queryByTestId);

    await simulateImageLoadError(getByTestId);
    assertContainerStructure(getByTestId, queryByTestId, sampleImageUri, false);
  });

  test('handles edge cases with various image URI formats', async () => {
    const edgeCaseUris = [
      { uri: 'file:///local/path/image.jpg', expectImage: true },
      { uri: 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD...', expectImage: true },
      { uri: 'content://media/external/images/media/1234', expectImage: true },
      {
        uri: 'https://example.com/image-with-special-chars%20and%20symbols.jpg',
        expectImage: true,
      },
      { uri: '', expectImage: false },
    ];

    for (const { uri, expectImage } of edgeCaseUris) {
      const { getByTestId, queryByTestId, unmount } = await renderRecipeImage({ imgUri: uri });

      assertContainerStructure(getByTestId, queryByTestId, uri, expectImage);
      assertButtonStructure(getByTestId, queryByTestId, true);
      await fireEvent.press(getByTestId('RecipeImage::RoundButton::OnPressFunction'));
      expect(getByTestId(IMAGE_MODAL_TARGET_TEST_ID)).toHaveTextContent(recipeColumnsNames.image);

      await unmount();
    }
  });

  describe('crop button', () => {
    test('is shown next to the overlay button when an image is displayed', async () => {
      const onCrop = jest.fn();
      const { getByTestId } = await renderRecipeImage({ onCrop });

      expect(getByTestId('RecipeImage::Crop::RoundButton::Icon')).toHaveTextContent(Icons.cropIcon);
      expect(getByTestId('RecipeImage::Crop::RoundButton::Label')).toHaveTextContent(
        'recipe.roundButton.crop'
      );
      expect(getByTestId('RecipeImage::Crop::RoundButton::HideLabel')).toHaveTextContent('true');
    });

    test('calls onCrop when pressed', async () => {
      const onCrop = jest.fn();
      const { getByTestId } = await renderRecipeImage({ onCrop });

      await fireEvent.press(getByTestId('RecipeImage::Crop::RoundButton::OnPressFunction'));

      expect(onCrop).toHaveBeenCalledTimes(1);
    });

    test.each([
      ['without onCrop', {}],
      ['when there is no image', { imgUri: emptyImageUri, onCrop: jest.fn() }],
      ['without an overlay button', { overlayButton: undefined, onCrop: jest.fn() }],
    ])('is hidden %s', async (_case, props) => {
      const { queryByTestId } = await renderRecipeImage(props);

      expect(queryByTestId('RecipeImage::Crop::RoundButton::Icon')).toBeNull();
    });

    test('disappears when the image fails to load', async () => {
      const { getByTestId, queryByTestId } = await renderRecipeImage({ onCrop: jest.fn() });

      await simulateImageLoadError(getByTestId);

      expect(queryByTestId('RecipeImage::Crop::RoundButton::Icon')).toBeNull();
    });
  });

  test('maintains component stability during prop changes', async () => {
    const { getByTestId, queryByTestId, rerender } = await renderRecipeImage();

    assertContainerStructure(getByTestId, queryByTestId);
    assertButtonStructure(getByTestId, queryByTestId);

    const newUri = 'https://example.com/different-image.jpg';
    const newOverlayButton: ImageButtonConfig = {
      icon: 'image-plus',
      labelKey: 'recipe.roundButton.photo',
    };

    await rerender(<RecipeImage imgUri={newUri} overlayButton={newOverlayButton} />);

    assertContainerStructure(getByTestId, queryByTestId, newUri);
    assertButtonStructure(getByTestId, queryByTestId, true, newOverlayButton.icon);

    await fireEvent.press(getByTestId('RecipeImage::RoundButton::OnPressFunction'));
    expect(getByTestId(IMAGE_MODAL_TARGET_TEST_ID)).toHaveTextContent(recipeColumnsNames.image);

    await rerender(<RecipeImage imgUri={newUri} />);

    assertButtonStructure(getByTestId, queryByTestId, false);
    assertContainerStructure(getByTestId, queryByTestId, newUri);
  });
});
