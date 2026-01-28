import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { theme } from '../theme/theme';

interface PickerInputProps {
  label: string;
  value: string;
  placeholder: string;
  onPress?: () => void;
  showUnderline?: boolean;
  disabled?: boolean;
  containerStyle?: object;
}

export const PickerInput: React.FC<PickerInputProps> = ({
  label,
  value,
  placeholder,
  onPress,
  showUnderline = true,
  disabled = false,
  containerStyle,
}) => {
  const rowStyle = {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    justifyContent: 'space-between' as const,
    paddingVertical: theme.spacing.md,
    paddingHorizontal: theme.spacing.sm,
    borderBottomWidth: showUnderline ? 1 : 0,
    borderBottomColor: theme.colors.gray.medium,
  };

  const textStyle = {
    fontSize: 18 as const,
    fontWeight: '600' as const,
    color: (value ? theme.colors.black : theme.colors.gray.medium) as string,
  };

  const arrowColor = disabled ? theme.colors.gray.medium : theme.colors.black;

  const content = (
    <>
      <Text style={textStyle}>{value || placeholder}</Text>
      <Text style={{ fontSize: 20, color: arrowColor }}>▼</Text>
    </>
  );

  return (
    <View style={[{ marginBottom: showUnderline ? theme.spacing.md : 0 }, containerStyle]}>
      {!!label && (
        <Text
          style={{
            fontSize: 16,
            fontWeight: '600',
            color: theme.colors.black,
            marginBottom: theme.spacing.sm,
          }}>
          {label}
        </Text>
      )}
      {disabled ? (
        <View style={rowStyle}>{content}</View>
      ) : (
        <TouchableOpacity onPress={onPress} style={rowStyle} activeOpacity={0.7}>
          {content}
        </TouchableOpacity>
      )}
    </View>
  );
};
