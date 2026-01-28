import React, { useState, useMemo } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Modal } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Calendar } from 'react-native-calendars';
import { theme } from '../../theme/theme';
import { OnboardingHeader } from '../../Modules/Headers';
import { Button } from '../../Modules/Button/Button';
import { WeightIcon, CalendarIcon } from '../../static/icon';
import { TextInputModule } from '../../Modules/TextInputModule';
import { PickerInput } from '../../Modules/PickerInput';
import { ImportantInfo } from '../../Modules/ImportantInfo';
import { OnboardingInfoSection } from './OnboardingInfoSection';
import { YearMonthPicker } from '../../Modules/YearMonthPicker/YearMonthPicker';
import { ValuePickerBottomSheet } from '../../Modules/ValuePickerBottomSheet';
import { bodyMetrics } from '../../utils/fitnessCalculator';

type WeightUnit = 'kg' | 'lb';

interface OnboardingTargetsScreenProps {
  onNext: (targetWeight?: number, targetDate?: Date) => void;
  onBack: () => void;
  initialTargetWeight?: number;
  initialTargetDate?: Date;
  weightUnit: WeightUnit; // From onboarding
  currentWeight?: number; // Current weight in kg
  height?: number; // Height in cm — used for target weight recommendation
  goals?: string[]; // Selected goals
  currentStep: number;
  totalSteps: number;
  isRequired?: boolean;
}

