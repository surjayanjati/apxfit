import React from 'react';
import { View, Text } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { theme } from '../../theme/theme';
import { BackButton } from '../BackButton';

interface ScreenHeaderProps {
  title: string;
  onBack?: () => void;
  showBackButton?: boolean;
}

export const ScreenHeader: React.FC<ScreenHeaderProps> = ({
  title,
  onBack,
  showBackButton = true,
}) => {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={{
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: theme.spacing.lg + 8,
        paddingTop: insets.top + theme.spacing.lg,
        paddingBottom: theme.spacing.lg,
      }}>
      {showBackButton ? (
        <BackButton onPress={onBack} />
      ) : (
        <View style={{ width: 40 }} />
      )}
      <Text
        style={{
          fontSize: 20,
          fontWeight: '800',
          color: theme.colors.black,
          letterSpacing: -0.5,
        }}>
        {title}
      </Text>
      <View style={{ width: 40 }} />
    </View>
  );
};
