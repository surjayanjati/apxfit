import React from 'react';
import {
  View,
  Text,
  ScrollView,
  Dimensions,
  StyleSheet,
} from 'react-native';
import Video from 'react-native-video';
import { theme } from '../../theme/theme';

const { width } = Dimensions.get('window');

interface HowFlexMantraHelpsSlideProps {
  isActive?: boolean;
}

const VIDEO_WIDTH = width * 0.88;
const VIDEO_HEIGHT = 220;

export const HowFlexMantraHelpsSlide: React.FC<HowFlexMantraHelpsSlideProps> = ({
  isActive = false,
}) => {
  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>How Flex Mantra Helps</Text>
        <Text style={styles.subtitle}>
          Your progress, visualized
        </Text>

        <View style={styles.videoWrap}>
          <View style={styles.videoCard}>
            <Video
              source={require('../../../Growth Graph.mp4')}
              style={styles.video}
              resizeMode="contain"
              repeat
              muted
              paused={!isActive}
            />
          </View>
          <Text style={styles.body}>
            See how Flex Mantra moves your fitness journey forward—track meals, hit
            macros, and watch your growth over time.
          </Text>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Text style={styles.footerQuote}>
          "Success is the sum of small efforts repeated day in and day out."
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
  videoWrap: {
    width: VIDEO_WIDTH,
    alignItems: 'center',
  },
  videoCard: {
    width: VIDEO_WIDTH,
    height: VIDEO_HEIGHT,
    borderRadius: theme.borderRadius.xl,
    overflow: 'hidden',
    backgroundColor: theme.colors.gray.light,
    shadowColor: theme.colors.black,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 8,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.06)',
  },
  video: {
    width: '100%',
    height: '100%',
  },
  body: {
    fontSize: 15,
    fontWeight: '400',
    color: theme.colors.gray.dark,
    textAlign: 'center',
    lineHeight: 23,
    marginTop: theme.spacing.lg,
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
