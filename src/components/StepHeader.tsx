import React, {useEffect, useRef} from 'react';
import {
  Animated,
  Easing,
  Pressable,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import Icon from './Icon';
import {COLORS} from '../constants/colors';

type Props = {
  step: number;
  total: number;
  onBack: () => void;
  onCancel?: () => void; // only shown in the default layout
  layout?: 'default' | 'centered';
  progress?: 'bar' | 'segments';
};

const StepHeader = ({
  step,
  total,
  onBack,
  onCancel,
  layout = 'default',
  progress: progressStyle = 'bar',
}: Props) => {
  const progress = useRef(new Animated.Value(step)).current;
  const centered = layout === 'centered';
  const segmented = progressStyle === 'segments';

  useEffect(() => {
    Animated.timing(progress, {
      toValue: step,
      duration: 250,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false, // width can't use the native driver
    }).start();
  }, [step, progress]);

  const width = progress.interpolate({
    inputRange: [0, total],
    outputRange: ['0%', '100%'],
    extrapolate: 'clamp',
  });

  const row = centered ? (
    <View style={styles.row}>
      <Pressable
        onPress={onBack}
        hitSlop={12}
        style={styles.side}
        accessibilityLabel="Go back">
        <Icon name="arrowLeft" size={24} color={COLORS.dark} />
      </Pressable>

      <Text style={styles.brandCentered}>NearHelp</Text>

      <View style={[styles.side, styles.sideRight]}>
        <Text style={styles.stepText}>{`Step ${step} of ${total}`}</Text>
      </View>
    </View>
  ) : (
    <View style={styles.row}>
      <Pressable onPress={onBack} hitSlop={12} accessibilityLabel="Go back">
        <Icon name="arrowLeft" size={24} color={COLORS.dark} />
      </Pressable>

      <Text style={styles.brand}>NearHelp</Text>

      <View style={styles.spacer} />

      <View style={styles.pill}>
        <Text style={styles.pillText}>{`Step ${step} of ${total}`}</Text>
      </View>

      {onCancel ? (
        <Pressable onPress={onCancel} hitSlop={12}>
          <Text style={styles.cancel}>Cancel</Text>
        </Pressable>
      ) : null}
    </View>
  );

  if (segmented) {
    return (
      <View>
        <View style={styles.wrap}>{row}</View>
        <View style={styles.segments}>
          {Array.from({length: total}).map((_, i) => (
            <View
              key={i}
              style={[styles.segment, i < step && styles.segmentOn]}
            />
          ))}
        </View>
      </View>
    );
  }

  return (
    <View style={styles.wrap}>
      {row}
      <View style={[styles.track, centered && styles.trackThick]}>
        <Animated.View
          style={[
            styles.fill,
            centered && styles.trackThick,
            centered && styles.fillCentered,
            {width},
          ]}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrap: {
    paddingTop: StatusBar.currentHeight ?? 0,
    backgroundColor: COLORS.white,
  },
  row: {
    height: 52,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  // default layout
  brand: {
    marginLeft: 14,
    fontSize: 19,
    fontWeight: '800',
    color: COLORS.brand,
    letterSpacing: -0.3,
  },
  spacer: {
    flex: 1,
  },
  pill: {
    paddingVertical: 4,
    paddingHorizontal: 11,
    borderRadius: 999,
    backgroundColor: COLORS.segmentBg,
    marginRight: 14,
  },
  pillText: {
    fontSize: 13,
    fontWeight: '500',
    color: COLORS.text,
  },
  cancel: {
    fontSize: 16,
    color: COLORS.dark,
  },
  // centered layout
  side: {
    width: 92,
    justifyContent: 'center',
  },
  sideRight: {
    alignItems: 'flex-end',
  },
  brandCentered: {
    fontSize: 20,
    fontWeight: '800',
    color: COLORS.brand,
    letterSpacing: -0.3,
  },
  stepText: {
    fontSize: 15,
    color: COLORS.text,
  },
  // progress bar
  track: {
    height: 4,
    backgroundColor: COLORS.segmentBg,
  },
  trackThick: {
    height: 5,
  },
  fill: {
    height: 4,
    backgroundColor: COLORS.primary,
  },
  fillCentered: {
    backgroundColor: COLORS.brand,
  },
  // five segments
  segments: {
    flexDirection: 'row',
    gap: 6,
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  segment: {
    flex: 1,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.inputBorder,
  },
  segmentOn: {
    backgroundColor: COLORS.brand,
  },
});

export default StepHeader;