import React, {useEffect, useRef} from 'react';
import {
  Animated,
  Easing,
  Image,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import Svg, {Circle, Path} from 'react-native-svg';

type IconProps = {size?: number; color: string};

const svgProps = {
  viewBox: '0 0 24 24',
  fill: 'none',
  strokeWidth: 2,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
};

const ShieldCheckIcon = ({size = 22, color}: IconProps) => (
  <Svg width={size} height={size} stroke={color} {...svgProps}>
    <Path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    <Path d="M9 12l2 2 4-4" />
  </Svg>
);

const BoltIcon = ({size = 16, color}: IconProps) => (
  <Svg width={size} height={size} stroke={color} {...svgProps}>
    <Path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
  </Svg>
);

const VettedIcon = ({size = 16, color}: IconProps) => (
  <Svg width={size} height={size} stroke={color} {...svgProps}>
    <Path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    <Circle cx="12" cy="10" r="2.5" />
  </Svg>
);

const PinIcon = ({size = 16, color}: IconProps) => (
  <Svg width={size} height={size} stroke={color} {...svgProps}>
    <Path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z" />
    <Circle cx="12" cy="10" r="3" />
  </Svg>
);

type Props = {
  onFinish?: () => void;
  duration?: number;
};

const SplashScreen = ({onFinish, duration = 2500}: Props) => {
  const progress = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(progress, {
          toValue: 1,
          duration: 900,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(progress, {
          toValue: 0,
          duration: 900,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ]),
    );
    loop.start();

    const timer = setTimeout(() => onFinish?.(), duration);

    return () => {
      loop.stop();
      clearTimeout(timer);
    };
  }, [progress, onFinish, duration]);

  const scaleX = progress.interpolate({
    inputRange: [0, 1],
    outputRange: [0.35, 1],
  });
  const opacity = progress.interpolate({
    inputRange: [0, 1],
    outputRange: [0.6, 1],
  });

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      {/* Top bar */}
      <View style={styles.topBar}>
        <View style={styles.badge}>
          <View style={styles.badgeDot} />
          <Text style={styles.badgeText}>Verified Local Network</Text>
        </View>
        <ShieldCheckIcon size={22} color={COLORS.dark} />
      </View>

      {/* Center content */}
      <View style={styles.center}>
        <View style={styles.logoBox}>
          <Image
            source={require('../assets/logo.png')}
            style={{width: 44, height: 44}}
            resizeMode="contain"
          />
        </View>

        <Text style={styles.title}>NearHelp</Text>
        <Text style={styles.tagline}>Help, right next door</Text>

        <View style={styles.featuresRow}>
          <View style={styles.feature}>
            <BoltIcon color={COLORS.teal} />
            <Text style={styles.featureText}>Fast</Text>
          </View>
          <View style={styles.separator} />
          <View style={styles.feature}>
            <VettedIcon color={COLORS.primary} />
            <Text style={styles.featureText}>Vetted</Text>
          </View>
          <View style={styles.separator} />
          <View style={styles.feature}>
            <PinIcon color={COLORS.teal} />
            <Text style={styles.featureText}>Nearby</Text>
          </View>
        </View>
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <Animated.View
          style={[styles.progressBar, {opacity, transform: [{scaleX}]}]}
        />
        <Text style={styles.footerText}>Connecting your neighborhood</Text>
      </View>
    </View>
  );
};

const COLORS = {
  background: '#FCFCFD',
  dark: '#111827',
  text: '#374151',
  muted: '#6B7280',
  teal: '#0B7A63',
  tealDot: '#2DD4BF',
  primary: '#1241A8',
  pillBg: '#F3F5FF',
  pillBorder: '#E3E7F5',
  dot: '#D1D5DB',
  line: '#EEF0F3',
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingTop: StatusBar.currentHeight ?? 0,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.pillBg,
    borderWidth: 1,
    borderColor: COLORS.pillBorder,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  badgeDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.tealDot,
    marginRight: 8,
  },
  badgeText: {
    fontSize: 13,
    fontWeight: '500',
    color: COLORS.teal,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoBox: {
    width: 72,
    height: 72,
    borderRadius: 18,
    backgroundColor: '#F5F6FF',
    borderWidth: 1,
    borderColor: COLORS.pillBorder,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 28,
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    color: COLORS.dark,
    letterSpacing: -0.5,
  },
  tagline: {
    marginTop: 12,
    fontSize: 17,
    color: COLORS.text,
  },
  featuresRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 36,
  },
  feature: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  featureText: {
    marginLeft: 6,
    fontWeight: '500',
    color: COLORS.muted,
  },
  separator: {
    width: 5,
    height: 5,
    borderRadius: 3,
    backgroundColor: COLORS.dot,
    marginHorizontal: 12,
  },
  footer: {
    alignItems: 'center',
    paddingBottom: 28,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: COLORS.line,
  },
  progressBar: {
    width: 100,
    height: 4,
    borderRadius: 2,
    backgroundColor: COLORS.primary,
    marginBottom: 14,
  },
  footerText: {
    fontSize: 13,
    fontWeight: '500',
    color: COLORS.muted,
  },
});

export default SplashScreen;