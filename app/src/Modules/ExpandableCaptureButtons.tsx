import React, { useState, useCallback } from 'react';
import { View, TouchableOpacity, Animated, Easing } from 'react-native';
import { theme } from '../theme/theme';
import { CameraIcon, MicIcon, TextIcon, AddIcon, CloseIcon } from '../static/icon';

interface ExpandableCaptureButtonsProps {
  onCamera?: () => void;
  onMic?: () => void;
  onText?: () => void;
  /** Use smaller FAB and arc for compact layouts (e.g. meal capture step) */
  compact?: boolean;
  /** Reduce space above FAB (smaller arc) while keeping FAB size; lowers footer height */
  tightArc?: boolean;
}

const RADIUS = 28;
const EXPAND_R = 76;
const EXPAND_R_TIGHT = 70;
const RADIUS_COMPACT = 22;
const EXPAND_R_COMPACT = 52;
// Half-circle arc: top 90°, left 150°, right 30°
// x = R * cos(θ), y = -R * sin(θ) so top is (0, -R), left (-R*√3/2, -R/2), right (R*√3/2, -R/2)
const COS_30 = Math.cos((30 * Math.PI) / 180);
const SIN_30 = Math.sin((30 * Math.PI) / 180);
const COS_150 = Math.cos((150 * Math.PI) / 180);
const SIN_150 = Math.sin((150 * Math.PI) / 180);

export const ExpandableCaptureButtons: React.FC<ExpandableCaptureButtonsProps> =
  React.memo(({ onCamera, onMic, onText, compact = false, tightArc = false }) => {
    const R = compact ? RADIUS_COMPACT : RADIUS;
    const E = compact
      ? EXPAND_R_COMPACT
      : tightArc
        ? EXPAND_R_TIGHT
        : EXPAND_R;
    const CAM_X = 0;
    const CAM_Y = -E;
    const MIC_X = E * COS_150;
    const MIC_Y = -E * SIN_150;
    const TEXT_X = E * COS_30;
    const TEXT_Y = -E * SIN_30;
    const [expanded, setExpanded] = useState(false);
    const expandAnim = React.useRef(new Animated.Value(0)).current;

    const toggle = useCallback(() => {
      const toValue = expanded ? 0 : 1;
      setExpanded(!expanded);
      Animated.timing(expandAnim, {
        toValue,
        duration: 260,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }).start();
    }, [expanded, expandAnim]);

    const mainScale = expandAnim.interpolate({
      inputRange: [0, 1],
      outputRange: [1, 0.92],
    });

    const camOpacity = expandAnim;
    const camX = expandAnim.interpolate({ inputRange: [0, 1], outputRange: [0, CAM_X] });
    const camY = expandAnim.interpolate({ inputRange: [0, 1], outputRange: [0, CAM_Y] });
    const micOpacity = expandAnim;
    const micX = expandAnim.interpolate({ inputRange: [0, 1], outputRange: [0, MIC_X] });
    const micY = expandAnim.interpolate({ inputRange: [0, 1], outputRange: [0, MIC_Y] });
    const textOpacity = expandAnim;
    const textX = expandAnim.interpolate({ inputRange: [0, 1], outputRange: [0, TEXT_X] });
    const textY = expandAnim.interpolate({ inputRange: [0, 1], outputRange: [0, TEXT_Y] });

    const fabStyle = {
      width: R * 2,
      height: R * 2,
      borderRadius: R,
      backgroundColor: theme.colors.black,
      alignItems: 'center' as const,
      justifyContent: 'center' as const,
      shadowColor: theme.colors.black,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.25,
      shadowRadius: 8,
      elevation: 6,
    };

    const containerW = E * 2 + R * 2;
    const containerH = tightArc ? R * 2 : E + R * 2;

    return (
      <View style={{ alignItems: 'center', justifyContent: 'flex-end', overflow: 'visible' as const }}>
        <View
          style={{
            position: 'relative' as const,
            width: containerW,
            height: containerH,
            alignItems: 'center',
            justifyContent: 'flex-end',
            overflow: 'visible' as const,
          }}>
          {/* Camera – top of half-circle */}
          <Animated.View
            style={{
              position: 'absolute',
              bottom: R,
              left: containerW / 2 - R,
              opacity: camOpacity,
              transform: [{ translateX: camX }, { translateY: camY }],
            }}>
            <TouchableOpacity
              onPress={() => {
                onCamera?.();
                if (expanded) toggle();
              }}
              activeOpacity={0.8}
              style={fabStyle}>
              <CameraIcon size={compact ? 20 : 24} color={theme.colors.white} />
            </TouchableOpacity>
          </Animated.View>

          {/* Mic – left of half-circle */}
          <Animated.View
            style={{
              position: 'absolute',
              bottom: R,
              left: containerW / 2 - R,
              opacity: micOpacity,
              transform: [{ translateX: micX }, { translateY: micY }],
            }}>
            <TouchableOpacity
              onPress={() => {
                onMic?.();
                if (expanded) toggle();
              }}
              activeOpacity={0.8}
              style={fabStyle}>
              <MicIcon size={compact ? 20 : 24} color={theme.colors.white} />
            </TouchableOpacity>
          </Animated.View>

          {/* Text – right of half-circle */}
          <Animated.View
            style={{
              position: 'absolute',
              bottom: R,
              left: containerW / 2 - R,
              opacity: textOpacity,
              transform: [{ translateX: textX }, { translateY: textY }],
            }}>
            <TouchableOpacity
              onPress={() => {
                onText?.();
                if (expanded) toggle();
              }}
              activeOpacity={0.8}
              style={fabStyle}>
              <TextIcon size={compact ? 20 : 24} color={theme.colors.white} />
            </TouchableOpacity>
          </Animated.View>

          {/* Main FAB – meal log / close */}
          <Animated.View style={{ transform: [{ scale: mainScale }] }}>
            <TouchableOpacity onPress={toggle} activeOpacity={0.85} style={fabStyle}>
              {expanded ? (
                <CloseIcon size={compact ? 24 : 30} color={theme.colors.white} />
              ) : (
                <AddIcon size={compact ? 24 : 30} color={theme.colors.white} />
              )}
            </TouchableOpacity>
          </Animated.View>
        </View>
      </View>
    );
  });

ExpandableCaptureButtons.displayName = 'ExpandableCaptureButtons';
