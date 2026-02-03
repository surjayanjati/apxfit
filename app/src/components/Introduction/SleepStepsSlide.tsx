import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  ScrollView,
  Dimensions,
  StyleSheet,
  Animated,
  Easing,
} from 'react-native';
import { theme } from '../../theme/theme';
import {
  UserIcon,
  WatchIcon,
  PhoneIcon,
  FootprintIcon,
  EveningIcon,
} from '../../static/icon';

const { width } = Dimensions.get('window');

interface SleepStepsSlideProps {
  isActive?: boolean;
}

const CENTER_R = 44;
const NODE_R = 30;
const ORBIT_R = width * 0.24;
const INNER_RING_R = CENTER_R + 20;
const OUTER_RING_R = ORBIT_R + NODE_R;

const NODES = [
  { key: 'watch', angle: -Math.PI / 2, Icon: WatchIcon, label: 'Watch' },
  { key: 'phone', angle: 0, Icon: PhoneIcon, label: 'Phone' },
  { key: 'steps', angle: Math.PI / 2, Icon: FootprintIcon, label: 'Steps' },
  { key: 'sleep', angle: Math.PI, Icon: EveningIcon, label: 'Sleep' },
] as const;

export const SleepStepsSlide: React.FC<SleepStepsSlideProps> = ({
  isActive = false,
}) => {
  const humanScale = useRef(new Animated.Value(1)).current;
  const innerRingOpacity = useRef(new Animated.Value(0.4)).current;
  const outerRingOpacity = useRef(new Animated.Value(0.5)).current;
  const ringScale = useRef(new Animated.Value(1)).current;
  const a0 = useRef(new Animated.Value(0.6)).current;
  const a1 = useRef(new Animated.Value(0.6)).current;
  const a2 = useRef(new Animated.Value(0.6)).current;
  const a3 = useRef(new Animated.Value(0.6)).current;
  const nodeAnims = [a0, a1, a2, a3];

  useEffect(() => {
    if (!isActive) return;

    const humanPulse = Animated.loop(
      Animated.sequence([
        Animated.timing(humanScale, {
          toValue: 1.05,
          duration: 800,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.timing(humanScale, {
          toValue: 1,
          duration: 800,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.delay(400),
      ]),
      { iterations: -1 }
    );

    const ringsPulse = Animated.loop(
      Animated.sequence([
        Animated.parallel([
          Animated.timing(innerRingOpacity, {
            toValue: 0.85,
            duration: 1000,
            easing: Easing.inOut(Easing.quad),
            useNativeDriver: true,
          }),
          Animated.timing(outerRingOpacity, {
            toValue: 0.9,
            duration: 1000,
            easing: Easing.inOut(Easing.quad),
            useNativeDriver: true,
          }),
          Animated.timing(ringScale, {
            toValue: 1.03,
            duration: 1000,
            easing: Easing.inOut(Easing.quad),
            useNativeDriver: true,
          }),
        ]),
        Animated.parallel([
          Animated.timing(innerRingOpacity, {
            toValue: 0.4,
            duration: 1000,
            easing: Easing.inOut(Easing.quad),
            useNativeDriver: true,
          }),
          Animated.timing(outerRingOpacity, {
            toValue: 0.5,
            duration: 1000,
            easing: Easing.inOut(Easing.quad),
            useNativeDriver: true,
          }),
          Animated.timing(ringScale, {
            toValue: 1,
            duration: 1000,
            easing: Easing.inOut(Easing.quad),
            useNativeDriver: true,
          }),
        ]),
        Animated.delay(300),
      ]),
      { iterations: -1 }
    );

    const cycle = (anim: Animated.Value, delay: number) =>
      Animated.loop(
        Animated.sequence([
          Animated.delay(delay),
          Animated.timing(anim, {
            toValue: 1,
            duration: 350,
            easing: Easing.out(Easing.cubic),
            useNativeDriver: true,
          }),
          Animated.delay(400),
          Animated.timing(anim, {
            toValue: 0.6,
            duration: 250,
            useNativeDriver: true,
          }),
        ]),
        { iterations: -1 }
      );

    humanPulse.start();
    ringsPulse.start();
    const stagger = 450;
    cycle(a0, 0).start();
    cycle(a1, stagger).start();
    cycle(a2, stagger * 2).start();
    cycle(a3, stagger * 3).start();

    return () => {
      humanPulse.stop();
      ringsPulse.stop();
      humanScale.setValue(1);
      innerRingOpacity.setValue(0.4);
      outerRingOpacity.setValue(0.5);
      ringScale.setValue(1);
      nodeAnims.forEach((a) => a.setValue(0.6));
    };
  }, [isActive, humanScale, innerRingOpacity, outerRingOpacity, ringScale, a0, a1, a2, a3]);

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Sleep & Steps with Your Devices</Text>

        <View style={styles.animationWrap}>
          <View
            style={[
              styles.orbitContainer,
              {
                width: OUTER_RING_R * 2,
                height: OUTER_RING_R * 2,
              },
            ]}>
            {/* Interlinking rings */}
            <Animated.View
              style={[
                styles.ring,
                styles.innerRing,
                {
                  width: INNER_RING_R * 2,
                  height: INNER_RING_R * 2,
                  borderRadius: INNER_RING_R,
                  left: OUTER_RING_R - INNER_RING_R,
                  top: OUTER_RING_R - INNER_RING_R,
                  opacity: innerRingOpacity,
                  transform: [{ scale: ringScale }],
                },
              ]}
            />
            <Animated.View
              style={[
                styles.ring,
                styles.outerRing,
                {
                  width: OUTER_RING_R * 2,
                  height: OUTER_RING_R * 2,
                  borderRadius: OUTER_RING_R,
                  left: 0,
                  top: 0,
                  opacity: outerRingOpacity,
                  transform: [{ scale: ringScale }],
                },
              ]}
            />

            {/* Center: human */}
            <Animated.View
              style={[
                styles.centerNode,
                {
                  width: CENTER_R * 2,
                  height: CENTER_R * 2,
                  borderRadius: CENTER_R,
                  left: OUTER_RING_R - CENTER_R,
                  top: OUTER_RING_R - CENTER_R,
                  transform: [{ scale: humanScale }],
                },
              ]}>
              <UserIcon size={CENTER_R * 0.55} color={theme.colors.white} />
            </Animated.View>

            {/* Orbit nodes: Watch, Phone, Steps, Sleep */}
            {NODES.map(({ key, angle, Icon, label }, i) => {
              const x = OUTER_RING_R + ORBIT_R * Math.cos(angle) - NODE_R;
              const y = OUTER_RING_R + ORBIT_R * Math.sin(angle) - NODE_R;
              const anim = nodeAnims[i];
              return (
                <Animated.View
                  key={key}
                  style={[
                    styles.node,
                    {
                      width: NODE_R * 2,
                      height: NODE_R * 2,
                      borderRadius: NODE_R,
                      left: x,
                      top: y,
                      opacity: anim,
                      transform: [
                        {
                          scale: anim.interpolate({
                            inputRange: [0.6, 1],
                            outputRange: [0.92, 1.1],
                          }),
                        },
                      ],
                    },
                  ]}>
                  <Icon size={20} color={theme.colors.black} />
                  <Text style={styles.nodeLabel} numberOfLines={1}>
                    {label}
                  </Text>
                </Animated.View>
              );
            })}
          </View>
        </View>

        <Text style={styles.body}>
          Sync phone and wearables with Flex Mantra. Sleep, steps, and activity
          stay connected—see the full picture in one place.
        </Text>
        <Text style={styles.bodySecondary}>
          Track trends, hit targets, and make small tweaks that add up.
        </Text>
      </ScrollView>

      <View style={styles.footer}>
        <Text style={styles.footerQuote}>
          "What gets measured gets managed."
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width,
    flex: 1,
  },
  scroll: {
    flex: 1,
    minHeight: 150,
  },
  scrollContent: {
    paddingHorizontal: theme.spacing.lg + 8,
    alignItems: 'center',
    paddingTop: theme.spacing.md,
    paddingBottom: theme.spacing.lg,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: theme.colors.black,
    letterSpacing: -0.5,
    textAlign: 'center',
    marginBottom: theme.spacing.xl,
  },
  animationWrap: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: theme.spacing.sm,
    marginBottom: theme.spacing.lg,
  },
  orbitContainer: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  ring: {
    position: 'absolute',
    borderWidth: 2,
    borderColor: theme.colors.gray.medium,
    backgroundColor: 'transparent',
  },
  innerRing: {
    borderStyle: 'dashed',
  },
  outerRing: {
    borderStyle: 'dashed',
  },
  centerNode: {
    position: 'absolute',
    backgroundColor: theme.colors.black,
    alignItems: 'center',
    justifyContent: 'center',
  },
  node: {
    position: 'absolute',
    backgroundColor: theme.colors.gray.light,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: theme.colors.gray.medium,
  },
  nodeLabel: {
    fontSize: 9,
    fontWeight: '700',
    color: theme.colors.gray.dark,
    textTransform: 'uppercase',
    letterSpacing: 0.3,
    marginTop: 2,
  },
  body: {
    fontSize: 13,
    fontWeight: '400',
    color: theme.colors.gray.dark,
    textAlign: 'center',
    lineHeight: 20,
    paddingHorizontal: theme.spacing.sm,
    marginBottom: theme.spacing.xs,
  },
  bodySecondary: {
    fontSize: 12,
    fontWeight: '400',
    color: theme.colors.gray.medium,
    textAlign: 'center',
    lineHeight: 18,
    paddingHorizontal: theme.spacing.sm,
  },
  footer: {
    paddingHorizontal: theme.spacing.lg + 8,
    paddingTop: 2,
    paddingBottom: theme.spacing.md,
  },
  footerQuote: {
    fontSize: 13,
    fontWeight: '400',
    color: theme.colors.gray.dark,
    textAlign: 'center',
    lineHeight: 20,
    fontStyle: 'italic',
  },
});
