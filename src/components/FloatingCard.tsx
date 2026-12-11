import React from 'react';
import {StyleProp, StyleSheet, Text, View, ViewStyle} from 'react-native';
import Icon from './Icon';
import {ChipData} from '../data/onboardingData';
import {COLORS} from '../constants/colors';

type Props = {
  data: ChipData;
  style?: StyleProp<ViewStyle>;
};

const FloatingCard = ({data, style}: Props) => {
  const isTeal = data.tone === 'teal';
  return (
    <View style={[styles.card, style]}>
      <View
        style={[
          styles.iconBox,
          {backgroundColor: isTeal ? COLORS.iconTealBg : COLORS.iconBlueBg},
        ]}>
        <Icon
          name={data.icon}
          size={20}
          color={isTeal ? COLORS.teal : COLORS.primary}
        />
      </View>
      <View style={styles.textBox}>
        <Text style={styles.title}>{data.title}</Text>
        <Text
          style={[
            styles.subtitle,
            data.highlight && {color: COLORS.teal},
          ]}>
          {data.subtitle}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    position: 'absolute',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
    paddingVertical: 8,
    paddingHorizontal: 10,
    elevation: 4,
    shadowColor: '#1B2A6B',
    shadowOpacity: 0.1,
    shadowRadius: 8,
    shadowOffset: {width: 0, height: 3},
  },
  iconBox: {
    width: 34,
    height: 34,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textBox: {
    marginLeft: 10,
  },
  title: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.dark,
  },
  subtitle: {
    marginTop: 1,
    fontSize: 12,
    color: COLORS.muted,
  },
});

export default FloatingCard;