import React from 'react';
import {StyleSheet, View} from 'react-native';
import {COLORS} from '../constants/colors';

const ScreenFooter = ({children}: {children: React.ReactNode}) => (
  <View style={styles.footer}>{children}</View>
);

const styles = StyleSheet.create({
  footer: {
    gap: 10,
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 16,
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: COLORS.divider,
  },
});

export default ScreenFooter;
