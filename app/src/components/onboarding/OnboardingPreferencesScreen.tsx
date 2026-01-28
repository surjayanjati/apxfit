import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { theme } from '../../theme/theme';
import { OnboardingHeader } from '../../Modules/Headers';
import { Button } from '../../Modules/Button/Button';
import { OnboardingInfoSection } from './OnboardingInfoSection';
import { RadioCard } from './RadioCard';

interface OnboardingPreferencesScreenProps {
  onNext: (foodPreferences: string[]) => void;
  onBack: () => void;
  initialFoodPreferences?: string[];
  currentStep: number;
  totalSteps: number;
  isRequired?: boolean;
}

const foodPreferenceOptions = [
  { id: 'vegan', label: 'Vegan' },
  { id: 'vegetarian', label: 'Vegetarian' },
  { id: 'gluten_free', label: 'Gluten-Free' },
  { id: 'dairy_free', label: 'Dairy-Free' },
  { id: 'keto', label: 'Keto' },
  { id: 'paleo', label: 'Paleo' },
  { id: 'pescatarian', label: 'Pescatarian' },
  { id: 'halal', label: 'Halal' },
];

export const OnboardingPreferencesScreen: React.FC<OnboardingPreferencesScreenProps> = ({
  onNext,
  onBack,
  initialFoodPreferences = [],
  currentStep,
  totalSteps,
  isRequired = false,
}) => {
  const insets = useSafeAreaInsets();
  const [foodPreferences, setFoodPreferences] = useState<string[]>(
    initialFoodPreferences
  );

  const toggleFoodPreference = (id: string) => {
    if (foodPreferences.includes(id)) {
      setFoodPreferences(foodPreferences.filter((item) => item !== id));
    } else {
      setFoodPreferences([...foodPreferences, id]);
    }
  };

  const handleNext = () => {
    onNext(foodPreferences);
  };

  const handleSkip = () => {
    onNext([]);
  };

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
        {/* Title */}
        <Text
          style={{
            fontSize: 32,
            fontWeight: '800',
            color: theme.colors.black,
            marginBottom: theme.spacing.xl,
            letterSpacing: -1,
          }}>
          Food Preferences
        </Text>

        {/* Food Preferences */}
        <View style={{ marginBottom: theme.spacing.xl }}>
          {foodPreferenceOptions.map((option, index) => {
            const isSelected = foodPreferences.includes(option.id);
            const isLast = index === foodPreferenceOptions.length - 1;
            
            return (
              <RadioCard
                key={option.id}
                isSelected={isSelected}
                onPress={() => toggleFoodPreference(option.id)}
                title={option.label}
                showUnderline={!isLast}
              />
            );
          })}
        </View>

        {/* Info Section */}
        <OnboardingInfoSection stepKey="foodPreferences" />
      </ScrollView>

      {/* Button */}
      <View
        style={{
          paddingHorizontal: theme.spacing.lg + 8,
          paddingBottom: insets.bottom + theme.spacing.lg,
          paddingTop: theme.spacing.md,
          backgroundColor: theme.colors.white,
          borderTopWidth: 1,
          borderTopColor: theme.colors.gray.light,
        }}>
        <Button
          buttonName={isRequired ? (foodPreferences.length > 0 ? 'Next' : 'Next') : (foodPreferences.length > 0 ? 'Next' : 'Skip')}
          onPress={isRequired ? handleNext : (foodPreferences.length > 0 ? handleNext : handleSkip)}
          variant="primary"
          disabled={isRequired && foodPreferences.length === 0}
        />
      </View>
    </View>
  );
};
