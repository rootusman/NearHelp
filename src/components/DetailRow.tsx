import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import Icon, {IconName} from './Icon';
import {COLORS} from '../constants/colors';

type Props = {
  icon: IconName;
  caption: string;
  value: string;
};

const DetailRow = ({icon, caption, value}: Props) => (
  <View style={styles.row}>
    <View style={styles.icon}>
      <Icon name={icon} size={18} color={COLORS.brand} />
    </View>
    <View style={styles.body}>
      <Text style={styles.caption}>{caption}</Text>
      <Text style={styles.value}>{value}</Text>
    </View>
  </View>
);

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 8,
  },
  icon: {
    width: 36,
    height: 36,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.segmentBg,
  },
  body: {
    flex: 1,
  },
  caption: {
    fontSize: 13,
    color: COLORS.muted,
  },
  value: {
    marginTop: 1,
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.dark,
  },
});

export default DetailRow;
