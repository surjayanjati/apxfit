import React from 'react';
import { View, Text, TextInput, TouchableOpacity, TextInputProps } from 'react-native';
import { theme } from '../theme/theme';

interface TextInputModuleProps extends TextInputProps {
  label: string;
  value: string;
  onChangeText?: (text: string) => void;
  placeholder: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  onPress?: () => void;
  editable?: boolean;
  helperText?: string;
  error?: string;
  containerStyle?: object;
  inputStyle?: object;
}

export const TextInputModule: React.FC<TextInputModuleProps> = ({
  label,
  value,
  onChangeText,
  placeholder,
  leftIcon,
  rightIcon,
  onPress,
  editable = true,
  helperText,
  error,
  containerStyle,
  inputStyle,
  ...textInputProps
}) => {
  const Component = onPress ? TouchableOpacity : View;
  const isInteractive = !editable || !!onPress;

  return (
    <View style={containerStyle}>
      {/* Label */}
      <Text
        style={{
          fontSize: 16,
          fontWeight: '600',
          color: theme.colors.black,
          marginBottom: theme.spacing.sm,
        }}>
        {label}
      </Text>

      {/* Input Container */}
      <Component
        onPress={onPress}
        activeOpacity={onPress ? 0.7 : 1}
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          backgroundColor: theme.colors.gray.light,
          borderRadius: theme.borderRadius.md,
          borderWidth: 1,
          borderColor: error ? '#FF3B30' : theme.colors.gray.medium,
          paddingVertical: theme.spacing.md + 4,
          paddingHorizontal: theme.spacing.md,
        }}>
        
        {/* Left Icon */}
        {leftIcon && (
          <View style={{ marginRight: theme.spacing.sm }}>
            {leftIcon}
          </View>
        )}

        {/* Text Input or Display Text */}
        {isInteractive ? (
          <Text
            style={[
              {
                flex: 1,
                fontSize: 16,
                color: value ? theme.colors.black : theme.colors.gray.medium,
              },
              inputStyle,
            ]}>
            {value || placeholder}
          </Text>
        ) : (
          <TextInput
            value={value}
            onChangeText={onChangeText}
            placeholder={placeholder}
            placeholderTextColor={theme.colors.gray.medium}
            selectionColor={theme.colors.black}
            editable={editable}
            style={[
              {
                flex: 1,
                fontSize: 16,
                color: theme.colors.black,
              },
              inputStyle,
            ]}
            {...textInputProps}
          />
        )}

        {/* Right Icon */}
        {rightIcon && (
          <View style={{ marginLeft: theme.spacing.sm }}>
            {rightIcon}
          </View>
        )}
      </Component>

      {/* Helper Text or Error */}
      {(helperText || error) && (
        <Text
          style={{
            fontSize: 13,
            fontWeight: '400',
            color: error ? '#FF3B30' : theme.colors.gray.dark,
            marginTop: theme.spacing.xs,
            paddingLeft: theme.spacing.xs,
          }}>
          {error || helperText}
        </Text>
      )}
    </View>
  );
};
