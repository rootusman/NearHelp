import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import Icon, {IconName} from './Icon';
import {COLORS} from '../constants/colors';

type Props = {
  icon: IconName;
  tone: 'blue' | 'teal';
  title: string;
  description: string;
  selected: boolean;
  onPress: () => void;
};

const RoleCard = ({icon, tone, title, description, selected, onPress}: Props) => {
  const isTeal = tone === 'teal';

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="radio"
      accessibilityState={{selected}}
      style={[styles.ring, selected && styles.ringActive]}>
      <View style={[styles.card, selected && styles.cardActive]}>
        <View
          style={[
            styles.iconCircle,
            {backgroundColor: isTeal ? COLORS.iconTealBg : COLORS.iconBlueBg},
          ]}>
          <Icon
            name={icon}
            size={24}
            color={isTeal ? COLORS.teal : COLORS.primary}
          />
        </View>

        <View style={styles.body}>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.description}>{description}</Text>
        </View>

        {selected ? (
          <View style={styles.checked}>
            <Icon name="check" size={14} strokeWidth={3} color={COLORS.white} />
          </View>
        ) : (
          <View style={styles.radio} />
        )}
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  ring: {
    marginHorizontal: -3,
    padding: 3,
    borderRadius: 22,
  },
  ringActive: {
    backgroundColor: COLORS.ringFocus,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.dotInactive,
    borderRadius: 18,
    padding: 17,
  },
  cardActive: {
    borderWidth: 2,
    borderColor: COLORS.primary,
    padding: 16,
  },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  body: {
    flex: 1,
    marginLeft: 16,
    marginRight: 10,
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    color: COLORS.dark,
  },
  description: {
    marginTop: 6,
    fontSize: 16,
    lineHeight: 24,
    color: COLORS.text,
  },
  checked: {
    width: 24,
    height: 24,
    borderRadius: 12,
    marginTop: 2,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radio: {
    width: 24,
    height: 24,
    borderRadius: 12,
    marginTop: 2,
    borderWidth: 1.5,
    borderColor: COLORS.dotInactive,
    backgroundColor: COLORS.white,
  },
});

export default RoleCard;