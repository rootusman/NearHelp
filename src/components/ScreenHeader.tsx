import React from 'react';
import {Pressable, StatusBar, StyleSheet, Text, View} from 'react-native';
import Icon from './Icon';
import {COLORS} from '../constants/colors';

type Props = {
  onBack: () => void;
  onSkip?: () => void;
  title?: string; // shows this instead of the "NearHelp" brand
  skipColor?: string;
  right?: React.ReactNode; // replaces "Skip"
};

const ScreenHeader = ({onBack, onSkip, title, skipColor, right}: Props) => (
  <View style={styles.wrap}>
    <View style={styles.header}>
      <Pressable
        onPress={onBack}
        hitSlop={12}
        style={styles.side}
        accessibilityLabel="Go back">
        <Icon name="arrowLeft" size={24} color={COLORS.dark} />
      </Pressable>

      {title ? (
        <Text style={styles.title}>{title}</Text>
      ) : (
        <Text style={styles.brand}>NearHelp</Text>
      )}

      {right ? (
        <View style={styles.custom}>{right}</View>
      ) : (
      <Pressable
        onPress={onSkip}
        disabled={!onSkip}
        hitSlop={12}
        style={[styles.side, styles.right]}>
        {onSkip ? (
          <Text style={[styles.skip, skipColor ? {color: skipColor} : null]}>
            Skip
          </Text>
        ) : null}
      </Pressable>
      )}
    </View>
    <View style={styles.line} />
  </View>
);

const styles = StyleSheet.create({
  wrap: {
    paddingTop: StatusBar.currentHeight ?? 0,
    backgroundColor: COLORS.background,
  },
  header: {
    height: 52,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  side: {
    width: 60,
    justifyContent: 'center',
  },
  right: {
    alignItems: 'flex-end',
  },
  custom: {
    minWidth: 60,
    alignItems: 'flex-end',
  },
  brand: {
    fontSize: 20,
    fontWeight: '800',
    color: COLORS.brand,
    letterSpacing: -0.3,
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    color: COLORS.dark,
  },
  skip: {
    fontSize: 16,
    color: COLORS.text,
  },
  line: {
    height: 1,
    backgroundColor: COLORS.divider,
  },
});

export default ScreenHeader;