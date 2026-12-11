import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import Icon from './Icon';
import {COLORS} from '../constants/colors';

export type StepState = 'done' | 'current' | 'pending';

export type TimelineStep = {
  title: string;
  description: string;
  state: StepState;
};

const NODE = 44;

type Props = {
  steps: TimelineStep[];
};

const StepTimeline = ({steps}: Props) => (
  <View>
    {steps.map((step, i) => {
      const last = i === steps.length - 1;
      const done = step.state === 'done';
      const current = step.state === 'current';
      const pending = step.state === 'pending';

      return (
        <View key={step.title} style={styles.row}>
          <View style={styles.rail}>
            <View
              style={[
                styles.node,
                done && styles.nodeDone,
                current && styles.nodeCurrent,
                pending && styles.nodePending,
              ]}>
              {done ? (
                <Icon
                  name="check"
                  size={20}
                  strokeWidth={3}
                  color={COLORS.white}
                />
              ) : current ? (
                <View style={styles.currentDot} />
              ) : (
                <View style={styles.pendingDot} />
              )}
            </View>
            {!last ? (
              <View style={[styles.line, done && styles.lineDone]} />
            ) : null}
          </View>

          <View style={[styles.body, !last && styles.bodyGap]}>
            <Text style={[styles.title, pending && styles.titlePending]}>
              {step.title}
            </Text>
            <Text style={styles.description}>{step.description}</Text>
          </View>
        </View>
      );
    })}
  </View>
);

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
  },
  rail: {
    width: NODE,
    marginRight: 14,
    alignItems: 'center',
  },
  node: {
    width: NODE,
    height: NODE,
    borderRadius: NODE / 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nodeDone: {
    backgroundColor: COLORS.teal,
  },
  nodeCurrent: {
    backgroundColor: COLORS.white,
    borderWidth: 2.5,
    borderColor: COLORS.brand,
  },
  nodePending: {
    backgroundColor: COLORS.pendingBg,
    borderWidth: 1.5,
    borderColor: COLORS.dotInactive,
  },
  currentDot: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: COLORS.brand,
  },
  pendingDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.dotInactive,
  },
  line: {
    flex: 1,
    width: 2,
    marginVertical: 4,
    backgroundColor: COLORS.divider,
  },
  lineDone: {
    backgroundColor: COLORS.teal,
  },
  body: {
    flex: 1,
    paddingTop: 1,
  },
  bodyGap: {
    paddingBottom: 18,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.dark,
  },
  titlePending: {
    color: COLORS.text,
  },
  description: {
    marginTop: 2,
    fontSize: 15,
    lineHeight: 21,
    color: COLORS.text,
  },
});

export default StepTimeline;

