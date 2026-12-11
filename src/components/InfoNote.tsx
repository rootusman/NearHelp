import React from 'react';
import {StyleProp, StyleSheet, Text, View, ViewStyle} from 'react-native';
import Icon, {IconName} from './Icon';
import {COLORS} from '../constants/colors';

type Props = {
  text: string;
  title?: string;
  icon?: IconName;
  style?: StyleProp<ViewStyle>;
};

const InfoNote = ({text, title, icon = 'shield', style}: Props) => (
  <View style={[styles.note, style]}>
    <Icon name={icon} size={20} color={COLORS.brand} />
    <View style={styles.body}>
      {title ? <Text style={styles.title}>{title}</Text> : null}
      <Text style={styles.text}>{text}</Text>
    </View>
  </View>
);

const styles = StyleSheet.create({
  note: {
    flexDirection: 'row',
    gap: 12,
    padding: 14,
    backgroundColor: COLORS.infoBg,
    borderWidth: 1,
    borderColor: COLORS.infoBorder,
    borderRadius: 12,
  },
  body: {
    flex: 1,
  },
  title: {
    marginBottom: 2,
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.dark,
  },
  text: {
    fontSize: 14,
    lineHeight: 20,
    color: COLORS.text,
  },
});

export default InfoNote;
