import React, { useState, useMemo } from 'react';
import { View, Text, ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { theme } from '../../theme/theme';
import { OnboardingHeader } from '../../Modules/Headers';
import { Button } from '../../Modules/Button/Button';
import { WeightIcon } from '../../static/icon';
import { OnboardingInfoSection } from './OnboardingInfoSection';
import { TabSwitch } from '../../Modules/TabSwitch';
import { ValuePickerBottomSheet } from '../../Modules/ValuePickerBottomSheet';
import { PickerInput } from '../../Modules/PickerInput';

type WeightUnit = 'kg' | 'lb';

interface OnboardingWeightScreenProps {
  onNext: (weight: number, unit: WeightUnit) => void;
  onBack: () => void;
  initialWeight?: number;
  initialUnit?: WeightUnit;
}

export const OnboardingWeightScreen: React.FC<OnboardingWeightScreenProps> = ({
  onNext,
  onBack,
  initialWeight,
  initialUnit = 'kg',
}) => {
  const insets = useSafeAreaInsets();
  const [unit, setUnit] = useState<WeightUnit>(initialUnit);
  
  // initialWeight is always in kg, so we need to convert based on the unit
  const getInitialValues = () => {
    if (!initialWeight) return { kg: 70, grams: 0, lb: 154 };
    
    if (initialUnit === 'kg') {
      const kg = Math.floor(initialWeight);
      const grams = Math.round((initialWeight % 1) * 1000);
      return { kg, grams, lb: 154 };
    } else {
      // Convert kg to lb: 1 kg = 2.20462 lb
      const lb = Math.round(initialWeight * 2.20462);
      return { kg: 70, grams: 0, lb };
    }
  };
  
  const initialValues = getInitialValues();
  const [kgValue, setKgValue] = useState(initialValues.kg);
  const [gramValue, setGramValue] = useState(initialValues.grams);
  const [lbValue, setLbValue] = useState(initialValues.lb);
  const [showPicker, setShowPicker] = useState(false);
  const [pickerType, setPickerType] = useState<'kg' | 'grams' | 'lb'>('kg');

  const handleNext = () => {
    if (unit === 'kg') {
      const totalKg = kgValue + gramValue / 1000;
      if (totalKg > 0 && totalKg <= 300) {
        onNext(totalKg, 'kg');
      }
    } else {
      if (lbValue > 0 && lbValue <= 660) {
        onNext(lbValue, 'lb');
      }
    }
  };

  const isValid = () => {
    if (unit === 'kg') {
      const totalKg = kgValue + gramValue / 1000;
      return totalKg > 0 && totalKg <= 300;
    } else {
      return lbValue > 0 && lbValue <= 660;
    }
  };

  const pickerConfig = useMemo(() => {
    if (pickerType === 'kg') {
      return {
        data: Array.from({ length: 281 }, (_, i) => i + 20),
        selectedValue: kgValue,
        onSelect: setKgValue,
        title: 'Kilograms',
        unit: 'kg',
      };
    }
    if (pickerType === 'grams') {
      return {
        data: Array.from({ length: 1000 }, (_, i) => i),
        selectedValue: gramValue,
        onSelect: setGramValue,
        title: 'Grams',
        unit: 'g',
      };
    }
    return {
      data: Array.from({ length: 611 }, (_, i) => i + 50),
      selectedValue: lbValue,
      onSelect: setLbValue,
      title: 'Pounds',
      unit: 'lb',
    };
  }, [pickerType, kgValue, gramValue, lbValue]);

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.white }}>
      <OnboardingHeader currentStep={5} totalSteps={8} onBack={onBack} />
      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
          paddingHorizontal: theme.spacing.lg + 8,
          paddingTop: theme.spacing.xl,
          paddingBottom: insets.bottom + theme.spacing.xl,
        }}
        showsVerticalScrollIndicator={false}>
        {/* Title */}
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
            <WeightIcon size={32} color={theme.colors.white} />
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
          What's your weight?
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
            { value: 'kg', label: 'kg' },
            { value: 'lb', label: 'lb' },
          ]}
          selectedValue={unit}
          onValueChange={(value) => {
            if (value !== unit) {
              setKgValue(70);
              setGramValue(0);
              setLbValue(154);
            }
            setUnit(value);
          }}
          containerStyle={{
            marginBottom: theme.spacing.xl,
          }}
        />

        {/* Weight Input Based on Unit */}
        {unit === 'kg' ? (
          <View style={{ marginBottom: theme.spacing.xl }}>
            <PickerInput
              label="Kilograms"
              value={kgValue ? `${kgValue} kg` : ''}
              placeholder="Select kilograms"
              onPress={() => {
                setPickerType('kg');
                setShowPicker(true);
              }}
              showUnderline={true}
            />
            {kgValue > 0 && (
              <PickerInput
                label="Grams (optional)"
                value={gramValue > 0 ? `${gramValue} g` : ''}
                placeholder="0 g (optional)"
                onPress={() => {
                  setPickerType('grams');
                  setShowPicker(true);
                }}
                showUnderline={false}
              />
            )}
          </View>
        ) : (
          <View style={{ marginBottom: theme.spacing.xl }}>
            <PickerInput
              label="Weight (lb)"
              value={lbValue ? `${lbValue} lb` : ''}
              placeholder="Select weight"
              onPress={() => {
                setPickerType('lb');
                setShowPicker(true);
              }}
              showUnderline={false}
            />
          </View>
        )}

        {/* Info Section */}
        <OnboardingInfoSection stepKey="weight" />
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
