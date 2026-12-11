import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import Icon from './Icon';
import {COLORS} from '../constants/colors';

type Props = {
  title: string;
  description: string;
  selected: boolean;
  onPress: () => void;
};

const IssueOption = ({title, description, selected, onPress}: Props) => (
  <Pressable
    onPress={onPress}
    accessibilityRole="radio"
    accessibilityState={{selected}}
    style={[styles.card, selected && styles.cardSelected]}>
    {selected ? (
      <View style={styles.checked}>
        <Icon name="check" size={14} strokeWidth={3} color={COLORS.white} />
      </View>
    ) : (
      <View style={styles.radio} />
    )}

    <View style={styles.body}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.description}>{description}</Text>
    </View>
  </Pressable>
);

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 16,
    backgroundColor: COLORS.white,
    borderWidth: 1.5,
    borderColor: COLORS.inputBorder,
    borderRadius: 16,
  },
  cardSelected: {
    borderColor: COLORS.primary,
  },
  radio: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: COLORS.dotInactive,
    backgroundColor: COLORS.white,
  },
  checked: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  body: {
    flex: 1,
    marginLeft: 14,
  },
  title: {
    fontSize: 17,
    fontWeight: '500',
    color: COLORS.dark,
  },
  description: {
    marginTop: 3,
    fontSize: 14,
    lineHeight: 20,
    color: COLORS.text,
  },
});

export default IssueOption;