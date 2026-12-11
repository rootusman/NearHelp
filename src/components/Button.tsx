import React from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleProp,
  StyleSheet,
  Text,
  ViewStyle,
} from 'react-native';
import Icon, {IconName} from './Icon';
import {COLORS} from '../constants/colors';

type Variant = 'primary' | 'outline' | 'danger' | 'teal';

type Props = {
  label: string;
  onPress: () => void;
  variant?: Variant;
  icon?: IconName; // before the label
  iconRight?: IconName; // after the label
  compact?: boolean;
  disabled?: boolean;
  loading?: boolean;
  accessibilityLabel?: string;
  style?: StyleProp<ViewStyle>;
};

const BACKGROUNDS: Record<Variant, string> = {
  primary: COLORS.primary,
  outline: COLORS.white,
  danger: COLORS.error,
  teal: COLORS.teal,
};

const Button = ({
  label,
  onPress,
  variant = 'primary',
  icon,
  iconRight,
  compact = false,
  disabled = false,
  loading = false,
  accessibilityLabel,
  style,
}: Props) => {
  const color = variant === 'outline' ? COLORS.dark : COLORS.white;

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || loading}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityState={{disabled: disabled || loading}}
      style={({pressed}) => [
        styles.button,
        compact && styles.compact,
        {backgroundColor: BACKGROUNDS[variant]},
        variant === 'outline' && styles.outline,
        (pressed || disabled) && styles.faded,
        style,
      ]}>
      {loading ? (
        <ActivityIndicator color={color} />
      ) : (
        <>
          {icon ? <Icon name={icon} size={20} color={color} /> : null}
          <Text
            style={[styles.label, compact && styles.labelCompact, {color}]}
            numberOfLines={1}>
            {label}
          </Text>
          {iconRight ? <Icon name={iconRight} size={18} color={color} /> : null}
        </>
      )}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  button: {
    height: 52,
    paddingHorizontal: 16,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  compact: {
    height: 44,
    borderRadius: 10,
    gap: 8,
  },
  outline: {
    borderWidth: 1,
    borderColor: COLORS.dotInactive,
  },
  faded: {
    opacity: 0.6,
  },
  label: {
    flexShrink: 1,
    fontSize: 18,
    fontWeight: '600',
  },
  labelCompact: {
    fontSize: 16,
    fontWeight: '500',
  },
});

export default Button;
