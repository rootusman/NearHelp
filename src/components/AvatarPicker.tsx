import React from 'react';
import {Image, Pressable, StyleSheet, Text, View} from 'react-native';
import Svg, {Circle} from 'react-native-svg';
import Icon from './Icon';
import {COLORS} from '../constants/colors';

const SIZE = 102;

type Props = {
  uri?: string | null;
  onPress: () => void;
};

const AvatarPicker = ({uri, onPress}: Props) => (
  <View style={styles.wrap}>
    <Pressable
      onPress={onPress}
      style={styles.circleBox}
      accessibilityLabel={uri ? 'Change photo' : 'Add photo'}>
      {uri ? (
        <Image source={{uri}} style={styles.photo} />
      ) : (
        <>
          <Svg width={SIZE} height={SIZE} viewBox="0 0 102 102">
            <Circle
              cx="51"
              cy="51"
              r="49.5"
              fill={COLORS.white}
              stroke={COLORS.avatarRing}
              strokeWidth={2}
              strokeDasharray="6 6"
            />
          </Svg>
          <View style={styles.iconCenter}>
            <Icon
              name="userCircle"
              size={52}
              strokeWidth={1.6}
              color={COLORS.avatarGray}
            />
          </View>
        </>
      )}

      <View style={styles.badge}>
        <Icon name="camera" size={17} color={COLORS.white} />
      </View>
    </Pressable>

    <Pressable onPress={onPress} hitSlop={10}>
      <Text style={styles.label}>{uri ? 'Change photo' : 'Add photo'}</Text>
    </Pressable>
  </View>
);

const styles = StyleSheet.create({
  wrap: {
    alignItems: 'center',
  },
  circleBox: {
    width: SIZE,
    height: SIZE,
  },
  photo: {
    width: SIZE,
    height: SIZE,
    borderRadius: SIZE / 2,
    borderWidth: 2,
    borderColor: COLORS.white,
  },
  iconCenter: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badge: {
    position: 'absolute',
    right: -2,
    bottom: 2,
    width: 30,
    height: 34,
    borderRadius: 15,
    backgroundColor: COLORS.primary,
    borderWidth: 3,
    borderColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 3,
  },
  label: {
    marginTop: 14,
    fontSize: 17,
    fontWeight: '700',
    color: COLORS.brand,
  },
});

export default AvatarPicker;