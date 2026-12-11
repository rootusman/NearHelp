import React from 'react';
import {LayoutChangeEvent, Pressable, StyleSheet, Text} from 'react-native';
import Icon, {IconName} from './Icon';
import {COLORS} from '../constants/colors';

type Props = {
  label: string;
  icon: IconName;
  selected: boolean;
  onPress: () => void;
  onLayout?: (event: LayoutChangeEvent) => void;
};

const CategoryChip = ({label, icon, selected, onPress, onLayout}: Props) => (
  <Pressable
    onPress={onPress}
    onLayout={onLayout}
    accessibilityRole="radio"
    accessibilityState={{selected}}
    style={[styles.chip, selected && styles.chipSelected]}>
    <Icon
      name={icon}
      size={20}
      color={selected ? COLORS.brand : COLORS.text}
    />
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
    paddingHorizontal: 14,
    backgroundColor: COLORS.white,
    borderWidth: 1.5,
    borderColor: COLORS.inputBorder,
    borderRadius: 12,
  },
  chipSelected: {
    backgroundColor: COLORS.iconBlueBg,
    borderColor: COLORS.primary,
  },
  label: {
    fontSize: 16,
    color: COLORS.dark,
  },
  labelSelected: {
    fontWeight: '500',
    color: COLORS.brand,
  },
});

export default CategoryChip;