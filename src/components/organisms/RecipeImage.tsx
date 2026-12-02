/**
 * RecipeImage - Recipe image display with dynamic overlay button positioning
 *
 * A specialized image component designed for recipe display with smart button positioning
 * based on image load state. Features automatic fallback handling for invalid images
 * and context-aware button placement for optimal user experience.
 *
 * Key Features:
 * - Dynamic button positioning based on image validity
 * - Automatic image load state detection
 * - Fallback handling for invalid or missing images
 * - Overlay button opens the image modal through `RecipeDialogsContext` (a provider is required when it is set)
 * - Responsive height scaling based on screen size
 * - Overlay button with proper accessibility
 * - Theme-integrated image background handling
 *
 * @example
 * ```typescript
 * // Recipe image with edit functionality
 * <RecipeImage
 *   imgUri={recipe.image_Source}
 *   overlayButton={{ icon: "camera", labelKey: "recipe.roundButton.photo" }}
 * />
 *
 * // Read-only recipe image
 * <RecipeImage imgUri={recipe.image_Source} />
 * ```
 */

import { StyleSheet, View } from 'react-native';
import React from 'react';
import { recipeColumnsNames } from '@customTypes/DatabaseElementTypes';
import { useRecipeDialogs } from '@context/RecipeDialogsContext';
import { IconName, Icons } from '@assets/Icons';
import { CustomImage } from '@components/atomic/CustomImage';
import { RoundButton } from '@components/atomic/RoundButton';
import { padding, screenHeight } from '@styles/spacing';
import { useI18n } from '@utils/i18n';

/** Icon and label translation key of the recipe image overlay button */
export type ImageButtonConfig = {
  icon: IconName;
  labelKey: string;
};

/**
 * Props for the RecipeImage component
 */
export type RecipeImageProps = {
  /** URI or path to the recipe image */
  imgUri: string;
  /** Optional overlay button; its label is shown below the button only when no image is displayed */
  overlayButton?: ImageButtonConfig;
  /** Crop action for the current image, shown next to the overlay button only while an image is displayed */
  onCrop?: () => void;
};

/**
 * RecipeImage component for recipe image display with smart button positioning
 *
 * @param props - The component props
 * @returns JSX element representing a recipe image with dynamic overlay button
 */
export function RecipeImage({ imgUri, overlayButton, onCrop }: RecipeImageProps) {
  const { t } = useI18n();
  const [validUri, setValidUri] = React.useState(imgUri.length > 0);

  const imageTestID = 'RecipeImage';
  return (
    <View style={styles.recipeImageContainer} testID={imageTestID}>
      <CustomImage
        testID={imageTestID}
        uri={imgUri}
        hidePlaceholder={overlayButton !== undefined}
        onLoadError={() => {
          setValidUri(false);
        }}
        onLoadSuccess={() => setValidUri(true)}
      />
      {overlayButton ? (
        <View style={validUri ? styles.topRightButtonContainer : styles.centerButtonContainer}>
          {validUri && onCrop ? (
            <RoundButton
              testID={imageTestID + '::Crop'}
              icon={Icons.cropIcon}
              onPressFunction={onCrop}
              label={t('recipe.roundButton.crop')}
              hideLabel
            />
          ) : null}
          <ImageOverlayButton testID={imageTestID} config={overlayButton} hideLabel={validUri} />
        </View>
      ) : null}
    </View>
  );
}

function ImageOverlayButton({
  testID,
  config,
  hideLabel,
}: {
  testID: string;
  config: ImageButtonConfig;
  hideLabel: boolean;
}) {
  const { t } = useI18n();
  const { openImageModal } = useRecipeDialogs();
  return (
    <RoundButton
      testID={testID}
      icon={config.icon}
      onPressFunction={() => openImageModal(recipeColumnsNames.image)}
      label={t(config.labelKey)}
      hideLabel={hideLabel}
    />
  );
}

const styles = StyleSheet.create({
  recipeImageContainer: { height: screenHeight / 2 },
  centerButtonContainer: {
    position: 'absolute',
    top: 0,
    right: 0,
    left: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
  },
  topRightButtonContainer: {
    position: 'absolute',
    flexDirection: 'row',
    gap: padding.small,
    top: padding.small,
    right: padding.small,
  },
});
