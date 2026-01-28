import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { theme } from '../../../theme/theme';
import { EditIconButton } from '../../../Modules/EditIconButton';
import type { SubMealMacros } from '../../../Modules/SubMealCard';
import { formatMacros } from './types';

interface IngredientCardProps {
  name: string;
  macros: SubMealMacros;
  quantity?: string | null;
  onEdit: () => void;
}

export const IngredientCard: React.FC<IngredientCardProps> = React.memo(
  ({ name, macros, quantity, onEdit }) => {
    return (
      <View style={styles.card}>
        <View style={styles.main}>
          <Text style={styles.name} numberOfLines={1}>
            {name}{' '}
            <Text style={styles.quantity}>({quantity || '—'})</Text>
          </Text>
          <Text style={styles.macros} numberOfLines={1}>
            {formatMacros(macros)}
          </Text>
        </View>
        <EditIconButton onPress={onEdit} />
      </View>
    );
  }
);

IngredientCard.displayName = 'IngredientCard';

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: theme.colors.white,
    borderRadius: theme.borderRadius.xl,
    paddingVertical: theme.spacing.md + 4,
    paddingHorizontal: theme.spacing.lg,
    marginBottom: theme.spacing.sm + 4,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.04)',
    shadowColor: theme.colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  main: {
    flex: 1,
    minWidth: 0,
    marginRight: theme.spacing.md,
  },
  name: {
    fontSize: 17,
    fontWeight: '700',
    color: theme.colors.black,
    letterSpacing: -0.3,
    marginBottom: theme.spacing.sm,
  },
  quantity: {
    fontSize: 14,
    fontWeight: '500',
    color: theme.colors.gray.dark,
  },
  macros: {
    fontSize: 13,
    fontWeight: '500',
    color: theme.colors.gray.dark,
  },
});
