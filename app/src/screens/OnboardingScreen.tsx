import React, { useState, useEffect } from 'react';
import { useNavigation } from '@react-navigation/native';
import { OnboardingNameScreen } from '../components/onboarding/OnboardingNameScreen';
import { OnboardingDateScreen } from '../components/onboarding/OnboardingDateScreen';
import { OnboardingSexScreen } from '../components/onboarding/OnboardingSexScreen';
import { OnboardingHeightScreen } from '../components/onboarding/OnboardingHeightScreen';
import { OnboardingWeightScreen } from '../components/onboarding/OnboardingWeightScreen';
import { OnboardingGoalsScreen } from '../components/onboarding/OnboardingGoalsScreen';
import { OnboardingTargetsScreen } from '../components/onboarding/OnboardingTargetsScreen';
import { OnboardingActivityLevelScreen } from '../components/onboarding/OnboardingActivityLevelScreen';
import { OnboardingDataMandatory } from '../static/OnboardingStaticData';
import { userAsyncStorageUtils } from '../utils/asyncStorageUtils';
import { bodyMetrics } from '../utils/fitnessCalculator';
import { OnboardingData } from '../Interface/userInterface';

interface OnboardingScreenProps {
  onComplete: (data: OnboardingData) => void;
}

export const OnboardingScreen: React.FC<OnboardingScreenProps> = ({ onComplete }) => {
  const navigation = useNavigation();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<Partial<OnboardingData>>({
    heightUnit: 'cm',
    weightUnit: 'kg',
  });

  // Load existing onboarding data from AsyncStorage on mount
  useEffect(() => {
    const loadOnboardingData = async () => {
      try {
        const existingData = await userAsyncStorageUtils.getOnboardingData();
        if (existingData) {
          setFormData(existingData);
        }
      } catch (error) {
        console.error('Error loading onboarding data:', error);
      }
    };
    loadOnboardingData();
  }, []);


  const handleStep1 = async (name: string) => {
    const updatedData = { ...formData, name };
    setFormData(updatedData);
    await userAsyncStorageUtils.saveOnboardingData({ name });
    setStep(2);
  };

  const handleStep2 = async (dateOfBirth: Date) => {
    const updatedData = { ...formData, dateOfBirth };
    setFormData(updatedData);
    await userAsyncStorageUtils.saveOnboardingData({ dateOfBirth });
    setStep(3);
  };

  const handleStep3 = async (sex: 'male' | 'female' | 'other') => {
    const updatedData = { ...formData, sex };
    setFormData(updatedData);
    await userAsyncStorageUtils.saveOnboardingData({ sex });
    setStep(4);
  };

  const handleStep4 = async (height: number, heightUnit: 'cm' | 'ft') => {
    // height is in cm if unit is 'cm', or in inches if unit is 'ft'
    // Convert inches to cm: 1 inch = 2.54 cm
    const heightInCm = heightUnit === 'ft' ? height * 2.54 : height;
    const updatedData = { ...formData, height: heightInCm, heightUnit };
    setFormData(updatedData);
    await userAsyncStorageUtils.saveOnboardingData({ height: heightInCm, heightUnit });
    setStep(5);
  };

  const handleStep5 = async (weight: number, weightUnit: 'kg' | 'lb') => {
    // Convert to kg if in pounds
    const weightInKg = weightUnit === 'lb' ? weight * 0.453592 : weight;
    const updatedData = { ...formData, weight: weightInKg, weightUnit };
    setFormData(updatedData);
    await userAsyncStorageUtils.saveOnboardingData({ weight: weightInKg, weightUnit });
    setStep(6);
  };

  const handleStep6 = async (goals: string[]) => {
    const updatedData = { ...formData, goals };
    setFormData(updatedData);
    await userAsyncStorageUtils.saveOnboardingData({ goals });
    setStep(7);
  };

  const handleStep7 = async (targetWeight?: number, targetDate?: Date) => {
    const updatedData = { ...formData, targetWeight, targetDate };
    setFormData(updatedData);
    await userAsyncStorageUtils.saveOnboardingData({ targetWeight, targetDate });
    setStep(8);
  };

  const handleStep8 = async (activityLevel: 'sedentary' | 'light' | 'moderate' | 'active' | 'very_active') => {
    const completeData = {
      ...formData,
      activityLevel,
      workoutTime: null,
      fitnessLevel: null,
      mealPreferences: null,
      dietaryRestrictions: null,
      medicalConditions: [],
    } as OnboardingData;

    await userAsyncStorageUtils.saveOnboardingData(completeData, true);
    setFormData(completeData);

    const bmr = bodyMetrics.calculateBMRFromData(completeData);
    console.log('Calculated BMR/TDEE:', bmr);

    if (onComplete) {
      onComplete(completeData);
    } else {
      (navigation as any).navigate('AIGenerating', { onboardingData: completeData, bmr });
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    } else {
      // If on first step, navigate to Login screen
      (navigation as any).navigate('Login');
    }
  };

  // Get required status for current step
  const getStepRequired = (stepNumber: number): boolean => {
    const stepMap: Record<number, string> = {
      1: 'name',
      2: 'dateOfBirth',
      3: 'sex',
      4: 'height',
      5: 'weight',
      6: 'goals',
      7: 'targets',
      8: 'activityLevel',
    };
    const pageName = stepMap[stepNumber];
    const pageConfig = OnboardingDataMandatory.find((p) => p.pageName === pageName);
    return pageConfig?.required ?? true;
  };

  switch (step) {
    case 1:
      return (
        <OnboardingNameScreen
          onNext={handleStep1}
          onBack={handleBack}
          initialValue={formData.name}
        />
      );
    case 2:
      return (
        <OnboardingDateScreen
          onNext={handleStep2}
          onBack={handleBack}
          initialValue={formData.dateOfBirth}
        />
      );
    case 3:
      return (
        <OnboardingSexScreen
          onNext={handleStep3}
          onBack={handleBack}
          initialValue={formData.sex}
        />
      );
    case 4:
      return (
        <OnboardingHeightScreen
          onNext={handleStep4}
          onBack={handleBack}
          initialHeight={formData.height}
          initialUnit={formData.heightUnit}
        />
      );
    case 5:
      return (
        <OnboardingWeightScreen
          onNext={handleStep5}
          onBack={handleBack}
          initialWeight={formData.weight}
          initialUnit={formData.weightUnit}
        />
      );
    case 6:
      return (
        <OnboardingGoalsScreen
          onNext={handleStep6}
          onBack={handleBack}
          initialValue={formData.goals && formData.goals.length > 0 ? formData.goals : undefined}
          currentStep={6}
          totalSteps={8}
          weight={formData.weight}
          height={formData.height}
          sex={formData.sex}
        />
      );
    case 7:
      return (
        <OnboardingTargetsScreen
          onNext={handleStep7}
          onBack={handleBack}
          initialTargetWeight={formData.targetWeight}
          initialTargetDate={formData.targetDate}
          weightUnit={formData.weightUnit || 'kg'}
          currentWeight={formData.weight}
          height={formData.height}
          goals={formData.goals}
          currentStep={7}
          totalSteps={8}
          isRequired={getStepRequired(7)}
        />
      );
    case 8:
      return (
        <OnboardingActivityLevelScreen
          onNext={handleStep8}
          onBack={handleBack}
          initialValue={formData.activityLevel}
        />
      );
    default:
      return null;
  }
};
