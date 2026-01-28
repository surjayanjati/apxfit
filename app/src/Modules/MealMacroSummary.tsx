import React from 'react';
import { View, Text } from 'react-native';
import { theme } from '../theme/theme';
import type { SubMealMacros } from './SubMealCard';

interface MealMacroSummaryProps {
  totals: SubMealMacros;
  label?: string;
}

function formatTotals(m: SubMealMacros): string {
  return `${m.calories} kcal · P ${m.protein}g · F ${m.fat}g · C ${m.carbs}g`;
}

export const MealMacroSummary: React.FC<MealMacroSummaryProps> = React.memo(
  ({ totals, label = 'Total meal' }) => {
    return (
      <View
        style={{
          paddingVertical: theme.spacing.md,
          paddingHorizontal: theme.spacing.sm,
          marginTop: theme.spacing.sm,
          marginBottom: theme.spacing.md,
          borderTopWidth: 1,
          borderTopColor: theme.colors.gray.light,
        }}>
        <Text
          style={{
            fontSize: 12,
            fontWeight: '600',
            color: theme.colors.gray.dark,
            textTransform: 'uppercase',
            letterSpacing: 0.5,
            marginBottom: theme.spacing.xs,
          }}>
          {label}
        </Text>
        <Text
          style={{
            fontSize: 16,
            fontWeight: '700',
            color: theme.colors.black,
          }}>
          {formatTotals(totals)}
        </Text>
      </View>
    );
  }
);

MealMacroSummary.displayName = 'MealMacroSummary';
