import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import Icon from './Icon';
import {Benefit} from '../data/notificationBenefits';
import {COLORS} from '../constants/colors';

type Props = {
  items: Benefit[];
};

const BenefitList = ({items}: Props) => (
  <View style={styles.card}>
    {items.map((item, i) => (
      <View
        key={item.title}
        style={[styles.row, i < items.length - 1 && styles.divider]}>
        <View style={styles.check}>
          <Icon name="check" size={14} strokeWidth={2.5} color={COLORS.teal} />
        </View>
        <View style={styles.body}>
          <Text style={styles.title}>{item.title}</Text>
          <Text style={styles.description}>{item.description}</Text>
        </View>
      </View>
    ))}
  </View>
);

const styles = StyleSheet.create({
  card: {
    alignSelf: 'stretch',
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.inputBorder,
    borderRadius: 18,
    paddingHorizontal: 15,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: 14,
  },
  divider: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.divider,
  },
  check: {
    width: 24,
    height: 24,
    borderRadius: 12,
    marginTop: 1,
    backgroundColor: COLORS.iconTealBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  body: {
    flex: 1,
    marginLeft: 14,
  },
  title: {
    fontSize: 17,
    fontWeight: '600',
    color: COLORS.dark,
  },
  description: {
    marginTop: 3,
    fontSize: 15,
    lineHeight: 22,
    color: COLORS.text,
  },
});

export default BenefitList;