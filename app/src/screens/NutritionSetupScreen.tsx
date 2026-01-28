import React, { useState, useEffect, useCallback } from 'react';
import { useNavigation } from '@react-navigation/native';
import { CalorieIntakeScreen } from '../components/onboarding/CalorieIntakeScreen';
import { NutritionMacrosScreen } from '../components/onboarding/NutritionMacrosScreen';
import { WaterStepsScreen } from '../components/onboarding/WaterStepsScreen';
import { userAsyncStorageUtils } from '../utils/asyncStorageUtils';
import { fakeSubmitNutritionApi } from '../utils/fakeNutritionApi';
import { NutritionData, User } from '../Interface/userInterface';

interface NutritionSetupScreenProps {
  onComplete?: (data: NutritionData) => void;
  route?: any;
  navigation?: any;
}

const totalSteps = 3;

export const NutritionSetupScreen: React.FC<NutritionSetupScreenProps> = React.memo(({
  onComplete,
  route,
  navigation: navProp,
}) => {
  const navigation = navProp || useNavigation();
  const bmr = route?.params?.bmr ?? 2000;
  const currentWeight = route?.params?.currentWeight ?? 70;
  const targetWeight = route?.params?.targetWeight;
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<Partial<NutritionData>>({});

  const [goals, setGoals] = useState<string[] | undefined>(() => route?.params?.goals ?? undefined);

  useEffect(() => {
    const load = async () => {
      try {
        const [nutr, onboard] = await Promise.all([
          userAsyncStorageUtils.getNutritionData(),
          userAsyncStorageUtils.getOnboardingData(),
        ]);
        if (nutr) setFormData(nutr);
        if (route?.params?.goals?.length) setGoals(route.params.goals);
        else if (onboard?.goals?.length) setGoals(onboard.goals);
      } catch (e) {
        console.error('Error loading nutrition/onboarding data:', e);
      }
    };
    load();
  }, []);

  const handleStep1 = useCallback(async (calorieIntake: number) => {
    setFormData((prev) => ({ ...prev, calorieIntake }));
    await userAsyncStorageUtils.saveNutritionData({ calorieIntake });
    setStep(2);
  }, []);

  const handleStep2 = useCallback(async (protein: number, fat: number, carbs: number) => {
    setFormData((prev) => ({ ...prev, protein, fat, carbs }));
    await userAsyncStorageUtils.saveNutritionData({ protein, fat, carbs });
    setStep(3);
  }, []);

  const handleStep3 = useCallback(
    async (water: number, steps: number) => {
      const completeData = { ...formData, water, steps } as NutritionData;
      await userAsyncStorageUtils.saveNutritionData(completeData, true);
      setFormData(completeData);

      const user = (await userAsyncStorageUtils.getUser()) ?? ({} as User);
      const payload = {
        user,
        bmr: route?.params?.bmr,
        source: 'nutrition_proceed' as const,
      };
      await fakeSubmitNutritionApi(payload);

      if (onComplete) onComplete(completeData);
      else (navigation as any).navigate('MealLoggingIntro');
    },
    [formData, onComplete, navigation, route?.params?.bmr]
  );

  const handleBack = useCallback(() => setStep((s) => (s > 1 ? s - 1 : s)), []);

  switch (step) {
    case 1:
      return (
        <CalorieIntakeScreen
          onNext={handleStep1}
          onBack={handleBack}
          bmr={bmr}
          currentWeight={currentWeight}
          targetWeight={targetWeight}
          currentStep={1}
          totalSteps={totalSteps}
          goals={goals}
        />
      );
    case 2:
      return (
        <NutritionMacrosScreen
          onNext={handleStep2}
          onBack={handleBack}
          currentWeight={currentWeight}
          calorieIntake={formData.calorieIntake ?? bmr}
          currentStep={2}
          totalSteps={totalSteps}
          goals={goals}
          initialProtein={formData.protein}
          initialFat={formData.fat}
          initialCarbs={formData.carbs}
        />
      );
    case 3:
      return (
        <WaterStepsScreen
          onNext={handleStep3}
          onBack={handleBack}
          currentWeight={currentWeight}
          currentStep={3}
          totalSteps={totalSteps}
          goals={goals}
          initialWater={formData.water}
          initialSteps={formData.steps}
        />
      );
    default:
      return null;
  }
});

NutritionSetupScreen.displayName = 'NutritionSetupScreen';
