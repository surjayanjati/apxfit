import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Animated,
  Easing,
  LayoutChangeEvent,
  PanResponder,
} from 'react-native';
import { theme } from '../theme/theme';

const SLIDER_PADDING = 20;

interface SliderProps {
  value: number;
  minValue: number;
  maxValue: number;
  unit: string;
  recommendedValue?: number;
  onValueChange: (value: number) => void;
  decimalPlaces?: number;
  containerStyle?: object;
}

export const Slider: React.FC<SliderProps> = ({
  value,
  minValue,
  maxValue,
  unit,
  recommendedValue,
  onValueChange,
  decimalPlaces = 0,
  containerStyle,
}) => {
  const [trackWidth, setTrackWidth] = useState(0);
  const sliderRange = maxValue - minValue;
  const sliderPosition = useRef(new Animated.Value(0)).current;
  const panStartRef = useRef(0);

  const trackWidthRef = useRef(0);
  const valueRef = useRef(value);
  const minValueRef = useRef(minValue);
  const rangeRef = useRef(sliderRange);
  const decimalPlacesRef = useRef(decimalPlaces);
  const onValueChangeRef = useRef(onValueChange);
  trackWidthRef.current = trackWidth;
  valueRef.current = value;
  minValueRef.current = minValue;
  rangeRef.current = sliderRange;
  decimalPlacesRef.current = decimalPlaces;
  onValueChangeRef.current = onValueChange;

  const updateValueFromPosition = useCallback((position: number) => {
    const tw = trackWidthRef.current;
    if (tw === 0) return;
    const clamped = Math.max(0, Math.min(tw, position));
    const pct = clamped / tw;
    const raw = minValueRef.current + pct * rangeRef.current;
    const dp = decimalPlacesRef.current;
    const rounded =
      dp > 0 ? Math.round(raw * Math.pow(10, dp)) / Math.pow(10, dp) : Math.round(raw);
    onValueChangeRef.current(rounded);
  }, []);

  useEffect(() => {
    if (trackWidth > 0 && sliderRange > 0) {
      const pct = (value - minValue) / sliderRange;
      const pos = Math.max(0, Math.min(trackWidth, pct * trackWidth));
      sliderPosition.setValue(pos);
    }
  }, [trackWidth, value, minValue, sliderRange, sliderPosition]);

  const animateThumb = useCallback(
    (pos: number) => {
      Animated.timing(sliderPosition, {
        toValue: pos,
        duration: 80,
        useNativeDriver: false,
        easing: Easing.out(Easing.quad),
      }).start();
    },
    [sliderPosition]
  );

  const handleSliderPress = useCallback(
    (x: number) => {
      if (trackWidth === 0) return;
      const pos = Math.max(0, Math.min(trackWidth, x - SLIDER_PADDING));
      updateValueFromPosition(pos);
      animateThumb(pos);
    },
    [trackWidth, updateValueFromPosition, animateThumb]
  );

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderGrant: () => {
        const tw = trackWidthRef.current;
        if (tw === 0) return;
        const pct = (valueRef.current - minValueRef.current) / rangeRef.current;
        panStartRef.current = Math.max(0, Math.min(tw, pct * tw));
      },
      onPanResponderMove: (_, g) => {
        const tw = trackWidthRef.current;
        if (tw === 0) return;
        const pos = Math.max(0, Math.min(tw, panStartRef.current + g.dx));
        updateValueFromPosition(pos);
        sliderPosition.setValue(pos);
      },
      onPanResponderRelease: (_, g) => {
        const tw = trackWidthRef.current;
        if (tw === 0) return;
        const pos = Math.max(0, Math.min(tw, panStartRef.current + g.dx));
        updateValueFromPosition(pos);
        Animated.timing(sliderPosition, {
          toValue: pos,
          duration: 80,
          useNativeDriver: false,
          easing: Easing.out(Easing.quad),
        }).start();
      },
    })
  ).current;

  const onTrackLayout = useCallback((e: LayoutChangeEvent) => {
    const { width } = e.nativeEvent.layout;
    setTrackWidth(Math.max(0, width - SLIDER_PADDING * 2));
  }, []);

  const recommendedPosition =
    trackWidth > 0 && recommendedValue !== undefined && sliderRange > 0
      ? ((recommendedValue - minValue) / sliderRange) * trackWidth
      : 0;

  return (
    <View style={[{ marginBottom: theme.spacing.xl }, containerStyle]}>
      <TouchableOpacity
        activeOpacity={1}
        onPress={(e) => handleSliderPress(e.nativeEvent.locationX)}
        style={{
          height: 70,
          justifyContent: 'center',
          paddingHorizontal: SLIDER_PADDING,
        }}>
        <View
          onLayout={onTrackLayout}
          style={{
            height: 6,
            backgroundColor: theme.colors.gray.medium,
            borderRadius: 3,
            position: 'relative',
            shadowColor: theme.colors.black,
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.1,
            shadowRadius: 4,
            elevation: 2,
          }}>
          {trackWidth > 0 && recommendedValue !== undefined && (
            <View
              style={{
                position: 'absolute',
                left: recommendedPosition - 1,
                top: -6,
                width: 2,
                height: 18,
                borderRadius: 1,
                backgroundColor: theme.colors.gray.dark,
                zIndex: 1,
                opacity: 0.9,
              }}
            />
          )}
          <Animated.View
            style={{
              width: trackWidth > 0 ? sliderPosition : 0,
              height: 6,
              backgroundColor: theme.colors.black,
              borderRadius: 3,
              position: 'absolute',
              left: 0,
              shadowColor: theme.colors.black,
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.2,
              shadowRadius: 4,
              elevation: 3,
            }}
          />
          <Animated.View
            {...panResponder.panHandlers}
            style={{
              position: 'absolute',
              left: trackWidth > 0
                ? sliderPosition.interpolate({
                    inputRange: [0, trackWidth],
                    outputRange: [-15, trackWidth - 15],
                  })
                : -15,
              top: -13,
              width: 32,
              height: 32,
              borderRadius: 16,
              backgroundColor: theme.colors.black,
              borderWidth: 4,
              borderColor: theme.colors.white,
              shadowColor: theme.colors.black,
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: 0.35,
              shadowRadius: 8,
              elevation: 10,
              zIndex: 2,
            }}
          />
        </View>
      </TouchableOpacity>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          marginTop: theme.spacing.md,
          paddingHorizontal: SLIDER_PADDING,
        }}>
        <Text
          style={{
            fontSize: 11,
            fontWeight: '600',
            color: theme.colors.gray.dark,
            textTransform: 'uppercase',
            letterSpacing: 0.5,
          }}>
          {minValue.toLocaleString()} {unit}
        </Text>
        <Text
          style={{
            fontSize: 11,
            fontWeight: '600',
            color: theme.colors.gray.dark,
            textTransform: 'uppercase',
            letterSpacing: 0.5,
          }}>
          {maxValue.toLocaleString()} {unit}
        </Text>
      </View>
    </View>
  );
};
