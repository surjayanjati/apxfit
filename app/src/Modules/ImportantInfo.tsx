import React from 'react';
import { View, Text } from 'react-native';
import { theme } from '../theme/theme';

interface ImportantInfoProps {
  message: string;
  containerStyle?: object;
}

export const ImportantInfo: React.FC<ImportantInfoProps> = ({ message, containerStyle }) => {
  return (
    <View
      style={[
        {
          backgroundColor: theme.colors.gray.light,
          borderRadius: theme.borderRadius.md,
          padding: theme.spacing.md,
          marginBottom: theme.spacing.lg,
          borderLeftWidth: 3,
          borderLeftColor: theme.colors.black,
        },
        containerStyle,
      ]}>
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <Text
          style={{
            fontSize: 11,
            fontWeight: '500',
            color: theme.colors.gray.dark,
            marginRight: theme.spacing.xs,
          }}>
          ⭐
        </Text>
        <Text
          style={{
            fontSize: 11,
            fontWeight: '500',
            color: theme.colors.gray.dark,
            lineHeight: 16,
            flex: 1,
          }}>
          {message}
        </Text>
      </View>
    </View>
  );
};
