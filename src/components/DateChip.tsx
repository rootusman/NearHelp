import React from 'react';
import {Pressable, StyleSheet, Text} from 'react-native';
import Icon, {IconName} from './Icon';
import {COLORS} from '../constants/colors';

type Props = {
  label: string;
  icon?: IconName;
  selected: boolean;
  onPress: () => void;
};

const DateChip = ({label, icon, selected, onPress}: Props) => (
  <Pressable
    onPress={onPress}
    accessibilityRole="radio"
    accessibilityState={{selected}}
    style={[styles.chip, selected && styles.chipSelected]}>
    {icon ? (
      <Icon
        name={icon}
        size={20}
        color={selected ? COLORS.white : COLORS.dark}
      />
    ) : null}
    <Text style={[styles.label, selected && styles.labelSelected]}>
      {label}
    </Text>
  </Pressable>
);

const styles = StyleSheet.create({
  chip: {
    height: 42,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 17,
    backgroundColor: COLORS.white,
    borderWidth: 1.5,
    borderColor: COLORS.dotInactive,
    borderRadius: 21,
  },
  chipSelected: {
    backgroundColor: COLORS.brand,
    borderColor: COLORS.brand,
  },
  label: {
    fontSize: 17,
    color: COLORS.dark,
  },
  labelSelected: {
    fontWeight: '500',
    color: COLORS.white,
  },
});

export default DateChip;