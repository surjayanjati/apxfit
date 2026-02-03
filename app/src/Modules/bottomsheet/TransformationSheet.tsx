import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  Animated,
  Dimensions,
  FlatList,
  StatusBar,
  ScrollView,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Video from 'react-native-video';
import { theme } from '../../theme/theme';
import { Button } from '../Button/Button';

const { width, height } = Dimensions.get('window');
const CARD_WIDTH = width * 0.85;
const CARD_SPACING = theme.spacing.md;

interface Transformation {
  id: string;
  name: string;
  image: string;
  rating: number;
  beforeAfter: string;
  duration: string;
  quote: string;
}

interface TransformationSheetProps {
  visible: boolean;
  onClose: () => void;
  onSkip: () => void;
}

const transformations: Transformation[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80&auto=format&fit=crop',
    rating: 5,
    beforeAfter: 'Lost 25kg in 6 months',
    duration: '6 Months Journey',
    quote: 'It changed my life completely',
  },
  {
    id: '2',
    name: 'Michael Chen',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80&auto=format&fit=crop',
    rating: 5,
    beforeAfter: 'Gained 15kg muscle',
    duration: '8 Months Journey',
    quote: 'Best decision I ever made',
  },
  {
    id: '3',
    name: 'Emma Williams',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80&auto=format&fit=crop',
    rating: 5,
    beforeAfter: 'Lost 30kg in 8 months',
    duration: '8 Months Journey',
    quote: 'I feel stronger every day',
  },
];

