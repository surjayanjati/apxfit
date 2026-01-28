import React, { useEffect, useRef, useState, useCallback } from 'react';
import {
  View,
  Text,
  Animated,
  Easing,
  TouchableOpacity,
  useWindowDimensions,
  StyleSheet,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { theme } from '../../theme/theme';
import { OnboardingHeader, IconHeader } from '../../Modules/Headers';
import { Button } from '../../Modules/Button/Button';
import { RestaurantIcon } from '../../static/icon';

const ANIM_DURATION_MS = 6200;
const TAP_AT_MS = 800;
const GENERATING_AT_MS = 1400;
const DETAILS_REVEAL_MS = 3800;

interface MealLoggingLearnStepProps {
  onProceed: () => void;
  onBack?: () => void;
  currentStep: number;
  totalSteps: number;
}

export const MealLoggingLearnStep: React.FC<MealLoggingLearnStepProps> = ({
  onProceed,
  onBack,
  currentStep,
  totalSteps,
}) => {
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();

  const [isAnimating, setIsAnimating] = useState(true);
  const [showProceed, setShowProceed] = useState(false);

  const foodTapScale = useRef(new Animated.Value(1)).current;
  const foodOpacity = useRef(new Animated.Value(1)).current;
  const generatingOpacity = useRef(new Animated.Value(0)).current;
  const generatingScale = useRef(new Animated.Value(0.92)).current;
  const generatingPulse = useRef(new Animated.Value(0)).current;
  const dot1 = useRef(new Animated.Value(0.4)).current;
  const dot2 = useRef(new Animated.Value(0.4)).current;
  const dot3 = useRef(new Animated.Value(0.4)).current;
  const detailsOpacity = useRef(new Animated.Value(0)).current;
  const detailsTranslateY = useRef(new Animated.Value(20)).current;
  const flashOpacity = useRef(new Animated.Value(0)).current;

  const skip = useCallback(() => {
    setIsAnimating(false);
    setShowProceed(true);
  }, []);

  useEffect(() => {
    if (!isAnimating) return;
    const t = setTimeout(() => {
      setIsAnimating(false);
      setShowProceed(true);
    }, ANIM_DURATION_MS);
    return () => clearTimeout(t);
  }, [isAnimating]);

  useEffect(() => {
    const t1 = setTimeout(() => {
      Animated.sequence([
        Animated.timing(foodTapScale, {
          toValue: 0.92,
          duration: 80,
          easing: Easing.out(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.timing(foodTapScale, {
          toValue: 1,
          duration: 120,
          easing: Easing.out(Easing.quad),
          useNativeDriver: true,
        }),
      ]).start();
      Animated.sequence([
        Animated.timing(flashOpacity, {
          toValue: 0.7,
          duration: 60,
          useNativeDriver: true,
        }),
        Animated.timing(flashOpacity, {
          toValue: 0,
          duration: 250,
          useNativeDriver: true,
        }),
      ]).start();
    }, TAP_AT_MS);

    const t2 = setTimeout(() => {
      Animated.parallel([
        Animated.timing(foodOpacity, {
          toValue: 0.2,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(generatingOpacity, {
          toValue: 1,
          duration: 350,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
        Animated.timing(generatingScale, {
          toValue: 1,
          duration: 350,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
      ]).start();
    }, GENERATING_AT_MS);

    const t3 = setTimeout(() => {
      Animated.parallel([
        Animated.timing(generatingOpacity, {
          toValue: 0,
          duration: 250,
          useNativeDriver: true,
        }),
        Animated.timing(foodOpacity, {
          toValue: 0,
          duration: 250,
          useNativeDriver: true,
        }),
        Animated.timing(detailsOpacity, {
          toValue: 1,
          duration: 400,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
        Animated.timing(detailsTranslateY, {
          toValue: 0,
          duration: 400,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
      ]).start();
    }, DETAILS_REVEAL_MS);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  useEffect(() => {
    const bounce = (v: Animated.Value, delay: number) =>
      Animated.loop(
        Animated.sequence([
          Animated.delay(delay),
          Animated.timing(v, {
            toValue: 1,
            duration: 320,
            easing: Easing.out(Easing.cubic),
            useNativeDriver: true,
          }),
          Animated.timing(v, {
            toValue: 0.35,
            duration: 320,
            easing: Easing.inOut(Easing.quad),
            useNativeDriver: true,
          }),
        ]),
        { iterations: -1 }
      );
    const l1 = bounce(dot1, 0);
    const l2 = bounce(dot2, 120);
    const l3 = bounce(dot3, 240);
    const t = setTimeout(() => {
      l1.start();
      l2.start();
      l3.start();
    }, GENERATING_AT_MS);
    return () => {
      clearTimeout(t);
      l1.stop();
      l2.stop();
      l3.stop();
      dot1.setValue(0.4);
      dot2.setValue(0.4);
      dot3.setValue(0.4);
    };
  }, []);

  useEffect(() => {
    const pulse = Animated.loop(
      Animated.sequence([
        Animated.timing(generatingPulse, {
          toValue: 1,
          duration: 1100,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.timing(generatingPulse, {
          toValue: 0,
          duration: 1100,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
      ]),
      { iterations: -1 }
    );
    const t = setTimeout(() => pulse.start(), GENERATING_AT_MS);
    return () => {
      clearTimeout(t);
      pulse.stop();
      generatingPulse.setValue(0);
    };
  }, []);

  const phoneWidth = Math.min(width - theme.spacing.lg * 4, 300);
  const phoneHeight = phoneWidth * 1.35;

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.white }}>
      <OnboardingHeader
        currentStep={currentStep}
        totalSteps={totalSteps}
        onBack={onBack}
      />
      <View
        style={{
          flex: 1,
          paddingTop: theme.spacing.xl,
          paddingBottom: insets.bottom + theme.spacing.xl,
          paddingHorizontal: theme.spacing.lg + 8,
        }}>
        <IconHeader
          icon={<RestaurantIcon size={32} color={theme.colors.black} />}
          title="Know Meal - Logging"
          titleSize={26}
          containerStyle={{ marginBottom: theme.spacing.xl }}
        />

        <View
          style={[
            styles.phoneFrame,
            {
              width: phoneWidth + 24,
              height: phoneHeight + 24,
            },
          ]}>
          <View style={[styles.phoneScreen, { width: phoneWidth, height: phoneHeight }]}>
            <Animated.View pointerEvents="none" style={[StyleSheet.absoluteFillObject, { backgroundColor: theme.colors.white, opacity: flashOpacity }]} />

            {/* Phase 1: Food image – tappable */}
            <Animated.View
              style={[
                styles.foodCard,
                {
                  opacity: foodOpacity,
                  transform: [{ scale: foodTapScale }],
                },
              ]}>
              <View style={styles.foodImagePlaceholder}>
                <RestaurantIcon size={48} color={theme.colors.gray.dark} />
              </View>
              <Text style={styles.foodHint}>Tap your meal</Text>
            </Animated.View>

            {/* Phase 2: AI generating */}
            <Animated.View
              pointerEvents="none"
              style={[
                styles.generatingWrap,
                {
                  opacity: generatingOpacity,
                  transform: [{ scale: generatingScale }],
                },
              ]}>
              <Animated.View
                pointerEvents="none"
                style={[
                  styles.generatingGlow,
                  {
                    opacity: generatingPulse.interpolate({
                      inputRange: [0, 1],
                      outputRange: [0.06, 0.18],
                    }),
                  },
                ]}
              />
              <Text style={styles.generatingText}>Generating your meal details</Text>
              <View style={styles.dotsRow}>
                <Animated.View
                  style={[
                    styles.dot,
                    styles.dotLeft,
                    {
                      opacity: dot1,
                      transform: [
                        {
                          scale: dot1.interpolate({
                            inputRange: [0.35, 1],
                            outputRange: [0.8, 1.25],
                          }),
                        },
                      ],
                    },
                  ]}
                />
                <Animated.View
                  style={[
                    styles.dot,
                    {
                      opacity: dot2,
                      transform: [
                        {
                          scale: dot2.interpolate({
                            inputRange: [0.35, 1],
                            outputRange: [0.8, 1.25],
                          }),
                        },
                      ],
                    },
                  ]}
                />
                <Animated.View
                  style={[
                    styles.dot,
                    styles.dotRight,
                    {
                      opacity: dot3,
                      transform: [
                        {
                          scale: dot3.interpolate({
                            inputRange: [0.35, 1],
                            outputRange: [0.8, 1.25],
                          }),
                        },
                      ],
                    },
                  ]}
                />
              </View>
            </Animated.View>

            {/* Phase 3: Meal details */}
            <Animated.View
              pointerEvents="none"
              style={[
                styles.detailsCard,
                {
                  opacity: detailsOpacity,
                  transform: [{ translateY: detailsTranslateY }],
                },
              ]}>
              <RestaurantIcon size={28} color={theme.colors.black} />
              <View style={styles.detailsText}>
                <Text style={styles.detailsTitle}>Grilled chicken salad</Text>
                <Text style={styles.detailsMacros}>420 kcal · 32P · 18F · 35C</Text>
              </View>
              <Text style={styles.detailsCheck}>✓</Text>
            </Animated.View>
          </View>
        </View>

        <View style={{ flex: 1, minHeight: theme.spacing.xl }} />

        <View style={styles.footerRow}>
          {showProceed ? (
            <Button buttonName="Proceed" onPress={onProceed} variant="primary" style={{ flex: 1 }} />
          ) : (
            <>
              <TouchableOpacity onPress={skip} style={styles.skipBtn}>
                <Text style={styles.skipText}>Skip</Text>
              </TouchableOpacity>
              <View style={{ flex: 1 }} />
            </>
          )}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  phoneFrame: {
    alignSelf: 'center',
    borderRadius: 28,
    backgroundColor: theme.colors.gray.dark,
    padding: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  phoneScreen: {
    borderRadius: 20,
    backgroundColor: theme.colors.gray.light,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  foodCard: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
  },
  foodImagePlaceholder: {
    width: 120,
    height: 120,
    borderRadius: theme.borderRadius.lg,
    backgroundColor: theme.colors.gray.medium,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: theme.spacing.sm,
  },
  foodHint: {
    fontSize: 14,
    fontWeight: '600',
    color: theme.colors.gray.dark,
  },
  generatingWrap: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
  },
  generatingGlow: {
    position: 'absolute',
    left: '50%',
    top: '50%',
    width: 180,
    height: 80,
    marginLeft: -90,
    marginTop: -40,
    borderRadius: 40,
    backgroundColor: theme.colors.black,
  },
  generatingText: {
    fontSize: 15,
    fontWeight: '600',
    color: theme.colors.black,
    marginBottom: theme.spacing.sm,
  },
  dotsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: theme.colors.gray.dark,
    marginHorizontal: 3,
  },
  dotLeft: { marginLeft: 0 },
  dotRight: { marginRight: 0 },
  detailsCard: {
    position: 'absolute',
    left: 16,
    right: 16,
    bottom: 24,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.white,
    borderRadius: theme.borderRadius.md,
    paddingVertical: theme.spacing.md,
    paddingHorizontal: theme.spacing.lg,
    shadowColor: theme.colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 4,
  },
  detailsText: {
    marginLeft: theme.spacing.md,
    flex: 1,
  },
  detailsTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: theme.colors.black,
  },
  detailsMacros: {
    fontSize: 13,
    color: theme.colors.gray.dark,
    marginTop: 2,
  },
  detailsCheck: {
    fontSize: 18,
    fontWeight: '700',
    color: theme.colors.black,
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: theme.spacing.md,
  },
  skipBtn: {
    paddingVertical: theme.spacing.md,
    paddingHorizontal: theme.spacing.lg,
  },
  skipText: {
    fontSize: theme.typography.button.fontSize,
    fontWeight: '600',
    color: theme.colors.gray.dark,
  },
});
