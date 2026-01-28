import React, { useEffect, useRef } from 'react';
import { View, Text, Animated } from 'react-native';
import { theme } from '../theme/theme';

interface SplashScreenProps {
  onAnimationComplete: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({
  onAnimationComplete,
}) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.5)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const lineWidthAnim = useRef(new Animated.Value(0)).current;
  const rotateAnim = useRef(new Animated.Value(0)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const taglineFade = useRef(new Animated.Value(0)).current;
  const taglineSlide = useRef(new Animated.Value(20)).current;

  useEffect(() => {
    // Rotating background circle
    const rotateAnimation = Animated.loop(
      Animated.timing(rotateAnim, {
        toValue: 1,
        duration: 4000,
        useNativeDriver: true,
      })
    );

    // Pulsing effect
    const pulseAnimation = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.15,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    );

    // Main entrance animations
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1200,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 40,
        friction: 6,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 1500,
        useNativeDriver: true,
      }),
      Animated.timing(lineWidthAnim, {
        toValue: 1,
        duration: 2000,
        delay: 600,
        useNativeDriver: false,
      }),
      Animated.timing(taglineFade, {
        toValue: 1,
        duration: 1000,
        delay: 1500,
        useNativeDriver: true,
      }),
      Animated.timing(taglineSlide, {
        toValue: 0,
        duration: 1000,
        delay: 1500,
        useNativeDriver: true,
      }),
      rotateAnimation,
      pulseAnimation,
    ]).start();

    // Navigate after animation
    const timer = setTimeout(() => {
      onAnimationComplete();
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const logoAnimatedStyle = {
    opacity: fadeAnim,
    transform: [
      { scale: scaleAnim },
      { translateY: slideAnim },
    ],
  };

  const lineAnimatedStyle = {
    width: lineWidthAnim.interpolate({
      inputRange: [0, 1],
      outputRange: [0, 140],
    }),
  };

  const rotateStyle = {
    transform: [
      {
        rotate: rotateAnim.interpolate({
          inputRange: [0, 1],
          outputRange: ['0deg', '360deg'],
        }),
      },
    ],
  };

  const pulseStyle = {
    transform: [{ scale: pulseAnim }],
  };

  const taglineStyle = {
    opacity: taglineFade,
    transform: [{ translateY: taglineSlide }],
  };

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: theme.colors.white,
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden',
      }}>
      {/* Animated background circles */}
      <Animated.View
        style={[
          {
            position: 'absolute',
            width: 250,
            height: 250,
            borderRadius: 125,
            backgroundColor: theme.colors.gray.light,
            opacity: 0.4,
          },
          rotateStyle,
        ]}
      />
      <Animated.View
        style={[
          {
            position: 'absolute',
            width: 200,
            height: 200,
            borderRadius: 100,
            backgroundColor: theme.colors.gray.light,
            opacity: 0.3,
          },
          pulseStyle,
        ]}
      />

      <Animated.View
        style={[
          {
            alignItems: 'center',
            zIndex: 1,
          },
          logoAnimatedStyle,
        ]}>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            marginBottom: theme.spacing.md,
          }}>
          <Text
            style={{
              fontSize: theme.typography.h1.fontSize,
              fontWeight: theme.typography.h1.fontWeight,
              letterSpacing: theme.typography.h1.letterSpacing,
              color: theme.colors.black,
            }}>
            Flex
          </Text>
          <Text
            style={{
              fontSize: theme.typography.h1.fontSize,
              fontWeight: '900',
              letterSpacing: theme.typography.h1.letterSpacing,
              color: theme.colors.black,
              marginLeft: theme.spacing.xs,
            }}>
            Mantra
          </Text>
        </View>
        <Animated.View
          style={[
            {
              height: 5,
              backgroundColor: theme.colors.black,
              marginTop: theme.spacing.sm,
              borderRadius: 3,
            },
            lineAnimatedStyle,
          ]}
        />
        <Animated.View style={taglineStyle}>
          <Text
            style={{
              fontSize: theme.typography.body.fontSize,
              fontWeight: '600',
              color: theme.colors.gray.dark,
              marginTop: theme.spacing.lg,
              letterSpacing: 2,
              textTransform: 'uppercase',
            }}>
            Sweat now. Shine later.
          </Text>
        </Animated.View>
      </Animated.View>
    </View>
  );
};
