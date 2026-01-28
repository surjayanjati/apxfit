import React, { useState } from 'react';
import { View, Text, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { theme } from '../../theme/theme';
import { OnboardingHeader } from '../../Modules/Headers';
import { Button } from '../../Modules/Button/Button';
import { UserIcon } from '../../static/icon';
import { TextInputModule } from '../../Modules/TextInputModule';
import { OnboardingInfoSection } from './OnboardingInfoSection';

interface OnboardingNameScreenProps {
  onNext: (name: string) => void;
  onBack: () => void;
  initialValue?: string;
}

export const OnboardingNameScreen: React.FC<OnboardingNameScreenProps> = ({
  onNext,
  onBack,
  initialValue = '',
}) => {
  const insets = useSafeAreaInsets();
  const [name, setName] = useState(initialValue);

  const handleNext = () => {
    if (name.trim()) {
      onNext(name.trim());
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.white }}>
      <OnboardingHeader currentStep={1} totalSteps={8} onBack={onBack} />
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}>
        <ScrollView
          contentContainerStyle={{
            flexGrow: 1,
            paddingHorizontal: theme.spacing.lg + 8,
            paddingTop: theme.spacing.xl,
            paddingBottom: theme.spacing.md,
          }}
          keyboardShouldPersistTaps="handled"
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
              <UserIcon size={32} color={theme.colors.white} />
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
              What's your name?
            </Text>
            <Text
              style={{
                fontSize: 16,
                fontWeight: '400',
                color: theme.colors.gray.dark,
                textAlign: 'center',
              }}>
              Let's personalize your fitness journey
            </Text>
          </View>

          {/* Input */}
          <TextInputModule
            label="Full Name"
            value={name}
            onChangeText={setName}
            placeholder="Enter your full name"
            autoCapitalize="words"
            containerStyle={{ marginBottom: theme.spacing.xl }}
          />

          {/* Info Section */}
          <OnboardingInfoSection stepKey="name" />
        </ScrollView>

        {/* Next Button - Fixed at Bottom */}
        <View
          style={{
            paddingHorizontal: theme.spacing.lg + 8,
            paddingBottom: Platform.OS === 'ios' ? insets.bottom + theme.spacing.sm : theme.spacing.sm,
            paddingTop: theme.spacing.sm,
            backgroundColor: theme.colors.white,
            borderTopWidth: 1,
            borderTopColor: theme.colors.gray.light,
          }}>
          <Button
            buttonName="Next"
            onPress={handleNext}
            variant="primary"
            disabled={!name.trim()}
          />
        </View>
      </KeyboardAvoidingView>
    </View>
  );
};
