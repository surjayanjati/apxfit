import React, { ReactNode } from 'react';
import { TouchableOpacity, View, Text, ActivityIndicator } from 'react-native';
import { theme } from '../../theme/theme';

interface IconButtonProps {
  icon: ReactNode | string;
  onPress?: () => void;
  size?: number;
  backgroundColor?: string;
  iconColor?: string;
  disabled?: boolean;
  loading?: boolean;
  style?: any;
  asIcon?: boolean; // When true, renders without TouchableOpacity wrapper
}

export const IconButton: React.FC<IconButtonProps> = ({
  icon,
  onPress,
  size = 56,
  backgroundColor = theme.colors.black,
  iconColor = theme.colors.white,
  disabled = false,
  loading = false,
  style,
  asIcon = false,
}) => {
  const renderIcon = () => {
    if (loading) {
      return (
        <ActivityIndicator
          size="small"
          color={iconColor}
        />
      );
    }

    if (typeof icon === 'string') {
      return (
        <Text
          style={{
            fontSize: size * 0.5,
            color: iconColor,
            fontWeight: '700',
          }}>
          {icon}
        </Text>
      );
    }

    return icon;
  };

  const containerStyle = {
    width: size,
    height: size,
    borderRadius: size / 2,
    backgroundColor,
    justifyContent: 'center' as const,
    alignItems: 'center' as const,
    shadowColor: theme.colors.black,
    shadowOffset: {
      width: 0,
      height: asIcon ? 2 : 4,
    },
    shadowOpacity: asIcon ? 0.2 : 0.2,
    shadowRadius: asIcon ? 4 : 8,
    elevation: asIcon ? 3 : 6,
    opacity: disabled || loading ? 0.5 : 1,
  };

  if (asIcon || !onPress) {
    return (
      <View style={[containerStyle, style]}>
        {renderIcon()}
      </View>
    );
  }

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled || loading}
      style={[containerStyle, style]}
      activeOpacity={0.8}>
      {renderIcon()}
    </TouchableOpacity>
  );
};
