import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SplashScreen } from '../screens/SplashScreen';
import { GetStartedScreen } from '../screens/GetStartedScreen';
import { IntroductionScreen } from '../screens/IntroductionScreen';
import { LoginScreen } from '../screens/LoginScreen';
import { OTPVerifyScreen } from '../screens/OTPVerifyScreen';
import { OnboardingScreen } from '../screens/OnboardingScreen';
import { AIGeneratingScreen } from '../screens/AIGeneratingScreen';
import { ProfileSetupScreen } from '../components/profileSetup/ProfileSetupScreen';
import { NutritionSetupScreen } from '../screens/NutritionSetupScreen';
import { MealLoggingScreen } from '../screens/MealLoggingScreen';

export type RootStackParamList = {
  Splash: undefined;
  GetStarted: undefined;
  Introduction: undefined;
  Login: undefined;
  OTPVerify: undefined;
  Onboarding: undefined;
  AIGenerating: { onboardingData?: any; bmr?: number } | undefined;
  NutritionSetup: { bmr: number; currentWeight: number; targetWeight?: number; goals?: string[] };
  MealLoggingIntro: undefined;
  ProfileSetup: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export const AppNavigator: React.FC = () => {
  const [showSplash, setShowSplash] = useState(true);

  if (showSplash) {
    return (
      <SplashScreen
        onAnimationComplete={() => setShowSplash(false)}
      />
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          animation: 'fade',
        }}>
        <Stack.Screen name="GetStarted" component={GetStartedScreen} />
        <Stack.Screen name="Introduction" component={IntroductionScreen} />
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="OTPVerify" component={OTPVerifyScreen} />
        <Stack.Screen name="Onboarding" component={OnboardingScreen} />
        <Stack.Screen name="AIGenerating" component={AIGeneratingScreen} />
        <Stack.Screen name="NutritionSetup" component={NutritionSetupScreen} />
        <Stack.Screen name="MealLoggingIntro" component={MealLoggingScreen} />
        <Stack.Screen name="ProfileSetup" component={ProfileSetupScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};
