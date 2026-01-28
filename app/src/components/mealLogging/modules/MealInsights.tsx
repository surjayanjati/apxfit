import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { theme } from '../../../theme/theme';
import { ActivityPulseIcon } from '../../../static/icon';

interface MealInsightsProps {
  description: string;
}

export const MealInsights: React.FC<MealInsightsProps> = React.memo(
  ({ description }) => {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <ActivityPulseIcon size={18} color={theme.colors.black} />
          <Text style={styles.label}>Meal insights</Text>
        </View>
        <Text style={styles.description}>{description}</Text>
      </View>
    );
  }
);

MealInsights.displayName = 'MealInsights';

const styles = StyleSheet.create({
  container: {
    paddingVertical: theme.spacing.md + 4,
    paddingHorizontal: theme.spacing.lg,
    marginBottom: theme.spacing.xl,
    backgroundColor: theme.colors.white,
    borderRadius: theme.borderRadius.xl,
    borderLeftWidth: 4,
    borderLeftColor: theme.colors.black,
    shadowColor: theme.colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.sm,
  },
  label: {
    fontSize: 12,
    fontWeight: '700',
    color: theme.colors.black,
    letterSpacing: 0.5,
    marginLeft: 8,
    textTransform: 'uppercase',
  },
  description: {
    fontSize: 14,
    fontWeight: '500',
    color: theme.colors.gray.dark,
    lineHeight: 22,
  },
});
