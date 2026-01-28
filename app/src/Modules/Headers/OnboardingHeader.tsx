import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { theme } from '../../theme/theme';

interface OnboardingHeaderProps {
  currentStep: number;
  totalSteps: number;
  onBack?: () => void;
}

export const OnboardingHeader: React.FC<OnboardingHeaderProps> = ({
  currentStep,
  totalSteps,
  onBack,
}) => {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();

  const handleBack = () => {
    if (onBack) {
      onBack();
    } else if (navigation.canGoBack()) {
      navigation.goBack();
    }
  };

  const progress = (currentStep / totalSteps) * 100;

  return (
    <View
      style={{
        paddingTop: insets.top + theme.spacing.md,
        paddingBottom: theme.spacing.md,
        paddingHorizontal: theme.spacing.lg + 8,
        backgroundColor: theme.colors.white,
      }}>
      {/* Back Button and Step Indicator */}
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: theme.spacing.md,
        }}>
        <TouchableOpacity
          onPress={handleBack}
          style={{
            width: 40,
            height: 40,
            borderRadius: 20,
            backgroundColor: theme.colors.gray.light,
            justifyContent: 'center',
            alignItems: 'center',
            shadowColor: theme.colors.black,
            shadowOffset: {
              width: 0,
              height: 2,
            },
            shadowOpacity: 0.1,
            shadowRadius: 4,
            elevation: 3,
          }}
          activeOpacity={0.7}>
          <Text
            style={{
              fontSize: 20,
              color: theme.colors.black,
              fontWeight: '600',
            }}>
            ←
          </Text>
        </TouchableOpacity>

        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            gap: theme.spacing.xs,
          }}>
          <Text
            style={{
              fontSize: 14,
              fontWeight: '600',
              color: theme.colors.gray.dark,
            }}>
            Step {currentStep} of {totalSteps}
          </Text>
        </View>
      </View>

      {/* Progress Bar */}
      <View
        style={{
          height: 4,
          backgroundColor: theme.colors.gray.light,
          borderRadius: 2,
          overflow: 'hidden',
        }}>
        <View
          style={{
            height: '100%',
            width: `${progress}%`,
            backgroundColor: theme.colors.black,
            borderRadius: 2,
          }}
        />
      </View>
    </View>
  );
};
