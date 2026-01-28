import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { theme } from '../../theme/theme';
import { OnboardingHeader } from '../../Modules/Headers';
import { Button } from '../../Modules/Button/Button';
import { TrophyIcon, InfoIcon } from '../../static/icon';

interface ProfileGoalsScreenProps {
  onNext: (goals: string[]) => void;
  onBack: () => void;
  initialValue?: string[];
}

const goalOptions = [
  { id: 'lose_weight', label: 'Lose Weight', icon: '📉' },
  { id: 'build_muscle', label: 'Build Muscle', icon: '💪' },
  { id: 'improve_endurance', label: 'Improve Endurance', icon: '🏃' },
  { id: 'get_toned', label: 'Get Toned', icon: '✨' },
  { id: 'maintain_fitness', label: 'Maintain Fitness', icon: '⚖️' },
  { id: 'increase_strength', label: 'Increase Strength', icon: '🔥' },
];

export const ProfileGoalsScreen: React.FC<ProfileGoalsScreenProps> = ({
  onNext,
  onBack,
  initialValue = [],
}) => {
  const insets = useSafeAreaInsets();
  const [selectedGoals, setSelectedGoals] = useState<string[]>(initialValue);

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
      <OnboardingHeader currentStep={1} totalSteps={3} onBack={onBack} />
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
              width: 80,
              height: 80,
              borderRadius: 40,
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
            <TrophyIcon size={40} color={theme.colors.white} />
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

        {/* Goal Options */}
        <View style={{ gap: theme.spacing.md, marginBottom: theme.spacing.xl }}>
          {goalOptions.map((goal) => {
            const isSelected = selectedGoals.includes(goal.id);
            return (
              <TouchableOpacity
                key={goal.id}
                onPress={() => toggleGoal(goal.id)}
                style={{
                  backgroundColor: theme.colors.gray.light,
                  borderRadius: theme.borderRadius.md,
                  padding: theme.spacing.lg,
                  borderWidth: 2,
                  borderColor: isSelected ? theme.colors.black : theme.colors.gray.medium,
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  shadowColor: theme.colors.black,
                  shadowOffset: { width: 0, height: 2 },
                  shadowOpacity: 0.05,
                  shadowRadius: 4,
                  elevation: 2,
                }}
                activeOpacity={0.7}>
                <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
                  <Text style={{ fontSize: 24, marginRight: theme.spacing.md }}>
                    {goal.icon}
                  </Text>
                  <Text
                    style={{
                      fontSize: 18,
                      fontWeight: '600',
                      color: theme.colors.black,
                    }}>
                    {goal.label}
                  </Text>
                </View>
                <View
                  style={{
                    width: 24,
                    height: 24,
                    borderRadius: 12,
                    borderWidth: 2,
                    borderColor: isSelected ? theme.colors.black : theme.colors.gray.medium,
                    backgroundColor: isSelected ? theme.colors.black : 'transparent',
                    justifyContent: 'center',
                    alignItems: 'center',
                  }}>
                  {isSelected && (
                    <View
                      style={{
                        width: 12,
                        height: 12,
                        borderRadius: 6,
                        backgroundColor: theme.colors.white,
                      }}
                    />
                  )}
                </View>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Info Card */}
        <View
          style={{
            marginTop: theme.spacing.xl,
            marginBottom: theme.spacing.md,
          }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: theme.spacing.xs }}>
            <InfoIcon size={16} color={theme.colors.gray.dark} />
            <Text
              style={{
                fontSize: 14,
                fontWeight: '600',
                color: theme.colors.gray.dark,
                marginLeft: theme.spacing.xs,
              }}>
              Why we need your goals
            </Text>
          </View>
          <Text
            style={{
              fontSize: 13,
              fontWeight: '400',
              color: theme.colors.gray.dark,
              lineHeight: 18,
              paddingLeft: theme.spacing.md + 4,
            }}>
            Your goals help us create personalized workout and nutrition plans tailored to what you want to achieve.
          </Text>
        </View>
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
