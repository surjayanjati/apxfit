import React, { useRef, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { theme } from '../../theme/theme';

interface YearMonthPickerProps {
  selectedDate: Date;
  onDateChange: (date: Date) => void;
  minYear?: number;
  maxYear?: number;
  type: 'past' | 'future'; // 'past' for date of birth, 'future' for target dates
  visible?: boolean; // Whether the picker is visible (for scrolling on open)
}

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

const ITEM_HEIGHT = 40; // Height of each item in pixels

export const YearMonthPicker: React.FC<YearMonthPickerProps> = ({
  selectedDate,
  onDateChange,
  minYear,
  maxYear,
  type,
  visible = true,
}) => {
  const yearScrollRef = useRef<ScrollView>(null);
  const monthScrollRef = useRef<ScrollView>(null);

  // Generate years array
  const currentYear = new Date().getFullYear();
  const years = React.useMemo(() => {
    if (type === 'past') {
      const startYear = minYear || currentYear - 100;
      const endYear = maxYear || currentYear;
      return Array.from({ length: endYear - startYear + 1 }, (_, i) => endYear - i);
    } else {
      const startYear = minYear || currentYear;
      const endYear = maxYear || currentYear + 10;
      return Array.from({ length: endYear - startYear + 1 }, (_, i) => startYear + i);
    }
  }, [type, minYear, maxYear, currentYear]);

  const selectedYear = selectedDate.getFullYear();
  const selectedMonth = selectedDate.getMonth();

  // Scroll to selected year and month when component mounts, selectedDate changes, or becomes visible
  useEffect(() => {
    if (!visible) return;
    
    const yearIndex = years.findIndex((y) => y === selectedYear);
    if (yearIndex !== -1 && yearScrollRef.current) {
      setTimeout(() => {
        // Center the selected item in the visible area (4 items visible)
        const visibleHeight = ITEM_HEIGHT * 4;
        const scrollOffset = yearIndex * ITEM_HEIGHT - (visibleHeight / 2) + (ITEM_HEIGHT / 2);
        yearScrollRef.current?.scrollTo({
          y: Math.max(0, scrollOffset),
          animated: true,
        });
      }, 250);
    }
  }, [selectedYear, years, visible]);

  useEffect(() => {
    if (!visible) return;
    
    if (monthScrollRef.current) {
      setTimeout(() => {
        // Center the selected item in the visible area (4 items visible)
        const visibleHeight = ITEM_HEIGHT * 4;
        const scrollOffset = selectedMonth * ITEM_HEIGHT - (visibleHeight / 2) + (ITEM_HEIGHT / 2);
        monthScrollRef.current?.scrollTo({
          y: Math.max(0, scrollOffset),
          animated: true,
        });
      }, 250);
    }
  }, [selectedMonth, visible]);

  const handleYearChange = (year: number) => {
    const newDate = new Date(year, selectedMonth, 1);
    onDateChange(newDate);
  };

  const handleMonthSelect = (monthIndex: number) => {
    const newDate = new Date(selectedYear, monthIndex, 1);
    onDateChange(newDate);
  };

  return (
    <View style={styles.container}>
      {/* Month Picker */}
      <View style={styles.pickerContainer}>
        <View style={styles.labelContainer}>
          <Text style={styles.label}>Month</Text>
        </View>
        <View style={styles.scrollViewWrapper}>
          <ScrollView
            ref={monthScrollRef}
            style={styles.scrollView}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.scrollContent}>
            {MONTHS.map((month, index) => {
              const isSelected = selectedMonth === index;
              return (
                <TouchableOpacity
                  key={index}
                  onPress={() => handleMonthSelect(index)}
                  activeOpacity={0.7}
                  style={[
                    styles.item,
                    isSelected && styles.selectedItem,
                    index < MONTHS.length - 1 && !isSelected && styles.itemBorder,
                  ]}>
                  {isSelected && <View style={styles.selectedIndicator} />}
                  <Text
                    style={[
                      styles.itemText,
                      isSelected && styles.selectedItemText,
                    ]}>
                    {month}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>
      </View>

      {/* Divider */}
      <View style={styles.divider} />

      {/* Year Picker */}
      <View style={styles.pickerContainer}>
        <View style={styles.labelContainer}>
          <Text style={styles.label}>Year</Text>
        </View>
        <View style={styles.scrollViewWrapper}>
          <ScrollView
            ref={yearScrollRef}
            style={styles.scrollView}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.scrollContent}>
            {years.map((year) => {
              const isSelected = selectedYear === year;
              return (
                <TouchableOpacity
                  key={year}
                  onPress={() => handleYearChange(year)}
                  activeOpacity={0.7}
                  style={[
                    styles.item,
                    isSelected && styles.selectedItem,
                    !isSelected && styles.itemBorder,
                  ]}>
                  {isSelected && <View style={styles.selectedIndicator} />}
                  <Text
                    style={[
                      styles.itemText,
                      isSelected && styles.selectedItemText,
                    ]}>
                    {year}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.lg,
  },
  pickerContainer: {
    flex: 1,
  },
  divider: {
    width: 1,
    height: ITEM_HEIGHT * 4 + theme.spacing.lg,
    backgroundColor: theme.colors.gray.medium,
    marginHorizontal: theme.spacing.lg,
  },
  labelContainer: {
    marginBottom: theme.spacing.sm,
    paddingHorizontal: theme.spacing.xs,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: theme.colors.gray.dark,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  scrollViewWrapper: {
    borderRadius: theme.borderRadius.lg,
    backgroundColor: theme.colors.white,
    overflow: 'hidden',
  },
  scrollView: {
    maxHeight: ITEM_HEIGHT * 4, // Show 4 items at once
  },
  scrollContent: {
    paddingVertical: theme.spacing.xs,
  },
  item: {
    paddingVertical: theme.spacing.sm,
    paddingHorizontal: theme.spacing.md,
    backgroundColor: 'transparent',
    minHeight: ITEM_HEIGHT,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    position: 'relative',
  },
  selectedItem: {
    backgroundColor: theme.colors.black,
    marginHorizontal: theme.spacing.sm,
    marginVertical: 1,
    borderRadius: theme.borderRadius.sm,
    shadowColor: theme.colors.black,
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.15,
    shadowRadius: 2,
    elevation: 2,
  },
  selectedIndicator: {
    position: 'absolute',
    left: theme.spacing.sm,
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: theme.colors.white,
  },
  itemBorder: {
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.gray.light,
    marginHorizontal: theme.spacing.md,
  },
  itemText: {
    fontSize: 14,
    fontWeight: '500',
    color: theme.colors.gray.dark,
    letterSpacing: 0.2,
  },
  selectedItemText: {
    fontWeight: '700',
    color: theme.colors.white,
    fontSize: 14,
    letterSpacing: 0.3,
  },
});
