import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { theme } from '../theme/theme';
import { InfoIcon, DumbbellIcon } from '../static/icon';

interface ResultCardProps {
  weeklyChange: number;
  onInfoPress: () => void;
}

export const ResultCard: React.FC<ResultCardProps> = React.memo(({ weeklyChange, onInfoPress }) => {
  const isGaining = weeklyChange > 0;
  const isLosing = weeklyChange < 0;

  return (
    <View
      style={{
        backgroundColor: theme.colors.gray.light,
        borderRadius: theme.borderRadius.lg,
        padding: theme.spacing.lg,
        marginBottom: theme.spacing.md,
      }}>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: theme.spacing.sm,
        }}>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <DumbbellIcon size={20} color={theme.colors.gray.dark} />
          <Text
            style={{
              fontSize: 14,
              fontWeight: '600',
              color: theme.colors.gray.dark,
              marginLeft: theme.spacing.xs,
              textTransform: 'uppercase',
              letterSpacing: 0.5,
            }}>
            Estimated Weekly Change
          </Text>
        </View>
        <TouchableOpacity
          onPress={onInfoPress}
          hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
          style={{ padding: theme.spacing.xs }}>
          <InfoIcon size={18} color={theme.colors.gray.dark} />
        </TouchableOpacity>
      </View>
      <View
        style={{
          alignItems: 'center',
          marginBottom: theme.spacing.xs,
        }}>
        <Text
          style={{
            fontSize: 28,
            fontWeight: '600',
            color: theme.colors.black,
            letterSpacing: -0.5,
            textAlign: 'center',
          }}>
          {isGaining
            ? `+${Math.abs(weeklyChange).toFixed(2)}`
            : isLosing
            ? `-${Math.abs(weeklyChange).toFixed(2)}`
            : '0.00'}{' '}
          <Text style={{ fontSize: 14, fontWeight: '400' }}>kg/week</Text>
        </Text>
      </View>
      <Text
        style={{
          fontSize: 14,
          fontWeight: '500',
          color: theme.colors.gray.dark,
          marginTop: theme.spacing.xs,
          textAlign: 'center',
        }}>
        {isGaining
          ? 'You will gain weight at this rate'
          : isLosing
          ? 'You will lose weight at this rate'
          : 'You will maintain your current weight'}
      </Text>
    </View>
  );
});

ResultCard.displayName = 'ResultCard';
