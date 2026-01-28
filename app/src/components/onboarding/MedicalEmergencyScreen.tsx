import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { theme } from '../../theme/theme';
import { OnboardingHeader } from '../../Modules/Headers';
import { Button } from '../../Modules/Button/Button';
import { TextInputModule } from '../../Modules/TextInputModule';
import { OnboardingInfoSection } from './OnboardingInfoSection';

interface MedicalEmergencyScreenProps {
  onNext: (medicalConditions: string[]) => void;
  onBack: () => void;
  initialMedicalConditions?: string[];
  currentStep: number;
  totalSteps: number;
  isRequired?: boolean;
}

export const MedicalEmergencyScreen: React.FC<MedicalEmergencyScreenProps> = ({
  onNext,
  onBack,
  initialMedicalConditions = [],
  currentStep,
  totalSteps,
  isRequired = false,
}) => {
  const insets = useSafeAreaInsets();
  const [medicalConditions, setMedicalConditions] = useState<string[]>(
    initialMedicalConditions
  );
  const [inputValue, setInputValue] = useState('');

  const handleAddChip = () => {
    const trimmedValue = inputValue.trim();
    if (trimmedValue && !medicalConditions.includes(trimmedValue)) {
      setMedicalConditions([...medicalConditions, trimmedValue]);
      setInputValue('');
    }
  };

  const handleRemoveChip = (condition: string) => {
    setMedicalConditions(medicalConditions.filter((item) => item !== condition));
  };

  const handleSubmit = () => {
    if (inputValue.trim()) {
      handleAddChip();
    }
  };

  const handleNext = () => {
    onNext(medicalConditions);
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
          Medical Emergency
        </Text>

        {/* Input Field */}
        <TextInputModule
          label="Medical Conditions or Allergies"
          value={inputValue}
          onChangeText={setInputValue}
          placeholder="Type and press Enter to add"
          onSubmitEditing={handleSubmit}
          helperText="Type a condition or allergy and press Enter to add. You can add multiple items."
          containerStyle={{ marginBottom: theme.spacing.lg }}
          inputStyle={{ minHeight: 30 }}
        />

        {/* Chips Display */}
        {medicalConditions.length > 0 && (
          <View style={{ marginBottom: theme.spacing.xl }}>
            <View
              style={{
                flexDirection: 'row',
                flexWrap: 'wrap',
                gap: theme.spacing.sm,
              }}>
              {medicalConditions.map((condition, index) => (
                <View
                  key={index}
                  style={{
                    backgroundColor: theme.colors.black,
                    borderRadius: theme.borderRadius.md,
                    paddingVertical: theme.spacing.sm,
                    paddingHorizontal: theme.spacing.md,
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: theme.spacing.xs,
                  }}>
                  <Text
                    style={{
                      fontSize: 14,
                      fontWeight: '600',
                      color: theme.colors.white,
                    }}>
                    {condition}
                  </Text>
                  <TouchableOpacity
                    onPress={() => handleRemoveChip(condition)}
                    style={{
                      width: 20,
                      height: 20,
                      borderRadius: 10,
                      backgroundColor: theme.colors.white,
                      justifyContent: 'center',
                      alignItems: 'center',
                    }}>
                    <Text
                      style={{
                        fontSize: 12,
                        fontWeight: '700',
                        color: theme.colors.black,
                      }}>
                      ×
                    </Text>
                  </TouchableOpacity>
                </View>
              ))}
            </View>
          </View>
        )}

        {/* Info Section */}
        <OnboardingInfoSection stepKey="medicalEmergency" />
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
          buttonName={
            currentStep === totalSteps
              ? isRequired
                ? 'Complete'
                : medicalConditions.length > 0
                ? 'Complete'
                : 'Skip'
              : isRequired
              ? 'Next'
              : medicalConditions.length > 0
              ? 'Next'
              : 'Skip'
          }
          onPress={isRequired ? handleNext : (medicalConditions.length > 0 ? handleNext : handleSkip)}
          variant="primary"
          disabled={isRequired && medicalConditions.length === 0}
        />
      </View>
    </View>
  );
};
