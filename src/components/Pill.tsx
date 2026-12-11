import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import Icon, {IconName} from './Icon';
import {COLORS} from '../constants/colors';

export type PillTone = 'teal' | 'blue' | 'danger' | 'warn' | 'neutral';

type Props = {
  label: string;
  tone?: PillTone;
  icon?: IconName;
};

const TONES: Record<PillTone, {background: string; color: string}> = {
  teal: {background: COLORS.iconTealBg, color: COLORS.teal},
  blue: {background: COLORS.iconBlueBg, color: COLORS.brand},
  danger: {background: COLORS.dangerBadge, color: COLORS.errorStrong},
  warn: {background: COLORS.warnBg, color: COLORS.warnText},
  neutral: {background: COLORS.pendingBg, color: COLORS.text},
};

const Pill = ({label, tone = 'blue', icon}: Props) => {
  const {background, color} = TONES[tone];
  return (
    <View style={[styles.pill, {backgroundColor: background}]}>
      {icon ? <Icon name={icon} size={14} color={color} /> : null}
      <Text style={[styles.text, {color}]}>{label}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  pill: {
    alignSelf: 'flex-start',
    flexShrink: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 999,
  },
  text: {
    flexShrink: 1,
    fontSize: 13,
    fontWeight: '600',
  },
});

export default Pill;
