import React, { useCallback, useEffect, useRef } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Easing,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { theme } from '../../theme/theme';
import { OnboardingHeader, IconHeader } from '../../Modules/Headers';
import { ExpandableCaptureButtons } from '../../Modules/ExpandableCaptureButtons';
import {
  RestaurantIcon,
  CameraIcon,
  MicIcon,
  TextIcon,
  AddIcon,
  CheckmarkCircleIcon,
} from '../../static/icon';

interface MealLoggingCaptureStepProps {
  onNext: () => void;
  onBack: () => void;
  currentStep: number;
  totalSteps: number;
}



const STEPS = [
  {
    n: 1,
    text: 'Tap the + button below',
    Icon: AddIcon,
    multi: null,
  },
  {
    n: 2,
    text: 'Choose Camera, Voice, or Text',
    Icon: null,
    multi: [CameraIcon, MicIcon, TextIcon],
  },
  {
    n: 3,
    text: 'Click a picture, say your meal name, or type it in',
    Icon: null,
    multi: [CameraIcon, MicIcon, TextIcon],
  },
  {
    n: 4,
    text: "We'll recognize your meal and estimate macros",
    Icon: CheckmarkCircleIcon,
    multi: null,
  },
] as const;

export const MealLoggingCaptureStep: React.FC<MealLoggingCaptureStepProps> = ({
  onNext,
  onBack,
  currentStep,
  totalSteps,
}) => {
  const insets = useSafeAreaInsets();

  const float0 = useRef(new Animated.Value(0)).current;
  const float1 = useRef(new Animated.Value(0)).current;
  const float2 = useRef(new Animated.Value(0)).current;
  const scale0 = useRef(new Animated.Value(1)).current;
  const scale1 = useRef(new Animated.Value(1)).current;
  const scale2 = useRef(new Animated.Value(1)).current;
  const pulse = useRef(new Animated.Value(1)).current;
  const stepAnims = useRef(STEPS.map(() => new Animated.Value(0))).current;

  useEffect(() => {
    const toLoop = (v: Animated.Value, d: number) =>
      Animated.loop(
        Animated.sequence([
          Animated.delay(d),
          Animated.timing(v, {
            toValue: 1,
            duration: 1200,
            easing: Easing.bezier(0.4, 0, 0.2, 1),
            useNativeDriver: true,
          }),
          Animated.timing(v, {
            toValue: 0,
            duration: 1200,
            easing: Easing.bezier(0.4, 0, 0.2, 1),
            useNativeDriver: true,
          }),
        ]),
        { iterations: -1 }
      );
    const toScale = (v: Animated.Value, d: number) =>
      Animated.loop(
        Animated.sequence([
          Animated.delay(d),
          Animated.timing(v, {
            toValue: 1.08,
            duration: 1100,
            easing: Easing.inOut(Easing.quad),
            useNativeDriver: true,
          }),
          Animated.timing(v, {
            toValue: 1,
            duration: 1100,
            easing: Easing.inOut(Easing.quad),
            useNativeDriver: true,
          }),
        ]),
        { iterations: -1 }
      );

    const pulseLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, {
          toValue: 0.92,
          duration: 800,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.timing(pulse, {
          toValue: 1,
          duration: 800,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
      ]),
      { iterations: -1 }
    );

    const a0 = toLoop(float0, 0);
    const a1 = toLoop(float1, 400);
    const a2 = toLoop(float2, 800);
    const b0 = toScale(scale0, 0);
    const b1 = toScale(scale1, 380);
    const b2 = toScale(scale2, 760);
    a0.start();
    a1.start();
    a2.start();
    b0.start();
    b1.start();
    b2.start();
    pulseLoop.start();

    return () => {
      a0.stop();
      a1.stop();
      a2.stop();
      b0.stop();
      b1.stop();
      b2.stop();
      pulseLoop.stop();
    };
  }, []);

  useEffect(() => {
    const staggered = stepAnims.map((s) =>
      Animated.timing(s, {
        toValue: 1,
        duration: 320,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      })
    );
    Animated.stagger(100, staggered).start();
  }, []);

  const handleCamera = useCallback(() => {}, []);
  const handleMic = useCallback(() => {}, []);
  const handleText = useCallback(() => {}, []);

  const y0 = float0.interpolate({ inputRange: [0, 1], outputRange: [0, -22] });
  const y1 = float1.interpolate({ inputRange: [0, 1], outputRange: [0, -16] });
  const y2 = float2.interpolate({ inputRange: [0, 1], outputRange: [0, -24] });

  return (
    <View style={s.container}>
      <OnboardingHeader
        currentStep={currentStep}
        totalSteps={totalSteps}
        onBack={onBack}
      />

      <ScrollView
        contentContainerStyle={[
          s.scrollContent,
          { paddingBottom: insets.bottom + 130 },
        ]}
        showsVerticalScrollIndicator={false}>
        <IconHeader
          icon={<RestaurantIcon size={36} color={theme.colors.black} />}
          title="Log your meal"
          titleSize={26}
          containerStyle={s.header}
        />

        <View style={s.hero}>
          <View style={s.heroIcons}>
            <Animated.View
              style={[
                s.heroIcon,
                {
                  transform: [
                    { translateY: y0 },
                    { scale: Animated.multiply(scale0, pulse) },
                  ],
                },
              ]}>
              <View style={s.heroIconInner}>
                <CameraIcon size={32} color={theme.colors.gray.dark} />
              </View>
            </Animated.View>
            <Animated.View
              style={[
                s.heroIcon,
                {
                  transform: [
                    { translateY: y1 },
                    { scale: Animated.multiply(scale1, pulse) },
                  ],
                },
              ]}>
              <View style={s.heroIconInner}>
                <MicIcon size={32} color={theme.colors.gray.dark} />
              </View>
            </Animated.View>
            <Animated.View
              style={[
                s.heroIcon,
                {
                  transform: [
                    { translateY: y2 },
                    { scale: Animated.multiply(scale2, pulse) },
                  ],
                },
              ]}>
              <View style={s.heroIconInner}>
                <TextIcon size={32} color={theme.colors.gray.dark} />
              </View>
            </Animated.View>
          </View>

        </View>

        <View style={s.whatToDo}>
          <View style={s.whatToDoHeader}>
            <View style={s.whatToDoBadge}>
              <Text style={s.whatToDoBadgeText}>Guide</Text>
            </View>
            <Text style={s.whatToDoTitle}>What to do</Text>
          </View>
          <View style={s.timeline}>
            {STEPS.map(({ n, text, Icon, multi }, i) => {
              const anim = stepAnims[i];
              const opacity = anim;
              const translateY = anim.interpolate({
                inputRange: [0, 1],
                outputRange: [12, 0],
              });
              const isLast = i === STEPS.length - 1;
              return (
                <Animated.View
                  key={n}
                  style={[
                    s.stepWrap,
                    isLast && s.stepWrapLast,
                    { opacity, transform: [{ translateY }] },
                  ]}>
                  <View style={s.stepLeft}>
                    <View style={s.stepLine} />
                    <View style={s.stepNum}>
                      <Text style={s.stepNumText}>{n}</Text>
                    </View>
                    {!isLast && <View style={s.stepLineDown} />}
                  </View>
                  <View style={s.stepContent}>
                    <View style={s.stepIdRow}>
                      {Icon ? (
                        <View style={s.stepIconWrap}>
                          <Icon size={18} color={theme.colors.black} />
                        </View>
                      ) : multi ? (
                        <View style={s.stepMultiWrap}>
                          {multi.map((M, j) => (
                            <View key={j} style={s.stepMiniIcon}>
                              <M size={14} color={theme.colors.gray.dark} />
                            </View>
                          ))}
                        </View>
                      ) : null}
                      <Text style={s.stepLabel}>Step {n}</Text>
                    </View>
                    <Text style={s.stepText}>{text}</Text>
                  </View>
                </Animated.View>
              );
            })}
          </View>
        </View>
      </ScrollView>

      <View
        style={[s.footer, { paddingBottom: insets.bottom }]}>
        <ExpandableCaptureButtons
          tightArc
          onCamera={handleCamera}
          onMic={handleMic}
          onText={handleText}
        />
        <TouchableOpacity onPress={onNext} style={s.skipBtn} activeOpacity={0.7}>
          <Text style={s.skipText}>Skip</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const s = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.white,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: theme.spacing.lg + 8,
    paddingTop: theme.spacing.xs,
  },
  header: {
    marginBottom: theme.spacing.sm,
  },
  hero: {
    width: '100%',
    
    paddingVertical: theme.spacing.lg,
    paddingHorizontal: theme.spacing.lg,
    borderRadius: theme.borderRadius.xl + 4,
    backgroundColor: theme.colors.white,
    marginBottom: theme.spacing.md,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.06)',
    overflow: 'hidden',
  },
  heroIcons: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-evenly',
    paddingHorizontal: theme.spacing.lg,
  },
  heroIcon: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroIconInner: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: theme.colors.gray.light,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.06)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroTagline: {
    marginTop: theme.spacing.md,
    textAlign: 'center',
    fontSize: 14,
    fontWeight: '600',
    color: theme.colors.gray.dark,
    paddingHorizontal: theme.spacing.sm,
  },
  whatToDo: {
    paddingVertical: theme.spacing.lg,
    paddingHorizontal: theme.spacing.lg,
    backgroundColor: theme.colors.white,
    borderRadius: theme.borderRadius.xl,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.06)',
    overflow: 'hidden',
    shadowColor: theme.colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 2,
  },
  whatToDoHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.lg,
  },
  whatToDoBadge: {
    paddingHorizontal: theme.spacing.sm + 2,
    paddingVertical: theme.spacing.xs,
    backgroundColor: theme.colors.black,
    borderRadius: theme.borderRadius.sm,
    marginRight: theme.spacing.sm,
  },
  whatToDoBadgeText: {
    fontSize: 10,
    fontWeight: '800',
    color: theme.colors.white,
    letterSpacing: 0.8,
  },
  whatToDoTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: theme.colors.black,
  },
  timeline: {
    marginLeft: 2,
  },
  stepWrap: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: theme.spacing.lg,
  },
  stepWrapLast: {
    marginBottom: 0,
  },
  stepLeft: {
    alignItems: 'center',
    width: 36,
  },
  stepLine: {
    width: 2,
    height: 10,
    backgroundColor: 'rgba(0,0,0,0.12)',
    borderRadius: 1,
  },
  stepNum: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: theme.colors.black,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  stepNumText: {
    fontSize: 11,
    fontWeight: '800',
    color: theme.colors.white,
  },
  stepLineDown: {
    width: 2,
    height: 22,
    backgroundColor: 'rgba(0,0,0,0.12)',
    borderRadius: 1,
    marginTop: 4,
  },
  stepContent: {
    flex: 1,
    marginLeft: theme.spacing.sm,
    paddingBottom: theme.spacing.xs,
  },
  stepIdRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  stepIconWrap: {
    width: 28,
    height: 28,
    borderRadius: theme.borderRadius.sm,
    backgroundColor: theme.colors.gray.light,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: theme.spacing.xs,
  },
  stepMultiWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: theme.spacing.xs,
  },
  stepMiniIcon: {
    width: 26,
    height: 26,
    borderRadius: theme.borderRadius.sm,
    backgroundColor: theme.colors.gray.light,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 4,
  },
  stepLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: theme.colors.gray.dark,
    letterSpacing: 0.3,
  },
  stepText: {
    fontSize: 14,
    fontWeight: '600',
    color: theme.colors.gray.dark,
    lineHeight: 20,
  },
  footer: {
    paddingHorizontal: theme.spacing.lg + 8,
    paddingTop: 0,
    paddingBottom: 0,
    backgroundColor: theme.colors.white,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0,0,0,0.08)',
    alignItems: 'center',
    overflow: 'visible',
  },
  skipBtn: {
    marginTop: theme.spacing.sm,
    paddingVertical: theme.spacing.xs,
    paddingHorizontal: theme.spacing.md,
    alignItems: 'center',
  },
  skipText: {
    fontSize: 14,
    fontWeight: '600',
    color: theme.colors.gray.dark,
  },
});
