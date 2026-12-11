import React from 'react';
import {StyleProp, StyleSheet, View, ViewStyle} from 'react-native';
import {COLORS} from '../constants/colors';

type Props = {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
};

const Card = ({children, style}: Props) => (
  <View style={[styles.card, style]}>{children}</View>
);

const styles = StyleSheet.create({
  card: {
    padding: 16,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.inputBorder,
    borderRadius: 14,
  },
});

export default Card;
