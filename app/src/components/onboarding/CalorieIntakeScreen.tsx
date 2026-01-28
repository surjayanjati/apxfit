import React, { useState, useCallback, useMemo } from 'react';
import { View, Text, ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { theme } from '../../theme/theme';
import { OnboardingHeader } from '../../Modules/Headers';
import { Button } from '../../Modules/Button/Button';
import { InfoIcon, FlameIcon, ActivityPulseIcon, FatIcon } from '../../static/icon';
import { IconHeader } from '../../Modules/Headers';
import { ResultCard } from '../../Modules/ResultCard';
import { getNutritionWarning } from '../../utils/nutritionWarnings';
import { InformationCard } from '../../Modules/InformationCard';
import { nutritionInfoData, nutritionAboutCalorieChange } from '../../static/NutritionStaticData';
import { ValueCard } from './ValueCard';
import { OnboardingInfoSection } from './OnboardingInfoSection';
import { ImportantInfo } from '../../Modules/ImportantInfo';
import { Slider } from '../../Modules/Slider';
import { bodyMetrics } from '../../utils/fitnessCalculator';
import { getCalorieBenchmark } from '../../static/dataBenchmark';

interface CalorieIntakeScreenProps {
  onNext: (calorieIntake: number) => void;
  onBack: () => void;
  bmr: number;
  currentWeight: number;
  targetWeight?: number;
  currentStep: number;
  totalSteps: number;
  goals?: string[];
}

export const CalorieIntakeScreen: React.FC<CalorieIntakeScreenProps> = React.memo(({
  onNext,
  onBack,
  bmr,
  currentWeight,
  targetWeight,
  currentStep,
  totalSteps,
  goals = [],
}) => {
  const insets = useSafeAreaInsets();
  const [infoModal, setInfoModal] = useState<{
    type: 'bmr' | 'calorieIntake' | 'weeklyChange' | 'maintenance';
  } | null>(null);

  const calorieBenchmark = useMemo(() => getCalorieBenchmark(goals, bmr), [goals, bmr]);
  const minCalories = calorieBenchmark.min;
  const maxCalories = calorieBenchmark.max;
  const baseCalories = useMemo(
    () =>
      Math.max(
        minCalories,
        Math.min(maxCalories, bodyMetrics.calculateBaseCalories(bmr, currentWeight, targetWeight))
      ),
    [bmr, currentWeight, targetWeight, minCalories, maxCalories]
  );
  const [calorieIntake, setCalorieIntake] = useState(baseCalories);
  const weeklyChange = useMemo(
    () => bodyMetrics.calculateWeeklyWeightChange(calorieIntake, bmr),
    [calorieIntake, bmr]
  );
  const calorieWarning = useMemo(
    () => getNutritionWarning('calories', calorieIntake, { goals, bmr }),
    [calorieIntake, goals, bmr]
  );
  const infoSectionContent = useMemo(
    () =>
      Math.abs(weeklyChange) < 0.01
        ? nutritionAboutCalorieChange.maintenance
        : nutritionAboutCalorieChange.deficitSurplus,
    [weeklyChange]
  );

  const openBmrInfo = useCallback(() => setInfoModal({ type: 'bmr' }), []);
  const openCalorieInfo = useCallback(() => setInfoModal({ type: 'calorieIntake' }), []);
  const openWeeklyChangeInfo = useCallback(() => setInfoModal({ type: 'weeklyChange' }), []);
  const closeInfo = useCallback(() => setInfoModal(null), []);
  const handleNext = useCallback(() => onNext(calorieIntake), [onNext, calorieIntake]);

  const informationCardData = useMemo(
    () => (infoModal ? nutritionInfoData[infoModal.type] : null),
    [infoModal]
  );

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.white }}>
      <OnboardingHeader currentStep={currentStep} totalSteps={totalSteps} onBack={onBack} />
      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
          paddingHorizontal: theme.spacing.lg + 8,
          paddingTop: theme.spacing.xl,
          paddingBottom: insets.bottom + theme.spacing.xl,
        }}
        showsVerticalScrollIndicator={false}>
        <IconHeader
          icon={<FatIcon size={32} color={theme.colors.black} />}
          title="BMR & Calorie"
          containerStyle={{ marginBottom: theme.spacing.md }}
        />

        {/* BMR Display */}
        <ValueCard
          label="Your BMR"
          labelIcon={<ActivityPulseIcon size={20} color={theme.colors.gray.dark} />}
          value={bmr}
          unit="kcal"
          subtitle="(Basal Metabolic Rate)"
          showInfo
          onInfoPress={openBmrInfo}
        />

        <InformationCard
          visible={!!infoModal}
          data={informationCardData}
          onClose={closeInfo}
        />

        <ValueCard
          label="Calorie Intake/day"
          labelIcon={<FlameIcon size={20} color={theme.colors.gray.dark} />}
          value={calorieIntake}
          unit="kcal"
          showRecommended={baseCalories === calorieIntake}
          showInfo
          onInfoPress={openCalorieInfo}
        />

        <Slider
          value={calorieIntake}
          minValue={minCalories}
          maxValue={maxCalories}
          unit="kcal"
          recommendedValue={baseCalories}
          onValueChange={setCalorieIntake}
          containerStyle={{ marginBottom: theme.spacing.md }}
        />
        {calorieWarning && (
          <ImportantInfo
            message={calorieWarning}
            containerStyle={{ marginBottom: theme.spacing.md }}
          />
        )}
        <View
          style={{
            height: 1,
            backgroundColor: theme.colors.gray.light,
            marginBottom: theme.spacing.md,
          }}
        />
        <ResultCard weeklyChange={weeklyChange} onInfoPress={openWeeklyChangeInfo} />

        <OnboardingInfoSection
          title="About calorie change"
          content={infoSectionContent}
          containerStyle={{ marginTop: theme.spacing.md, marginBottom: theme.spacing.md }}
        />
      </ScrollView>

      {/* Next Button */}
      <View
        style={{
          paddingHorizontal: theme.spacing.lg + 8,
          paddingBottom: insets.bottom + theme.spacing.lg,
          paddingTop: theme.spacing.md,
          backgroundColor: theme.colors.white,
          borderTopWidth: 1,
          borderTopColor: theme.colors.gray.light,
        }}>
        <Button buttonName="Next" onPress={handleNext} variant="primary" />
      </View>
    </View>
  );
});

CalorieIntakeScreen.displayName = 'CalorieIntakeScreen';
