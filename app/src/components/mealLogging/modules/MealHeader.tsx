import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { theme } from '../../../theme/theme';
import { RestaurantIcon } from '../../../static/icon';
import { EditIconButton } from '../../../Modules/EditIconButton';
import type { SubMealMacros } from '../../../Modules/SubMealCard';
import { MealMacroRow } from './MealMacroRow';

const IMAGE_SIZE = 80;

interface MealHeaderProps {
  mealName: string;
  mealImage?: string | null;
  quantity?: string | null;
  totals: SubMealMacros;
  onEdit: () => void;
}

export const MealHeader: React.FC<MealHeaderProps> = React.memo(
  ({ mealName, mealImage, quantity, totals, onEdit }) => {
    return (
      <View style={styles.container}>
        <View style={styles.imageWrap}>
          {mealImage ? (
            <Image
              source={{ uri: mealImage }}
              style={styles.image}
              resizeMode="cover"
            />
          ) : (
            <View style={styles.placeholder}>
              <RestaurantIcon size={36} color={theme.colors.gray.medium} />
            </View>
          )}
        </View>
        <View style={styles.meta}>
          <View style={styles.titleRow}>
            <View style={styles.titleWrap}>
              <Text style={styles.title} numberOfLines={2}>
                {mealName}
              </Text>
              {quantity ? (
                <Text style={styles.quantity} numberOfLines={1}>
                  {quantity}
                </Text>
              ) : null}
            </View>
            <EditIconButton onPress={onEdit} />
          </View>
          <MealMacroRow macros={totals} variant="compact" />
        </View>
      </View>
    );
  }
);

MealHeader.displayName = 'MealHeader';

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingHorizontal: theme.spacing.lg + 8,
    paddingVertical: theme.spacing.lg,
    backgroundColor: theme.colors.white,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.gray.light,
    shadowColor: theme.colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },
  imageWrap: {
    width: IMAGE_SIZE,
    height: IMAGE_SIZE,
    borderRadius: theme.borderRadius.lg,
    overflow: 'hidden',
    backgroundColor: theme.colors.gray.light,
    marginRight: theme.spacing.md,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  placeholder: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  meta: {
    flex: 1,
    minWidth: 0,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: theme.spacing.sm,
  },
  titleWrap: {
    flex: 1,
    marginRight: theme.spacing.sm,
  },
  title: {
    fontSize: 20,
    fontWeight: '800',
    color: theme.colors.black,
    letterSpacing: -0.5,
  },
  quantity: {
    fontSize: 13,
    fontWeight: '600',
    color: theme.colors.gray.dark,
    marginTop: theme.spacing.sm,
    marginBottom: theme.spacing.sm,
  },
});
