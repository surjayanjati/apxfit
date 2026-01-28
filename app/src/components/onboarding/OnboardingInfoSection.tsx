import React from 'react';
import { View, Text } from 'react-native';
import { InfoIcon } from '../../static/icon';
import { theme } from '../../theme/theme';
import { onboardingInfoData } from '../../static/OnboardingStaticData';

interface OnboardingInfoSectionProps {
  stepKey?: keyof typeof onboardingInfoData;
  title?: string;
  content?: string;
  containerStyle?: object;
}

export const OnboardingInfoSection: React.FC<OnboardingInfoSectionProps> = ({
  stepKey,
  title: customTitle,
  content: customContent,
  containerStyle,
}) => {
  const infoData = stepKey ? onboardingInfoData[stepKey] : null;
  
  const title = customTitle || infoData?.title;
  const content = customContent || infoData?.content;
  
  if (!title || !content) {
    return null;
  }

  return (
    <View
      style={[
        {
          marginTop: theme.spacing.xl,
          marginBottom: theme.spacing.md,
        },
        containerStyle,
      ]}>
      <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: theme.spacing.xs }}>
        <InfoIcon size={16} color={theme.colors.gray.dark} />
        <Text
          style={{
            fontSize: 14,
            fontWeight: '600',
            color: theme.colors.gray.dark,
            marginLeft: theme.spacing.xs,
          }}>
          {title}
        </Text>
      </View>
      <Text
        style={{
          fontSize: 13,
          fontWeight: '400',
          color: theme.colors.gray.dark,
          lineHeight: 18,
          paddingLeft: theme.spacing.md + 4,
        }}>
        {content}
      </Text>
    </View>
  );
};
