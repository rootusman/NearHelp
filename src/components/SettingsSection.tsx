import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {COLORS} from '../constants/colors';

type Props = {
  title: string;
  children: React.ReactNode;
};

const SettingsSection = ({title, children}: Props) => {
  const items = React.Children.toArray(children);

  return (
    <View style={styles.wrap}>
      <Text style={styles.title}>{title}</Text>
      <View style={styles.card}>
        {items.map((child, i) => (
          <View key={i} style={i < items.length - 1 ? styles.divider : undefined}>
            {child}
          </View>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrap: {
    marginTop: 26,
  },
  title: {
    marginLeft: 6,
    marginBottom: 10,
    fontSize: 14,
    letterSpacing: 1.2,
    color: COLORS.text,
  },
  card: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.inputBorder,
    borderRadius: 16,
    overflow: 'hidden',
  },
  divider: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.divider,
  },
});

export default SettingsSection;