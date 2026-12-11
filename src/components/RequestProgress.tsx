import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import Icon from './Icon';
import {COLORS} from '../constants/colors';

const STEPS = ['Posted', 'Notified', 'Offers In', 'Selected', 'Done'];

/** `current` is the index of the active step; 5 means everything is done. */
const RequestProgress = ({current}: {current: number}) => (
  <View style={styles.row}>
    {STEPS.map((label, i) => {
      const done = i < current;
      const active = i === current;
      return (
        <View key={label} style={styles.step}>
          {i > 0 ? (
            <View style={[styles.line, i <= current && styles.lineDone]} />
          ) : null}
          <View
            style={[
              styles.node,
              done && styles.nodeDone,
              active && styles.nodeActive,
            ]}>
            {done ? (
              <Icon name="check" size={14} strokeWidth={3} color={COLORS.white} />
            ) : (
              <View style={[styles.dot, active && styles.dotActive]} />
            )}
          </View>
          <Text style={[styles.label, active && styles.labelActive]}>{label}</Text>
        </View>
      );
    })}
  </View>
);

const styles = StyleSheet.create({
  row: {
    marginTop: 14,
    flexDirection: 'row',
  },
  step: {
    flex: 1,
    alignItems: 'center',
    gap: 8,
  },
  line: {
    position: 'absolute',
    top: 13,
    left: '-50%',
    right: '50%',
    marginHorizontal: 14, // from edge to edge of the circles
    height: 2,
    backgroundColor: COLORS.divider,
  },
  lineDone: {
    backgroundColor: COLORS.brand,
  },
  node: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.white,
    borderWidth: 2,
    borderColor: COLORS.dotInactive,
  },
  nodeDone: {
    backgroundColor: COLORS.brand,
    borderColor: COLORS.brand,
  },
  nodeActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.ringFocus,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.dotInactive,
  },
  dotActive: {
    backgroundColor: COLORS.white,
  },
  label: {
    fontSize: 12,
    color: COLORS.text,
  },
  labelActive: {
    fontWeight: '700',
    color: COLORS.brand,
  },
});

export default RequestProgress;
