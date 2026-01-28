import React, { useState, useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, Modal, ScrollView, Animated, Dimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { theme } from '../../theme/theme';
import { InfoIcon } from '../../static/icon';
import type { OnboardingBottomSheetDataItem } from '../../static/OnboardingStaticData';

const { height } = Dimensions.get('window');

interface InfoBottomSheetProps {
  data: OnboardingBottomSheetDataItem;
  onClose: () => void;
  visible: boolean;
}

export const InfoBottomSheet: React.FC<InfoBottomSheetProps> = ({ data, visible, onClose }) => {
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

  return (
    <Modal
      visible={visible}
      transparent
      animationType="none"
      onRequestClose={onClose}>
      {/* Overlay */}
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

      {/* Bottom Sheet */}
      <Animated.View
        style={[
          {
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: height * 0.8,
            backgroundColor: theme.colors.white,
            borderTopLeftRadius: theme.borderRadius.xl,
            borderTopRightRadius: theme.borderRadius.xl,
            zIndex: 1000,
            shadowColor: theme.colors.black,
            shadowOffset: { width: 0, height: -4 },
            shadowOpacity: 0.3,
            shadowRadius: 12,
            elevation: 20,
            flexDirection: 'column',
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

        <TouchableOpacity
          activeOpacity={1}
          onPress={(e) => e.stopPropagation()}
          style={{ flex: 1 }}>
          <View style={{ flex: 1, flexDirection: 'column' }}>
            {/* Header */}
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                paddingHorizontal: theme.spacing.lg,
                paddingBottom: theme.spacing.md,
                borderBottomWidth: 1,
                borderBottomColor: theme.colors.gray.light,
              }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
                <InfoIcon size={24} color={theme.colors.black} />
                <Text
                  style={{
                    fontSize: 20,
                    fontWeight: '800',
                    color: theme.colors.black,
                    marginLeft: theme.spacing.md,
                    letterSpacing: -0.5,
                  }}>
                  {data.title}
                </Text>
              </View>
              <TouchableOpacity
                onPress={onClose}
                style={{
                  padding: theme.spacing.xs,
                  borderRadius: theme.borderRadius.sm,
                }}>
                <Text
                  style={{
                    fontSize: 24,
                    fontWeight: '600',
                    color: theme.colors.gray.dark,
                  }}>
                  ×
                </Text>
              </TouchableOpacity>
            </View>

            {/* Content */}
            <ScrollView
              style={{ flex: 1 }}
              contentContainerStyle={{
                paddingHorizontal: theme.spacing.lg,
                paddingTop: theme.spacing.lg,
                paddingBottom: insets.bottom + theme.spacing.xl,
              }}
              showsVerticalScrollIndicator={false}>
            {/* Description */}
            <Text
              style={{
                fontSize: 16,
                fontWeight: '500',
                color: theme.colors.black,
                lineHeight: 24,
                marginBottom: theme.spacing.lg,
              }}>
              {data.description}
            </Text>

            {/* Details List */}
            {data.details && data.details.length > 0 && (
              <View style={{ marginTop: theme.spacing.md }}>
                <Text
                  style={{
                    fontSize: 14,
                    fontWeight: '700',
                    color: theme.colors.black,
                    marginBottom: theme.spacing.md,
                    textTransform: 'uppercase',
                    letterSpacing: 0.5,
                  }}>
                  Key Points:
                </Text>
                {data.details.map((detail, index) => (
                  <View
                    key={index}
                    style={{
                      flexDirection: 'row',
                      marginBottom: theme.spacing.md,
                    }}>
                    <Text
                      style={{
                        fontSize: 14,
                        fontWeight: '600',
                        color: theme.colors.black,
                        marginRight: theme.spacing.sm,
                        marginTop: 2,
                      }}>
                      —
                    </Text>
                    <Text
                      style={{
                        flex: 1,
                        fontSize: 14,
                        fontWeight: '400',
                        color: theme.colors.gray.dark,
                        lineHeight: 20,
                      }}>
                      {detail}
                    </Text>
                  </View>
                ))}
              </View>
            )}

            {/* Examples */}
            {data.examples && data.examples.length > 0 && (
              <View style={{ marginTop: theme.spacing.xl }}>
                <Text
                  style={{
                    fontSize: 14,
                    fontWeight: '700',
                    color: theme.colors.black,
                    marginBottom: theme.spacing.md,
                    textTransform: 'uppercase',
                    letterSpacing: 0.5,
                  }}>
                  Examples:
                </Text>
                {data.examples.map((example, index) => (
                  <View
                    key={index}
                    style={{
                      flexDirection: 'row',
                      marginBottom: theme.spacing.md,
                    }}>
                    <Text
                      style={{
                        fontSize: 14,
                        fontWeight: '600',
                        color: theme.colors.black,
                        marginRight: theme.spacing.sm,
                        marginTop: 2,
                      }}>
                      •
                    </Text>
                    <Text
                      style={{
                        flex: 1,
                        fontSize: 14,
                        fontWeight: '400',
                        color: theme.colors.gray.dark,
                        lineHeight: 20,
                      }}>
                      {example}
                    </Text>
                  </View>
                ))}
              </View>
            )}
            </ScrollView>
          </View>
        </TouchableOpacity>
      </Animated.View>
    </Modal>
  );
};
