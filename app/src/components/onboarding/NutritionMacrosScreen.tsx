import React, { useState, useCallback, useMemo } from 'react';
import { View, Text, ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { theme } from '../../theme/theme';
import { OnboardingHeader } from '../../Modules/Headers';
import { Button } from '../../Modules/Button/Button';
import { AppleIcon, EggIcon, FatIcon, CarbsIcon } from '../../static/icon';
import { IconHeader } from '../../Modules/Headers';
import { SliderInput } from './SliderInput';
import { InformationCard } from '../../Modules/InformationCard';
import { nutritionInfoData } from '../../static/NutritionStaticData';
import { getNutritionWarning } from '../../utils/nutritionWarnings';
import {
  getProteinBenchmarkGrams,
  getFatBenchmark,
  getCarbsBenchmark,
} from '../../static/dataBenchmark';

interface NutritionMacrosScreenProps {
  onNext: (protein: number, fat: number, carbs: number) => void;
  onBack: () => void;
  currentWeight: number;
  calorieIntake: number;
  currentStep: number;
  totalSteps: number;
  goals?: string[];
  initialProtein?: number;
  initialFat?: number;
  initialCarbs?: number;
}

export const NutritionMacrosScreen: React.FC<NutritionMacrosScreenProps> = React.memo(({
  onNext,
  onBack,
  currentWeight,
  calorieIntake,
  currentStep,
  totalSteps,
  goals = [],
  initialProtein,
  initialFat,
  initialCarbs,
}) => {
  const insets = useSafeAreaInsets();

  const sliderRanges = useMemo(
    () => {
      const protein = getProteinBenchmarkGrams(goals, currentWeight);
      const fat = getFatBenchmark(goals);
      const carbs = getCarbsBenchmark(goals);
      const mid = (a: number, b: number) => (a + b) / 2;
      return {
        minProtein: protein.veryLow,
        maxProtein: protein.veryHigh,
        recommendedProtein: protein.recommended,
        minFat: Math.round((calorieIntake * (fat.veryLow / 100)) / 9),
        maxFat: Math.round((calorieIntake * (fat.veryHigh / 100)) / 9),
        recommendedFat: Math.round((calorieIntake * (mid(fat.low, fat.high) / 100)) / 9),
        minCarbs: Math.round((calorieIntake * (carbs.veryLow / 100)) / 4),
        maxCarbs: Math.round((calorieIntake * (carbs.veryHigh / 100)) / 4),
        recommendedCarbs: Math.round((calorieIntake * (mid(carbs.low, carbs.high) / 100)) / 4),
      };
    },
    [currentWeight, calorieIntake, goals]
  );

  const defaultProtein = initialProtein ?? sliderRanges.recommendedProtein;
  const defaultFat = initialFat ?? sliderRanges.recommendedFat;
  const defaultCarbs = initialCarbs ?? sliderRanges.recommendedCarbs;

  const [protein, setProtein] = useState(defaultProtein);
  const [fat, setFat] = useState(defaultFat);
  const [carbs, setCarbs] = useState(defaultCarbs);
  const [showProteinInfo, setShowProteinInfo] = useState(false);
  const [showFatInfo, setShowFatInfo] = useState(false);
  const [showCarbsInfo, setShowCarbsInfo] = useState(false);

  const warningContext = useMemo(
    () => ({ currentWeight, calorieIntake, goals }),
    [currentWeight, calorieIntake, goals]
  );
  const proteinWarning = useMemo(
    () => getNutritionWarning('protein', protein, warningContext),
    [protein, warningContext]
  );
  const fatWarning = useMemo(
    () => getNutritionWarning('fat', fat, warningContext),
    [fat, warningContext]
  );
  const carbsWarning = useMemo(
    () => getNutritionWarning('carbs', carbs, warningContext),
    [carbs, warningContext]
  );

  const handleNext = useCallback(() => onNext(protein, fat, carbs), [onNext, protein, fat, carbs]);
  const openProteinInfo = useCallback(() => setShowProteinInfo(true), []);
  const openFatInfo = useCallback(() => setShowFatInfo(true), []);
  const openCarbsInfo = useCallback(() => setShowCarbsInfo(true), []);
  const closeProteinInfo = useCallback(() => setShowProteinInfo(false), []);
  const closeFatInfo = useCallback(() => setShowFatInfo(false), []);
  const closeCarbsInfo = useCallback(() => setShowCarbsInfo(false), []);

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
          icon={<AppleIcon size={32} color={theme.colors.black} />}
          title="Nutrition Macros"
          containerStyle={{ marginBottom: theme.spacing.xl }}
        />

        <InformationCard
          visible={showProteinInfo}
          data={nutritionInfoData.protein}
          onClose={closeProteinInfo}
        />
        <InformationCard
          visible={showFatInfo}
          data={nutritionInfoData.fat}
          onClose={closeFatInfo}
        />
        <InformationCard
          visible={showCarbsInfo}
          data={nutritionInfoData.carbs}
          onClose={closeCarbsInfo}
        />

        <SliderInput
          label="Protein"
          icon={<EggIcon size={20} color={theme.colors.gray.medium} />}
          value={protein}
          minValue={sliderRanges.minProtein}
          maxValue={sliderRanges.maxProtein}
          recommendedValue={sliderRanges.recommendedProtein}
          unit="g"
          onValueChange={setProtein}
          warning={proteinWarning}
          showInfo
          onInfoPress={openProteinInfo}
        />

        <SliderInput
          label="Fat"
          icon={<FatIcon size={20} color={theme.colors.gray.medium} />}
          value={fat}
          minValue={sliderRanges.minFat}
          maxValue={sliderRanges.maxFat}
          recommendedValue={sliderRanges.recommendedFat}
          unit="g"
          onValueChange={setFat}
          warning={fatWarning}
          showInfo
          onInfoPress={openFatInfo}
        />

        <SliderInput
          label="Carbs"
          icon={<CarbsIcon size={20} color={theme.colors.gray.medium} />}
          value={carbs}
          minValue={sliderRanges.minCarbs}
          maxValue={sliderRanges.maxCarbs}
          recommendedValue={sliderRanges.recommendedCarbs}
          unit="g"
          onValueChange={setCarbs}
          warning={carbsWarning}
          showInfo
          onInfoPress={openCarbsInfo}
        />
      </ScrollView>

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

NutritionMacrosScreen.displayName = 'NutritionMacrosScreen';
