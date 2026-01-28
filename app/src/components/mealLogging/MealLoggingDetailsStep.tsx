import React, { useCallback, useMemo, useState, useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { theme } from '../../theme/theme';
import { OnboardingHeader } from '../../Modules/Headers';
import {
  MealHeader,
  MealInsights,
  IngredientCard,
  MealDetailsFooter,
  type MealDetailsData,
  sumMacros,
} from './modules';
import { MealDetailsStepShimmer } from '../shimmer';

const SHIMMER_DURATION_MS = 4000;

const MOCK_MEAL: MealDetailsData = {
  mealName: 'Chicken rice',
  mealImage: null,
  quantity: '1 serving',
  subMeals: [
    { name: 'Chicken', macros: { calories: 220, protein: 42, fat: 5, carbs: 0, fiber: 0 }, quantity: '150 g' },
    { name: 'Rice', macros: { calories: 220, protein: 4, fat: 1, carbs: 48, fiber: 1 }, quantity: '1 cup' },
  ],
  insightsDescription:
    'This meal is high in protein and provides a good balance of carbs for energy. Chicken supports muscle recovery, while rice offers sustained fuel—ideal after a workout.',
};

const SCROLL_BG = theme.colors.white;

interface MealLoggingDetailsStepProps {
  meal?: MealDetailsData | null;
  onNext: () => void;
  onBack: () => void;
  currentStep: number;
  totalSteps: number;
  onEditMeal?: () => void;
  onEditIngredient?: (index: number) => void;
  onAddToSaved?: () => void;
  onLog?: () => void;
  onRetry?: () => void;
}

export const MealLoggingDetailsStep: React.FC<MealLoggingDetailsStepProps> = ({
  meal,
  onNext,
  onBack,
  currentStep,
  totalSteps,
  onEditMeal,
  onEditIngredient,
  onAddToSaved,
  onLog,
  onRetry,
}) => {
  const insets = useSafeAreaInsets();
  const [showShimmer, setShowShimmer] = useState(true);
  const data = meal ?? MOCK_MEAL;
  const totals = useMemo(() => sumMacros(data.subMeals), [data.subMeals]);

  useEffect(() => {
    const t = setTimeout(() => setShowShimmer(false), SHIMMER_DURATION_MS);
    return () => clearTimeout(t);
  }, []);

  const handleEditMeal = useCallback(() => {
    onEditMeal?.();
  }, [onEditMeal]);

  const handleEditIngredient = useCallback(
    (i: number) => () => {
      onEditIngredient?.(i);
    },
    [onEditIngredient]
  );

  const handleLog = useCallback(() => {
    (onLog ?? onNext)();
  }, [onLog, onNext]);

  return (
    <View style={styles.container}>
      <OnboardingHeader
        currentStep={currentStep}
        totalSteps={totalSteps}
        onBack={onBack}
      />

      {showShimmer ? (
        <MealDetailsStepShimmer />
      ) : (
        <>
          <MealHeader
            mealName={data.mealName}
            mealImage={data.mealImage}
            quantity={data.quantity}
            totals={totals}
            onEdit={handleEditMeal}
          />
          <View style={styles.scrollSection}>
            <ScrollView
              style={styles.scroll}
              contentContainerStyle={[
                styles.scrollContent,
                { paddingBottom: insets.bottom + 200 },
              ]}
              showsVerticalScrollIndicator
            >
              {data.insightsDescription ? (
                <MealInsights description={data.insightsDescription} />
              ) : null}
              <View style={styles.ingredientsHeader}>
                <Text style={styles.ingredientsTitle}>Ingredients</Text>
                <View style={styles.ingredientsLine} />
              </View>
              {data.subMeals.map((s, i) => (
                <IngredientCard
                  key={i}
                  name={s.name}
                  macros={s.macros}
                  quantity={s.quantity}
                  onEdit={handleEditIngredient(i)}
                />
              ))}
            </ScrollView>
          </View>
        </>
      )}

      <MealDetailsFooter
        onAddToSaved={onAddToSaved ?? (() => {})}
        onRetry={onRetry ?? (() => {})}
        onLog={handleLog}
        disabled={showShimmer}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.white,
  },
  scrollSection: {
    flex: 1,
    backgroundColor: SCROLL_BG,
    paddingHorizontal: theme.spacing.lg + 8,
    paddingTop: theme.spacing.xl,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: theme.spacing.xl,
  },
  ingredientsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.md,
  },
  ingredientsTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: theme.colors.gray.dark,
    textTransform: 'uppercase',
    letterSpacing: 1.2,
    marginRight: theme.spacing.sm,
  },
  ingredientsLine: {
    flex: 1,
    height: 1,
    backgroundColor: theme.colors.gray.medium,
  },
});