export const TransformationSheet: React.FC<TransformationSheetProps> = ({
  visible,
  onClose,
  onSkip,
}) => {
  const insets = useSafeAreaInsets();
  const slideAnim = useRef(new Animated.Value(height)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const pageAnim = useRef(new Animated.Value(0)).current;
  const [currentPage, setCurrentPage] = useState(0);

  useEffect(() => {
    if (visible) {
      Animated.parallel([
        Animated.spring(slideAnim, {
          toValue: 0,
          tension: 65,
          friction: 11,
          useNativeDriver: true,
        }),
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      Animated.parallel([
        Animated.timing(slideAnim, {
          toValue: height,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(fadeAnim, {
          toValue: 0,
          duration: 200,
          useNativeDriver: true,
        }),
      ]).start();
      setCurrentPage(0);
    }
  }, [visible]);

  const handleNext = () => {
    if (currentPage < 2) {
      const nextPage = currentPage + 1;
      setCurrentPage(nextPage);
      Animated.timing(pageAnim, {
        toValue: nextPage,
        duration: 300,
        useNativeDriver: true,
      }).start();
    } else {
      onSkip();
    }
  };

  if (!visible) return null;

  const sheetStyle = {
    transform: [{ translateY: slideAnim }],
  };

  const overlayStyle = {
    opacity: fadeAnim,
  };

  // Page 1: Person Image with Details
  const renderPage1 = () => (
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
          paddingBottom: theme.spacing.lg,
        }}
        showsVerticalScrollIndicator={false}>
        <Image
          source={{
            uri: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&q=90&auto=format&fit=crop',
          }}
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
          style={{
            fontSize: 32,
            fontWeight: '800',
            color: theme.colors.black,
            marginBottom: theme.spacing.md,
            textAlign: 'center',
            letterSpacing: -1,
          }}>
          Your Journey Starts Here
        </Text>
        <Text
          style={{
            fontSize: 16,
            fontWeight: '400',
            color: theme.colors.gray.dark,
            textAlign: 'center',
            lineHeight: 24,
            paddingHorizontal: theme.spacing.md,
            marginBottom: theme.spacing.xl,
          }}>
          Join thousands who have transformed their lives with personalized
          fitness plans.
        </Text>
      </ScrollView>
      {/* Quote at bottom */}
      <View
        style={{
          paddingHorizontal: theme.spacing.lg + 8,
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

  // Page 2: Transformation Cards
  const renderPage2 = () => {
    const renderCard = ({ item }: { item: Transformation }) => (
      <View
        style={{
          width: CARD_WIDTH,
          marginRight: CARD_SPACING,
          backgroundColor: theme.colors.white,
          borderRadius: theme.borderRadius.lg + 4,
          padding: theme.spacing.lg,
          shadowColor: theme.colors.black,
          shadowOffset: {
            width: 0,
            height: 4,
          },
          shadowOpacity: 0.1,
          shadowRadius: 12,
          elevation: 6,
          borderWidth: 1,
          borderColor: theme.colors.gray.light,
        }}>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            marginBottom: theme.spacing.md,
          }}>
          <Image
            source={{ uri: item.image }}
            style={{
              width: 56,
              height: 56,
              borderRadius: 28,
              marginRight: theme.spacing.md,
              backgroundColor: theme.colors.gray.light,
            }}
            resizeMode="cover"
          />
          <View style={{ flex: 1 }}>
            <Text
              style={{
                fontSize: 18,
                fontWeight: '700',
                color: theme.colors.black,
                marginBottom: 4,
              }}>
              {item.name}
            </Text>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
              }}>
              {[...Array(item.rating)].map((_, i) => (
                <Text
                  key={i}
                  style={{
                    fontSize: 14,
                    color: theme.colors.black,
                    marginRight: 2,
                  }}>
                  ★
                </Text>
              ))}
              <Text
                style={{
                  fontSize: 14,
                  fontWeight: '600',
                  color: theme.colors.gray.dark,
                  marginLeft: theme.spacing.xs,
                }}>
                {item.rating}.0
              </Text>
            </View>
          </View>
        </View>

        <View
          style={{
            backgroundColor: theme.colors.gray.light,
            borderRadius: theme.borderRadius.md,
            padding: theme.spacing.md,
            marginBottom: theme.spacing.md,
          }}>
          <Text
            style={{
              fontSize: 20,
              fontWeight: '800',
              color: theme.colors.black,
              marginBottom: theme.spacing.xs,
            }}>
            {item.beforeAfter}
          </Text>
          <Text
            style={{
              fontSize: 13,
              fontWeight: '600',
              color: theme.colors.gray.dark,
              textTransform: 'uppercase',
              letterSpacing: 1,
            }}>
            {item.duration}
          </Text>
        </View>

        <View
          style={{
            marginBottom: theme.spacing.md,
            paddingVertical: theme.spacing.sm,
          }}>
          <Text
            style={{
              fontSize: 15,
              fontWeight: '500',
              color: theme.colors.black,
              lineHeight: 22,
              fontStyle: 'italic',
              textAlign: 'center',
            }}>
            "{item.quote}"
          </Text>
        </View>

        <View
          style={{
            marginTop: theme.spacing.md,
            paddingTop: theme.spacing.md,
            borderTopWidth: 1,
            borderTopColor: theme.colors.gray.light,
          }}>
          <Text
            style={{
              fontSize: 13,
              fontWeight: '700',
              color: theme.colors.black,
              textTransform: 'uppercase',
              letterSpacing: 1.5,
            }}>
            It's All About You
          </Text>
        </View>
      </View>
    );

    return (
      <View
        style={{
          width: width,
          flex: 1,
        }}>
        <ScrollView
          style={{ flex: 1, minHeight: 200 }}
          contentContainerStyle={{
            paddingTop: theme.spacing.md,
            paddingBottom: theme.spacing.lg,
          }}
          showsVerticalScrollIndicator={false}>
          <View style={{ height: 400 }}>
            <FlatList
              data={transformations}
              renderItem={renderCard}
              keyExtractor={(item) => item.id}
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{
                paddingLeft: (width - CARD_WIDTH) / 2,
                paddingRight: (width - CARD_WIDTH) / 2,
              }}
              snapToInterval={CARD_WIDTH + CARD_SPACING}
              decelerationRate="fast"
              snapToAlignment="center"
              scrollEnabled={true}
            />
          </View>
        </ScrollView>
        {/* Quote at bottom */}
        <View
          style={{
            paddingHorizontal: theme.spacing.lg + 8,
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
            "Your body can do it, it's your mind you need to convince"
          </Text>
        </View>
      </View>
    );
  };

  // Page 3: Video Graph
  const renderPage3 = () => {
    const videoWidth = width * 0.8; // 80% of screen width
    const videoHeight = 240; // Height for video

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
            paddingBottom: theme.spacing.lg,
          }}
          showsVerticalScrollIndicator={false}>
          <Text
            style={{
              fontSize: 32,
              fontWeight: '800',
              color: theme.colors.black,
              marginBottom: theme.spacing.xl,
              textAlign: 'center',
              letterSpacing: -1,
            }}>
            How Flex Mantra Helps
          </Text>

          {/* Video Graph Container */}
          <View
            style={{
              width: videoWidth,
              alignItems: 'center',
            }}>
            {/* Video Container - Premium Design */}
            <View
              style={{
                width: videoWidth,
                height: videoHeight,
                borderRadius: theme.borderRadius.xl + 8,
                overflow: 'hidden',
                shadowColor: theme.colors.black,
                shadowOffset: {
                  width: 0,
                  height: 8,
                },
                shadowOpacity: 0.2,
                shadowRadius: 20,
                elevation: 12,
                borderWidth: 2,
                borderColor: theme.colors.black,
              }}>
              <Video
                source={require('../../../Growth Graph.mp4')}
                style={{
                  width: '100%',
                  height: '100%',
                }}
                resizeMode="cover"
                repeat={true}
                muted={true}
                paused={currentPage !== 2 || !visible}
              />
            </View>

            {/* Legend - Single Line */}
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'center',
                alignItems: 'center',
                marginTop: theme.spacing.lg,
              }}>
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                }}>
                <View
                  style={{
                    width: 32,
                    height: 4,
                    backgroundColor: theme.colors.black,
                    borderRadius: 2,
                    marginRight: theme.spacing.sm,
                  }}
                />
                <Text
                  style={{
                    fontSize: 14,
                    fontWeight: '700',
                    color: theme.colors.black,
                    letterSpacing: 0.3,
                  }}>
                  Your Growth Journey
                </Text>
              </View>
            </View>
            <Text
              style={{
                fontSize: 15,
                fontWeight: '400',
                color: theme.colors.gray.dark,
                textAlign: 'center',
                lineHeight: 22,
                marginTop: theme.spacing.xl,
                paddingHorizontal: theme.spacing.md,
              }}>
              See how Flex Mantra moves your fitness journey forward, one step at a time.
            </Text>
          </View>
        </ScrollView>
        {/* Quote at bottom */}
        <View
          style={{
            paddingHorizontal: theme.spacing.lg + 8,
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
            "Success is the sum of small efforts repeated day in and day out"
          </Text>
        </View>
      </View>
    );
  };

  const pages = [renderPage1(), renderPage2(), renderPage3()];

  return (
    <>
      <StatusBar barStyle="dark-content" />
      <Animated.View
        style={[
          {
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            zIndex: 999,
          },
          overlayStyle,
        ]}
      />

      <Animated.View
        style={[
          {
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: height,
            backgroundColor: theme.colors.white,
            borderTopLeftRadius: 32,
            borderTopRightRadius: 32,
            zIndex: 1000,
            paddingTop: insets.top + theme.spacing.lg,
            paddingBottom: insets.bottom + theme.spacing.md,
          },
          sheetStyle,
        ]}>
        {/* Header */}
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingHorizontal: theme.spacing.lg + 8,
            marginBottom: theme.spacing.lg,
          }}>
          <Text
            style={{
              fontSize: 20,
              fontWeight: '800',
              color: theme.colors.black,
              letterSpacing: -0.5,
            }}>
            Before You Start
          </Text>
          <TouchableOpacity
            onPress={onClose}
            style={{
              width: 32,
              height: 32,
              justifyContent: 'center',
              alignItems: 'flex-end',
            }}
            activeOpacity={0.7}>
            <View
              style={{
                width: 20,
                height: 2,
                backgroundColor: theme.colors.black,
                borderRadius: 1,
                transform: [{ rotate: '45deg' }],
                position: 'absolute',
              }}
            />
            <View
              style={{
                width: 20,
                height: 2,
                backgroundColor: theme.colors.black,
                borderRadius: 1,
                transform: [{ rotate: '-45deg' }],
                position: 'absolute',
              }}
            />
          </TouchableOpacity>
        </View>

        {/* Pages Carousel */}
        <View
          style={{
            flex: 1,
            overflow: 'hidden',
          }}>
          <Animated.View
            style={{
              flexDirection: 'row',
              width: width * 3,
              flex: 1,
              transform: [
                {
                  translateX: pageAnim.interpolate({
                    inputRange: [0, 1, 2],
                    outputRange: [0, -width, -width * 2],
                  }),
                },
              ],
            }}>
            {pages.map((page, index) => (
              <View key={index} style={{ width: width, flex: 1, height: '100%' }}>
                {page}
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
          {[0, 1, 2].map((index) => (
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
            paddingBottom: theme.spacing.md,
            backgroundColor: theme.colors.white,
            borderTopWidth: 1,
            borderTopColor: theme.colors.gray.light,
          }}>
          <Button
            buttonName={currentPage < 2 ? 'Next' : 'Get Started'}
            onPress={handleNext}
            variant="primary"
            style={{
              marginBottom: theme.spacing.md + 4,
            }}
          />

          <Button
            buttonName="Skip"
            onPress={onSkip}
            variant="secondary"
            style={{
              marginBottom: theme.spacing.xs,
            }}
          />
        </View>
      </Animated.View>
    </>
  );
};
