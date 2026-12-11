import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import Icon, {IconName} from './Icon';
import {COLORS} from '../constants/colors';

export type Trailing = {
  text: string;
  kind: 'muted' | 'teal' | 'pill';
};

type Props = {
  icon: IconName;
  tone: 'blue' | 'teal';
  caption: string;
  value: string;
  trailing: Trailing;
};

const InsightRow = ({icon, tone, caption, value, trailing}: Props) => {
  const teal = tone === 'teal';

  return (
    <View style={styles.row}>
      <View
        style={[
          styles.iconBox,
          {backgroundColor: teal ? COLORS.iconTealBg : COLORS.iconBlueBg},
        ]}>
        <Icon
          name={icon}
          size={22}
          color={teal ? COLORS.teal : COLORS.brand}
        />
      </View>

      <View style={styles.body}>
        <Text style={styles.caption}>{caption}</Text>
        <Text style={styles.value}>{value}</Text>
      </View>

      {trailing.kind === 'pill' ? (
        <View style={styles.pill}>
          <Text style={styles.pillText}>{trailing.text}</Text>
        </View>
      ) : (
        <Text
          style={[
            styles.trailing,
            trailing.kind === 'teal' && styles.trailingTeal,
          ]}>
          {trailing.text}
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: 8,
  },
  iconBox: {
    width: 38,
    height: 38,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  body: {
    flex: 1,
    marginLeft: 14,
    marginRight: 8,
  },
  caption: {
    fontSize: 15,
    color: COLORS.text,
  },
  value: {
    marginTop: 2,
    fontSize: 18,
    fontWeight: '500',
    color: COLORS.dark,
  },
  trailing: {
    marginTop: 2,
    fontSize: 16,
    color: COLORS.muted,
  },
  trailingTeal: {
    marginTop: 8,
    fontWeight: '700',
    color: COLORS.teal,
  },
  pill: {
    marginTop: 8,
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 6,
    backgroundColor: COLORS.iconTealBg,
  },
  pillText: {
    fontSize: 15,
    fontWeight: '500',
    color: COLORS.teal,
  },
});

export default InsightRow;