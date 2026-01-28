import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Animated,
  Dimensions,
  StatusBar,
  ScrollView,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { theme } from '../../theme/theme';

const { width, height } = Dimensions.get('window');

interface PrivacyPolicyBottomSheetProps {
  visible: boolean;
  onClose: () => void;
}

export const PrivacyPolicyBottomSheet: React.FC<PrivacyPolicyBottomSheetProps> = ({
  visible,
  onClose,
}) => {
  const insets = useSafeAreaInsets();
  const slideAnim = useRef(new Animated.Value(height)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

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
    }
  }, [visible]);

  if (!visible) return null;

  const sheetStyle = {
    transform: [{ translateY: slideAnim }],
  };

  const overlayStyle = {
    opacity: fadeAnim,
  };

  const privacyPolicySections = [
    {
      heading: 'Information We Collect',
      points: [
        'Personal information such as name, email address, and date of birth',
        'Health and fitness data including height, weight, and activity levels',
        'Workout preferences and fitness goals',
        'Device information and usage data',
      ],
    },
    {
      heading: 'How We Use Your Information',
      points: [
        'To create and personalize your fitness plans',
        'To calculate your BMR and provide nutrition recommendations',
        'To track your progress and provide insights',
        'To send you workout reminders and motivational content',
        'To improve our services and user experience',
      ],
    },
    {
      heading: 'Data Security',
      points: [
        'We use industry-standard encryption to protect your data',
        'Your information is stored securely and accessed only by authorized personnel',
        'We never sell your personal information to third parties',
        'You can request deletion of your data at any time',
      ],
    },
    {
      heading: 'Your Rights',
      points: [
        'Access your personal data at any time',
        'Request correction of inaccurate information',
        'Request deletion of your account and data',
        'Opt-out of marketing communications',
        'Export your data in a portable format',
      ],
    },
    {
      heading: 'Contact Us',
      points: [
        'If you have questions about this privacy policy, please contact us at privacy@techmantra.com',
        'We will respond to your inquiries within 30 days',
      ],
    },
  ];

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
            height: height * 0.9,
            backgroundColor: theme.colors.white,
            borderTopLeftRadius: 32,
            borderTopRightRadius: 32,
            zIndex: 1000,
            paddingTop: 0,
            paddingBottom: insets.bottom + theme.spacing.md,
          },
          sheetStyle,
        ]}>
        {/* Dash Indicator - At the very top */}
        <View
          style={{
            width: 40,
            height: 4,
            backgroundColor: theme.colors.gray.medium,
            borderRadius: 2,
            alignSelf: 'center',
            marginTop: 20,
            marginBottom: theme.spacing.sm,
          }}
        />
        
        {/* Header with Close Button */}
        <View
          style={{
            paddingHorizontal: theme.spacing.lg + 8,
            marginBottom: theme.spacing.md,
          }}>

          {/* Header Row */}
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}>
            <Text
              style={{
                fontSize: 24,
                fontWeight: '800',
                color: theme.colors.black,
                letterSpacing: -0.5,
              }}>
              Privacy Policy
            </Text>
            <TouchableOpacity
              onPress={onClose}
              style={{
                width: 32,
                height: 32,
                justifyContent: 'center',
                alignItems: 'center',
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
        </View>

        {/* Content */}
        <ScrollView
          contentContainerStyle={{
            paddingHorizontal: theme.spacing.lg + 8,
            paddingBottom: theme.spacing.xl,
          }}
          showsVerticalScrollIndicator={false}>
          <Text
            style={{
              fontSize: 14,
              fontWeight: '400',
              color: theme.colors.gray.dark,
              lineHeight: 20,
              marginBottom: theme.spacing.xl,
            }}>
            Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
          </Text>

          {privacyPolicySections.map((section, index) => (
            <View key={index} style={{ marginBottom: theme.spacing.xl }}>
              <Text
                style={{
                  fontSize: 18,
                  fontWeight: '700',
                  color: theme.colors.black,
                  marginBottom: theme.spacing.md,
                }}>
                {section.heading}
              </Text>
              {section.points.map((point, pointIndex) => (
                <View
                  key={pointIndex}
                  style={{
                    flexDirection: 'row',
                    marginBottom: theme.spacing.sm,
                    paddingLeft: theme.spacing.md,
                  }}>
                  <Text
                    style={{
                      fontSize: 14,
                      fontWeight: '400',
                      color: theme.colors.gray.dark,
                      lineHeight: 20,
                      flex: 1,
                    }}>
                    • {point}
                  </Text>
                </View>
              ))}
            </View>
          ))}
        </ScrollView>
      </Animated.View>
    </>
  );
};
