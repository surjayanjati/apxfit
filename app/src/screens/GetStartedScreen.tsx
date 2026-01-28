import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  Animated,
  Dimensions,
  StatusBar,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { theme } from '../theme/theme';

const { width, height } = Dimensions.get('window');

const mainBackground = require('../assets/images/mainBackground.png');

export const GetStartedScreen: React.FC = () => {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(40)).current;
  const buttonScale = useRef(new Animated.Value(1)).current;
  const imageScale = useRef(new Animated.Value(1.05)).current;
  const imageOpacity = useRef(new Animated.Value(0)).current;
  const contentFade = useRef(new Animated.Value(0)).current;
  const statsFade = useRef(new Animated.Value(0)).current;
  const badgeRotate = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const badgeAnimation = Animated.loop(
      Animated.sequence([
        Animated.timing(badgeRotate, { toValue: 1, duration: 2000, useNativeDriver: true }),
        Animated.timing(badgeRotate, { toValue: 0, duration: 2000, useNativeDriver: true }),
      ])
    );
    Animated.parallel([
      Animated.parallel([
        Animated.timing(imageScale, { toValue: 1, duration: 2000, useNativeDriver: true }),
        Animated.timing(imageOpacity, { toValue: 1, duration: 1500, useNativeDriver: true }),
      ]),
      Animated.timing(contentFade, { toValue: 1, duration: 1400, delay: 600, useNativeDriver: true }),
      Animated.timing(statsFade, { toValue: 1, duration: 1000, delay: 1000, useNativeDriver: true }),
      Animated.timing(fadeAnim, { toValue: 1, duration: 1200, delay: 1200, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: 0, duration: 1200, delay: 1200, useNativeDriver: true }),
      badgeAnimation,
    ]).start();
  }, []);

  const handleGetStarted = () => {
    Animated.sequence([
      Animated.timing(buttonScale, { toValue: 0.96, duration: 100, useNativeDriver: true }),
      Animated.timing(buttonScale, { toValue: 1, duration: 100, useNativeDriver: true }),
    ]).start(() => {
      (navigation as any)?.navigate('Introduction');
    });
  };

  const buttonAnimatedStyle = {
    opacity: fadeAnim,
    transform: [{ scale: buttonScale }, { translateY: slideAnim }],
  };
  const imageAnimatedStyle = { transform: [{ scale: imageScale }], opacity: imageOpacity };
  const contentAnimatedStyle = { opacity: contentFade };
  const statsAnimatedStyle = { opacity: statsFade };
  const badgeStyle = {
    transform: [{
      rotate: badgeRotate.interpolate({
        inputRange: [0, 1],
        outputRange: ['-5deg', '5deg'],
      }),
    }],
  };

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.black }}>
      <StatusBar barStyle="light-content" />
      <View style={{ flex: 1 }}>
        {/* Hero Image Section */}
        <View
          style={{
            position: 'absolute',
            top: -insets.top * 0.01,
            left: 0,
            right: 0,
            height: height * 0.72 + insets.top,
            overflow: 'hidden',
          }}>
          <Animated.View style={[{ width: '100%', height: '100%' }, imageAnimatedStyle]}>
            <Image
              source={mainBackground}
              style={{ width, height: '100%' }}
              resizeMode="cover"
            />
          </Animated.View>
          <View
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundColor: 'rgba(0, 0, 0, 0.35)',
            }}
          />
          <View
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              height: '62%',
              backgroundColor: 'rgba(0, 0, 0, 0.65)',
            }}
          />

          {/* White dash – outside black overlay (in light zone) */}
          <Animated.View
            style={[
              {
                position: 'absolute',
                bottom: '64%',
                left: theme.spacing.lg + 16,
                right: theme.spacing.lg + 16,
                flexDirection: 'row',
                alignItems: 'center',
              },
              contentAnimatedStyle,
            ]}>
            <View style={{ width: 4, height: 4, borderRadius: 2, backgroundColor: theme.colors.white, marginRight: theme.spacing.xs + 2 }} />
            <View style={{ width: 70, height: 3, backgroundColor: theme.colors.white, borderRadius: 2 }} />
            <View style={{ width: 4, height: 4, borderRadius: 2, backgroundColor: theme.colors.white, marginLeft: theme.spacing.xs + 2 }} />
          </Animated.View>

          {/* Skip badge - white */}
          <TouchableOpacity
            onPress={() => (navigation as any)?.navigate('Introduction')}
            activeOpacity={0.8}
            style={{ position: 'absolute', top: insets.top, right: theme.spacing.sm, zIndex: 10 }}>
            <Animated.View
              style={[
                {
                  backgroundColor: theme.colors.white,
                  paddingHorizontal: theme.spacing.md + 6,
                  paddingVertical: theme.spacing.xs + 4,
                  borderRadius: theme.borderRadius.full,
                  shadowColor: theme.colors.black,
                  shadowOffset: { width: 0, height: 4 },
                  shadowOpacity: 0.3,
                  shadowRadius: 8,
                  elevation: 6,
                },
                badgeStyle,
              ]}>
              <Text style={{ color: theme.colors.black, fontSize: 11, fontWeight: '800', letterSpacing: 1.5 }}>
                Skip
              </Text>
            </Animated.View>
          </TouchableOpacity>

          {/* Content overlay on image (text on dark zone only) */}
          <Animated.View
            style={[
              {
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                paddingHorizontal: theme.spacing.lg + 16,
                paddingBottom: height * 0.2,
                paddingTop: theme.spacing.xl + 12,
              },
              contentAnimatedStyle,
            ]}>
            <View style={{ marginBottom: theme.spacing.sm }}>
              <Text style={{ fontSize: 60, fontWeight: '900', letterSpacing: -2.5, color: theme.colors.white, marginBottom: theme.spacing.xs, lineHeight: 68 }}>
                Transform
              </Text>
              <Text style={{ fontSize: 60, fontWeight: '900', letterSpacing: -2.5, color: theme.colors.white, lineHeight: 68 }}>
                Your Mind
              </Text>
            </View>
            <Text
              style={{
                fontSize: 21,
                fontWeight: '600',
                lineHeight: 28,
                color: theme.colors.white,
                opacity: 0.95,
                letterSpacing: 0.2,
                maxWidth: '92%',
                marginTop: theme.spacing.sm,
              }}>
              Watch your body transform.
            </Text>
            <Text
              style={{
                fontSize: 14,
                fontWeight: '500',
                lineHeight: 20,
                color: theme.colors.white,
                opacity: 0.85,
                fontStyle: 'italic',
                maxWidth: '92%',
                marginTop: theme.spacing.sm + 8,
              }}>
              "It's not who you are underneath, but what you do that defines you."
            </Text>
          </Animated.View>
        </View>

        {/* Bottom Section - White Card */}
        <View
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            paddingTop: theme.spacing.xl + 16,
            paddingBottom: (insets.bottom || theme.spacing.xl) + 20,
            paddingHorizontal: theme.spacing.lg + 16,
            backgroundColor: theme.colors.white,
            borderTopLeftRadius: 36,
            borderTopRightRadius: 36,
            shadowColor: theme.colors.black,
            shadowOffset: { width: 0, height: -8 },
            shadowOpacity: 0.2,
            shadowRadius: 24,
            elevation: 15,
          }}>
          <Animated.View
            style={[
              {
                flexDirection: 'row',
                justifyContent: 'space-around',
                alignItems: 'center',
                marginBottom: theme.spacing.lg + 16,
                paddingVertical: theme.spacing.md + 8,
                paddingHorizontal: theme.spacing.lg,
                backgroundColor: theme.colors.gray.light,
                borderRadius: theme.borderRadius.lg + 4,
                borderWidth: 1,
                borderColor: theme.colors.gray.medium,
              },
              statsAnimatedStyle,
            ]}>
            <View style={{ alignItems: 'center', flex: 1 }}>
              <Text style={{ fontSize: 40, fontWeight: '900', color: theme.colors.gray.dark, marginBottom: 8, letterSpacing: -1.5 }}>
                100+
              </Text>
              <Text style={{ fontSize: 12, fontWeight: '700', color: theme.colors.gray.dark, letterSpacing: 1, textTransform: 'uppercase' }}>
                Active Users
              </Text>
            </View>
            <View style={{ width: 2, height: 50, backgroundColor: theme.colors.gray.medium, opacity: 0.6 }} />
            <View style={{ alignItems: 'center', flex: 1 }}>
              <View style={{ flexDirection: 'row', alignItems: 'baseline', marginBottom: 8 }}>
                <Text style={{ fontSize: 40, fontWeight: '900', color: theme.colors.gray.dark, letterSpacing: -1.5 }}>4.9</Text>
                <Text style={{ fontSize: 20, color: theme.colors.gray.dark, marginLeft: 4 }}>★</Text>
              </View>
              <Text style={{ fontSize: 12, fontWeight: '700', color: theme.colors.gray.dark, letterSpacing: 1, textTransform: 'uppercase' }}>
                Rating
              </Text>
            </View>
          </Animated.View>

          <Animated.View style={buttonAnimatedStyle}>
            <TouchableOpacity
              onPress={handleGetStarted}
              style={{
                backgroundColor: theme.colors.black,
                paddingVertical: theme.spacing.sm + 4,
                paddingHorizontal: theme.spacing.lg + 8,
                borderRadius: theme.borderRadius.md,
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
                shadowColor: theme.colors.black,
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.25,
                shadowRadius: 8,
                elevation: 6,
              }}
              activeOpacity={0.8}>
              <Text style={{ fontSize: 16, fontWeight: '700', color: theme.colors.white, letterSpacing: 0.5 }}>
                Get Started
              </Text>
              <Text style={{ fontSize: 20, color: theme.colors.white, marginLeft: theme.spacing.sm }}>→</Text>
            </TouchableOpacity>
          </Animated.View>
        </View>
      </View>
    </View>
  );
};
