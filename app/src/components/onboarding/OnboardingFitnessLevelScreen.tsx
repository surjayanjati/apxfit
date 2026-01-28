import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { theme } from '../../theme/theme';
import { OnboardingHeader } from '../../Modules/Headers';
import { Button } from '../../Modules/Button/Button';
import { TrophyIcon, BeginnerIcon, IntermediateIcon, AdvancedIcon } from '../../static/icon';
import { OnboardingInfoSection } from './OnboardingInfoSection';
import { RadioCard } from './RadioCard';
import { FitnessLevel, levelOptions } from '../../static/OnboardingStaticData';

interface OnboardingFitnessLevelScreenProps {
  onNext: (level: FitnessLevel) => void;
  onBack: () => void;
  initialValue?: FitnessLevel;
}

export const OnboardingFitnessLevelScreen: React.FC<OnboardingFitnessLevelScreenProps> = ({
  onNext,
  onBack,
  initialValue,
}) => {
  const insets = useSafeAreaInsets();
  const [selectedLevel, setSelectedLevel] = useState<FitnessLevel | undefined>(initialValue);

  const handleNext = () => {
    if (selectedLevel) {
      onNext(selectedLevel);
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.white }}>
      <OnboardingHeader currentStep={7} totalSteps={8} onBack={onBack} />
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
          What's your fitness level?
          </Text>
          <Text
            style={{
              fontSize: 16,
              fontWeight: '400',
              color: theme.colors.gray.dark,
              textAlign: 'center',
            }}>
            We'll match workouts to your experience
          </Text>
        </View>

        {/* Options */}
        <View style={{ marginBottom: theme.spacing.xl }}>
          {levelOptions.map((option, index) => {
            const isSelected = selectedLevel === option.value;
            const isLast = index === levelOptions.length - 1;
            
            const getIcon = () => {
              const iconProps = { size: 16, color: theme.colors.white };
              switch (option.value) {
                case 'beginner':
                  return <BeginnerIcon {...iconProps} />;
                case 'intermediate':
                  return <IntermediateIcon {...iconProps} />;
                case 'advanced':
                  return <AdvancedIcon {...iconProps} />;
                default:
                  return null;
              }
            };

            return (
              <RadioCard
                key={option.value}
                isSelected={isSelected}
                onPress={() => setSelectedLevel(option.value)}
                leftIcon={
                  <View
                    style={{
                      width: 24,
                      height: 24,
                      borderRadius: 12,
                      backgroundColor: theme.colors.gray.medium,
                      justifyContent: 'center',
                      alignItems: 'center',
                    }}>
                    {getIcon()}
                  </View>
                }
                title={option.label}
                description={option.description}
                showUnderline={!isLast}
              />
            );
          })}
        </View>

        {/* Info Section */}
        <OnboardingInfoSection stepKey="fitnessLevel" />
      </ScrollView>

      {/* Next Button - Fixed at Bottom */}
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
          disabled={!selectedLevel}
        />
      </View>
    </View>
  );
};
