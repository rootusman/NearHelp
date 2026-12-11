import React from 'react';
import {Pressable, StyleSheet} from 'react-native';
import Icon from './Icon';
import {COLORS} from '../constants/colors';

type Props = {
  checked: boolean;
  onToggle: () => void;
};

const Checkbox = ({checked, onToggle}: Props) => (
  <Pressable
    onPress={onToggle}
    hitSlop={10}
    accessibilityRole="checkbox"
    accessibilityState={{checked}}
    style={[styles.box, checked && styles.boxChecked]}>
    {checked && <Icon name="check" size={14} strokeWidth={3} color={COLORS.white} />}
  </Pressable>
);

const styles = StyleSheet.create({
  box: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 1.5,
    borderColor: COLORS.dotInactive,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  boxChecked: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
});

export default Checkbox;