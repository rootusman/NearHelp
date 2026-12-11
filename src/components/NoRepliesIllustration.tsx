import React from 'react';
import {StyleSheet, Text, useWindowDimensions, View} from 'react-native';
import Icon from './Icon';
import {COLORS} from '../constants/colors';

const NoRepliesIllustration = () => {
  const {width} = useWindowDimensions();
  const u = (n: number) => n * (width / 360); // scales with screen width

  const outer = u(133);
  const inner = u(110);
  const box = u(73);
  const center = outer / 2;

  // A point on the ring, measured from the centre (angle in degrees, y up)
  const pointAt = (angle: number, radius: number, size: number) => {
    const rad = (angle * Math.PI) / 180;
    return {
      left: center + radius * Math.cos(rad) - size / 2,
      top: center - radius * Math.sin(rad) - size / 2,
    };
  };

  const tealSize = u(12);
  const greySize = u(6);

  return (
    <View style={{width: outer, height: outer}}>
      {/* rings */}
      <View
        style={[
          styles.circle,
          styles.outerRing,
          {width: outer, height: outer, borderRadius: outer / 2},
        ]}
      />
      <View
        style={[
          styles.circle,
          styles.innerRing,
          {
            width: inner,
            height: inner,
            borderRadius: inner / 2,
            left: (outer - inner) / 2,
            top: (outer - inner) / 2,
          },
        ]}
      />

      {/* small dots on the rings */}
      <View
        style={[
          styles.tealDot,
          {
            width: tealSize,
            height: tealSize,
            borderRadius: tealSize / 2,
            ...pointAt(50, u(62), tealSize),
          },
        ]}
      />
      <View
        style={[
          styles.greyDot,
          {
            width: greySize,
            height: greySize,
            borderRadius: greySize / 2,
            ...pointAt(227, u(61), greySize),
          },
        ]}
      />

      {/* card */}
      <View
        style={[
          styles.box,
          {
            width: box,
            height: box,
            borderRadius: u(18),
            left: (outer - box) / 2,
            top: (outer - box) / 2,
          },
        ]}>
        <View style={{width: u(34), height: u(34)}}>
          <Icon name="hourglass" size={u(32)} color={COLORS.brand} />
          <View
            style={[
              styles.badge,
              {
                width: u(17),
                height: u(17),
                borderRadius: u(9),
                right: -u(6),
                bottom: -u(3),
              },
            ]}>
            <Icon name="search" size={u(10)} strokeWidth={2.6} color={COLORS.teal} />
          </View>
        </View>
        <Text style={styles.offers}>0 offers</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  circle: {
    position: 'absolute',
  },
  outerRing: {
    backgroundColor: COLORS.infoBg,
    borderWidth: 1.5,
    borderColor: COLORS.badgeBorder,
  },
  innerRing: {
    borderWidth: 1.5,
    borderColor: COLORS.successMid,
    backgroundColor: 'rgba(255, 255, 255, 0.35)',
  },
  tealDot: {
    position: 'absolute',
    backgroundColor: COLORS.dotTeal,
    borderWidth: 3,
    borderColor: COLORS.successMid,
  },
  greyDot: {
    position: 'absolute',
    backgroundColor: COLORS.dotInactive,
  },
  box: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: COLORS.white,
    borderWidth: 1.5,
    borderColor: COLORS.inputBorder,
    elevation: 2,
    shadowColor: '#1B2A6B',
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: {width: 0, height: 2},
  },
  badge: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.white,
    borderWidth: 1.5,
    borderColor: COLORS.teal,
  },
  offers: {
    fontSize: 13,
    color: COLORS.text,
  },
});

export default NoRepliesIllustration;