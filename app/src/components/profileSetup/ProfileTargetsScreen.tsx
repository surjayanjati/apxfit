import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Modal, TextInput } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Calendar } from 'react-native-calendars';
import { theme } from '../../theme/theme';
import { OnboardingHeader } from '../../Modules/Headers';
import { Button } from '../../Modules/Button/Button';
import { WeightIcon, CalendarIcon, InfoIcon } from '../../static/icon';

interface ProfileTargetsScreenProps {
  onNext: (targetWeight?: number, targetDate?: Date) => void;
  onBack: () => void;
  initialTargetWeight?: number;
  initialTargetDate?: Date;
}

export const ProfileTargetsScreen: React.FC<ProfileTargetsScreenProps> = ({
  onNext,
  onBack,
  initialTargetWeight,
  initialTargetDate,
}) => {
  const insets = useSafeAreaInsets();
  const [targetWeight, setTargetWeight] = useState<string>(
    initialTargetWeight ? String(initialTargetWeight) : ''
  );
  const [targetDate, setTargetDate] = useState<Date>(
    initialTargetDate || new Date(Date.now() + 90 * 24 * 60 * 60 * 1000) // 90 days from now
  );
  const [showCalendar, setShowCalendar] = useState(false);
  const [currentMonth, setCurrentMonth] = useState<Date>(
    initialTargetDate || new Date(Date.now() + 90 * 24 * 60 * 60 * 1000)
  );

  // Update currentMonth when targetDate changes
  React.useEffect(() => {
    if (targetDate) {
      setCurrentMonth(targetDate);
    }
  }, [targetDate]);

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
      setTargetDate(selectedDate);
      setShowCalendar(false);
    }
  };

  const handleMonthChange = (month: any) => {
    setCurrentMonth(new Date(month.year, month.month - 1, 1));
  };

  const handleDatePickerChange = (date: Date) => {
    setCurrentMonth(date);
    // Also update the target date if it's valid
    if (date >= new Date()) {
      setTargetDate(date);
    }
  };

  const handleNext = () => {
    onNext(targetWeight ? parseFloat(targetWeight) : undefined, targetDate);
  };

  const minDate = formatDateForCalendar(new Date());
  const markedDates = {
    [formatDateForCalendar(targetDate)]: {
      selected: true,
      selectedColor: theme.colors.black,
      selectedTextColor: theme.colors.white,
    },
  };

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.white }}>
      <OnboardingHeader currentStep={2} totalSteps={3} onBack={onBack} />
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
              width: 80,
              height: 80,
              borderRadius: 40,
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
            <WeightIcon size={40} color={theme.colors.white} />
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

        {/* Target Weight (Optional) */}
        <View style={{ marginBottom: theme.spacing.xl }}>
          <Text
            style={{
              fontSize: 16,
              fontWeight: '600',
              color: theme.colors.black,
              marginBottom: theme.spacing.sm,
            }}>
            Target Weight (Optional)
          </Text>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              backgroundColor: theme.colors.gray.light,
              borderRadius: theme.borderRadius.md,
              borderWidth: 1,
              borderColor: theme.colors.gray.medium,
            }}>
            <View style={{ paddingLeft: theme.spacing.md }}>
              <WeightIcon size={20} color={theme.colors.gray.dark} />
            </View>
            <TextInput
              value={targetWeight}
              onChangeText={setTargetWeight}
              placeholder="Enter target weight in kg"
              placeholderTextColor={theme.colors.gray.medium}
              keyboardType="decimal-pad"
              style={{
                flex: 1,
                paddingVertical: theme.spacing.md + 4,
                paddingHorizontal: theme.spacing.md,
                fontSize: 16,
                fontWeight: '500',
                color: theme.colors.black,
              }}
            />
          </View>
        </View>

        {/* Target Date */}
        <View style={{ marginBottom: theme.spacing.xl }}>
          <Text
            style={{
              fontSize: 16,
              fontWeight: '600',
              color: theme.colors.black,
              marginBottom: theme.spacing.sm,
            }}>
            Target Date
          </Text>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              backgroundColor: theme.colors.gray.light,
              borderRadius: theme.borderRadius.md,
              borderWidth: 2,
              borderColor: theme.colors.black,
              shadowColor: theme.colors.black,
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.1,
              shadowRadius: 4,
              elevation: 4,
            }}>
            <View style={{ paddingLeft: theme.spacing.md }}>
              <CalendarIcon size={20} color={theme.colors.black} />
            </View>
            <TextInput
              value={formatDate(targetDate)}
              editable={false}
              style={{
                flex: 1,
                paddingVertical: theme.spacing.md + 4,
                paddingHorizontal: theme.spacing.md,
                fontSize: 16,
                fontWeight: '600',
                color: theme.colors.black,
              }}
            />
            <TouchableOpacity
              onPress={() => setShowCalendar(true)}
              style={{
                padding: theme.spacing.md,
                marginRight: theme.spacing.xs,
              }}
              activeOpacity={0.7}>
              <CalendarIcon size={24} color={theme.colors.black} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Info Card */}
        <View
          style={{
            marginTop: theme.spacing.xl,
            marginBottom: theme.spacing.md,
          }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: theme.spacing.xs }}>
            <InfoIcon size={16} color={theme.colors.gray.dark} />
            <Text
              style={{
                fontSize: 14,
                fontWeight: '600',
                color: theme.colors.gray.dark,
                marginLeft: theme.spacing.xs,
              }}>
              Why we need your targets
            </Text>
          </View>
          <Text
            style={{
              fontSize: 13,
              fontWeight: '400',
              color: theme.colors.gray.dark,
              lineHeight: 18,
              paddingLeft: theme.spacing.md + 4,
            }}>
            Setting targets helps us create a realistic timeline and adjust your plan as you progress toward your goals.
          </Text>
        </View>
      </ScrollView>

      {/* Next Button */}
      <View
        style={{
          paddingHorizontal: theme.spacing.lg + 8,
          paddingBottom: insets.bottom + theme.spacing.lg,
          paddingTop: theme.spacing.md,
          backgroundColor: theme.colors.white,
          borderTopWidth: 1,
          borderTopColor: theme.colors.gray.light,
        }}>
        <Button buttonName="Next" onPress={handleNext} variant="primary" />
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
              maxHeight: '80%',
            }}>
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
                  width: 32,
                  height: 32,
                  borderRadius: 16,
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
                textSectionTitleColor: theme.colors.black,
                selectedDayBackgroundColor: theme.colors.black,
                selectedDayTextColor: theme.colors.white,
                todayTextColor: theme.colors.black,
                dayTextColor: theme.colors.black,
                textDisabledColor: theme.colors.gray.medium,
                dotColor: theme.colors.black,
                selectedDotColor: theme.colors.white,
                arrowColor: theme.colors.black,
                monthTextColor: theme.colors.black,
                textDayFontWeight: '600',
                textMonthFontWeight: '800',
                textDayHeaderFontWeight: '700',
                textDayFontSize: 16,
                textMonthFontSize: 18,
                textDayHeaderFontSize: 14,
              }}
              style={{
                borderRadius: theme.borderRadius.md,
              }}
            />
          </View>
        </View>
      </Modal>
    </View>
  );
};
