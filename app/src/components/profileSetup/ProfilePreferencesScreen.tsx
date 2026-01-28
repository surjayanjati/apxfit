import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { theme } from '../../theme/theme';
import { OnboardingHeader } from '../../Modules/Headers';
import { Button } from '../../Modules/Button/Button';
import { InfoIcon } from '../../static/icon';

interface ProfilePreferencesScreenProps {
  onNext: (
    dietaryRestrictions: string[],
    mealPreferences: string[],
    workoutFrequency: number,
    preferredWorkoutDuration: number
  ) => void;
  onBack: () => void;
  initialDietaryRestrictions?: string[];
  initialMealPreferences?: string[];
  initialWorkoutFrequency?: number;
  initialPreferredWorkoutDuration?: number;
}

const dietaryOptions = [
  { id: 'vegetarian', label: 'Vegetarian' },
  { id: 'vegan', label: 'Vegan' },
  { id: 'gluten_free', label: 'Gluten-Free' },
  { id: 'dairy_free', label: 'Dairy-Free' },
  { id: 'keto', label: 'Keto' },
  { id: 'paleo', label: 'Paleo' },
  { id: 'none', label: 'No Restrictions' },
];

const mealPreferenceOptions = [
  { id: 'high_protein', label: 'High Protein' },
  { id: 'low_carb', label: 'Low Carb' },
  { id: 'balanced', label: 'Balanced' },
  { id: 'calorie_controlled', label: 'Calorie Controlled' },
];

const workoutFrequencyOptions = [
  { value: 3, label: '3 days/week' },
  { value: 4, label: '4 days/week' },
  { value: 5, label: '5 days/week' },
  { value: 6, label: '6 days/week' },
];

const workoutDurationOptions = [
  { value: 30, label: '30 minutes' },
  { value: 45, label: '45 minutes' },
  { value: 60, label: '60 minutes' },
  { value: 90, label: '90 minutes' },
];

