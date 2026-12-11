import React, {useEffect, useRef, useState} from 'react';
import {
  Animated,
  Easing,
  LayoutChangeEvent,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {COLORS} from '../constants/colors';

export type TabOption<T extends string> = {key: T; label: string};

type Props<T extends string> = {
  options: TabOption<T>[];
  value: T;
  onChange: (key: T) => void;
};

function SegmentedTabs<T extends string>({
  options,
  value,
  onChange,
}: Props<T>) {
  const [innerWidth, setInnerWidth] = useState(0);
  const activeIndex = options.findIndex(o => o.key === value);
  const anim = useRef(new Animated.Value(activeIndex)).current;

  useEffect(() => {
    Animated.timing(anim, {
      toValue: activeIndex,
      duration: 200,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();
  }, [activeIndex, anim]);

  const pillWidth = innerWidth / options.length;
  const translateX = anim.interpolate({
    inputRange: options.map((_, i) => i),
    outputRange: options.map((_, i) => i * pillWidth),
  });

  const handleLayout = (e: LayoutChangeEvent) =>
    setInnerWidth(e.nativeEvent.layout.width);

  return (
    <View style={styles.container}>
      <View style={styles.inner} onLayout={handleLayout}>
        {innerWidth > 0 && (
          <Animated.View
            style={[
              styles.pill,
              {width: pillWidth, transform: [{translateX}]},
            ]}
          />
        )}
        {options.map(option => {
          const active = option.key === value;
          return (
            <Pressable
              key={option.key}
              style={styles.tab}
              onPress={() => onChange(option.key)}
              accessibilityRole="tab"
              accessibilityState={{selected: active}}>
              <Text style={[styles.label, active && styles.labelActive]}>
                {option.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 4,
    backgroundColor: COLORS.segmentBg,
    borderWidth: 1,
    borderColor: COLORS.inputBorder,
    borderRadius: 12,
  },
  inner: {
    flexDirection: 'row',
    height: 40,
  },
  pill: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    borderRadius: 9,
    backgroundColor: COLORS.white,
    elevation: 2,
    shadowColor: '#1B2A6B',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    shadowOffset: {width: 0, height: 1},
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    fontSize: 15,
    fontWeight: '500',
    color: COLORS.muted,
  },
  labelActive: {
    fontWeight: '700',
    color: COLORS.dark,
  },
});

export default SegmentedTabs;