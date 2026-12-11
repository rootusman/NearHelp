import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import Icon, {IconName} from './Icon';
import {COLORS} from '../constants/colors';

type Props = {
  tone: 'danger' | 'neutral';
  icon: IconName;
  title: string;
  badge?: string;
  description: string;
  selected: boolean;
  onPress: () => void;
};

const UrgencyCard = ({
  tone,
  icon,
  title,
  badge,
  description,
  selected,
  onPress,
}: Props) => {
  const danger = tone === 'danger';
  const accent = danger ? COLORS.error : COLORS.primary;
  const ring = danger ? COLORS.dangerRing : COLORS.ringFocus;

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="radio"
      accessibilityState={{selected}}
      style={[styles.ring, selected && {backgroundColor: ring}]}>
      <View style={[styles.card, selected && {borderColor: accent}]}>
        <View
          style={[
            styles.iconBox,
            {backgroundColor: danger ? COLORS.dangerBg : COLORS.segmentBg},
          ]}>
          <Icon
            name={icon}
            size={24}
            color={danger ? COLORS.error : COLORS.text}
          />
        </View>

        <View style={styles.body}>
          <View style={styles.titleRow}>
            <Text style={styles.title}>{title}</Text>
            {badge ? (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{badge}</Text>
              </View>
            ) : null}
          </View>
          <Text style={styles.description}>{description}</Text>
        </View>

        <View
          style={[
            styles.radio,
            selected && {borderColor: accent, borderWidth: 2},
          ]}>
          {selected ? (
            <View style={[styles.radioDot, {backgroundColor: accent}]} />
          ) : null}
        </View>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  ring: {
    marginHorizontal: -3,
    padding: 3,
    borderRadius: 20,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 15,
    backgroundColor: COLORS.white,
    borderWidth: 1.5,
    borderColor: COLORS.inputBorder,
    borderRadius: 17,
  },
  iconBox: {
    width: 46,
    height: 46,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  body: {
    flex: 1,
    marginLeft: 16,
    marginRight: 8,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 10,
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    color: COLORS.dark,
  },
  badge: {
    paddingVertical: 2,
    paddingHorizontal: 10,
    borderRadius: 999,
    backgroundColor: COLORS.dangerBadge,
  },
  badgeText: {
    fontSize: 13,
    fontWeight: '500',
    color: COLORS.errorStrong,
  },
  description: {
    marginTop: 4,
    fontSize: 15,
    color: COLORS.text,
  },
  radio: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: COLORS.dotInactive,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
});

export default UrgencyCard;