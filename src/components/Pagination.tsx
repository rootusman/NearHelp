import React from 'react';
import {Animated, StyleSheet, View} from 'react-native';
import {COLORS} from '../constants/colors';

type Props = {
  count: number;
  width: number;
  scrollX: Animated.Value;
};

const Pagination = ({count, width, scrollX}: Props) => (
  <View style={styles.row}>
    {Array.from({length: count}).map((_, i) => {
      const inputRange = [(i - 1) * width, i * width, (i + 1) * width];
      const dotWidth = scrollX.interpolate({
        inputRange,
        outputRange: [8, 26, 8],
        extrapolate: 'clamp',
      });
      const backgroundColor = scrollX.interpolate({
        inputRange,
        outputRange: [COLORS.dotInactive, COLORS.primary, COLORS.dotInactive],
        extrapolate: 'clamp',
      });
      return (
        <Animated.View
          key={i}
          style={[styles.dot, {width: dotWidth, backgroundColor}]}
        />
      );
    })}
  </View>
);

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dot: {
    height: 8,
    borderRadius: 4,
    marginHorizontal: 4,
  },
});

export default Pagination;