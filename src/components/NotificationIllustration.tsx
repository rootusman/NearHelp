import React from 'react';
import {StyleSheet, useWindowDimensions, View} from 'react-native';
import Icon from './Icon';
import {COLORS} from '../constants/colors';

const NotificationIllustration = () => {
  const {width} = useWindowDimensions();
  const u = (n: number) => n * (width / 360); // scales with screen width

  const outer = u(133);
  const mid = u(111);
  const box = u(88);

  return (
    <View
      style={[
        styles.stage,
        {width: outer, height: outer},
      ]}>
      <View
        style={{
          position: 'absolute',
          width: outer,
          height: outer,
          borderRadius: outer / 2,
          backgroundColor: COLORS.ringOuter,
        }}
      />
      <View
        style={{
          position: 'absolute',
          width: mid,
          height: mid,
          borderRadius: mid / 2,
          backgroundColor: COLORS.ringInner,
        }}
      />

      <View
        style={[
          styles.box,
          {width: box, height: box, borderRadius: u(22)},
        ]}>
        <Icon name="bell" size={u(30)} color={COLORS.primary} />
        <View
          style={[
            styles.dot,
            {
              width: u(18),
              height: u(18),
              borderRadius: u(9),
              top: -u(7),
              right: -u(7),
            },
          ]}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  stage: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  box: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.white,
    borderWidth: 1.5,
    borderColor: COLORS.boxBorder,
    elevation: 3,
    shadowColor: '#1B2A6B',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: {width: 0, height: 3},
  },
  dot: {
    position: 'absolute',
    backgroundColor: COLORS.dotTeal,
    borderWidth: 3,
    borderColor: COLORS.dotRing,
  },
});

export default NotificationIllustration;