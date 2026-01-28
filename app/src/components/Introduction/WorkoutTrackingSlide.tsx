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
  DumbbellIcon,
  FootprintIcon,
  WaterGlassIcon,
  ActiveIcon,
  ListIcon,
  TrophyIcon,
} from '../../static/icon';

const { width } = Dimensions.get('window');

interface WorkoutTrackingSlideProps {
  isActive?: boolean;
}

const ICON_SIZE = 28;
const ACTIVITY_BOX = 56;
const TRACK_BOX = 70;

const ACTIVITIES = [
  { key: 'lift', Icon: DumbbellIcon, label: 'Lift' },
  { key: 'run', Icon: FootprintIcon, label: 'Run' },
  { key: 'swim', Icon: WaterGlassIcon, label: 'Swim' },
  { key: 'cycle', Icon: ActiveIcon, label: 'Cycle' },
] as const;

const TRACK_ITEMS = [
  { key: 'reps', Icon: DumbbellIcon, label: 'Reps & sets' },
  { key: 'plan', Icon: ListIcon, label: 'Plans' },
  { key: 'progress', Icon: TrophyIcon, label: 'Progress' },
] as const;

export const WorkoutTrackingSlide: React.FC<WorkoutTrackingSlideProps> = ({
  isActive = false,
}) => {
  const act0 = useRef(new Animated.Value(1)).current;
  const act1 = useRef(new Animated.Value(1)).current;
  const act2 = useRef(new Animated.Value(1)).current;
  const act3 = useRef(new Animated.Value(1)).current;
  const activityAnims = [act0, act1, act2, act3];

  const track0 = useRef(new Animated.Value(0.85)).current;
  const track1 = useRef(new Animated.Value(0.85)).current;
  const track2 = useRef(new Animated.Value(0.85)).current;
  const trackAnims = [track0, track1, track2];

  const progressWidth = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (!isActive) return;

    const cycleActivity = (anim: Animated.Value, delay: number) =>
      Animated.loop(
        Animated.sequence([
          Animated.delay(delay),
          Animated.timing(anim, {
            toValue: 1.15,
            duration: 400,
            easing: Easing.out(Easing.cubic),
            useNativeDriver: true,
          }),
          Animated.timing(anim, {
            toValue: 1,
            duration: 400,
            easing: Easing.inOut(Easing.quad),
            useNativeDriver: true,
          }),
          Animated.delay(600),
        ]),
        { iterations: -1 }
      );

    const cycleTrack = (anim: Animated.Value, delay: number) =>
      Animated.loop(
        Animated.sequence([
          Animated.delay(delay),
          Animated.timing(anim, {
            toValue: 1,
            duration: 450,
            easing: Easing.out(Easing.cubic),
            useNativeDriver: true,
          }),
          Animated.delay(500),
          Animated.timing(anim, {
            toValue: 0.85,
            duration: 350,
            useNativeDriver: true,
          }),
          Animated.delay(400),
        ]),
        { iterations: -1 }
      );

    const progressBar = Animated.loop(
      Animated.sequence([
        Animated.timing(progressWidth, {
          toValue: 1,
          duration: 2000,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.timing(progressWidth, {
          toValue: 0,
          duration: 0,
          useNativeDriver: true,
        }),
        Animated.delay(600),
      ]),
      { iterations: -1 }
    );

    const actStagger = 280;
    const activityLoops = activityAnims.map((a, i) =>
      cycleActivity(a, i * actStagger)
    );
    const trackStagger = 550;
    const trackLoops = trackAnims.map((t, i) =>
      cycleTrack(t, 200 + i * trackStagger)
    );

    activityLoops.forEach((l) => l.start());
    trackLoops.forEach((l) => l.start());
    progressBar.start();

    return () => {
      activityLoops.forEach((l) => l.stop());
      trackLoops.forEach((l) => l.stop());
      progressBar.stop();
      activityAnims.forEach((a) => a.setValue(1));
      trackAnims.forEach((t) => t.setValue(0.85));
      progressWidth.setValue(0);
    };
  }, [isActive]);

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Workout Tracking</Text>

        <View style={styles.animationWrap}>
          {/* Activities: Lift · Run · Swim · Cycle */}
          <View style={styles.section}>
            <Text style={styles.sectionLabel}>Track it all</Text>
            <View style={styles.activityRow}>
              {ACTIVITIES.map(({ key, Icon, label }, i) => (
                <Animated.View
                  key={key}
                  style={[
                    styles.activityBox,
                    {
                      transform: [{ scale: activityAnims[i] }],
                    },
                  ]}>
                  <Icon size={ICON_SIZE} color={theme.colors.black} />
                  <Text style={styles.activityLabel}>{label}</Text>
                </Animated.View>
              ))}
            </View>
          </View>

          {/* How you track: Reps · Plans · Progress */}
          <View style={styles.section}>
            <Text style={styles.sectionLabel}>How you track</Text>
            <View style={styles.trackRow}>
              {TRACK_ITEMS.map(({ key, Icon, label }, i) => (
                <Animated.View
                  key={key}
                  style={[
                    styles.trackBox,
                    {
                      opacity: trackAnims[i],
                      transform: [
                        {
                          scale: trackAnims[i].interpolate({
                            inputRange: [0.85, 1],
                            outputRange: [0.92, 1.02],
                          }),
                        },
                      ],
                    },
                  ]}>
                  <Icon size={24} color={theme.colors.black} />
                  <Text style={styles.trackLabel} numberOfLines={2}>
                    {label}
                  </Text>
                </Animated.View>
              ))}
            </View>
          </View>

          {/* Today's workout progress */}
          <View style={styles.progressWrap}>
            <Text style={styles.progressLabel}>Today's workout</Text>
            <View style={styles.progressTrack}>
              <Animated.View
                style={[
                  styles.progressBar,
                  { transform: [{ scaleX: progressWidth }] },
                ]}
              />
            </View>
            <Text style={styles.progressHint}>3/5 exercises done</Text>
          </View>
        </View>

        <Text style={styles.body}>
          From weightlifting to run, swim, and cycle—log reps & sets, follow
          plans, and track progress in one place.
        </Text>
      </ScrollView>

      <View style={styles.footer}>
        <Text style={styles.footerQuote}>
          "Discipline is choosing between what you want now and what you want most."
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
    marginBottom: theme.spacing.lg,
  },
  section: {
    width: '100%',
    alignItems: 'center',
    marginBottom: theme.spacing.xl,
  },
  sectionLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: theme.colors.gray.dark,
    textTransform: 'uppercase',
    letterSpacing: 1.2,
    marginBottom: theme.spacing.sm,
  },
  activityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  activityBox: {
    width: ACTIVITY_BOX,
    height: ACTIVITY_BOX,
    borderRadius: theme.borderRadius.md,
    backgroundColor: theme.colors.gray.light,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: theme.spacing.xs + 2,
    borderWidth: 1.5,
    borderColor: theme.colors.gray.medium,
  },
  activityLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: theme.colors.gray.dark,
    textTransform: 'uppercase',
    letterSpacing: 0.4,
    marginTop: 4,
  },
  trackRow: {
    flexDirection: 'row',
    alignItems: 'stretch',
    justifyContent: 'center',
  },
  trackBox: {
    width: TRACK_BOX,
    minHeight: TRACK_BOX,
    borderRadius: theme.borderRadius.lg,
    backgroundColor: theme.colors.gray.light,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: theme.spacing.sm,
    paddingHorizontal: theme.spacing.xs,
    marginHorizontal: theme.spacing.xs,
    borderWidth: 1.5,
    borderColor: theme.colors.gray.medium,
  },
  trackLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: theme.colors.gray.dark,
    textTransform: 'uppercase',
    letterSpacing: 0.3,
    marginTop: 6,
    textAlign: 'center',
  },
  progressWrap: {
    width: '100%',
    maxWidth: width * 0.85,
    paddingHorizontal: theme.spacing.lg,
  },
  progressLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: theme.colors.gray.dark,
    marginBottom: theme.spacing.xs,
  },
  progressTrack: {
    height: 8,
    borderRadius: 4,
    backgroundColor: theme.colors.gray.light,
    overflow: 'hidden',
  },
  progressBar: {
    width: '100%',
    height: '100%',
    borderRadius: 4,
    backgroundColor: theme.colors.black,
  },
  progressHint: {
    fontSize: 11,
    fontWeight: '500',
    color: theme.colors.gray.dark,
    marginTop: theme.spacing.xs,
  },
  body: {
    fontSize: 13,
    fontWeight: '400',
    color: theme.colors.gray.dark,
    textAlign: 'center',
    lineHeight: 20,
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
