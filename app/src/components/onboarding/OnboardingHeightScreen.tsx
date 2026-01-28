import React, { useState, useMemo } from 'react';
import { View, Text, ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { theme } from '../../theme/theme';
import { OnboardingHeader } from '../../Modules/Headers';
import { Button } from '../../Modules/Button/Button';
import { RulerIcon } from '../../static/icon';
import { OnboardingInfoSection } from './OnboardingInfoSection';
import { TabSwitch } from '../../Modules/TabSwitch';
import { ValuePickerBottomSheet } from '../../Modules/ValuePickerBottomSheet';
import { PickerInput } from '../../Modules/PickerInput';

type HeightUnit = 'cm' | 'ft';

interface OnboardingHeightScreenProps {
  onNext: (height: number, unit: HeightUnit) => void;
  onBack: () => void;
  initialHeight?: number;
  initialUnit?: HeightUnit;
}

export const OnboardingHeightScreen: React.FC<OnboardingHeightScreenProps> = ({
  onNext,
  onBack,
  initialHeight,
  initialUnit = 'cm',
}) => {
  const insets = useSafeAreaInsets();
  const [unit, setUnit] = useState<HeightUnit>(initialUnit);
  
  // initialHeight is always in cm, so we need to convert based on the unit
  const getInitialValues = () => {
    if (!initialHeight) return { cm: 170, feet: 5, inches: 7 };
    
    if (initialUnit === 'cm') {
      return { cm: Math.round(initialHeight), feet: 5, inches: 7 };
    } else {
      // Convert cm to inches: 1 cm = 0.393701 inches
      const totalInches = initialHeight * 0.393701;
      const feet = Math.floor(totalInches / 12);
      const inches = Math.round(totalInches % 12);
      return { cm: 170, feet, inches };
    }
  };
  
  const initialValues = getInitialValues();
  const [cmValue, setCmValue] = useState(initialValues.cm);
  const [feetValue, setFeetValue] = useState(initialValues.feet);
  const [inchesValue, setInchesValue] = useState(initialValues.inches);
  const [showPicker, setShowPicker] = useState(false);
  const [pickerType, setPickerType] = useState<'cm' | 'feet' | 'inches'>('cm');

  const handleNext = () => {
    if (unit === 'cm') {
      if (cmValue > 0 && cmValue <= 300) {
        onNext(cmValue, 'cm');
      }
    } else {
      if (feetValue > 0 && feetValue <= 10 && inchesValue >= 0 && inchesValue < 12) {
        const totalInches = feetValue * 12 + inchesValue;
        onNext(totalInches, 'ft');
      }
    }
  };

  const isValid = () => {
    if (unit === 'cm') {
      return cmValue > 0 && cmValue <= 300;
    } else {
      return feetValue > 0 && feetValue <= 10 && inchesValue >= 0 && inchesValue < 12;
    }
  };

  const pickerConfig = useMemo(() => {
    if (pickerType === 'cm') {
      return {
        data: Array.from({ length: 251 }, (_, i) => i + 50),
        selectedValue: cmValue,
        onSelect: setCmValue,
        title: 'Height (cm)',
        unit: 'cm',
      };
    }
    if (pickerType === 'feet') {
      return {
        data: Array.from({ length: 10 }, (_, i) => i + 1),
        selectedValue: feetValue,
        onSelect: setFeetValue,
        title: 'Feet',
        unit: 'ft',
      };
    }
    return {
      data: Array.from({ length: 12 }, (_, i) => i),
      selectedValue: inchesValue ?? 0,
      onSelect: (v: number) => setInchesValue(v),
      title: 'Inches',
      unit: 'in',
    };
  }, [pickerType, cmValue, feetValue, inchesValue]);

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.white }}>
      <OnboardingHeader currentStep={4} totalSteps={8} onBack={onBack} />
      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
          paddingHorizontal: theme.spacing.lg + 8,
          paddingTop: theme.spacing.xl,
          paddingBottom: insets.bottom + theme.spacing.xl,
        }}
        showsVerticalScrollIndicator={false}>
        {/* Icon Header */}
        <View
          style={{
            alignItems: 'center',
            marginBottom: theme.spacing.xl,
          }}>
          <View
            style={{
              width: 64,
              height: 64,
              borderRadius: 32,
              backgroundColor: theme.colors.black,
              justifyContent: 'center',
              alignItems: 'center',
              marginBottom: theme.spacing.lg,
              shadowColor: theme.colors.black,
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: 0.2,
              shadowRadius: 8,
              elevation: 8,
            }}>
            <RulerIcon size={32} color={theme.colors.white} />
          </View>
          <Text
            style={{
              fontSize: 32,
              fontWeight: '800',
              color: theme.colors.black,
              marginBottom: theme.spacing.sm,
              letterSpacing: -1,
              textAlign: 'center',
            }}>
          What's your height?
          </Text>
          <Text
            style={{
              fontSize: 16,
              fontWeight: '400',
              color: theme.colors.gray.dark,
              textAlign: 'center',
            }}>
            Essential for calculating your BMR
          </Text>
        </View>

        {/* Unit Switcher */}
        <TabSwitch
          options={[
            { value: 'cm', label: 'cm' },
            { value: 'ft', label: 'ft & in' },
          ]}
          selectedValue={unit}
          onValueChange={(value) => {
            if (value !== unit) {
              setCmValue(170);
              setFeetValue(5);
              setInchesValue(7);
            }
            setUnit(value);
          }}
          containerStyle={{
            marginBottom: theme.spacing.xl,
          }}
        />

        {/* Height Input Based on Unit */}
        {unit === 'cm' ? (
          <View style={{ marginBottom: theme.spacing.xl }}>
            <PickerInput
              label="Height (cm)"
              value={cmValue ? `${cmValue} cm` : ''}
              placeholder="Select height"
              onPress={() => {
                setPickerType('cm');
                setShowPicker(true);
              }}
              showUnderline={false}
            />
          </View>
        ) : (
          <View style={{ marginBottom: theme.spacing.xl }}>
            <PickerInput
              label="Feet"
              value={feetValue ? `${feetValue} ft` : ''}
              placeholder="Select feet"
              onPress={() => {
                setPickerType('feet');
                setShowPicker(true);
              }}
              showUnderline={true}
            />
            <PickerInput
              label="Inches"
              value={inchesValue !== undefined ? `${inchesValue} in` : ''}
              placeholder="Select inches"
              onPress={() => {
                setPickerType('inches');
                setShowPicker(true);
              }}
              showUnderline={false}
            />
          </View>
        )}

        {/* Info Section */}
        <OnboardingInfoSection stepKey="height" />
      </ScrollView>

      {/* Next Button - Fixed at Bottom */}
      <View
        style={{
          paddingHorizontal: theme.spacing.lg + 8,
          paddingBottom: insets.bottom + theme.spacing.lg,
          paddingTop: theme.spacing.md,
          backgroundColor: theme.colors.white,
          borderTopWidth: 1,
          borderTopColor: theme.colors.gray.light,
        }}>
        <Button
          buttonName="Next"
          onPress={handleNext}
          variant="primary"
          disabled={!isValid()}
        />
      </View>

      <ValuePickerBottomSheet
        visible={showPicker}
        onClose={() => setShowPicker(false)}
        title={pickerConfig.title}
        data={pickerConfig.data}
        selectedValue={pickerConfig.selectedValue}
        onSelect={pickerConfig.onSelect}
        unit={pickerConfig.unit}
      />
    </View>
  );
};
