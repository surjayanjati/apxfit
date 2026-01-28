import React, { useEffect, useRef } from 'react';
import { View, Animated, Easing, StyleSheet, ViewStyle } from 'react-native';
import { theme } from '../../theme/theme';

interface ShimmerBoxProps {
  width: number | string;
  height: number | string;
  style?: ViewStyle;
  borderRadius?: number;
}

export const ShimmerBox: React.FC<ShimmerBoxProps> = React.memo(
  ({ width, height, style, borderRadius = theme.borderRadius.md }) => {
    const translateX = useRef(new Animated.Value(-400)).current;

    useEffect(() => {
      const loop = Animated.loop(
        Animated.sequence([
          Animated.timing(translateX, {
            toValue: 400,
            duration: 1200,
            easing: Easing.inOut(Easing.quad),
            useNativeDriver: true,
          }),
          Animated.timing(translateX, {
            toValue: -400,
            duration: 0,
            useNativeDriver: true,
          }),
        ])
      );
      loop.start();
      return () => loop.stop();
    }, [translateX]);

    return (
      <View
        style={[
          styles.container,
          {
            width,
            height,
            borderRadius,
            overflow: 'hidden',
          },
          style,
        ]}>
        <Animated.View
          style={[
            styles.shimmer,
            {
              transform: [{ translateX }],
            },
          ]}
        />
      </View>
    );
  }
);

ShimmerBox.displayName = 'ShimmerBox';

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors.gray.light,
  },
  shimmer: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 200,
    backgroundColor: 'rgba(255, 255, 255, 0.6)',
  },
});
