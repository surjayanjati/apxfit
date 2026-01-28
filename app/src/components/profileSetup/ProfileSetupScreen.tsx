import React, { useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { ProfilePreferencesScreen } from './ProfilePreferencesScreen';

export interface ProfileSetupData {
  dietaryRestrictions: string[];
  mealPreferences: string[];
  workoutFrequency: number;
  preferredWorkoutDuration: number;
}

interface ProfileSetupScreenProps {
  onComplete?: (data: ProfileSetupData) => void;
}

export const ProfileSetupScreen: React.FC<ProfileSetupScreenProps> = ({
  onComplete,
}) => {
  const navigation = useNavigation();

  const handleComplete = (
    dietaryRestrictions: string[],
    mealPreferences: string[],
    workoutFrequency: number,
    preferredWorkoutDuration: number
  ) => {
    const completeData: ProfileSetupData = {
      dietaryRestrictions,
      mealPreferences,
      workoutFrequency,
      preferredWorkoutDuration,
    };

    if (onComplete) {
      onComplete(completeData);
    } else {
      // Navigate to main app or home screen
      // For now, just log the data
      console.log('Profile Setup Complete:', completeData);
      // TODO: Navigate to main app screen
    }
  };

  const handleBack = () => {
    // Navigate back to previous screen
    if (navigation.canGoBack()) {
      navigation.goBack();
    }
  };

  return (
    <ProfilePreferencesScreen
      onNext={handleComplete}
      onBack={handleBack}
    />
  );
};
