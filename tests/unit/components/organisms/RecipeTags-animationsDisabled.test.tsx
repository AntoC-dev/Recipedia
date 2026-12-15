import { waitFor } from '@testing-library/react-native';
import { renderWithRecipeDialogs } from '@mocks/context/RecipeDialogsHarness';
import { RecipeTags } from '@components/organisms/RecipeTags';
import React from 'react';
import { padding } from '@styles/spacing';

jest.mock('@utils/Constants', () =>
  require('@mocks/utils/Constants-mock').animationsDisabledConstantsMock()
);
jest.mock('@components/atomic/RoundButton', () => ({
  RoundButton: require('@mocks/components/atomic/RoundButton-mock').roundButtonMock,
}));
jest.mock('@components/molecules/TextInputWithDropDown', () => ({
  TextInputWithDropDown: require('@mocks/components/molecules/TextInputWithDropDown-mock.tsx')
    .TextInputWithDropDownMock,
}));
jest.mock('@expo/vector-icons', () => require('@mocks/deps/expo-vector-icons-mock'));

describe('RecipeTags with animations disabled', () => {
  it('renders sortable chips without enter or exit animations', async () => {
    const { getByTestId } = await renderWithRecipeDialogs(
      <RecipeTags
        type='addOrEdit'
        tagsList={['Healthy', 'Seafood']}
        randomTags=''
        addNewTag={jest.fn()}
        removeTag={jest.fn()}
        moveTag={jest.fn()}
      />
    );

    await waitFor(() => {
      expect(getByTestId('Sortable::Props')).toBeTruthy();
    });
    expect(JSON.parse(getByTestId('Sortable::Props').props.children)).toEqual({
      flexDirection: 'row',
      flexWrap: 'wrap',
      columnGap: padding.medium,
      rowGap: padding.medium,
      inactiveItemOpacity: 1,
      itemEntering: null,
      itemExiting: null,
    });
  });
});
