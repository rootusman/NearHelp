import React from 'react';
import {Pressable, StatusBar, StyleSheet, Text, View} from 'react-native';
import Icon from './Icon';
import {COLORS} from '../constants/colors';

type Props = {
  step: number;
  total: number;
  label: string; // e.g. "Problem Details"
  onBack: () => void;
  onSkip?: () => void;
};

const StepProgressHeader = ({step, total, label, onBack, onSkip}: Props) => {
  const percent = Math.round((step / total) * 100);

  return (
    <View style={styles.wrap}>
      <View style={styles.row}>
        <Pressable onPress={onBack} hitSlop={12} accessibilityLabel="Go back">
          <Icon name="arrowLeft" size={24} color={COLORS.brand} />
        </Pressable>

        <Text style={styles.brand}>NearHelp</Text>
        <View style={styles.spacer} />

        <View style={styles.pill}>
          <Text style={styles.pillText}>{`Step ${step} of ${total}`}</Text>
        </View>
        {onSkip ? (
          <Pressable
            onPress={onSkip}
            hitSlop={12}
            accessibilityRole="button"
            accessibilityLabel="Skip"
            style={styles.skip}>
            <Text style={styles.skipText}>Skip</Text>
          </Pressable>
        ) : null}
      </View>

      <View style={styles.line} />

      <View style={styles.progress}>
        <View style={styles.progressTop}>
          <Text style={styles.label}>{label}</Text>
          <Text style={styles.percent}>{`${percent}% completed`}</Text>
        </View>
        <View style={styles.segments}>
          {Array.from({length: total}).map((_, i) => (
            <View
              key={i}
              style={[styles.segment, i < step && styles.segmentOn]}
            />
          ))}
        </View>
      </View>

      <View style={styles.line} />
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
  brand: {
    marginLeft: 16,
    fontSize: 20,
    fontWeight: '800',
    color: COLORS.brand,
    letterSpacing: -0.3,
  },
  spacer: {
    flex: 1,
  },
  pill: {
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 999,
    backgroundColor: COLORS.background,
    borderWidth: 1.5,
    borderColor: COLORS.dotInactive,
  },
  skip: {
    marginLeft: 14,
  },
  skipText: {
    fontSize: 16,
    color: COLORS.text,
  },
  pillText: {
    fontSize: 15,
    fontWeight: '500',
    color: COLORS.text,
  },
  line: {
    height: 1,
    backgroundColor: COLORS.divider,
  },
  progress: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 12,
  },
  progressTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    color: COLORS.brand,
  },
  percent: {
    fontSize: 14,
    color: COLORS.text,
  },
  segments: {
    marginTop: 8,
    flexDirection: 'row',
    gap: 6,
  },
  segment: {
    flex: 1,
    height: 5,
    borderRadius: 3,
    backgroundColor: COLORS.strengthOff,
  },
  segmentOn: {
    backgroundColor: COLORS.brand,
  },
});

export default StepProgressHeader;