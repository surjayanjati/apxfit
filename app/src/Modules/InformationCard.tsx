import React from 'react';
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  ScrollView,
  Dimensions,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { theme } from '../theme/theme';
import { InfoIcon } from '../static/icon';
import type { OnboardingBottomSheetDataItem } from '../static/OnboardingStaticData';

const { height: WINDOW_HEIGHT } = Dimensions.get('window');
const SHEET_HEIGHT = WINDOW_HEIGHT * 0.8;

interface InformationCardProps {
  visible: boolean;
  onClose: () => void;
  data: OnboardingBottomSheetDataItem | null;
}

export const InformationCard: React.FC<InformationCardProps> = React.memo(({
  visible,
  onClose,
  data,
}) => {
  const insets = useSafeAreaInsets();

  if (!visible) return null;
  if (!data?.title) return null;

  return (
    <Modal
      visible
      transparent
      animationType="slide"
      onRequestClose={onClose}>
      <TouchableOpacity
        activeOpacity={1}
        onPress={onClose}
        style={{
          flex: 1,
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          justifyContent: 'flex-end',
        }}>
        <TouchableOpacity
          activeOpacity={1}
          onPress={(e) => e.stopPropagation()}
          style={{
            width: '100%',
            height: SHEET_HEIGHT,
            backgroundColor: theme.colors.white,
            borderTopLeftRadius: theme.borderRadius.xl,
            borderTopRightRadius: theme.borderRadius.xl,
            paddingBottom: insets.bottom + theme.spacing.xl,
          }}>
          {/* Dash */}
          <View
            style={{
              width: 40,
              height: 4,
              backgroundColor: theme.colors.gray.medium,
              borderRadius: 2,
              alignSelf: 'center',
              marginTop: theme.spacing.md,
              marginBottom: theme.spacing.md,
            }}
          />

          {/* Header - no border */}
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              paddingHorizontal: theme.spacing.lg + 8,
              paddingBottom: theme.spacing.md,
            }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
              <InfoIcon size={20} color={theme.colors.gray.dark} />
              <Text
                style={{
                  fontSize: 18,
                  fontWeight: '700',
                  color: theme.colors.black,
                  marginLeft: theme.spacing.sm,
                  flex: 1,
                }}
                numberOfLines={2}>
                {data.title}
              </Text>
            </View>
            <TouchableOpacity
              onPress={onClose}
              hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
              style={{ padding: theme.spacing.xs }}>
              <Text
                style={{
                  fontSize: 22,
                  fontWeight: '500',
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
              paddingHorizontal: theme.spacing.lg + 8,
              paddingBottom: theme.spacing.lg,
            }}
            showsVerticalScrollIndicator={false}>
            <Text
              style={{
                fontSize: 15,
                fontWeight: '500',
                color: theme.colors.black,
                lineHeight: 22,
                marginBottom: theme.spacing.lg,
              }}>
              {data.description}
            </Text>

            {data.details && data.details.length > 0 && (
              <View style={{ marginBottom: theme.spacing.lg }}>
                <Text
                  style={{
                    fontSize: 13,
                    fontWeight: '700',
                    color: theme.colors.black,
                    marginBottom: theme.spacing.sm,
                    textTransform: 'uppercase',
                    letterSpacing: 0.5,
                  }}>
                  Key points
                </Text>
                {data.details.map((detail, index) => (
                  <View
                    key={index}
                    style={{
                      flexDirection: 'row',
                      marginBottom: theme.spacing.sm,
                    }}>
                    <Text
                      style={{
                        fontSize: 14,
                        fontWeight: '600',
                        color: theme.colors.gray.dark,
                        marginRight: theme.spacing.sm,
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

            {data.examples && data.examples.length > 0 && (
              <View>
                <Text
                  style={{
                    fontSize: 13,
                    fontWeight: '700',
                    color: theme.colors.black,
                    marginBottom: theme.spacing.sm,
                    textTransform: 'uppercase',
                    letterSpacing: 0.5,
                  }}>
                  Examples
                </Text>
                {data.examples.map((example, index) => (
                  <View
                    key={index}
                    style={{
                      flexDirection: 'row',
                      marginBottom: theme.spacing.sm,
                    }}>
                    <Text
                      style={{
                        fontSize: 14,
                        fontWeight: '600',
                        color: theme.colors.gray.dark,
                        marginRight: theme.spacing.sm,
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
        </TouchableOpacity>
      </TouchableOpacity>
    </Modal>
  );
});

InformationCard.displayName = 'InformationCard';
