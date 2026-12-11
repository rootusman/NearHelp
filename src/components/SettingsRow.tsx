import React from 'react';
import {Pressable, StyleSheet, Switch, Text, View} from 'react-native';
import Icon, {IconName} from './Icon';
import {COLORS} from '../constants/colors';

type Props = {
  icon: IconName;
  label: string;
  value?: string; // right-side text, e.g. "English (US)"
  onPress?: () => void;
  switchValue?: boolean; // when set, the row shows a switch
  onSwitchChange?: (value: boolean) => void;
};

const SettingsRow = ({
  icon,
  label,
  value,
  onPress,
  switchValue,
  onSwitchChange,
}: Props) => {
  const hasSwitch = switchValue !== undefined;

  return (
    <Pressable
      onPress={hasSwitch ? () => onSwitchChange?.(!switchValue) : onPress}
      accessibilityRole={hasSwitch ? 'switch' : 'button'}
      accessibilityState={hasSwitch ? {checked: switchValue} : undefined}
      style={({pressed}) => [styles.row, pressed && styles.pressed]}>
      <Icon name={icon} size={24} color={COLORS.muted} strokeWidth={1.7} />
      <Text style={styles.label}>{label}</Text>

      {hasSwitch ? (
        <Switch
          value={switchValue}
          onValueChange={onSwitchChange}
          trackColor={{false: COLORS.divider, true: COLORS.primary}}
          thumbColor={COLORS.white}
          ios_backgroundColor={COLORS.divider}
        />
      ) : (
        <View style={styles.right}>
          {value ? <Text style={styles.value}>{value}</Text> : null}
          <Icon name="chevronRight" size={20} color={COLORS.muted} />
        </View>
      )}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  row: {
    minHeight: 52,
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 16,
    backgroundColor: COLORS.white,
  },
  pressed: {
    backgroundColor: COLORS.rowSelected,
  },
  label: {
    flex: 1,
    marginLeft: 16,
    fontSize: 17,
    color: COLORS.dark,
  },
  right: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  value: {
    fontSize: 16,
    color: COLORS.text,
  },
});

export default SettingsRow;