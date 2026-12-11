import React from 'react';
import {Image, StyleSheet, Text, View} from 'react-native';
import FloatingCard from './FloatingCard';
import {OnboardingItem} from '../data/onboardingData';
import {COLORS} from '../constants/colors';

type Props = {
  item: OnboardingItem;
  width: number;
};

const OnboardingSlide = ({item, width}: Props) => {
  const circle = width * 0.572;
  const glow = circle * 1.3;
  const stageHeight = width * 0.85;
  const circleTop = width * 0.133;
  const circleLeft = (width - circle) / 2;

  return (
    <View style={[styles.slide, {width}]}>
      <View style={styles.stageWrapper}>
        <View style={{width, height: stageHeight}}>
          {/* soft glow behind the circle */}
          <View
            style={{
              position: 'absolute',
              width: glow,
              height: glow,
              borderRadius: glow / 2,
              backgroundColor: COLORS.glow,
              opacity: 0.7,
              top: circleTop - (glow - circle) / 2,
              left: (width - glow) / 2,
            }}
          />

          {/* illustration */}
          <View
            style={[
              styles.circle,
              {
                width: circle,
                height: circle,
                borderRadius: circle / 2,
                top: circleTop,
                left: circleLeft,
              },
            ]}>
            <Image
              source={item.image}
              style={{width: circle, height: circle}}
              resizeMode="cover"
            />
          </View>

          {/* floating chips */}
          <FloatingCard
            data={item.chips.topRight}
            style={{top: 0, right: width * 0.08}}
          />
          <FloatingCard
            data={item.chips.left}
            style={{top: width * 0.297, left: width * 0.07}}
          />
          <FloatingCard
            data={item.chips.bottomRight}
            style={{top: width * 0.734, left: width * 0.552}}
          />
        </View>
      </View>

      <View style={styles.textBlock}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.description}>{item.description}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  slide: {
    flex: 1,
  },
  stageWrapper: {
    flex: 1,
    justifyContent: 'center',
  },
  circle: {
    position: 'absolute',
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
    backgroundColor: COLORS.white,
  },
  textBlock: {
    paddingHorizontal: 32,
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: COLORS.dark,
    textAlign: 'center',
  },
  description: {
    marginTop: 12,
    fontSize: 16,
    lineHeight: 24,
    color: COLORS.text,
    textAlign: 'center',
  },
});

export default OnboardingSlide; 