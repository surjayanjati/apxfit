import React from 'react';
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  FlatList,
  ListRenderItemInfo,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { theme } from '../../theme/theme';

interface ValuePickerBottomSheetProps {
  visible: boolean;
  onClose: () => void;
  title: string;
  data: number[];
  selectedValue: number;
  onSelect: (value: number) => void;
  unit: string;
  initialScrollIndex?: number;
}

const ITEM_HEIGHT = 56;

export const ValuePickerBottomSheet: React.FC<ValuePickerBottomSheetProps> = ({
  visible,
  onClose,
  title,
  data,
  selectedValue,
  onSelect,
  unit,
  initialScrollIndex,
}) => {
  const insets = useSafeAreaInsets();

  const handleSelect = (value: number) => {
    onSelect(value);
    onClose();
  };

  const renderItem = ({ item }: ListRenderItemInfo<number>) => (
    <TouchableOpacity
      onPress={() => handleSelect(item)}
      style={{
        paddingVertical: theme.spacing.md,
        paddingHorizontal: theme.spacing.lg,
        backgroundColor: selectedValue === item ? theme.colors.gray.dark : 'transparent',
        borderRadius: theme.borderRadius.md,
        marginVertical: theme.spacing.xs,
      }}
      activeOpacity={0.7}>
      <Text
        style={{
          fontSize: 18,
          fontWeight: selectedValue === item ? '700' : '600',
          color: selectedValue === item ? theme.colors.white : theme.colors.black,
          textAlign: 'center',
        }}>
        {item} {unit}
      </Text>
    </TouchableOpacity>
  );

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="slide"
      onRequestClose={onClose}>
      <View
        style={{
          flex: 1,
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          justifyContent: 'flex-end',
        }}>
        <View
          style={{
            backgroundColor: theme.colors.white,
            borderTopLeftRadius: theme.borderRadius.xl,
            borderTopRightRadius: theme.borderRadius.xl,
            padding: theme.spacing.lg,
            paddingBottom: insets.bottom + theme.spacing.lg,
            maxHeight: '50%',
          }}>
          {/* Bottom Sheet Handle */}
          <View
            style={{
              width: 40,
              height: 4,
              backgroundColor: theme.colors.gray.medium,
              borderRadius: 2,
              alignSelf: 'center',
              marginTop: -theme.spacing.sm,
              marginBottom: theme.spacing.md,
            }}
          />

          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: theme.spacing.lg,
            }}>
            <Text
              style={{
                fontSize: 20,
                fontWeight: '800',
                color: theme.colors.black,
              }}>
              {title}
            </Text>
            <TouchableOpacity
              onPress={onClose}
              style={{
                width: 24,
                height: 24,
                borderRadius: 12,
                backgroundColor: theme.colors.gray.light,
                justifyContent: 'center',
                alignItems: 'center',
              }}>
              <Text style={{ fontSize: 18, fontWeight: '700', color: theme.colors.black }}>
                ✕
              </Text>
            </TouchableOpacity>
          </View>

          <FlatList
            data={data}
            keyExtractor={(item) => item.toString()}
            showsVerticalScrollIndicator={true}
            initialScrollIndex={
              initialScrollIndex ??
              (data.includes(selectedValue) ? Math.min(data.indexOf(selectedValue), data.length - 1) : 0)
            }
            getItemLayout={(_d, index) => ({
              length: ITEM_HEIGHT,
              offset: ITEM_HEIGHT * index,
              index,
            })}
            renderItem={renderItem}
          />
        </View>
      </View>
    </Modal>
  );
};
