import React, { useState, useMemo } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { theme } from '../../theme/theme';
import { OnboardingHeader } from '../../Modules/Headers';
import { ImportantInfo } from '../../Modules/ImportantInfo';
import { Button } from '../../Modules/Button/Button';
import { TrophyIcon } from '../../static/icon';
import { OnboardingInfoSection } from './OnboardingInfoSection';
import { RadioCard } from './RadioCard';
import { goalOptions } from '../../static/OnboardingStaticData';
import { bodyMetrics } from '../../utils/fitnessCalculator';

interface OnboardingGoalsScreenProps {
  onNext: (goals: string[]) => void;
  onBack: () => void;
  initialValue?: string[];
  currentStep: number;
  totalSteps: number;
  weight?: number; // in kg
  height?: number; // in cm
  sex?: 'male' | 'female' | 'other';
}

export const OnboardingGoalsScreen: React.FC<OnboardingGoalsScreenProps> = ({
  onNext,
  onBack,
  initialValue,
  currentStep,
  totalSteps,
  weight,
  height,
  sex,
}) => {
  const insets = useSafeAreaInsets();
  
  // Calculate recommended goals based on BMI
  const recommendedGoals = useMemo(() => {
    if (weight && height && sex) {
      return bodyMetrics.recommendGoals(weight, height, sex);
    }
    return [];
  }, [weight, height, sex]);

  // Always start with no goals selected - only use initialValue if it's explicitly provided with actual values
  const [selectedGoals, setSelectedGoals] = useState<string[]>(() => {
    // Only use initialValue if it exists, is an array, and has items
    // Explicitly check for undefined, null, empty array, or non-array values
    if (
      initialValue !== undefined &&
      initialValue !== null &&
      Array.isArray(initialValue) &&
      initialValue.length > 0
    ) {
      return initialValue;
    }
    // Always return empty array for first-time users or when no valid initialValue
    return [];
  });

  const toggleGoal = (goalId: string) => {
    if (selectedGoals.includes(goalId)) {
      setSelectedGoals(selectedGoals.filter((id) => id !== goalId));
    } else {
      setSelectedGoals([...selectedGoals, goalId]);
    }
  };

  const handleNext = () => {
    if (selectedGoals.length > 0) {
      onNext(selectedGoals);
    }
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
        {/* Icon Header */}
        <View
          style={{
            alignItems: 'center',
            marginBottom: theme.spacing.xl,
          }}>
          <View
            style={{
              width: 64,
              height: 64,
              borderRadius: 32,
              backgroundColor: theme.colors.black,
              justifyContent: 'center',
              alignItems: 'center',
              marginBottom: theme.spacing.lg,
              shadowColor: theme.colors.black,
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: 0.2,
              shadowRadius: 8,
              elevation: 8,
            }}>
            <TrophyIcon size={32} color={theme.colors.white} />
          </View>
          <Text
            style={{
              fontSize: 32,
              fontWeight: '800',
              color: theme.colors.black,
              marginBottom: theme.spacing.sm,
              letterSpacing: -1,
              textAlign: 'center',
            }}>
            What are your goals?
          </Text>
          <Text
            style={{
              fontSize: 16,
              fontWeight: '400',
              color: theme.colors.gray.dark,
              textAlign: 'center',
            }}>
            Select all that apply
          </Text>
        </View>

        {recommendedGoals.length > 0 && (
          <ImportantInfo message="Based on your profile we recommend this" />
        )}

        {/* Goal Options - Sort so recommended goals appear first */}
        <View style={{ marginBottom: theme.spacing.xl }}>
          {goalOptions
            .sort((a, b) => {
              const aIsRecommended = recommendedGoals.includes(a.id);
              const bIsRecommended = recommendedGoals.includes(b.id);
              // Recommended goals first
              if (aIsRecommended && !bIsRecommended) return -1;
              if (!aIsRecommended && bIsRecommended) return 1;
              // Otherwise maintain original order
              return 0;
            })
            .map((goal, index, array) => {
            const isSelected = selectedGoals.includes(goal.id);
            const isRecommended = recommendedGoals.includes(goal.id);
            const isLast = index === array.length - 1;
            
            return (
              <RadioCard
                key={goal.id}
                isSelected={isSelected}
                onPress={() => toggleGoal(goal.id)}
                showRecommended={isRecommended}
                leftIcon={
                  <Text style={{ fontSize: 18 }}>
                    {goal.icon}
                  </Text>
                }
                title={goal.label}
                description={goal.subDetail}
                showUnderline={!isLast}
              />
            );
          })}
        </View>

        {/* Info Section */}
        <OnboardingInfoSection stepKey="goals" />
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
        <Button
          buttonName="Next"
          onPress={handleNext}
          variant="primary"
          disabled={selectedGoals.length === 0}
        />
      </View>
    </View>
  );
};
