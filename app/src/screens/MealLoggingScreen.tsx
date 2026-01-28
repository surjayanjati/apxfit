import React, { useState, useCallback } from 'react';
import { useNavigation } from '@react-navigation/native';
import {
  MealLoggingLearnStep,
  MealLoggingCaptureStep,
  MealLoggingDetailsStep,
  type MealDetailsData,
} from '../components/mealLogging';

const TOTAL_STEPS = 3;

export const MealLoggingScreen: React.FC = () => {
  const navigation = useNavigation();
  const [step, setStep] = useState(1);
  const [meal, setMeal] = useState<MealDetailsData | null>(null);

  const handleBackToPrevStep = useCallback(() => {
    setStep((s) => (s > 1 ? s - 1 : s));
  }, []);

  const handleBackFromStep1 = useCallback(() => {
    (navigation as any).goBack();
  }, [navigation]);

  const handleProceedFromLearn = useCallback(() => setStep(2), []);
  const handleNextFromCapture = useCallback(() => setStep(3), []);
  const handleNextFromDetails = useCallback(() => {
    (navigation as any).navigate('ProfileSetup');
  }, [navigation]);

  if (step === 1) {
    return (
      <MealLoggingLearnStep
        onProceed={handleProceedFromLearn}
        onBack={handleBackFromStep1}
        currentStep={1}
        totalSteps={TOTAL_STEPS}
      />
    );
  }

  if (step === 2) {
    return (
      <MealLoggingCaptureStep
        onNext={handleNextFromCapture}
        onBack={handleBackToPrevStep}
        currentStep={2}
        totalSteps={TOTAL_STEPS}
      />
    );
  }

  return (
    <MealLoggingDetailsStep
      meal={meal}
      onNext={handleNextFromDetails}
      onBack={handleBackToPrevStep}
      currentStep={3}
      totalSteps={TOTAL_STEPS}
    />
  );
};
