import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { theme } from '../../../theme/theme';
import {
  FlameIcon,
  EggIcon,
  FatIcon,
  CarbsIcon,
  FiberIcon,
} from '../../../static/icon';
import type { SubMealMacros } from '../../../Modules/SubMealCard';

interface MealMacroRowProps {
  macros: SubMealMacros;
  /** 'compact' for meal header, 'card' for ingredient expandable */
  variant?: 'compact' | 'card';
  style?: ViewStyle;
}

const ICON_SIZE = 16;
const ICON_SIZE_CARD = 18;

interface MacroItem {
  key: string;
  icon: React.ReactNode;
  label: string;
  value: string;
}

function buildItems(macros: SubMealMacros, iconSize: number): MacroItem[] {
  const items: MacroItem[] = [
    {
      key: 'cal',
      icon: <FlameIcon size={iconSize} color={theme.colors.gray.dark} />,
      label: 'Cal',
      value: String(macros.calories),
    },
    {
      key: 'p',
      icon: <EggIcon size={iconSize} color={theme.colors.gray.dark} />,
      label: 'P',
      value: `${macros.protein}g`,
    },
    {
      key: 'f',
      icon: <FatIcon size={iconSize} color={theme.colors.gray.dark} />,
      label: 'F',
      value: `${macros.fat}g`,
    },
    {
      key: 'c',
      icon: <CarbsIcon size={iconSize} color={theme.colors.gray.dark} />,
      label: 'C',
      value: `${macros.carbs}g`,
    },
  ];
  const fiber = macros.fiber ?? 0;
  if (fiber > 0) {
    items.push({
      key: 'fiber',
      icon: <FiberIcon size={iconSize} color={theme.colors.gray.dark} />,
      label: 'Fiber',
      value: `${fiber}g`,
    });
  }
  return items;
}

export const MealMacroRow: React.FC<MealMacroRowProps> = React.memo(
  ({ macros, variant = 'compact', style }) => {
    const iconSize = variant === 'card' ? ICON_SIZE_CARD : ICON_SIZE;
    const items = React.useMemo(
      () => buildItems(macros, iconSize),
      [macros.calories, macros.protein, macros.fat, macros.carbs, macros.fiber, iconSize]
    );
    const isCard = variant === 'card';

    return (
      <View style={[styles.wrap, isCard && styles.wrapCard, style]}>
        {items.map((item) => (
          <View
            key={item.key}
            style={[styles.chip, isCard && styles.chipCard]}>
            <View style={styles.iconWrap}>{item.icon}</View>
            <Text
              style={[styles.value, isCard && styles.valueCard]}
              numberOfLines={1}>
              {item.label === 'Cal' ? item.value : `${item.label} ${item.value}`}
            </Text>
          </View>
        ))}
      </View>
    );
  }
);

MealMacroRow.displayName = 'MealMacroRow';

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
  },
  wrapCard: {
    marginBottom: theme.spacing.sm,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: theme.spacing.xs + 2,
    paddingHorizontal: theme.spacing.sm + 2,
    marginRight: theme.spacing.sm,
    marginBottom: theme.spacing.xs,
    backgroundColor: theme.colors.gray.light,
    borderRadius: theme.borderRadius.md,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.06)',
  },
  chipCard: {
    paddingVertical: theme.spacing.xs + 4,
    paddingHorizontal: theme.spacing.sm + 4,
    marginRight: theme.spacing.sm,
    marginBottom: theme.spacing.xs,
  },
  iconWrap: {
    marginRight: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  value: {
    fontSize: 12,
    fontWeight: '700',
    color: theme.colors.black,
  },
  valueCard: {
    fontSize: 13,
  },
});
