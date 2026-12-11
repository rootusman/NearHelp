import React from 'react';
import {Pressable, StyleProp, StyleSheet, Text, ViewStyle} from 'react-native';
import Icon from './Icon';
import {COLORS} from '../constants/colors';

type Props = {
  label: string;
  selected: boolean;
  onPress: () => void;
  multiple?: boolean; // several chips can be chosen: shows + and a check mark
  style?: StyleProp<ViewStyle>;
};

const SelectChip = ({label, selected, onPress, multiple = false, style}: Props) => (
  <Pressable
    onPress={onPress}
    accessibilityRole={multiple ? 'checkbox' : 'radio'}
    accessibilityLabel={label}
    accessibilityState={multiple ? {checked: selected} : {selected}}
    style={[styles.chip, selected && styles.selected, style]}>
    {multiple ? (
      <Icon
        name={selected ? 'check' : 'plus'}
        size={16}
        color={selected ? COLORS.white : COLORS.muted}
      />
    ) : null}
    <Text style={[styles.label, selected && styles.labelSelected]}>{label}</Text>
  </Pressable>
);

const styles = StyleSheet.create({
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    minHeight: 40,
    paddingVertical: 8,
    paddingHorizontal: 14,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.dotInactive,
    borderRadius: 10,
  },
  selected: {
    backgroundColor: COLORS.brand,
    borderColor: COLORS.brand,
  },
  label: {
    flexShrink: 1,
    fontSize: 15,
    fontWeight: '500',
    color: COLORS.text,
  },
  labelSelected: {
    color: COLORS.white,
  },
});

export default SelectChip;
