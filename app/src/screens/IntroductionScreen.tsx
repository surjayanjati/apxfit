import React, { useRef, useState } from 'react';
import { View, Animated, Dimensions, StatusBar } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { theme } from '../theme/theme';
import { Button } from '../Modules/Button/Button';
import { ScreenHeader } from '../Modules/Headers';
import {
  JourneyStartSlide,
  TransformationCardsSlide,
  FindWorkoutBuddySlide,
  SleepStepsSlide,
  WorkoutTrackingSlide,
} from '../components/Introduction';

const { width } = Dimensions.get('window');
const TOTAL_PAGES = 5;
const PAGE_INDICES = Array.from({ length: TOTAL_PAGES }, (_, i) => i);
const ANIMATION_INPUT_RANGE = PAGE_INDICES;
const ANIMATION_OUTPUT_RANGE = PAGE_INDICES.map((index) => -width * index);


/// Main functional component for the Introduction screen-------------------------------------/
export const IntroductionScreen: React.FC = () => {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const pageAnim = useRef(new Animated.Value(0)).current;
  const [currentPage, setCurrentPage] = useState(0);
  const [loadedPages, setLoadedPages] = useState<Set<number>>(new Set([0])); // Load first page initially

  const handleNext = () => {
    const lastPageIndex = TOTAL_PAGES - 1;
    if (currentPage < lastPageIndex) {
      const nextPage = currentPage + 1;
      
      // Load the next page if not already loaded
      if (!loadedPages.has(nextPage)) {
        setLoadedPages((prev) => new Set([...prev, nextPage]));
      }
      
      setCurrentPage(nextPage);
      Animated.timing(pageAnim, {
        toValue: nextPage,
        duration: 300,
        useNativeDriver: true,
      }).start();
    } else {
      // Navigate to Login screen
      (navigation as any).navigate('Login');
    }
  };

  const handleSkip = () => {
    // Navigate to Login screen
    (navigation as any).navigate('Login');
  };

  const renderPage = (index: number) => {
    if (!loadedPages.has(index)) {
      return null; // Don't render if not loaded
    }

    const lastPageIndex = TOTAL_PAGES - 1;
    switch (index) {
      case 0:
        return <JourneyStartSlide key="journey" />;
      case 1:
        return <TransformationCardsSlide key="transformations" />;
      case 2:
        return (
          <FindWorkoutBuddySlide
            key="find-buddies"
            isActive={currentPage === 2}
          />
        );
      case 3:
        return (
          <SleepStepsSlide
            key="sleep-steps"
            isActive={currentPage === 3}
          />
        );
      case 4:
        return (
          <WorkoutTrackingSlide
            key="workout-tracking"
            isActive={currentPage === lastPageIndex}
          />
        );
      default:
        return null;
    }
  };

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: theme.colors.white,
      }}>
      

      {/* Header */}
      <ScreenHeader title="What we offer" />

      {/* Pages Carousel */}
      <View
        style={{
          flex: 1,
          overflow: 'hidden',
        }}>
        <Animated.View
          style={{
            flexDirection: 'row',
            width: width * TOTAL_PAGES,
            flex: 1,
            transform: [
              {
                translateX: pageAnim.interpolate({
                  inputRange: ANIMATION_INPUT_RANGE,
                  outputRange: ANIMATION_OUTPUT_RANGE,
                }),
              },
            ],
          }}>
          {PAGE_INDICES.map((index) => (
            <View key={index} style={{ width: width, flex: 1, height: '100%' }}>
              {renderPage(index)}
            </View>
          ))}
        </Animated.View>
      </View>

      {/* Dots Indicator */}
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'center',
          alignItems: 'center',
          marginBottom: theme.spacing.lg,
        }}>
        {PAGE_INDICES.map((index) => (
          <View
            key={index}
            style={{
              width: currentPage === index ? 24 : 8,
              height: 8,
              borderRadius: 4,
              backgroundColor:
                currentPage === index
                  ? theme.colors.black
                  : theme.colors.gray.medium,
              marginHorizontal: 4,
            }}
          />
        ))}
      </View>

      {/* Bottom Buttons */}
      <View
        style={{
          paddingHorizontal: theme.spacing.lg + 8,
          paddingTop: theme.spacing.lg,
          paddingBottom: insets.bottom + theme.spacing.md,
          backgroundColor: theme.colors.white,
          borderTopWidth: 1,
          borderTopColor: theme.colors.gray.light,
        }}>
        <Button
          buttonName={currentPage < TOTAL_PAGES - 1 ? 'Next' : 'Get Started'}
          onPress={handleNext}
          variant="primary"
          style={{
            marginBottom: theme.spacing.md + 4,
          }}
        />

        <Button
          buttonName="Skip"
          onPress={handleSkip}
          variant="secondary"
          style={{
            marginBottom: theme.spacing.xs,
          }}
        />
      </View>
    </View>
  );
};
