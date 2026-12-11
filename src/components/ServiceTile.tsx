import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import Icon from './Icon';
import {Service} from '../data/homeData';
import {COLORS} from '../constants/colors';

type Props = {
  service: Service;
  onPress: () => void;
};

const ServiceTile = ({service, onPress}: Props) => (
  <Pressable
    onPress={onPress}
    accessibilityRole="button"
    accessibilityLabel={service.label}
    style={({pressed}) => [styles.tile, pressed && styles.pressed]}>
    <View style={styles.iconBox}>
      <Icon name={service.icon} size={22} color={COLORS.brand} />
    </View>
    <Text style={styles.label} numberOfLines={2}>
      {service.label}
    </Text>
  </Pressable>
);

const styles = StyleSheet.create({
  tile: {
    flex: 1,
    minHeight: 98,
    alignItems: 'center',
    paddingTop: 12,
    paddingHorizontal: 4,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.inputBorder,
    borderRadius: 12,
  },
  pressed: {
    backgroundColor: COLORS.rowSelected,
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: 10,
    backgroundColor: COLORS.iconBlueBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    marginTop: 8,
    fontSize: 13,
    lineHeight: 16,
    fontWeight: '500',
    color: COLORS.dark,
    textAlign: 'center',
  },
});

export default ServiceTile;