import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import Icon, {IconName} from './Icon';
import {COLORS} from '../constants/colors';

type Props = {
  icon: IconName;
  iconColor: string;
  title: string;
  subtitle: string;
};

const TrustCard = ({icon, iconColor, title, subtitle}: Props) => (
  <View style={styles.card}>
    <Icon name={icon} size={22} color={iconColor} />
    <View style={styles.textBox}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.subtitle} numberOfLines={2}>
        {subtitle}
      </Text>
    </View>
  </View>
);

const styles = StyleSheet.create({
  card: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 12,
  },
  textBox: {
    flex: 1,
    marginLeft: 10,
  },
  title: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.dark,
  },
  subtitle: {
    marginTop: 2,
    fontSize: 12,
    color: COLORS.muted,
  },
});

export default TrustCard;