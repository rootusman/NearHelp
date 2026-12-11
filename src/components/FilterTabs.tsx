import React from 'react';
import {Pressable, ScrollView, StyleSheet, Text} from 'react-native';
import {COLORS} from '../constants/colors';

type Props<T extends string> = {
  options: {key: T; label: string}[];
  value: T;
  onChange: (key: T) => void;
};

function FilterTabs<T extends string>({options, value, onChange}: Props<T>) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={styles.scroll}
      contentContainerStyle={styles.row}>
      {options.map(option => {
        const selected = option.key === value;
        return (
          <Pressable
            key={option.key}
            onPress={() => onChange(option.key)}
            accessibilityRole="tab"
            accessibilityLabel={option.label}
            accessibilityState={{selected}}
            style={[styles.tab, selected && styles.tabSelected]}>
            <Text style={[styles.label, selected && styles.labelSelected]}>
              {option.label}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flexGrow: 0,
    flexShrink: 0,
  },
  row: {
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  tab: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.inputBorder,
    borderRadius: 999,
  },
  tabSelected: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  label: {
    fontSize: 15,
    fontWeight: '500',
    color: COLORS.text,
  },
  labelSelected: {
    color: COLORS.white,
  },
});

export default FilterTabs;
