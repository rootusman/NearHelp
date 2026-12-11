import React from 'react';
import {StyleSheet, Text, useWindowDimensions, View} from 'react-native';
import Svg, {Defs, LinearGradient, Rect, Stop} from 'react-native-svg';
import Icon from './Icon';
import {COLORS} from '../constants/colors';

const GradientBar = ({height}: {height: number}) => (
  <Svg
    width="100%"
    height={height}
    viewBox="0 0 100 4"
    preserveAspectRatio="none">
    <Defs>
      <LinearGradient id="bar" x1="0" y1="0" x2="1" y2="0">
        <Stop offset="0" stopColor={COLORS.primary} />
        <Stop offset="1" stopColor={COLORS.teal} />
      </LinearGradient>
    </Defs>
    <Rect x="0" y="0" width="100" height="4" fill="url(#bar)" />
  </Svg>
);

const EmailIllustration = () => {
  const {width} = useWindowDimensions();
  const s = width / 360; // everything scales with screen width
  const u = (n: number) => n * s;

  const glowLayers = [u(310), u(240), u(175)];

  return (
    <View style={[styles.stage, {height: u(250)}]}>
      {/* soft glow, three layers */}
      {glowLayers.map(size => (
        <View
          key={size}
          style={{
            position: 'absolute',
            width: size,
            height: size,
            borderRadius: size / 2,
            backgroundColor: COLORS.glow,
            opacity: 0.4,
          }}
        />
      ))}

      {/* card */}
      <View
        style={[
          styles.card,
          {
            width: u(162),
            height: u(133),
            borderRadius: u(18),
          },
        ]}>
        <View
          style={[
            styles.panel,
            {
              top: u(12),
              left: u(12),
              right: u(12),
              bottom: u(12),
              borderRadius: u(10),
            },
          ]}>
          <View style={styles.barWrap}>
            <GradientBar height={u(3)} />
          </View>

          <View
            style={[
              styles.mailCircle,
              {width: u(45), height: u(45), borderRadius: u(23)},
            ]}>
            <Icon name="mail" size={u(24)} color={COLORS.primary} />
            <View
              style={[
                styles.notifDot,
                {
                  width: u(9),
                  height: u(9),
                  borderRadius: u(5),
                  top: u(8),
                  right: u(6),
                },
              ]}
            />
          </View>

          <View style={[styles.progressRow, {marginTop: u(10)}]}>
            <View style={[styles.tealDot, {width: u(5), height: u(5)}]} />
            <View
              style={[
                styles.pill,
                {width: u(22), height: u(4), marginHorizontal: u(4)},
              ]}
            />
            <View style={[styles.tealDot, {width: u(5), height: u(5)}]} />
          </View>
        </View>

        {/* verified seal */}
        <View
          style={[
            styles.seal,
            {
              width: u(30),
              height: u(30),
              borderRadius: u(15),
              top: -u(15),
              right: -u(15),
            },
          ]}>
          <Icon name="badgeCheck" size={u(16)} color={COLORS.dark} />
        </View>

        {/* Vetted Help pill */}
        <View
          style={[
            styles.vetted,
            {left: -u(8), bottom: -u(10), paddingHorizontal: u(10)},
          ]}>
          <Icon name="shield" size={13} color={COLORS.white} />
          <Text style={styles.vettedText}>Vetted Help</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  stage: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  card: {
    backgroundColor: COLORS.white,
    borderWidth: 1.5,
    borderColor: COLORS.cardBorder,
    elevation: 4,
    shadowColor: '#1B2A6B',
    shadowOpacity: 0.1,
    shadowRadius: 10,
    shadowOffset: {width: 0, height: 4},
  },
  panel: {
    position: 'absolute',
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.infoBg,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
  },
  barWrap: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
  },
  mailCircle: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.iconBlueBg,
  },
  notifDot: {
    position: 'absolute',
    backgroundColor: COLORS.primary,
  },
  progressRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  tealDot: {
    borderRadius: 3,
    backgroundColor: COLORS.teal,
  },
  pill: {
    borderRadius: 2,
    backgroundColor: COLORS.pillTrack,
  },
  seal: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.mint,
    borderWidth: 2,
    borderColor: COLORS.white,
    elevation: 3,
  },
  vetted: {
    position: 'absolute',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    height: 28,
    borderRadius: 14,
    backgroundColor: COLORS.primary,
  },
  vettedText: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.white,
  },
});

export default EmailIllustration;