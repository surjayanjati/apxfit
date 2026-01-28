import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { theme } from '../../theme/theme';
import { OnboardingHeader } from '../../Modules/Headers';
import { Button } from '../../Modules/Button/Button';
import { GenderIcon, MaleIcon, FemaleIcon, OtherIcon } from '../../static/icon';
import { OnboardingInfoSection } from './OnboardingInfoSection';
import { RadioCard } from './RadioCard';
import { SexOption, sexOptions } from '../../static/OnboardingStaticData';

interface OnboardingSexScreenProps {
  onNext: (sex: SexOption) => void;
  onBack: () => void;
  initialValue?: SexOption;
}

export const OnboardingSexScreen: React.FC<OnboardingSexScreenProps> = ({
  onNext,
  onBack,
  initialValue,
}) => {
  const insets = useSafeAreaInsets();
  const [selectedSex, setSelectedSex] = useState<SexOption | undefined>(initialValue);

  const handleNext = () => {
    if (selectedSex) {
      onNext(selectedSex);
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.white }}>
      <OnboardingHeader currentStep={3} totalSteps={8} onBack={onBack} />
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
            <GenderIcon size={32} color={theme.colors.white} />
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
            What's your sex?
          </Text>
          <Text
            style={{
              fontSize: 16,
              fontWeight: '400',
              color: theme.colors.gray.dark,
              textAlign: 'center',
            }}>
            Helps us personalize your fitness calculations
          </Text>
        </View>

        {/* Options */}
        <View style={{ marginBottom: theme.spacing.xl }}>
          {sexOptions.map((option, index) => {
            const isSelected = selectedSex === option.value;
            const isLast = index === sexOptions.length - 1;
            
            const getIcon = () => {
              const iconProps = { size: 16, color: theme.colors.gray.dark };
              switch (option.value) {
                case 'male':
                  return <MaleIcon {...iconProps} />;
                case 'female':
                  return <FemaleIcon {...iconProps} />;
                case 'other':
                  return <OtherIcon {...iconProps} />;
                default:
                  return null;
              }
            };

            return (
              <RadioCard
                key={option.value}
                isSelected={isSelected}
                onPress={() => setSelectedSex(option.value)}
                leftIcon={
                  <View
                    style={{
                      width: 24,
                      height: 24,
                      borderRadius: 12,
                      backgroundColor: theme.colors.gray.light,
                      justifyContent: 'center',
                      alignItems: 'center',
                      borderWidth: 1,
                      borderColor: theme.colors.gray.medium,
                    }}>
                    {getIcon()}
                  </View>
                }
                title={option.label}
                showUnderline={!isLast}
              />
            );
          })}
        </View>

        {/* Info Section */}
        <OnboardingInfoSection stepKey="sex" />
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
          disabled={!selectedSex}
        />
      </View>
    </View>
  );
};
