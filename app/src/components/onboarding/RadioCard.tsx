import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { theme } from '../../theme/theme';

interface RadioCardProps {
  isSelected: boolean;
  onPress: () => void;
  showRecommended?: boolean;
  leftIcon?: React.ReactNode;
  title: string;
  description?: string;
  showUnderline?: boolean;
}

export const RadioCard: React.FC<RadioCardProps> = ({
  isSelected,
  onPress,
  showRecommended = false,
  leftIcon,
  title,
  description,
  showUnderline = true,
}) => {
  return (
    <>
      <TouchableOpacity
        onPress={onPress}
        style={{
          paddingVertical: theme.spacing.md,
          paddingHorizontal: theme.spacing.sm,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          position: 'relative',
        }}
        activeOpacity={0.7}>
        
        {/* Recommended Badge */}
        {showRecommended && (
          <View
            style={{
              position: 'absolute',
              top: theme.spacing.xs,
              right: theme.spacing.xs,
              backgroundColor: theme.colors.gray.dark,
              paddingHorizontal: theme.spacing.xs + 2,
              paddingVertical: 2,
              borderRadius: theme.borderRadius.sm,
              zIndex: 1,
            }}>
            <Text
              style={{
                ...theme.typography.caption,
                color: theme.colors.white,
                textTransform: 'uppercase',
              }}>
              Recommended
            </Text>
          </View>
        )}

        {/* Content Section */}
        <View style={{ 
          flexDirection: 'row', 
          alignItems: 'center', 
          flex: 1, 
          marginRight: theme.spacing.lg,
          paddingRight: showRecommended ? 80 : 0, // Add padding if recommended badge is present
        }}>
          {leftIcon && (
            <View style={{ marginRight: theme.spacing.md }}>
              {leftIcon}
            </View>
          )}
          
          <View style={{ flex: 1 }}>
            <Text
              style={{
                fontSize: 18,
                fontWeight: '600',
                color: theme.colors.black,
                marginBottom: description ? theme.spacing.xs : 0,
              }}>
              {title}
            </Text>
            {description && (
              <Text
                style={{
                  fontSize: 14,
                  fontWeight: '400',
                  color: theme.colors.gray.dark,
                  lineHeight: 18,
                }}>
                {description}
              </Text>
            )}
          </View>
        </View>

        {/* Radio Button */}
        <View
          style={{
            width: 24,
            height: 24,
            borderRadius: 12,
            borderWidth: 2,
            borderColor: isSelected ? theme.colors.black : theme.colors.gray.medium,
            backgroundColor: isSelected ? theme.colors.black : 'transparent',
            justifyContent: 'center',
            alignItems: 'center',
            flexShrink: 0,
          }}>
          {isSelected && (
            <View
              style={{
                width: 12,
                height: 12,
                borderRadius: 6,
                backgroundColor: theme.colors.white,
              }}
            />
          )}
        </View>
      </TouchableOpacity>

      {/* Light Underline */}
      {showUnderline && (
        <View
          style={{
            height: 1,
            backgroundColor: theme.colors.gray.medium,
            opacity: 0.3,
            marginTop: theme.spacing.md,
            marginBottom: theme.spacing.md,
          }}
        />
      )}
    </>
  );
};