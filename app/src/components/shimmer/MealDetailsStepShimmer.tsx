import React from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { theme } from '../../theme/theme';
import { ShimmerBox } from './ShimmerBox';

const PAD_H = theme.spacing.lg + 8;

/**
 * Shimmer for the meal details step (step 3) only.
 * Meal block + scroll (insights, ingredients). Top bar and footer stay outside.
 */
export const MealDetailsStepShimmer: React.FC = React.memo(() => {
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.wrap}>
      {/* Meal block: same layout as MealHeader */}
      <View style={styles.mealBlock}>
        <ShimmerBox width={80} height={80} borderRadius={theme.borderRadius.lg} />
        <View style={styles.mealMeta}>
          <ShimmerBox width="78%" height={20} style={styles.metaItem} />
          <ShimmerBox width="55%" height={14} style={[styles.metaItem, { marginTop: theme.spacing.sm }]} />
          <View style={styles.macroRow}>
            <ShimmerBox width={42} height={26} style={styles.macroChip} />
            <ShimmerBox width={50} height={26} style={styles.macroChip} />
            <ShimmerBox width={46} height={26} style={styles.macroChip} />
            <ShimmerBox width={48} height={26} style={styles.macroChip} />
          </View>
        </View>
      </View>

      {/* Scroll: insights + ingredients */}
      <View style={styles.scrollSection}>
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={[styles.scrollContent, { paddingBottom: insets.bottom + 200 }]}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.insightsCard}>
            <View style={styles.insightsHeader}>
              <ShimmerBox width={18} height={18} borderRadius={4} />
              <ShimmerBox width={96} height={12} style={styles.insightLabel} />
            </View>
            <ShimmerBox width="100%" height={14} style={[styles.insightLine, { marginTop: theme.spacing.sm }]} />
            <ShimmerBox width="92%" height={14} style={styles.insightLine} />
            <ShimmerBox width="72%" height={14} style={styles.insightLine} />
          </View>
          <View style={styles.ingredientsHeader}>
            <ShimmerBox width={88} height={12} />
            <View style={styles.ingredientsLine} />
          </View>
          {[1, 2].map((i) => (
            <View key={i} style={styles.ingredientCard}>
              <View style={styles.ingredientMain}>
                <ShimmerBox width={110} height={17} style={styles.ingredientName} />
                <ShimmerBox width="100%" height={13} />
              </View>
              <ShimmerBox width={36} height={36} borderRadius={18} />
            </View>
          ))}
        </ScrollView>
      </View>
    </View>
  );
});

MealDetailsStepShimmer.displayName = 'MealDetailsStepShimmer';

const styles = StyleSheet.create({
  wrap: {
    flex: 1,
    backgroundColor: theme.colors.white,
  },
  mealBlock: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingHorizontal: PAD_H,
    paddingVertical: theme.spacing.lg,
    backgroundColor: theme.colors.white,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.gray.light,
  },
  mealMeta: {
    flex: 1,
    marginLeft: theme.spacing.md,
    minWidth: 0,
  },
  metaItem: {
    alignSelf: 'flex-start',
  },
  macroRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: theme.spacing.sm,
  },
  macroChip: {
    marginRight: theme.spacing.sm,
    marginBottom: theme.spacing.xs,
  },
  scrollSection: {
    flex: 1,
    backgroundColor: theme.colors.white,
    paddingHorizontal: PAD_H,
    paddingTop: theme.spacing.xl,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: theme.spacing.xl,
  },
  insightsCard: {
    paddingVertical: theme.spacing.md + 4,
    paddingHorizontal: theme.spacing.lg,
    marginBottom: theme.spacing.xl,
    backgroundColor: theme.colors.white,
    borderRadius: theme.borderRadius.xl,
    borderLeftWidth: 4,
    borderLeftColor: theme.colors.gray.light,
  },
  insightsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  insightLabel: {
    marginLeft: 8,
  },
  insightLine: {
    marginTop: 6,
  },
  ingredientsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.md,
  },
  ingredientsLine: {
    flex: 1,
    height: 1,
    marginLeft: theme.spacing.sm,
    backgroundColor: theme.colors.gray.light,
  },
  ingredientCard: {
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
  },
  ingredientMain: {
    flex: 1,
    marginRight: theme.spacing.md,
    minWidth: 0,
  },
  ingredientName: {
    marginBottom: theme.spacing.sm,
  },
});