export const OnboardingTargetsScreen: React.FC<OnboardingTargetsScreenProps> = ({
  onNext,
  onBack,
  initialTargetWeight,
  initialTargetDate,
  weightUnit,
  currentWeight,
  height,
  goals = [],
  currentStep,
  totalSteps,
  isRequired = false,
}) => {
  const insets = useSafeAreaInsets();

  const isMaintainFitness = goals.includes('maintain_fitness');

  // If maintain_fitness is selected, use current weight as target
  // Otherwise, use initial target weight or 0 (empty)
  const getInitialWeight = () => {
    if (isMaintainFitness && currentWeight) {
      // Convert current weight to the selected unit
      if (weightUnit === 'kg') {
        return Math.round(currentWeight);
      } else {
        // Convert kg to lb: 1 kg = 2.20462 lb
        return Math.round(currentWeight * 2.20462);
      }
    }
    
    if (initialTargetWeight) {
      if (weightUnit === 'kg') {
        return Math.round(initialTargetWeight);
      } else {
        return Math.round(initialTargetWeight * 2.20462);
      }
    }
    
    return 0; // Empty - no initial value
  };
  
  const [targetWeightValue, setTargetWeightValue] = useState<number>(getInitialWeight());
  const [targetDate, setTargetDate] = useState<Date>(
    initialTargetDate || new Date(Date.now() + 90 * 24 * 60 * 60 * 1000) // 90 days from now
  );
  const [showCalendar, setShowCalendar] = useState(false);
  const [showWeightPicker, setShowWeightPicker] = useState(false);
  const [currentMonth, setCurrentMonth] = useState<Date>(
    initialTargetDate || new Date(Date.now() + 90 * 24 * 60 * 60 * 1000)
  );
  const [tempSelectedTargetDate, setTempSelectedTargetDate] = useState<Date>(
    initialTargetDate || new Date(Date.now() + 90 * 24 * 60 * 60 * 1000)
  );

  const targetWeightKg = useMemo(() => {
    if (targetWeightValue <= 0) return undefined;
    return weightUnit === 'kg' ? targetWeightValue : targetWeightValue * 0.453592;
  }, [targetWeightValue, weightUnit]);

  const targetWeightEvaluation = useMemo(() => {
    if (!height || !targetWeightKg || targetWeightKg <= 0) return null;
    return bodyMetrics.evaluateTargetWeight(height, targetWeightKg);
  }, [height, targetWeightKg]);

  // Update currentMonth when targetDate changes
  React.useEffect(() => {
    if (targetDate) {
      setCurrentMonth(targetDate);
    }
  }, [targetDate]);

  // Initialize temp selected target date when modal opens
  React.useEffect(() => {
    if (showCalendar) {
      setTempSelectedTargetDate(targetDate);
    }
  }, [showCalendar, targetDate]);

  const formatDate = (date: Date): string => {
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const formatDateForCalendar = (date: Date): string => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };


  const handleDateSelect = (day: any) => {
    const selectedDate = new Date(day.year, day.month - 1, day.day);
    if (selectedDate >= new Date()) {
      setTempSelectedTargetDate(selectedDate);
    }
  };

  const handleConfirmTargetDate = () => {
    setTargetDate(tempSelectedTargetDate);
    setShowCalendar(false);
  };

  const handleMonthChange = (month: any) => {
    setCurrentMonth(new Date(month.year, month.month - 1, 1));
  };

  const handleDatePickerChange = (date: Date) => {
    setCurrentMonth(date);
    // Also update the temporary target date if it's valid
    if (date >= new Date()) {
      setTempSelectedTargetDate(date);
    }
  };

  const handleNext = () => {
    // Convert target weight to kg for storage
    let targetWeightInKg: number | undefined;
    if (targetWeightValue > 0) {
      if (weightUnit === 'kg') {
        targetWeightInKg = targetWeightValue;
      } else {
        // Convert lb to kg: 1 lb = 0.453592 kg
        targetWeightInKg = targetWeightValue * 0.453592;
      }
    }
    // If maintain_fitness, don't pass target date
    onNext(targetWeightInKg, isMaintainFitness ? undefined : targetDate);
  };

  const handleSkip = () => {
    onNext(undefined, undefined);
  };

  const getWeightValues = (): number[] => {
    if (weightUnit === 'kg') {
      return Array.from({ length: 281 }, (_, i) => i + 20); // 20-300 kg
    } else {
      return Array.from({ length: 611 }, (_, i) => i + 50); // 50-660 lb
    }
  };

  const formatWeightDisplay = (): string => {
    if (targetWeightValue === 0) return '';
    return String(targetWeightValue);
  };

  const minDate = formatDateForCalendar(new Date());
  const markedDates = {
    [formatDateForCalendar(tempSelectedTargetDate)]: {
      selected: true,
      selectedColor: theme.colors.black,
      selectedTextColor: theme.colors.white,
      marked: true,
      dotColor: theme.colors.white,
    },
  };

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.white }}>
      <OnboardingHeader currentStep={currentStep} totalSteps={totalSteps} onBack={onBack} />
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
            Set Your Targets
          </Text>
          <Text
            style={{
              fontSize: 16,
              fontWeight: '400',
              color: theme.colors.gray.dark,
              textAlign: 'center',
            }}>
            Help us track your progress
          </Text>
        </View>

        {/* Target Weight */}
        <View style={{ marginBottom: theme.spacing.xl }}>
          {isMaintainFitness && (
            <ImportantInfo message="Target weight matches your current weight. It can't be changed when maintaining fitness." />
          )}

          <View style={{ flexDirection: 'row', alignItems: 'baseline', marginBottom: theme.spacing.sm }}>
            <Text
              style={{
                fontSize: 16,
                fontWeight: '600',
                color: theme.colors.black,
              }}>
              Target Weight ({weightUnit === 'kg' ? 'kg' : 'lb'})
            </Text>
            {!isMaintainFitness && (
              <Text
                style={{
                  fontSize: 12,
                  fontWeight: '400',
                  color: theme.colors.gray.dark,
                  marginLeft: theme.spacing.xs,
                }}>
                Optional
              </Text>
            )}
          </View>
          <PickerInput
            label=""
            value={
              targetWeightValue > 0
                ? `${formatWeightDisplay()} ${weightUnit === 'kg' ? 'kg' : 'lb'}`
                : isMaintainFitness && currentWeight
                ? `${weightUnit === 'kg' ? Math.round(currentWeight) : Math.round(currentWeight * 2.20462)} ${weightUnit === 'kg' ? 'kg' : 'lb'}`
                : ''
            }
            placeholder={isMaintainFitness ? 'Your current weight' : 'Select target weight'}
            onPress={!isMaintainFitness ? () => setShowWeightPicker(true) : undefined}
            showUnderline={true}
            disabled={isMaintainFitness}
          />

          {targetWeightEvaluation && !targetWeightEvaluation.isRecommended && (
            <View
              style={{
                backgroundColor: theme.colors.gray.light,
                borderRadius: theme.borderRadius.md,
                padding: theme.spacing.md,
                marginTop: theme.spacing.md,
                borderLeftWidth: 3,
                borderLeftColor: theme.colors.gray.dark,
              }}>
              <View style={{ flexDirection: 'row', alignItems: 'flex-start' }}>
                <Text
                  style={{
                    fontSize: 14,
                    fontWeight: '700',
                    color: theme.colors.black,
                    marginRight: theme.spacing.xs,
                  }}>
                  ⚠️
                </Text>
                <Text
                  style={{
                    fontSize: 14,
                    fontWeight: '600',
                    color: theme.colors.black,
                    flex: 1,
                    lineHeight: 20,
                  }}>
                  {targetWeightEvaluation.message}
                </Text>
              </View>
            </View>
          )}
        </View>

        {/* Target Date */}
        {!isMaintainFitness && (
          <TextInputModule
            label="Target Date"
            value={formatDate(targetDate)}
            placeholder="Select target date"
            onPress={() => setShowCalendar(true)}
            leftIcon={<CalendarIcon size={20} color={theme.colors.black} />}
            containerStyle={{ marginBottom: theme.spacing.xl }}
          />
        )}

        {/* Info Section */}
        <OnboardingInfoSection
          title="What is target weight and why we need it"
          content="Target weight is the weight you're aiming to reach or maintain. We use it to customize your calorie and workout plans, track your progress, and keep your goals realistic and achievable."
        />
      </ScrollView>

      {/* Button */}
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
          buttonName={isRequired ? 'Next' : (targetWeightValue > 0 ? 'Next' : 'Skip')}
          onPress={isRequired ? handleNext : (targetWeightValue > 0 ? handleNext : handleSkip)}
          variant="primary"
          disabled={isRequired && targetWeightValue === 0}
        />
      </View>

      {/* Calendar Modal */}
      <Modal
        visible={showCalendar}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setShowCalendar(false)}>
        <View
          style={{
            flex: 1,
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            justifyContent: 'flex-end',
          }}>
          <View
            style={{
              backgroundColor: theme.colors.white,
              borderTopLeftRadius: theme.borderRadius.xl,
              borderTopRightRadius: theme.borderRadius.xl,
              padding: theme.spacing.lg,
              paddingBottom: insets.bottom + theme.spacing.lg,
              maxHeight: '90%',
            }}>
            {/* Bottom Sheet Handle */}
            <View
              style={{
                width: 40,
                height: 4,
                backgroundColor: theme.colors.gray.medium,
                borderRadius: 2,
                alignSelf: 'center',
                marginTop: -theme.spacing.sm,
                marginBottom: theme.spacing.md,
              }}
            />
            
            {/* Calendar Header */}
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: theme.spacing.lg,
              }}>
              <Text
                style={{
                  fontSize: 20,
                  fontWeight: '800',
                  color: theme.colors.black,
                }}>
                Select Target Date
              </Text>
              <TouchableOpacity
                onPress={() => setShowCalendar(false)}
                style={{
                  width: 24,
                  height: 24,
                  borderRadius: 12,
                  backgroundColor: theme.colors.gray.light,
                  justifyContent: 'center',
                  alignItems: 'center',
                }}>
                <Text style={{ fontSize: 18, fontWeight: '700', color: theme.colors.black }}>
                  ✕
                </Text>
              </TouchableOpacity>
            </View>


            {/* Year and Month Picker */}
            <YearMonthPicker
              selectedDate={currentMonth}
              onDateChange={handleDatePickerChange}
              type="future"
              visible={showCalendar}
            />

            {/* Calendar */}
            <View style={{ marginBottom: theme.spacing.lg }}>
              <Calendar
                key={`${currentMonth.getFullYear()}-${currentMonth.getMonth()}`}
                current={formatDateForCalendar(currentMonth)}
                minDate={minDate}
                markedDates={markedDates}
                onDayPress={handleDateSelect}
                onMonthChange={handleMonthChange}
                hideArrows={false}
                enableSwipeMonths={true}
                theme={{
                  backgroundColor: theme.colors.white,
                  calendarBackground: theme.colors.white,
                  textSectionTitleColor: theme.colors.gray.dark,
                  selectedDayBackgroundColor: theme.colors.black,
                  selectedDayTextColor: theme.colors.white,
                  todayTextColor: theme.colors.gray.dark,
                  dayTextColor: theme.colors.gray.dark,
                  textDisabledColor: theme.colors.gray.medium,
                  dotColor: theme.colors.black,
                  selectedDotColor: theme.colors.white,
                  arrowColor: theme.colors.gray.dark,
                  monthTextColor: theme.colors.gray.dark,
                  textDayFontWeight: '500',
                  textMonthFontWeight: '600',
                  textDayHeaderFontWeight: '500',
                  textDayFontSize: 16,
                  textMonthFontSize: 18,
                  textDayHeaderFontSize: 14,
                }}
                style={{
                  borderRadius: theme.borderRadius.md,
                }}
              />
            </View>

            {/* Proceed Button */}
            <Button
              buttonName="Proceed"
              onPress={handleConfirmTargetDate}
              variant="primary"
            />
          </View>
        </View>
      </Modal>

      <ValuePickerBottomSheet
        visible={showWeightPicker}
        onClose={() => setShowWeightPicker(false)}
        title={`Select Target Weight (${weightUnit === 'kg' ? 'kg' : 'lb'})`}
        data={getWeightValues()}
        selectedValue={targetWeightValue}
        onSelect={setTargetWeightValue}
        unit={weightUnit === 'kg' ? 'kg' : 'lb'}
        initialScrollIndex={Math.max(
          0,
          Math.min(getWeightValues().indexOf(targetWeightValue), getWeightValues().length - 1)
        )}
      />
    </View>
  );
};
