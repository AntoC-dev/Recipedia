/**
 * RecipePreparation - Preparation steps display + editable building blocks
 *
 * This file exposes the pieces the Recipe screen composes for preparation
 * steps. The recipe form drives row-level state through per-row
 * `useController` subscriptions, so the organism no longer owns the array
 * orchestration. Instead it provides:
 *
 * - `RecipePreparation` (default): read-only render of a preparation steps
 *   array.
 * - `EditableStep`: a single editable step in a contained card, with blur-commit title + description inputs, up/down
 *   move buttons and a delete button. Used by the per-row field wrapper.
 * - `PreparationSection`: prefix-text frame around the editable rows, with the
 *   add button and, with `withScan`, the OCR scan button.
 *
 * @module components/organisms/RecipePreparation
 */

import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Card, HelperText, IconButton, Text, useTheme } from 'react-native-paper';
import { preparationStepElement, recipeColumnsNames } from '@customTypes/DatabaseElementTypes';
import {
  recipeButtonStyles,
  recipeTextRenderStyles,
  recipeSectionHeaderVariant,
} from '@styles/recipeComponents';
import { padding } from '@styles/spacing';
import { RoundButton } from '@components/atomic/RoundButton';
import { ScanButton } from '@components/molecules/ScanButton';
import { Icons } from '@assets/Icons';
import { CustomTextInput } from '@components/atomic/CustomTextInput';
import { useI18n } from '@utils/i18n';

const TEST_ID = 'RecipePreparation';

/**
 * Props for the read-only RecipePreparation component.
 */
export interface RecipePreparationProps {
  steps: preparationStepElement[];
}

/**
 * Props for the editable section frame (prefix text + add round button).
 */
export interface PreparationSectionProps {
  prefixText: string;
  children: React.ReactNode;
  onAddStep: () => void;
  /** Whether the step list is empty; with `withScan`, the add button becomes "add manually". */
  isEmpty?: boolean;
  /** Renders the OCR scan button for the preparation field (OCR mode) */
  withScan?: boolean;
}

/**
 * Props for a single editable preparation step row.
 */
export interface EditableStepProps {
  index: number;
  title: string;
  description: string;
  /** Live per-keystroke title write (value only, does not mark the row touched). */
  onTitleChange: (title: string) => void;
  /** Live per-keystroke description write (value only, does not mark the row touched). */
  onDescriptionChange: (description: string) => void;
  onTitleCommit: (title: string) => void;
  onDescriptionCommit: (description: string) => void;
  onRemove: () => void;
  /** Moves the step one position up; omitted on the first step, which disables the button. */
  onMoveUp?: () => void;
  /**
   * Moves the step one position down; omitted on the last step, which disables the button.
   * With both move handlers omitted (single step), the move buttons are hidden.
   */
  onMoveDown?: () => void;
  /** Optional translated inline error for the step's description (required by schema). */
  descriptionError?: string;
}

/**
 * Read-only preparation steps. Renders each step's numbered title and
 * description in a vertical stack.
 */
export function RecipePreparation({ steps }: RecipePreparationProps) {
  const testId = TEST_ID + `::ReadOnlyStep`;
  return (
    <View style={recipeTextRenderStyles.containerSection}>
      {steps.map((item, index) => (
        <View key={index} style={recipeTextRenderStyles.containerSection}>
          <Text
            testID={testId + `::${index}::SectionTitle`}
            variant='titleLarge'
            style={recipeTextRenderStyles.headlineElement}
            accessible={true}
          >
            {index + 1}) {item.title}
          </Text>
          <Text
            testID={testId + `::${index}::SectionParagraph`}
            variant='titleMedium'
            style={recipeTextRenderStyles.containerElement}
            accessible={true}
          >
            {item.description}
          </Text>
        </View>
      ))}
    </View>
  );
}

/**
 * Section frame for editable preparation: the prefix label, the caller's
 * mapped rows, then the round add button. `withScan` (OCR mode) adds a scan
 * button beside it; with `isEmpty`, the add button becomes "add manually".
 */
