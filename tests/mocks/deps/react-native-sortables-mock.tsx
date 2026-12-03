import React from 'react';
import { Button, Text, View } from 'react-native';
import type { SortableFlexProps } from 'react-native-sortables';

const mockDragEndIndices = { fromIndex: 0, toIndex: 1 };

export function setMockDragEndIndices(fromIndex: number, toIndex: number) {
  mockDragEndIndices.fromIndex = fromIndex;
  mockDragEndIndices.toIndex = toIndex;
}

function SortableFlexMock({ children, onDragEnd, ...props }: SortableFlexProps) {
  return (
    <View testID='Sortable::Flex'>
      <Text testID='Sortable::Props'>{JSON.stringify(props)}</Text>
      {children}
      {onDragEnd ? (
        <Button
          testID='Sortable::DragEnd'
          title='Drag end'
          onPress={() =>
            onDragEnd({
              key: String(mockDragEndIndices.fromIndex),
              fromIndex: mockDragEndIndices.fromIndex,
              toIndex: mockDragEndIndices.toIndex,
              indexToKey: [],
              keyToIndex: {},
              order: data => data,
            })
          }
        />
      ) : null}
    </View>
  );
}

const Sortable = { Flex: SortableFlexMock };

export default Sortable;
