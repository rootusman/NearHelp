import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import Icon from './Icon';
import {Area} from '../data/areas';
import {COLORS} from '../constants/colors';

type Props = {
  area: Area;
  selected: boolean;
  last: boolean;
  onPress: () => void;
};

const AreaOption = ({area, selected, last, onPress}: Props) => (
  <Pressable
    onPress={onPress}
    accessibilityRole="radio"
    accessibilityState={{selected}}
    style={[
      styles.row,
      !last && styles.divider,
      selected && styles.rowSelected,
    ]}>
    <View
      style={[
        styles.iconCircle,
        {
          backgroundColor: area.nearest
            ? COLORS.iconBlueBg
            : COLORS.iconLavender,
        },
      ]}>
      <Icon
        name={area.icon}
        size={22}
        color={area.nearest ? COLORS.primary : COLORS.text}
      />
    </View>

    <View style={styles.body}>
      <Text style={styles.name}>{area.name}</Text>
      <Text style={[styles.distance, area.nearest && styles.distanceNear]}>
        {area.distance}
      </Text>
    </View>

    {selected ? (
      <View style={styles.check}>
        <Icon name="check" size={14} strokeWidth={3} color={COLORS.white} />
      </View>
    ) : null}
  </Pressable>
);

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 16,
    backgroundColor: COLORS.white,
  },
  rowSelected: {
    backgroundColor: COLORS.rowSelected,
  },
  divider: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.divider,
  },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  body: {
    flex: 1,
    marginLeft: 16,
  },
  name: {
    fontSize: 18,
    fontWeight: '500',
    color: COLORS.dark,
  },
  distance: {
    marginTop: 2,
    fontSize: 16,
    color: COLORS.muted,
  },
  distanceNear: {
    color: COLORS.teal,
  },
  check: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default AreaOption;