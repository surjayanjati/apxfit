import React from 'react';
import { View } from 'react-native';
import { theme } from '../../theme/theme';
import { ImportantInfo } from '../../Modules/ImportantInfo';
import { ValueCard } from './ValueCard';
import { Slider } from '../../Modules/Slider';

interface SliderInputProps {
  label: string;
  value: number;
  minValue: number;
  maxValue: number;
  recommendedValue: number;
  unit: string;
  onValueChange: (value: number) => void;
  warning?: string | null;
  icon?: React.ReactNode;
  showInfo?: boolean;
  onInfoPress?: () => void;
}

export const SliderInput: React.FC<SliderInputProps> = React.memo(({
  label,
  value,
  minValue,
  maxValue,
  recommendedValue,
  unit,
  onValueChange,
  warning,
  icon,
  showInfo = false,
  onInfoPress,
}) => {
  return (
    <View style={{ marginBottom: theme.spacing.xl }}>
      {/* Value Display Card */}
      <ValueCard
        label={label}
        labelIcon={icon}
        value={value}
        unit={unit}
        showRecommended={recommendedValue === value}
        showInfo={showInfo}
        onInfoPress={onInfoPress}
      />
      
      {warning && <ImportantInfo message={warning} />}
      
      {/* Slider */}
      <Slider
        value={value}
        minValue={minValue}
        maxValue={maxValue}
        unit={unit}
        recommendedValue={recommendedValue}
        onValueChange={onValueChange}
        decimalPlaces={unit === 'L' ? 1 : 0}
      />
    </View>
  );
});

SliderInput.displayName = 'SliderInput';
