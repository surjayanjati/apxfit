import React, { useState, useCallback, useMemo } from 'react';
import { View, Text, ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { theme } from '../../theme/theme';
import { OnboardingHeader } from '../../Modules/Headers';
import { Button } from '../../Modules/Button/Button';
import { InformationCard } from '../../Modules/InformationCard';
import { nutritionInfoData } from '../../static/NutritionStaticData';
import { WaterGlassIcon, FootprintIcon } from '../../static/icon';
import { IconHeader } from '../../Modules/Headers';
import { SliderInput } from './SliderInput';
import { getNutritionWarning } from '../../utils/nutritionWarnings';
import {
  getWaterBenchmarkLiters,
  getStepsBenchmark,
} from '../../static/dataBenchmark';

interface WaterStepsScreenProps {
  onNext: (water: number, steps: number) => void;
  onBack: () => void;
  currentWeight: number;
  currentStep: number;
  totalSteps: number;
  goals?: string[];
  initialWater?: number;
  initialSteps?: number;
}

export const WaterStepsScreen: React.FC<WaterStepsScreenProps> = React.memo(({
  onNext,
  onBack,
  currentWeight,
  currentStep,
  totalSteps,
  goals = [],
  initialWater,
  initialSteps,
}) => {
  const insets = useSafeAreaInsets();

  const sliderRanges = useMemo(
    () => {
      const water = getWaterBenchmarkLiters(goals, currentWeight);
      const steps = getStepsBenchmark(goals);
      return {
        minWater: water.veryLow,
        maxWater: water.veryHigh,
        recommendedWater: water.recommended,
        minSteps: steps.veryLow,
        maxSteps: steps.veryHigh,
        recommendedSteps: steps.recommended,
      };
    },
    [goals, currentWeight]
  );

  const defaultWater = initialWater ?? sliderRanges.recommendedWater;
  const defaultSteps = initialSteps ?? sliderRanges.recommendedSteps;
  const [water, setWater] = useState(defaultWater);
  const [steps, setSteps] = useState(defaultSteps);
  const [showWaterInfo, setShowWaterInfo] = useState(false);
  const [showStepsInfo, setShowStepsInfo] = useState(false);

  const warningContext = useMemo(
    () => ({ currentWeight, goals }),
    [currentWeight, goals]
  );
  const waterWarning = useMemo(
    () => getNutritionWarning('water', water, warningContext),
    [water, warningContext]
  );
  const stepsWarning = useMemo(
    () => getNutritionWarning('steps', steps, warningContext),
    [steps, warningContext]
  );

  const handleNext = useCallback(() => onNext(water, steps), [onNext, water, steps]);
  const handleWaterChange = useCallback((val: number) => setWater(Math.round(val * 10) / 10), []);
  const openWaterInfo = useCallback(() => setShowWaterInfo(true), []);
  const openStepsInfo = useCallback(() => setShowStepsInfo(true), []);
  const closeWaterInfo = useCallback(() => setShowWaterInfo(false), []);
  const closeStepsInfo = useCallback(() => setShowStepsInfo(false), []);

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
          icon={<WaterGlassIcon size={32} color={theme.colors.black} />}
          title="Water & Steps"
          containerStyle={{ marginBottom: theme.spacing.xl }}
        />
        
        <InformationCard
          visible={showWaterInfo}
          data={nutritionInfoData.water}
          onClose={closeWaterInfo}
        />
        <InformationCard
          visible={showStepsInfo}
          data={nutritionInfoData.steps}
          onClose={closeStepsInfo}
        />

        <SliderInput
          label="Water"
          icon={<WaterGlassIcon size={20} color={theme.colors.gray.medium} />}
          value={water}
          minValue={sliderRanges.minWater}
          maxValue={sliderRanges.maxWater}
          recommendedValue={sliderRanges.recommendedWater}
          unit="L"
          onValueChange={handleWaterChange}
          warning={waterWarning}
          showInfo
          onInfoPress={openWaterInfo}
        />

        <SliderInput
          label="Daily Steps"
          icon={<FootprintIcon size={20} color={theme.colors.gray.medium} />}
          value={steps}
          minValue={sliderRanges.minSteps}
          maxValue={sliderRanges.maxSteps}
          recommendedValue={sliderRanges.recommendedSteps}
          unit="steps"
          onValueChange={setSteps}
          warning={stepsWarning}
          showInfo
          onInfoPress={openStepsInfo}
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
        <Button buttonName="Proceed" onPress={handleNext} variant="primary" />
      </View>
    </View>
  );
});

WaterStepsScreen.displayName = 'WaterStepsScreen';
