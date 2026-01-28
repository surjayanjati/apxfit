import React from 'react';
import { View, Text, Image, ScrollView, Dimensions } from 'react-native';
import { theme } from '../../theme/theme';

const { width } = Dimensions.get('window');
const journeyStartImage = require('../../assets/images/backGround2.jpeg');
export const JourneyStartSlide: React.FC = () => {
  return (
    <View
      style={{
        width: width,
        flex: 1,
      }}>
      <ScrollView
        style={{ flex: 1, minHeight: 200 }}
        contentContainerStyle={{
          paddingHorizontal: theme.spacing.lg + 8,
          alignItems: 'center',
          paddingTop: theme.spacing.md,
          paddingBottom: theme.spacing.sm,
        }}
        showsVerticalScrollIndicator={false}>
        <Image
          source={journeyStartImage}
          style={{
            width: width * 0.7,
            height: width * 0.7,
            borderRadius: (width * 0.7) / 2,
            marginBottom: theme.spacing.xl,
            backgroundColor: theme.colors.gray.light,
          }}
          resizeMode="cover"
        />
        <Text
          numberOfLines={1}
          style={{
            fontSize: 32,
            fontWeight: '800',
            color: theme.colors.black,
            marginBottom: theme.spacing.md,
            textAlign: 'center',
            letterSpacing: -0.5,
          }}>
          Own your journey
        </Text>
        <Text
          style={{
            fontSize: 16,
            fontWeight: '400',
            color: theme.colors.gray.dark,
            textAlign: 'center',
            lineHeight: 24,
            paddingHorizontal: theme.spacing.md,
            marginBottom: theme.spacing.sm,
          }}>
          Track workouts, log meals, and reach your goals with a plan that fits
          your life.
        </Text>
      </ScrollView>
      {/* Quote at bottom */}
      <View
        style={{
          paddingHorizontal: theme.spacing.lg + 8,
          paddingTop: 2,
          paddingBottom: theme.spacing.md,
        }}>
        <Text
          style={{
            fontSize: 13,
            fontWeight: '400',
            color: theme.colors.gray.dark,
            textAlign: 'center',
            lineHeight: 20,
            fontStyle: 'italic',
          }}>
          "Every champion was once a beginner who refused to give up"
        </Text>
      </View>
    </View>
  );
};
