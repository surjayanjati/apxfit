import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Modal } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Calendar } from 'react-native-calendars';
import { theme } from '../../theme/theme';
import { OnboardingHeader } from '../../Modules/Headers';
import { Button } from '../../Modules/Button/Button';
import { CalendarIcon } from '../../static/icon';
import { TextInputModule } from '../../Modules/TextInputModule';
import { OnboardingInfoSection } from './OnboardingInfoSection';
import { YearMonthPicker } from '../../Modules/YearMonthPicker/YearMonthPicker';

interface OnboardingDateScreenProps {
  onNext: (date: Date) => void;
  onBack: () => void;
  initialValue?: Date;
}

export const OnboardingDateScreen: React.FC<OnboardingDateScreenProps> = ({
  onNext,
  onBack,
  initialValue,
}) => {
  const insets = useSafeAreaInsets();
  const [date, setDate] = useState<Date>(initialValue || new Date());
  const [showCalendar, setShowCalendar] = useState(false);
  const [currentMonth, setCurrentMonth] = useState<Date>(date || new Date());
  const [tempSelectedDate, setTempSelectedDate] = useState<Date>(date || new Date());

  // Update currentMonth when date changes
  React.useEffect(() => {
    if (date) {
      setCurrentMonth(date);
    }
  }, [date]);

  // Initialize temp selected date when modal opens
  React.useEffect(() => {
    if (showCalendar) {
      setTempSelectedDate(date);
    }
  }, [showCalendar, date]);

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const formatDateInput = (date: Date): string => {
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
  };

  const formatDateForCalendar = (date: Date): string => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };


  const handleDateSelect = (day: any) => {
    const selectedDate = new Date(day.year, day.month - 1, day.day);
    if (selectedDate <= new Date()) {
      setTempSelectedDate(selectedDate);
    }
  };

  const handleConfirmDate = () => {
    setDate(tempSelectedDate);
    setShowCalendar(false);
  };

  const handleMonthChange = (month: any) => {
    setCurrentMonth(new Date(month.year, month.month - 1, 1));
  };

  const handleDatePickerChange = (date: Date) => {
    setCurrentMonth(date);
    // Also update the temporary selected date if it's valid
    if (date <= new Date()) {
      setTempSelectedDate(date);
    }
  };

  const handleNext = () => {
    onNext(date);
  };

  const maxDate = formatDateForCalendar(new Date());
  const markedDates = {
    [formatDateForCalendar(tempSelectedDate)]: {
      selected: true,
      selectedColor: theme.colors.black,
      selectedTextColor: theme.colors.white,
      marked: true,
      dotColor: theme.colors.white,
    },
  };

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.white }}>
      <OnboardingHeader currentStep={2} totalSteps={8} onBack={onBack} />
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
            <CalendarIcon size={32} color={theme.colors.white} />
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
            When were you born?
          </Text>
          <Text
            style={{
              fontSize: 16,
              fontWeight: '400',
              color: theme.colors.gray.dark,
              textAlign: 'center',
            }}>
            Help us calculate your optimal fitness plan
          </Text>
        </View>

        {/* Date Input Field */}
        <TextInputModule
          label="Date of Birth"
          value={formatDateInput(date)}
          placeholder="Select date of birth"
          onPress={() => setShowCalendar(true)}
          leftIcon={<CalendarIcon size={20} color={theme.colors.black} />}
          helperText="Tap to select date"
          containerStyle={{ marginBottom: theme.spacing.xl }}
        />

        {/* Info Section */}
        <OnboardingInfoSection stepKey="dateOfBirth" />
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
                Select Date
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
              type="past"
              visible={showCalendar}
            />

            {/* Calendar */}
            <View style={{ marginBottom: theme.spacing.lg }}>
              <Calendar
                key={`${currentMonth.getFullYear()}-${currentMonth.getMonth()}`}
                current={formatDateForCalendar(currentMonth)}
                maxDate={maxDate}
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
              onPress={handleConfirmDate}
              variant="primary"
            />
          </View>
        </View>
      </Modal>
    </View>
  );
};
