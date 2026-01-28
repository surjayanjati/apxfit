import React from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { theme } from '../../theme/theme';
import { ShimmerBox } from './ShimmerBox';

const PAD_H = theme.spacing.lg + 8;

export const MealLogsScreenShimmer: React.FC = React.memo(() => {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerRow}>
          <ShimmerBox width={40} height={40} borderRadius={20} />
          <View style={styles.stepDots}>
            <ShimmerBox width={8} height={8} borderRadius={4} />
            <ShimmerBox width={8} height={8} borderRadius={4} style={styles.dotMid} />
            <ShimmerBox width={8} height={8} borderRadius={4} style={styles.dotMid} />
          </View>
        </View>
        <ShimmerBox width="100%" height={4} borderRadius={2} style={styles.progress} />
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: insets.bottom + 200 }]}
        showsVerticalScrollIndicator={false}>
        {/* Meal block: image + meta */}
        <View style={[styles.mealBlock, styles.section]}>
          <ShimmerBox width={80} height={80} borderRadius={theme.borderRadius.lg} />
          <View style={styles.mealMeta}>
            <ShimmerBox width="80%" height={22} style={styles.metaItem} />
            <ShimmerBox width="60%" height={16} style={[styles.metaItem, { marginTop: theme.spacing.sm }]} />
            <View style={styles.macroRow}>
              <ShimmerBox width={44} height={28} style={styles.macroChip} />
              <ShimmerBox width={52} height={28} style={styles.macroChip} />
              <ShimmerBox width={48} height={28} style={styles.macroChip} />
              <ShimmerBox width={50} height={28} style={styles.macroChip} />
            </View>
          </View>
        </View>

        {/* Insights */}
        <View style={[styles.section, styles.insightsCard]}>
          <View style={styles.insightsHeader}>
            <ShimmerBox width={18} height={18} borderRadius={4} />
            <ShimmerBox width={100} height={14} style={{ marginLeft: 8 }} />
          </View>
          <ShimmerBox width="100%" height={14} style={{ marginTop: theme.spacing.sm }} />
          <ShimmerBox width="90%" height={14} style={{ marginTop: 6 }} />
          <ShimmerBox width="70%" height={14} style={{ marginTop: 6 }} />
        </View>

        {/* Ingredients */}
        <View style={styles.ingredientsHeader}>
          <ShimmerBox width={90} height={12} />
          <ShimmerBox width="100%" height={1} style={styles.ingredientsLine} />
        </View>

        {[1, 2, 3].map((i) => (
          <View key={i} style={styles.ingredientCard}>
            <View style={styles.ingredientMain}>
              <ShimmerBox width={120} height={18} style={{ marginBottom: theme.spacing.sm }} />
              <ShimmerBox width="100%" height={13} />
            </View>
            <ShimmerBox width={36} height={36} borderRadius={18} />
          </View>
        ))}
      </ScrollView>

      {/* Footer */}
      <View style={[styles.footer, { paddingBottom: insets.bottom + theme.spacing.lg }]}>
        <ShimmerBox width="100%" height={48} style={{ marginBottom: theme.spacing.sm }} />
        <View style={styles.footerRow}>
          <ShimmerBox width="48%" height={48} />
          <ShimmerBox width="48%" height={48} />
        </View>
      </View>
    </View>
  );
});

MealLogsScreenShimmer.displayName = 'MealLogsScreenShimmer';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.white,
    paddingHorizontal: PAD_H,
  },
  header: {
    paddingVertical: theme.spacing.md,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: theme.spacing.md,
  },
  stepDots: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dotMid: {
    marginLeft: theme.spacing.sm,
  },
  progress: {
    alignSelf: 'flex-start',
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: theme.spacing.xl,
  },
  section: {
    marginBottom: theme.spacing.xl,
  },
  mealBlock: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: theme.spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.gray.light,
  },
  mealMeta: {
    flex: 1,
    marginLeft: theme.spacing.md,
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
  insightsCard: {
    paddingVertical: theme.spacing.md + 4,
    paddingHorizontal: theme.spacing.lg,
    backgroundColor: theme.colors.white,
    borderRadius: theme.borderRadius.xl,
    borderLeftWidth: 4,
    borderLeftColor: theme.colors.gray.light,
  },
  insightsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ingredientsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.md,
  },
  ingredientsLine: {
    flex: 1,
    marginLeft: theme.spacing.sm,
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
  },
  footer: {
    paddingTop: theme.spacing.xl,
    borderTopWidth: 1,
    borderTopColor: theme.colors.gray.light,
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
});