export function PreparationSection({
  prefixText,
  children,
  onAddStep,
  isEmpty,
  withScan,
}: PreparationSectionProps) {
  const { t } = useI18n();
  const addManually = withScan && isEmpty;
  return (
    <View style={recipeTextRenderStyles.containerSection}>
      <Text
        testID={`${TEST_ID}::PrefixText`}
        variant={recipeSectionHeaderVariant}
        style={[recipeTextRenderStyles.containerElement, stepStyles.prefixText]}
      >
        {prefixText}
      </Text>
      {children}
      <View style={recipeButtonStyles.roundButtonsContainer}>
        {withScan ? (
          <ScanButton
            testID={`${TEST_ID}::OpenModal`}
            field={recipeColumnsNames.preparation}
            style={recipeButtonStyles.roundButton}
          />
        ) : null}
        <RoundButton
          testID={`${TEST_ID}::AddButton`}
          icon={addManually ? Icons.pencilIcon : Icons.plusIcon}
          onPressFunction={onAddStep}
          label={t(addManually ? 'recipe.roundButton.addManually' : 'recipe.roundButton.newStep')}
          style={recipeButtonStyles.roundButton}
        />
      </View>
    </View>
  );
}

/**
 * Single editable preparation step. Inputs live-commit their value on every
 * keystroke via `CustomTextInput.onChangeText` and re-commit + mark touched on
 * blur via `onEndEditing` — mirroring `RecipeText` so a Save tap with an
 * unfocused-but-typed input still persists the latest text (`Keyboard.dismiss`
 * / Android `hideKeyboard` cannot guarantee a synchronous blur over the RN
 * bridge). The caller wires these to a per-row form controller, so a keystroke
 * in one step never triggers a re-render of any sibling row.
 */
export function EditableStep({
  index,
  title,
  description,
  onTitleChange,
  onDescriptionChange,
  onTitleCommit,
  onDescriptionCommit,
  onRemove,
  onMoveUp,
  onMoveDown,
  descriptionError,
}: EditableStepProps) {
  const testId = `${TEST_ID}::EditableStep::${index}`;
  const { t } = useI18n();
  const { colors } = useTheme();
  const canMove = onMoveUp !== undefined || onMoveDown !== undefined;

  return (
    <View testID={testId} collapsable={false}>
      <Card
        mode='contained'
        style={[stepStyles.card, { backgroundColor: colors.elevation.level1 }]}
      >
        <Card.Title
          title={`${t('preparationStep')} ${index + 1}`}
          titleVariant='titleMedium'
          titleStyle={{ color: colors.primary }}
          right={props => (
            <View style={stepStyles.actions}>
              {canMove ? (
                <View style={stepStyles.moveActions}>
                  <IconButton
                    {...props}
                    testID={testId + `::MoveUpButton`}
                    icon={Icons.arrowUp}
                    accessibilityLabel={t('preparationMoveStepUp', { number: index + 1 })}
                    disabled={!onMoveUp}
                    onPress={onMoveUp}
                  />
                  <IconButton
                    {...props}
                    testID={testId + `::MoveDownButton`}
                    icon={Icons.arrowDown}
                    accessibilityLabel={t('preparationMoveStepDown', { number: index + 1 })}
                    disabled={!onMoveDown}
                    onPress={onMoveDown}
                  />
                </View>
              ) : null}
              <IconButton
                {...props}
                testID={testId + `::DeleteButton`}
                icon={Icons.trashIcon}
                iconColor={colors.error}
                accessibilityLabel={t('preparationDeleteStep', { number: index + 1 })}
                onPress={onRemove}
              />
            </View>
          )}
        />
        <Card.Content style={stepStyles.content}>
          <Text testID={testId + `::Title`} variant='labelLarge'>
            {t('preparationStepTitle')}
          </Text>
          <CustomTextInput
            testID={testId + `::TextInputTitle`}
            value={title}
            onChangeText={onTitleChange}
            onEndEditing={onTitleCommit}
            multiline={true}
          />
          <Text testID={testId + `::Content`} variant='labelLarge'>
            {t('preparationStepContent')}
          </Text>
          <CustomTextInput
            testID={testId + `::TextInputContent`}
            value={description}
            onChangeText={onDescriptionChange}
            onEndEditing={onDescriptionCommit}
            multiline={true}
            error={!!descriptionError}
          />
          {descriptionError ? (
            <HelperText testID={testId + `::DescriptionError`} type='error' visible={true}>
              {descriptionError}
            </HelperText>
          ) : null}
        </Card.Content>
      </Card>
    </View>
  );
}

const stepStyles = StyleSheet.create({
  prefixText: { paddingBottom: padding.large },
  card: { marginBottom: padding.large },
  content: { gap: padding.small },
  actions: { flexDirection: 'row' },
  moveActions: { flexDirection: 'row', marginRight: padding.small },
});
