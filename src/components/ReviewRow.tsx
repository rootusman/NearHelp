import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import Icon, {IconName} from './Icon';
import {COLORS} from '../constants/colors';

type Props = {
  caption: string;
  icon?: IconName;
  onEdit?: () => void;
  last?: boolean;
  children: React.ReactNode;
};

const ReviewRow = ({caption, icon, onEdit, last = false, children}: Props) => (
  <View style={[styles.row, !last && styles.divider]}>
    {icon ? (
      <View style={styles.iconBox}>
        <Icon name={icon} size={22} color={COLORS.brand} />
      </View>
    ) : null}

    <View style={styles.body}>
      <View style={styles.top}>
        <Text style={styles.caption}>{caption}</Text>
        {onEdit ? (
          <Pressable
            onPress={onEdit}
            hitSlop={10}
            accessibilityRole="button"
            accessibilityLabel={`Edit ${caption.toLowerCase()}`}>
            <Text style={styles.edit}>Edit</Text>
          </Pressable>
        ) : null}
      </View>
      <View style={styles.content}>{children}</View>
    </View>
  </View>
);

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    paddingVertical: 16,
  },
  divider: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.divider,
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 10,
    marginRight: 14,
    backgroundColor: COLORS.iconBlueBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  body: {
    flex: 1,
  },
  top: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 22,
  },
  caption: {
    flex: 1,
    marginRight: 8,
    fontSize: 13,
    letterSpacing: 1,
    color: COLORS.text,
  },
  edit: {
    fontSize: 16,
    fontWeight: '500',
    color: COLORS.brand,
  },
  content: {
    marginTop: 4,
  },
});

export default ReviewRow;