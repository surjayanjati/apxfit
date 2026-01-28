import React from 'react';
import { View, Text } from 'react-native';
import { theme } from '../theme/theme';

export interface SubMealMacros {
  calories: number;
  protein: number;
  fat: number;
  carbs: number;
  fiber?: number;
}

interface SubMealCardProps {
  name: string;
  macros: SubMealMacros;
}

function formatMacros(m: SubMealMacros): string {
  const f = m.fiber ?? 0;
  return `${m.calories} kcal · P ${m.protein}g · F ${m.fat}g · C ${m.carbs}g${f > 0 ? ` · Fiber ${f}g` : ''}`;
}

export const SubMealCard: React.FC<SubMealCardProps> = React.memo(({ name, macros }) => {
  return (
    <View
      style={{
        backgroundColor: theme.colors.gray.light,
        borderRadius: theme.borderRadius.md,
        paddingVertical: theme.spacing.md,
        paddingHorizontal: theme.spacing.md,
        marginBottom: theme.spacing.sm,
      }}>
      <Text
        numberOfLines={2}
        style={{
          fontSize: 15,
          fontWeight: '600',
          color: theme.colors.black,
          marginBottom: theme.spacing.xs,
        }}>
        {name}
      </Text>
      <Text
        style={{
          fontSize: 13,
          fontWeight: '500',
          color: theme.colors.gray.dark,
        }}>
        {formatMacros(macros)}
      </Text>
    </View>
  );
});

SubMealCard.displayName = 'SubMealCard';
