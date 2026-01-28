import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { theme } from '../../theme/theme';
import { InfoIcon } from '../../static/icon';

interface ValueCardProps {
  label: string;
  labelIcon?: React.ReactNode;
  value: number;
  unit: string;
  subtitle?: string;
  showRecommended?: boolean;
  showInfo?: boolean;
  onInfoPress?: () => void;


}

export const ValueCard: React.FC<ValueCardProps> = React.memo(({
  label,
  labelIcon,
  value,
  unit,
  subtitle,
  showRecommended = false,
  showInfo = false,
  onInfoPress,



}) => {
  return (
    <View
      style={{
        paddingVertical: theme.spacing.md,
        paddingHorizontal: theme.spacing.sm,
        marginBottom: theme.spacing.md,
      }}>
      {/* Top row: label + subtitle (left) | Recommended + Info icon (right) */}
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: theme.spacing.lg,
        }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1, marginRight: theme.spacing.lg }}>
          {labelIcon && (
            <View style={{ marginRight: theme.spacing.xs }}>
              {labelIcon}
            </View>
          )}
          <View style={{ flex: 1 }}>
            <Text
              numberOfLines={1}
              style={{
                fontSize: 14,
                fontWeight: '600',
                color: theme.colors.gray.dark,
                textTransform: 'uppercase',
                letterSpacing: 0.5,
              }}>
              {label}
            </Text>
            {subtitle && (
              <Text
                numberOfLines={1}
                style={{
                  fontSize: 9,
                  fontWeight: '600',
                  color: theme.colors.gray.dark,
                  textTransform: 'uppercase',
                  letterSpacing: 0.5,
                }}>
                {subtitle}
              </Text>
            )}
          </View>
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center', flexShrink: 0, marginLeft: theme.spacing.md }}>
          {showRecommended && (
            <View
              style={{
                backgroundColor: theme.colors.gray.dark,
                paddingHorizontal: theme.spacing.xs + 2,
                paddingVertical: 2,
                borderRadius: theme.borderRadius.sm,
                marginRight: showInfo && onInfoPress ? theme.spacing.xs : 0,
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
          {showInfo && onInfoPress && (
            <TouchableOpacity
              onPress={onInfoPress}
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
              style={{ padding: theme.spacing.xs }}>
              <InfoIcon size={18} color={theme.colors.gray.dark } />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Value Section */}
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }}>
        <Text
          style={{
            fontSize: 32,
            fontWeight: '600',
            color: theme.colors.black,
            letterSpacing: -1,
            textAlign: 'center',
          }}>
          {unit === 'L' ? value.toFixed(1) : value.toLocaleString()} <Text style={{ fontSize: 14, fontWeight: '400' }}>{unit}</Text>
        </Text>
      </View>
    </View>
  );
});

ValueCard.displayName = 'ValueCard';
