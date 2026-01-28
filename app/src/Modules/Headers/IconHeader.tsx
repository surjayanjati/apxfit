import React, { ReactNode } from 'react';
import { View, Text, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { theme } from '../../theme/theme';

export interface IconHeaderProps {
  icon: ReactNode;
  title: string;
  subtitle?: string;
  titleSize?: number;
  containerStyle?: ViewStyle;
  titleStyle?: TextStyle;
}

export const IconHeader: React.FC<IconHeaderProps> = ({
  icon,
  title,
  subtitle,
  titleSize = 32,
  containerStyle,
  titleStyle,
}) => {
  return (
    <View style={[styles.container, containerStyle]}>
      <View style={styles.iconWrap}>{icon}</View>
      <View style={styles.textWrap}>
        <Text
          style={[
            styles.title,
            { fontSize: titleSize, lineHeight: Math.round(titleSize * 1.2) },
            titleStyle,
          ]}
          numberOfLines={2}>
          {title}
        </Text>
        {subtitle ? (
          <Text style={styles.subtitle} numberOfLines={1}>
            {subtitle}
          </Text>
        ) : null}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.xl,
  },
  iconWrap: {
    marginRight: theme.spacing.md,
  },
  textWrap: {
    flex: 1,
  },
  title: {
    fontWeight: '800' as const,
    color: theme.colors.black,
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 14,
    fontWeight: '500',
    color: theme.colors.gray.dark,
    marginTop: theme.spacing.xs,
  },
});
