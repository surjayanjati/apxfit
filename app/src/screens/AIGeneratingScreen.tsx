import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  Animated,
  StatusBar,
  Easing,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { theme } from '../theme/theme';

interface AIGeneratingScreenProps {
  onComplete?: () => void;
  route?: any;
  navigation?: any;
}

export const AIGeneratingScreen: React.FC<AIGeneratingScreenProps> = ({
  onComplete,
  route,
  navigation: navProp,
}) => {
  const navigation = navProp || useNavigation();
  const onboardingData = route?.params?.onboardingData;
  const bmr = route?.params?.bmr;
  const insets = useSafeAreaInsets();
  const liquidWave1 = useRef(new Animated.Value(0)).current;
  const liquidWave2 = useRef(new Animated.Value(0)).current;
  const liquidWave3 = useRef(new Animated.Value(0)).current;
  const liquidRotate = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const pulseAnim = useRef(new Animated.Value(0)).current;
  const dotAnim1 = useRef(new Animated.Value(0)).current;
  const dotAnim2 = useRef(new Animated.Value(0)).current;
  const dotAnim3 = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Liquid wave animations - multiple waves for depth
    Animated.loop(
      Animated.timing(liquidWave1, {
        toValue: 1,
        duration: 3000,
        easing: Easing.linear,
        useNativeDriver: false,
      })
    ).start();

    Animated.loop(
      Animated.timing(liquidWave2, {
        toValue: 1,
        duration: 4000,
        easing: Easing.linear,
        useNativeDriver: false,
      })
    ).start();

    Animated.loop(
      Animated.timing(liquidWave3, {
        toValue: 1,
        duration: 5000,
        easing: Easing.linear,
        useNativeDriver: false,
      })
    ).start();

    // Rotate the liquid container
    Animated.loop(
      Animated.timing(liquidRotate, {
        toValue: 1,
        duration: 8000,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    ).start();

    // Subtle scale animation (breathing effect)
    Animated.loop(
      Animated.sequence([
        Animated.timing(scaleAnim, {
          toValue: 1.05,
          duration: 2000,
          easing: Easing.bezier(0.4, 0, 0.2, 1),
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: 2000,
          easing: Easing.bezier(0.4, 0, 0.2, 1),
          useNativeDriver: true,
        }),
      ])
    ).start();

    // Subtle pulse animation (glow effect)
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 2000,
          easing: Easing.bezier(0.4, 0, 0.2, 1),
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 0,
          duration: 2000,
          easing: Easing.bezier(0.4, 0, 0.2, 1),
          useNativeDriver: true,
        }),
      ])
    ).start();

    // Staggered dot animations - smoother
    const createDotAnimation = (animValue: Animated.Value, delay: number) => {
      return Animated.loop(
        Animated.sequence([
          Animated.delay(delay),
          Animated.timing(animValue, {
            toValue: 1,
            duration: 600,
            easing: Easing.bezier(0.4, 0, 0.2, 1),
            useNativeDriver: true,
          }),
          Animated.timing(animValue, {
            toValue: 0,
            duration: 600,
            easing: Easing.bezier(0.4, 0, 0.2, 1),
            useNativeDriver: true,
          }),
        ])
      );
    };

    createDotAnimation(dotAnim1, 0).start();
    createDotAnimation(dotAnim2, 200).start();
    createDotAnimation(dotAnim3, 400).start();

    // Wait 5 seconds then redirect
    const timer = setTimeout(() => {
      if (onComplete) {
        onComplete();
      } else {
        // Navigate to Nutrition Setup screen
        (navigation as any).navigate('NutritionSetup', {
          bmr: bmr || 2000,
          currentWeight: onboardingData?.weight || 70,
          targetWeight: onboardingData?.targetWeight,
          goals: onboardingData?.goals,
        });
      }
    }, 5000);

    return () => clearTimeout(timer);
  }, [onComplete, navigation]);

  const orbSize = 160;
  const centerX = orbSize / 2;
  const centerY = orbSize / 2;
  const radius = orbSize / 2 - 8;

  const scale = scaleAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 1.05],
  });

  const rotation = liquidRotate.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: theme.colors.white,
        justifyContent: 'center',
        alignItems: 'center',
        paddingTop: insets.top,
        paddingBottom: insets.bottom,
        paddingHorizontal: theme.spacing.xl,
      }}>
      <StatusBar barStyle="dark-content" />

      {/* Animated AI Orb */}
      <Animated.View
        style={{
          width: orbSize,
          height: orbSize,
          transform: [{ scale }],
          marginBottom: theme.spacing.xxl,
          alignSelf: 'center',
        }}>
        {/* Liquid Circle Container - Cleaner design */}
        <View
          style={{
            width: orbSize,
            height: orbSize,
            borderRadius: orbSize / 2,
            overflow: 'hidden',
            borderWidth: 3,
            borderColor: theme.colors.black,
            backgroundColor: theme.colors.white,
            shadowColor: theme.colors.black,
            shadowOffset: { width: 0, height: 8 },
            shadowOpacity: 0.15,
            shadowRadius: 20,
            elevation: 12,
          }}>
          <Animated.View
            style={{
              width: orbSize,
              height: orbSize,
              transform: [{ rotate: rotation }],
            }}>
            {/* Main liquid blob - Black (largest) */}
            <Animated.View
              style={{
                position: 'absolute',
                width: radius * 1.3,
                height: radius * 1.3,
                borderRadius: radius * 0.65,
                backgroundColor: theme.colors.black,
                opacity: 0.9,
                left: centerX - radius * 0.65,
                top: centerY - radius * 0.65,
                transform: [
                  {
                    translateX: liquidWave1.interpolate({
                      inputRange: [0, 1],
                      outputRange: [-18, 18],
                    }),
                  },
                  {
                    translateY: liquidWave1.interpolate({
                      inputRange: [0, 1],
                      outputRange: [-22, 22],
                    }),
                  },
                ],
              }}
            />
            
            {/* Secondary blob - White with border */}
            <Animated.View
              style={{
                position: 'absolute',
                width: radius * 1.05,
                height: radius * 1.05,
                borderRadius: radius * 0.525,
                backgroundColor: theme.colors.white,
                opacity: 0.95,
                left: centerX - radius * 0.525,
                top: centerY - radius * 0.525,
                transform: [
                  {
                    translateX: liquidWave2.interpolate({
                      inputRange: [0, 1],
                      outputRange: [12, -12],
                    }),
                  },
                  {
                    translateY: liquidWave2.interpolate({
                      inputRange: [0, 1],
                      outputRange: [12, -12],
                    }),
                  },
                ],
                borderWidth: 2.5,
                borderColor: theme.colors.black,
              }}
            />
            
            {/* Medium blob - Black */}
            <Animated.View
              style={{
                position: 'absolute',
                width: radius * 0.9,
                height: radius * 0.9,
                borderRadius: radius * 0.45,
                backgroundColor: theme.colors.black,
                opacity: 0.8,
                left: centerX - radius * 0.45,
                top: centerY - radius * 0.45,
                transform: [
                  {
                    translateX: liquidWave3.interpolate({
                      inputRange: [0, 1],
                      outputRange: [-15, 15],
                    }),
                  },
                  {
                    translateY: liquidWave3.interpolate({
                      inputRange: [0, 1],
                      outputRange: [-18, 18],
                    }),
                  },
                ],
              }}
            />
            
            {/* Small accent blob - White */}
            <Animated.View
              style={{
                position: 'absolute',
                width: radius * 0.6,
                height: radius * 0.6,
                borderRadius: radius * 0.3,
                backgroundColor: theme.colors.white,
                opacity: 0.9,
                left: centerX - radius * 0.3,
                top: centerY - radius * 0.3,
                transform: [
                  {
                    translateX: liquidWave1.interpolate({
                      inputRange: [0, 1],
                      outputRange: [20, -20],
                    }),
                  },
                  {
                    translateY: liquidWave2.interpolate({
                      inputRange: [0, 1],
                      outputRange: [-25, 25],
                    }),
                  },
                ],
                borderWidth: 2,
                borderColor: theme.colors.black,
              }}
            />
            
            {/* Tiny accent blob - Black */}
            <Animated.View
              style={{
                position: 'absolute',
                width: radius * 0.45,
                height: radius * 0.45,
                borderRadius: radius * 0.225,
                backgroundColor: theme.colors.black,
                opacity: 0.75,
                left: centerX - radius * 0.225,
                top: centerY - radius * 0.225,
                transform: [
                  {
                    translateX: liquidWave3.interpolate({
                      inputRange: [0, 1],
                      outputRange: [-20, 20],
                    }),
                  },
                  {
                    translateY: liquidWave1.interpolate({
                      inputRange: [0, 1],
                      outputRange: [22, -22],
                    }),
                  },
                ],
              }}
            />
          </Animated.View>
        </View>
      </Animated.View>

      {/* Text Content */}
      <View 
        style={{ 
          alignItems: 'center', 
          width: '100%',
          paddingHorizontal: theme.spacing.md,
        }}>
        <Text
          style={{
            fontSize: 32,
            fontWeight: '900',
            color: theme.colors.black,
            marginBottom: theme.spacing.sm,
            textAlign: 'center',
            letterSpacing: -0.5,
          }}>
          Hold on a minute
        </Text>
        <Text
          style={{
            fontSize: 16,
            fontWeight: '500',
            color: theme.colors.gray.dark,
            textAlign: 'center',
            lineHeight: 24,
            marginBottom: theme.spacing.lg,
            maxWidth: 320,
          }}>
          Our AI is generating your BMI, BMR, protein and other details based on your information
        </Text>

        {/* Loading Dots */}
        <View 
          style={{ 
            flexDirection: 'row', 
            gap: 8, 
            alignItems: 'center',
            marginTop: theme.spacing.md,
          }}>
          <Animated.View
            style={{
              width: 8,
              height: 8,
              borderRadius: 4,
              backgroundColor: theme.colors.black,
              opacity: dotAnim1.interpolate({
                inputRange: [0, 1],
                outputRange: [0.3, 1],
              }),
            }}
          />
          <Animated.View
            style={{
              width: 8,
              height: 8,
              borderRadius: 4,
              backgroundColor: theme.colors.black,
              opacity: dotAnim2.interpolate({
                inputRange: [0, 1],
                outputRange: [0.3, 1],
              }),
            }}
          />
          <Animated.View
            style={{
              width: 8,
              height: 8,
              borderRadius: 4,
              backgroundColor: theme.colors.black,
              opacity: dotAnim3.interpolate({
                inputRange: [0, 1],
                outputRange: [0.3, 1],
              }),
            }}
          />
        </View>
      </View>
    </View>
  );
};
