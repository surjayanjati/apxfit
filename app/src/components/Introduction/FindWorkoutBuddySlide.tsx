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
  PeopleIcon,
  FootprintIcon,
  DumbbellIcon,
  WaterGlassIcon,
  ActiveIcon,
} from '../../static/icon';

const { width } = Dimensions.get('window');

interface FindWorkoutBuddySlideProps {
  isActive?: boolean;
}

const BUDDY_R = 28;
const CENTER_R = 40;
const ORBIT_R = width * 0.18;
const ICON_SIZE = 28;

export const FindWorkoutBuddySlide: React.FC<FindWorkoutBuddySlideProps> = ({
  isActive = false,
}) => {
  const b1 = useRef(new Animated.Value(0)).current;
  const b2 = useRef(new Animated.Value(0)).current;
  const b3 = useRef(new Animated.Value(0)).current;
  const iconScale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (!isActive) return;

    const showBuddy = (anim: Animated.Value, delay: number) =>
      Animated.sequence([
        Animated.delay(delay),
        Animated.parallel([
          Animated.timing(anim, {
            toValue: 1,
            duration: 400,
            easing: Easing.out(Easing.cubic),
            useNativeDriver: true,
          }),
        ]),
      ]);

    const pulseIcons = Animated.loop(
      Animated.sequence([
        Animated.timing(iconScale, {
          toValue: 1.15,
          duration: 400,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.timing(iconScale, {
          toValue: 1,
          duration: 400,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.delay(800),
      ]),
      { iterations: -1 }
    );

    const reset = Animated.timing(b1, {
      toValue: 0,
      duration: 0,
      useNativeDriver: true,
    });
    const reset2 = Animated.timing(b2, {
      toValue: 0,
      duration: 0,
      useNativeDriver: true,
    });
    const reset3 = Animated.timing(b3, {
      toValue: 0,
      duration: 0,
      useNativeDriver: true,
    });

    const sequence = Animated.sequence([
      Animated.parallel([
        showBuddy(b1, 0),
        showBuddy(b2, 150),
        showBuddy(b3, 300),
      ]),
      Animated.delay(600),
      Animated.parallel([reset, reset2, reset3]),
      Animated.delay(400),
    ]);

    const loop = Animated.loop(sequence, { iterations: -1 });
    loop.start();
    pulseIcons.start();
    return () => {
      loop.stop();
      pulseIcons.stop();
      b1.setValue(0);
      b2.setValue(0);
      b3.setValue(0);
      iconScale.setValue(1);
    };
  }, [isActive, b1, b2, b3, iconScale]);

  const buddyStyle = (anim: Animated.Value) => ({
    opacity: anim,
    transform: [
      {
        scale: anim.interpolate({ inputRange: [0, 1], outputRange: [0.3, 1] }),
      },
    ],
  });

  const angles = [0, (2 * Math.PI) / 3, (4 * Math.PI) / 3];
  const buddies = [
    { anim: b1, angle: angles[0] },
    { anim: b2, angle: angles[1] },
    { anim: b3, angle: angles[2] },
  ];

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Find Your Workout Squad</Text>

        <View style={styles.animationWrap}>
          <View style={styles.nodeContainer}>
            {/* Center: You */}
            <View style={[styles.centerNode, styles.centerYou]}>
              <UserIcon size={CENTER_R * 0.6} color={theme.colors.white} />
            </View>
            {/* Orbiting buddies */}
            {buddies.map(({ anim, angle }, i) => (
              <Animated.View
                key={i}
                style={[
                  styles.buddyNode,
                  {
                    left: width / 2 - BUDDY_R + ORBIT_R * Math.cos(angle),
                    top: 24 + ORBIT_R - BUDDY_R + ORBIT_R * Math.sin(angle),
                  },
                  buddyStyle(anim),
                ]}>
                <PeopleIcon size={BUDDY_R * 0.6} color={theme.colors.gray.dark} />
              </Animated.View>
            ))}
          </View>
          {/* Activity icons */}
          <Animated.View
            style={[styles.activityRow, { transform: [{ scale: iconScale }] }]}>
            <View style={styles.activityItem}>
              <View style={styles.activityIconWrap}>
                <FootprintIcon size={ICON_SIZE} color={theme.colors.black} />
              </View>
              <Text style={styles.activityLabel}>Run</Text>
            </View>
            <View style={styles.activityItem}>
              <View style={styles.activityIconWrap}>
                <DumbbellIcon size={ICON_SIZE} color={theme.colors.black} />
              </View>
              <Text style={styles.activityLabel}>Gym</Text>
            </View>
            <View style={styles.activityItem}>
              <View style={styles.activityIconWrap}>
                <WaterGlassIcon size={ICON_SIZE} color={theme.colors.black} />
              </View>
              <Text style={styles.activityLabel}>Swim</Text>
            </View>
            <View style={styles.activityItem}>
              <View style={styles.activityIconWrap}>
                <ActiveIcon size={ICON_SIZE} color={theme.colors.black} />
              </View>
              <Text style={styles.activityLabel}>Cycle</Text>
            </View>
          </Animated.View>
        </View>

        <Text style={styles.body}>
          Discover people nearby who run, lift, swim, or cycle. Connect, meet
          up, and stay accountable together.
        </Text>
      </ScrollView>

      <View style={styles.footer}>
        <Text style={styles.footerQuote}>
          "The right workout buddy makes every session better."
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
    marginBottom: theme.spacing.xs,
  },
  subtitle: {
    fontSize: 14,
    fontWeight: '500',
    color: theme.colors.gray.dark,
    textTransform: 'uppercase',
    letterSpacing: 1.2,
    marginBottom: theme.spacing.xl,
  },
  animationWrap: {
    width: '100%',
    alignItems: 'center',
    marginTop: theme.spacing.md,
    marginBottom: theme.spacing.xl,
  },
  nodeContainer: {
    width: width,
    height: ORBIT_R * 2 + 80,
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  centerYou: {
    position: 'absolute',
    left: width / 2 - CENTER_R,
    top: 24 + ORBIT_R - CENTER_R,
    width: CENTER_R * 2,
    height: CENTER_R * 2,
    borderRadius: CENTER_R,
    backgroundColor: theme.colors.black,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buddyNode: {
    position: 'absolute',
    width: BUDDY_R * 2,
    height: BUDDY_R * 2,
    borderRadius: BUDDY_R,
    backgroundColor: theme.colors.gray.light,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: theme.colors.gray.medium,
  },
  activityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  activityItem: {
    alignItems: 'center',
    marginHorizontal: theme.spacing.sm,
  },
  activityIconWrap: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: theme.colors.gray.light,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: theme.spacing.xs,
  },
  activityLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: theme.colors.gray.dark,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  body: {
    fontSize: 15,
    fontWeight: '400',
    color: theme.colors.gray.dark,
    textAlign: 'center',
    lineHeight: 23,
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
