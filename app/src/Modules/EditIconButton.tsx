import React from 'react';
import { TouchableOpacity, StyleSheet } from 'react-native';
import { theme } from '../theme/theme';
import { PencilIcon } from '../static/icon';

const SIZE = 36;
const ICON_SIZE = 18;

interface EditIconButtonProps {
  onPress: () => void;
  /** Icon size; default 18 */
  iconSize?: number;
  /** Button size (width/height); default 36 */
  size?: number;
}

export const EditIconButton: React.FC<EditIconButtonProps> = React.memo(
  ({ onPress, iconSize = ICON_SIZE, size = SIZE }) => {
    return (
      <TouchableOpacity
        onPress={onPress}
        style={[styles.btn, { width: size, height: size, borderRadius: size / 2 }]}
        activeOpacity={0.7}
        hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}>
        <PencilIcon size={iconSize} color={theme.colors.gray.dark} />
      </TouchableOpacity>
    );
  }
);

EditIconButton.displayName = 'EditIconButton';

const styles = StyleSheet.create({
  btn: {
    backgroundColor: theme.colors.gray.light,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