export const ProfilePreferencesScreen: React.FC<ProfilePreferencesScreenProps> = ({
  onNext,
  onBack,
  initialDietaryRestrictions = [],
  initialMealPreferences = [],
  initialWorkoutFrequency = 4,
  initialPreferredWorkoutDuration = 45,
}) => {
  const insets = useSafeAreaInsets();
  const [dietaryRestrictions, setDietaryRestrictions] = useState<string[]>(
    initialDietaryRestrictions
  );
  const [mealPreferences, setMealPreferences] = useState<string[]>(
    initialMealPreferences
  );
  const [workoutFrequency, setWorkoutFrequency] = useState<number>(
    initialWorkoutFrequency
  );
  const [preferredWorkoutDuration, setPreferredWorkoutDuration] = useState<number>(
    initialPreferredWorkoutDuration
  );

  const toggleDietary = (id: string) => {
    if (id === 'none') {
      setDietaryRestrictions([]);
    } else {
      if (dietaryRestrictions.includes(id)) {
        setDietaryRestrictions(dietaryRestrictions.filter((item) => item !== id));
      } else {
        setDietaryRestrictions([...dietaryRestrictions.filter((item) => item !== 'none'), id]);
      }
    }
  };

  const toggleMealPreference = (id: string) => {
    if (mealPreferences.includes(id)) {
      setMealPreferences(mealPreferences.filter((item) => item !== id));
    } else {
      setMealPreferences([...mealPreferences, id]);
    }
  };

  const handleNext = () => {
    onNext(
      dietaryRestrictions,
      mealPreferences,
      workoutFrequency,
      preferredWorkoutDuration
    );
  };

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.white }}>
      <OnboardingHeader currentStep={3} totalSteps={3} onBack={onBack} />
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
          Your Preferences
        </Text>

        {/* Dietary Restrictions */}
        <View style={{ marginBottom: theme.spacing.xl }}>
          <Text
            style={{
              fontSize: 18,
              fontWeight: '700',
              color: theme.colors.black,
              marginBottom: theme.spacing.md,
            }}>
            Dietary Restrictions
          </Text>
          <View style={{ gap: theme.spacing.sm }}>
            {dietaryOptions.map((option) => {
              const isSelected = dietaryRestrictions.includes(option.id);
              return (
                <TouchableOpacity
                  key={option.id}
                  onPress={() => toggleDietary(option.id)}
                  style={{
                    backgroundColor: theme.colors.gray.light,
                    borderRadius: theme.borderRadius.md,
                    padding: theme.spacing.md,
                    borderWidth: 2,
                    borderColor: isSelected ? theme.colors.black : theme.colors.gray.medium,
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                  activeOpacity={0.7}>
                  <Text
                    style={{
                      fontSize: 16,
                      fontWeight: '600',
                      color: theme.colors.black,
                    }}>
                    {option.label}
                  </Text>
                  <View
                    style={{
                      width: 20,
                      height: 20,
                      borderRadius: 10,
                      borderWidth: 2,
                      borderColor: isSelected ? theme.colors.black : theme.colors.gray.medium,
                      backgroundColor: isSelected ? theme.colors.black : 'transparent',
                      justifyContent: 'center',
                      alignItems: 'center',
                    }}>
                    {isSelected && (
                      <View
                        style={{
                          width: 10,
                          height: 10,
                          borderRadius: 5,
                          backgroundColor: theme.colors.white,
                        }}
                      />
                    )}
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Meal Preferences */}
        <View style={{ marginBottom: theme.spacing.xl }}>
          <Text
            style={{
              fontSize: 18,
              fontWeight: '700',
              color: theme.colors.black,
              marginBottom: theme.spacing.md,
            }}>
            Meal Preferences
          </Text>
          <View style={{ gap: theme.spacing.sm }}>
            {mealPreferenceOptions.map((option) => {
              const isSelected = mealPreferences.includes(option.id);
              return (
                <TouchableOpacity
                  key={option.id}
                  onPress={() => toggleMealPreference(option.id)}
                  style={{
                    backgroundColor: theme.colors.gray.light,
                    borderRadius: theme.borderRadius.md,
                    padding: theme.spacing.md,
                    borderWidth: 2,
                    borderColor: isSelected ? theme.colors.black : theme.colors.gray.medium,
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                  activeOpacity={0.7}>
                  <Text
                    style={{
                      fontSize: 16,
                      fontWeight: '600',
                      color: theme.colors.black,
                    }}>
                    {option.label}
                  </Text>
                  <View
                    style={{
                      width: 20,
                      height: 20,
                      borderRadius: 10,
                      borderWidth: 2,
                      borderColor: isSelected ? theme.colors.black : theme.colors.gray.medium,
                      backgroundColor: isSelected ? theme.colors.black : 'transparent',
                      justifyContent: 'center',
                      alignItems: 'center',
                    }}>
                    {isSelected && (
                      <View
                        style={{
                          width: 10,
                          height: 10,
                          borderRadius: 5,
                          backgroundColor: theme.colors.white,
                        }}
                      />
                    )}
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Workout Frequency */}
        <View style={{ marginBottom: theme.spacing.xl }}>
          <Text
            style={{
              fontSize: 18,
              fontWeight: '700',
              color: theme.colors.black,
              marginBottom: theme.spacing.md,
            }}>
            Workout Frequency
          </Text>
          <View style={{ gap: theme.spacing.sm }}>
            {workoutFrequencyOptions.map((option) => {
              const isSelected = workoutFrequency === option.value;
              return (
                <TouchableOpacity
                  key={option.value}
                  onPress={() => setWorkoutFrequency(option.value)}
                  style={{
                    backgroundColor: theme.colors.gray.light,
                    borderRadius: theme.borderRadius.md,
                    padding: theme.spacing.md,
                    borderWidth: 2,
                    borderColor: isSelected ? theme.colors.black : theme.colors.gray.medium,
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                  activeOpacity={0.7}>
                  <Text
                    style={{
                      fontSize: 16,
                      fontWeight: '600',
                      color: theme.colors.black,
                    }}>
                    {option.label}
                  </Text>
                  <View
                    style={{
                      width: 20,
                      height: 20,
                      borderRadius: 10,
                      borderWidth: 2,
                      borderColor: isSelected ? theme.colors.black : theme.colors.gray.medium,
                      backgroundColor: isSelected ? theme.colors.black : 'transparent',
                      justifyContent: 'center',
                      alignItems: 'center',
                    }}>
                    {isSelected && (
                      <View
                        style={{
                          width: 10,
                          height: 10,
                          borderRadius: 5,
                          backgroundColor: theme.colors.white,
                        }}
                      />
                    )}
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Preferred Workout Duration */}
        <View style={{ marginBottom: theme.spacing.xl }}>
          <Text
            style={{
              fontSize: 18,
              fontWeight: '700',
              color: theme.colors.black,
              marginBottom: theme.spacing.md,
            }}>
            Preferred Workout Duration
          </Text>
          <View style={{ gap: theme.spacing.sm }}>
            {workoutDurationOptions.map((option) => {
              const isSelected = preferredWorkoutDuration === option.value;
              return (
                <TouchableOpacity
                  key={option.value}
                  onPress={() => setPreferredWorkoutDuration(option.value)}
                  style={{
                    backgroundColor: theme.colors.gray.light,
                    borderRadius: theme.borderRadius.md,
                    padding: theme.spacing.md,
                    borderWidth: 2,
                    borderColor: isSelected ? theme.colors.black : theme.colors.gray.medium,
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                  activeOpacity={0.7}>
                  <Text
                    style={{
                      fontSize: 16,
                      fontWeight: '600',
                      color: theme.colors.black,
                    }}>
                    {option.label}
                  </Text>
                  <View
                    style={{
                      width: 20,
                      height: 20,
                      borderRadius: 10,
                      borderWidth: 2,
                      borderColor: isSelected ? theme.colors.black : theme.colors.gray.medium,
                      backgroundColor: isSelected ? theme.colors.black : 'transparent',
                      justifyContent: 'center',
                      alignItems: 'center',
                    }}>
                    {isSelected && (
                      <View
                        style={{
                          width: 10,
                          height: 10,
                          borderRadius: 5,
                          backgroundColor: theme.colors.white,
                        }}
                      />
                    )}
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>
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
              Why we need your preferences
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
            Your preferences help us customize meal plans and workout schedules that fit your lifestyle and dietary needs.
          </Text>
        </View>
      </ScrollView>

      {/* Complete Button */}
      <View
        style={{
          paddingHorizontal: theme.spacing.lg + 8,
          paddingBottom: insets.bottom + theme.spacing.lg,
          paddingTop: theme.spacing.md,
          backgroundColor: theme.colors.white,
          borderTopWidth: 1,
          borderTopColor: theme.colors.gray.light,
        }}>
        <Button buttonName="Complete" onPress={handleNext} variant="primary" />
      </View>
    </View>
  );
};
