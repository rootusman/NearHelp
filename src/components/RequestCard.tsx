import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import Icon from './Icon';
import {ActiveRequest} from '../data/homeData';
import {formatTimeAgo} from '../utils/time';
import {COLORS} from '../constants/colors';

type Props = {
  request: ActiveRequest;
  onPress: () => void;
};

const RequestCard = ({request, onPress}: Props) => {
  const expired = request.status === 'expired';

  let chipText = 'Waiting for quotes';
  if (expired) {
    chipText = 'Expired';
  } else if (request.status === 'inProgress') {
    chipText = 'Booked';
  } else if (request.offers.length > 0) {
    chipText = `Quotes incoming (${request.offers.length})`;
  }

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      style={({pressed}) => [styles.card, pressed && styles.pressed]}>
      <View style={styles.topRow}>
        <View style={styles.meta}>
          <Text style={styles.metaText}>{request.category}</Text>
          <View style={styles.sep} />
          <Text style={styles.metaText}>{formatTimeAgo(request.createdAt)}</Text>
        </View>
        <Icon name="chevronRight" size={20} color={COLORS.dark} />
      </View>

      <Text style={styles.title}>{request.title}</Text>

      <View style={styles.divider} />

      <View style={styles.bottomRow}>
        <View style={[styles.chip, expired && styles.chipExpired]}>
          <View style={[styles.chipDot, expired && styles.chipDotExpired]} />
          <Text style={[styles.chipText, expired && styles.chipTextExpired]}>
            {chipText}
          </Text>
        </View>
        <View style={styles.location}>
          <Icon name="pin" size={16} color={COLORS.text} />
          <Text style={styles.locationText}>{request.areaName}</Text>
        </View>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.inputBorder,
    borderRadius: 14,
    padding: 16,
  },
  pressed: {
    backgroundColor: COLORS.rowSelected,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  meta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  metaText: {
    fontSize: 13,
    color: COLORS.text,
  },
  sep: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: COLORS.dotInactive,
    marginHorizontal: 8,
  },
  title: {
    marginTop: 8,
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.dark,
  },
  divider: {
    marginTop: 16,
    height: 1,
    backgroundColor: COLORS.divider,
  },
  bottomRow: {
    marginTop: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 999,
    backgroundColor: COLORS.iconTealBg,
    borderWidth: 1,
    borderColor: COLORS.dotRing,
  },
  chipExpired: {
    backgroundColor: COLORS.dangerBg,
    borderColor: COLORS.dangerRing,
  },
  chipDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: COLORS.teal,
  },
  chipDotExpired: {
    backgroundColor: COLORS.errorStrong,
  },
  chipText: {
    fontSize: 13,
    fontWeight: '500',
    color: COLORS.teal,
  },
  chipTextExpired: {
    color: COLORS.errorStrong,
  },
  location: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  locationText: {
    fontSize: 14,
    color: COLORS.text,
  },
});

export default RequestCard;