import React, { ReactNode } from 'react';
import { TouchableOpacity, Text, View, ActivityIndicator } from 'react-native';
import { theme } from '../../theme/theme';

interface ButtonProps {
  buttonName: string;
  icon?: ReactNode | string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'circular';
  disabled?: boolean;
  loading?: boolean;
  style?: any;
  textStyle?: any;
}

export const Button: React.FC<ButtonProps> = ({
  buttonName,
  icon,
  onPress,
  variant = 'primary',
  disabled = false,
  loading = false,
  style,
  textStyle,
}) => {
  const getButtonStyle = () => {
    const baseStyle = {
      alignItems: 'center' as const,
      justifyContent: 'center' as const,
      flexDirection: 'row' as const,
      opacity: disabled || loading ? 0.5 : 1,
    };

    if (variant === 'circular') {
      return {
        ...baseStyle,
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: theme.colors.black, // Default, can be overridden by style prop
        shadowColor: theme.colors.black,
        shadowOffset: {
          width: 0,
          height: 4,
        },
        shadowOpacity: 0.2,
        shadowRadius: 8,
        elevation: 6,
      };
    }

    if (variant === 'secondary') {
      return {
        ...baseStyle,
        backgroundColor: 'transparent',
        paddingVertical: theme.spacing.xs + 2, // Reduced height
        paddingHorizontal: theme.spacing.md,
        borderRadius: theme.borderRadius.md,
      };
    }

    // Primary variant
    return {
      ...baseStyle,
      backgroundColor: theme.colors.black,
      paddingVertical: theme.spacing.sm + 4, // Reduced height (was md + 12)
      paddingHorizontal: theme.spacing.lg,
      borderRadius: theme.borderRadius.md,
      shadowColor: theme.colors.black,
      shadowOffset: {
        width: 0,
        height: 4,
      },
      shadowOpacity: 0.25,
      shadowRadius: 8,
      elevation: 6,
    };
  };

  const getTextStyle = () => {
    if (variant === 'secondary') {
      return {
        fontSize: 15,
        fontWeight: '600' as const,
        color: theme.colors.gray.dark,
        letterSpacing: 0.5,
      };
    }

    if (variant === 'circular') {
      return {
        fontSize: 28,
        fontWeight: '700' as const,
        color: theme.colors.white,
      };
    }

    // Primary variant
    return {
      fontSize: 16,
      fontWeight: '700' as const,
      color: theme.colors.white,
      letterSpacing: 0.5,
    };
  };

  const renderIcon = () => {
    if (!icon) return null;

    if (typeof icon === 'string') {
      const iconColor =
        variant === 'circular' || variant === 'primary'
          ? theme.colors.white
          : variant === 'secondary'
          ? theme.colors.black
          : theme.colors.black;

      return (
        <Text
          style={{
            fontSize: variant === 'circular' ? 28 : 24,
            color: iconColor,
            marginRight: variant === 'circular' ? 0 : theme.spacing.sm,
          }}>
          {icon}
        </Text>
      );
    }

    return (
      <View
        style={{
          marginRight: variant === 'circular' ? 0 : theme.spacing.sm,
        }}>
        {icon}
      </View>
    );
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled || loading}
      style={[getButtonStyle(), style]}
      activeOpacity={0.8}>
      {loading ? (
        <ActivityIndicator
          size="small"
          color={variant === 'primary' || variant === 'circular' ? theme.colors.white : theme.colors.black}
        />
      ) : variant === 'circular' ? (
        renderIcon() || (
          <Text style={[getTextStyle(), textStyle]}>{buttonName}</Text>
        )
      ) : (
        <>
          {icon && renderIcon()}
          <Text style={[getTextStyle(), textStyle]}>{buttonName}</Text>
        </>
      )}
    </TouchableOpacity>
  );
};
