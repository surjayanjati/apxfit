import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { theme } from '../theme/theme';

interface TabSwitchProps {
  options: Array<{
    value: string;
    label: string;
  }>;
  selectedValue: string;
  onValueChange: (value: string) => void;
  containerStyle?: any;
}

export const TabSwitch: React.FC<TabSwitchProps> = ({
  options,
  selectedValue,
  onValueChange,
  containerStyle,
}) => {
  return (
    <View
      style={[
        {
          flexDirection: 'row',
          backgroundColor: theme.colors.gray.light,
          borderRadius: theme.borderRadius.md,
          padding: theme.spacing.xs,
          gap: theme.spacing.xs,
        },
        containerStyle,
      ]}>
      {options.map((option) => (
        <TouchableOpacity
          key={option.value}
          onPress={() => onValueChange(option.value)}
          style={{
            flex: 1,
            paddingVertical: theme.spacing.sm,
            borderRadius: theme.borderRadius.sm,
            backgroundColor: selectedValue === option.value ? theme.colors.gray.dark : 'transparent',
            alignItems: 'center',
          }}
          activeOpacity={0.7}>
          <Text
            style={{
              fontSize: 16,
              fontWeight: '600',
              color: selectedValue === option.value ? theme.colors.white : theme.colors.gray.dark,
            }}>
            {option.label}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};
