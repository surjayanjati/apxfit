import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { theme } from '../../../theme/theme';
import {
  BookmarkIcon,
  RefreshIcon,
  CheckmarkCircleIcon,
} from '../../../static/icon';

interface MealDetailsFooterProps {
  onAddToSaved: () => void;
  onRetry: () => void;
  onLog: () => void;
  disabled?: boolean;
}

export const MealDetailsFooter: React.FC<MealDetailsFooterProps> = React.memo(
  ({ onAddToSaved, onRetry, onLog, disabled = false }) => {
    const insets = useSafeAreaInsets();

    return (
      <View
        style={[
          styles.container,
          { paddingBottom: insets.bottom + theme.spacing.lg },
          disabled && styles.containerDisabled,
        ]}>
        <TouchableOpacity
          onPress={disabled ? undefined : onAddToSaved}
          style={styles.addToSaved}
          activeOpacity={0.8}
          disabled={disabled}>
          <BookmarkIcon size={20} color={theme.colors.gray.dark} />
          <Text style={styles.addToSavedLabel}>Add to saved meals</Text>
        </TouchableOpacity>

        <View style={styles.row}>
          <TouchableOpacity
            onPress={disabled ? undefined : onRetry}
            style={styles.retry}
            activeOpacity={0.8}
            disabled={disabled}>
            <RefreshIcon size={20} color={theme.colors.black} />
            <Text style={styles.retryLabel}>Retry</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={disabled ? undefined : onLog}
            style={styles.log}
            activeOpacity={0.8}
            disabled={disabled}>
            <CheckmarkCircleIcon size={22} color={theme.colors.white} />
            <Text style={styles.logLabel}>Log</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }
);

MealDetailsFooter.displayName = 'MealDetailsFooter';

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: theme.spacing.lg + 8,
    paddingTop: theme.spacing.lg,
    backgroundColor: theme.colors.white,
    borderTopWidth: 1,
    borderTopColor: theme.colors.gray.light,
    shadowColor: theme.colors.black,
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 8,
  },
  containerDisabled: {
    opacity: 0.6,
  },
  addToSaved: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: theme.spacing.sm + 6,
    marginBottom: theme.spacing.sm,
    borderRadius: theme.borderRadius.md,
    backgroundColor: theme.colors.white,
    borderWidth: 2,
    borderColor: theme.colors.gray.medium,
  },
  addToSavedLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: theme.colors.gray.dark,
    marginLeft: 8,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  retry: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: theme.spacing.sm + 4,
    marginRight: theme.spacing.sm,
    borderRadius: theme.borderRadius.md,
    backgroundColor: theme.colors.white,
    borderWidth: 2,
    borderColor: theme.colors.black,
  },
  retryLabel: {
    fontSize: 15,
    fontWeight: '700',
    color: theme.colors.black,
    marginLeft: 6,
  },
  log: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: theme.spacing.sm + 4,
    borderRadius: theme.borderRadius.md,
    backgroundColor: theme.colors.black,
  },
  logLabel: {
    fontSize: 15,
    fontWeight: '700',
    color: theme.colors.white,
    marginLeft: 6,
  },
});
