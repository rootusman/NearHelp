import React from 'react';
import {Pressable, StyleSheet, View} from 'react-native';
import Svg, {Path} from 'react-native-svg';
import {COLORS} from '../constants/colors';

type Props = {
  rating: number;
  size?: number;
  count?: number;
  onChange?: (rating: number) => void; // makes the stars tappable
};

const STAR =
  'M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z';

const Stars = ({rating, size = 16, count = 5, onChange}: Props) => (
  <View style={[styles.row, onChange ? styles.rowLarge : null]}>
    {Array.from({length: count}).map((_, i) => {
      const star = (
        <Svg width={size} height={size} viewBox="0 0 24 24">
          <Path
            d={STAR}
            fill={i < Math.round(rating) ? COLORS.star : COLORS.divider}
          />
        </Svg>
      );
      return onChange ? (
        <Pressable
          key={i}
          onPress={() => onChange(i + 1)}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel={`Rate ${i + 1} of ${count}`}>
          {star}
        </Pressable>
      ) : (
        <View key={i}>{star}</View>
      );
    })}
  </View>
);

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  rowLarge: {
    justifyContent: 'center',
    gap: 22,
  },
});

export default Stars;
