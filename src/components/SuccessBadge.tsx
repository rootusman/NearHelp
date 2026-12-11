import React, {useEffect, useRef} from 'react';
import {Animated, Easing, StyleSheet, View} from 'react-native';
import Icon from './Icon';
import {COLORS} from '../constants/colors';

const OUTER = 78;
const MID = 66;
const INNER = 59;

const SuccessBadge = () => {
  const pop = useRef(new Animated.Value(0.5)).current;
  const pulse = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.spring(pop, {
      toValue: 1,
      friction: 5,
      tension: 90,
      useNativeDriver: true,
    }).start();

    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, {
          toValue: 1,
          duration: 1500,
          easing: Easing.out(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.timing(pulse, {
          toValue: 0,
          duration: 0,
          useNativeDriver: true,
        }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [pop, pulse]);

  const ringScale = pulse.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 1.35],
  });
  const ringOpacity = pulse.interpolate({
    inputRange: [0, 1],
    outputRange: [0.55, 0],
  });

  return (
    <Animated.View style={[styles.wrap, {transform: [{scale: pop}]}]}>
      <Animated.View
        style={[
          styles.pulse,
          {opacity: ringOpacity, transform: [{scale: ringScale}]},
        ]}
      />
      <View style={styles.outer}>
        <View style={styles.mid}>
          <View style={styles.inner}>
            <Icon name="check" size={30} strokeWidth={3} color={COLORS.white} />
          </View>
        </View>
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  wrap: {
    width: OUTER,
    height: OUTER,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pulse: {
    position: 'absolute',
    width: OUTER,
    height: OUTER,
    borderRadius: OUTER / 2,
    backgroundColor: COLORS.successMid,
  },
  outer: {
    width: OUTER,
    height: OUTER,
    borderRadius: OUTER / 2,
    backgroundColor: COLORS.successOuter,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mid: {
    width: MID,
    height: MID,
    borderRadius: MID / 2,
    backgroundColor: COLORS.successMid,
    alignItems: 'center',
    justifyContent: 'center',
  },
  inner: {
    width: INNER,
    height: INNER,
    borderRadius: INNER / 2,
    backgroundColor: COLORS.teal,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default SuccessBadge;