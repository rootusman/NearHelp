import React from 'react';
import {Image, Pressable, StyleSheet, Text, View} from 'react-native';
import Icon from './Icon';
import {getInitials} from '../utils/name';
import {COLORS} from '../constants/colors';

const AVATAR = 46;

type Props = {
  name: string;
  email: string;
  photoUri?: string | null;
  onPress: () => void;
};

const ProfileRow = ({name, email, photoUri, onPress}: Props) => (
  <Pressable
    onPress={onPress}
    accessibilityRole="button"
    accessibilityLabel="Open profile"
    style={({pressed}) => [styles.row, pressed && styles.pressed]}>
    {photoUri ? (
      <Image source={{uri: photoUri}} style={styles.avatar} />
    ) : (
      <View style={[styles.avatar, styles.avatarFallback]}>
        <Text style={styles.initials}>{getInitials(name)}</Text>
      </View>
    )}

    <View style={styles.body}>
      <Text style={styles.name} numberOfLines={1}>
        {name}
      </Text>
      <Text style={styles.email} numberOfLines={1}>
        {email}
      </Text>
    </View>

    <Icon name="chevronRight" size={20} color={COLORS.muted} />
  </Pressable>
);

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 16,
    backgroundColor: COLORS.white,
  },
  pressed: {
    backgroundColor: COLORS.rowSelected,
  },
  avatar: {
    width: AVATAR,
    height: AVATAR,
    borderRadius: AVATAR / 2,
  },
  avatarFallback: {
    backgroundColor: COLORS.iconBlueBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  initials: {
    fontSize: 17,
    fontWeight: '700',
    color: COLORS.primary,
  },
  body: {
    flex: 1,
    marginLeft: 16,
    marginRight: 10,
  },
  name: {
    fontSize: 19,
    fontWeight: '600',
    color: COLORS.dark,
  },
  email: {
    marginTop: 2,
    fontSize: 15,
    color: COLORS.text,
  },
});

export default ProfileRow;