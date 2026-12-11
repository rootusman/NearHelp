import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import Icon from './Icon';
import {getInitials} from '../utils/name';
import {COLORS} from '../constants/colors';

type Props = {
  name: string;
  size?: number;
  verified?: boolean;
};

const Avatar = ({name, size = 50, verified = false}: Props) => (
  <View
    style={[styles.circle, {width: size, height: size, borderRadius: size / 2}]}>
    <Text style={[styles.initials, {fontSize: Math.round(size * 0.34)}]}>
      {getInitials(name)}
    </Text>
    {verified ? (
      <View style={styles.badge}>
        <Icon name="shield" size={12} color={COLORS.white} />
      </View>
    ) : null}
  </View>
);

const styles = StyleSheet.create({
  circle: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.iconBlueBg,
  },
  initials: {
    fontWeight: '700',
    color: COLORS.brand,
  },
  badge: {
    position: 'absolute',
    right: -2,
    bottom: -2,
    width: 20,
    height: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.teal,
    borderWidth: 1.5,
    borderColor: COLORS.white,
  },
});

export default Avatar;
