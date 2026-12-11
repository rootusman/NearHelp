import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import Svg, {Rect} from 'react-native-svg';
import Icon from './Icon';
import {COLORS} from '../constants/colors';

type Props = {
  size: number;
  onPress: () => void;
};

const AddPhotoTile = ({size, onPress}: Props) => (
  <Pressable
    onPress={onPress}
    accessibilityRole="button"
    accessibilityLabel="Add photo"
    style={({pressed}) => [{width: size, height: size}, pressed && styles.pressed]}>
    <Svg width={size} height={size} style={StyleSheet.absoluteFill}>
      <Rect
        x={1}
        y={1}
        width={size - 2}
        height={size - 2}
        rx={16}
        ry={16}
        fill="none"
        stroke={COLORS.avatarRing}
        strokeWidth={2}
        strokeDasharray="7 6"
      />
    </Svg>

    <View style={styles.inner}>
      <View style={styles.plus}>
        <Icon name="plus" size={20} color={COLORS.primary} />
      </View>
      <Text style={styles.label}>Add photo</Text>
    </View>
  </Pressable>
);

const styles = StyleSheet.create({
  pressed: {
    opacity: 0.8,
  },
  inner: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  plus: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: COLORS.iconBlueBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    fontSize: 15,
    color: COLORS.dark,
  },
});

export default AddPhotoTile;