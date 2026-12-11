import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {COLORS} from '../constants/colors';

type Strength = {level: 0 | 1 | 2 | 3; label: string; color: string};

export const getPasswordStrength = (password: string): Strength => {
  if (!password) {
    return {level: 0, label: '', color: COLORS.muted};
  }

  let score = 0;
  if (password.length >= 8) score++;
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score++;
  if (/\d/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;

  if (password.length < 8 || score < 2) {
    return {level: 1, label: 'Weak', color: COLORS.error};
  }
  if (score === 4 || (score === 3 && password.length >= 12)) {
    return {level: 3, label: 'Strong', color: COLORS.teal};
  }
  return {level: 2, label: 'Good', color: COLORS.teal};
};

type Props = {
  password: string;
};

const PasswordStrength = ({password}: Props) => {
  const strength = getPasswordStrength(password);

  return (
    <View style={styles.wrap}>
      <View style={styles.bars}>
        {[1, 2, 3].map(i => (
          <View
            key={i}
            style={[
              styles.bar,
              {
                backgroundColor:
                  i <= strength.level ? strength.color : COLORS.strengthOff,
              },
            ]}
          />
        ))}
      </View>
      <View style={styles.row}>
        <Text style={styles.text}>
          Strength:{' '}
          <Text style={{color: strength.color, fontWeight: '500'}}>
            {strength.label || '—'}
          </Text>
        </Text>
        <Text style={styles.text}>8+ characters</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrap: {
    marginTop: 12,
  },
  bars: {
    flexDirection: 'row',
    gap: 10,
  },
  bar: {
    flex: 1,
    height: 4,
    borderRadius: 2,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  text: {
    fontSize: 14,
    color: COLORS.muted,
  },
});

export default PasswordStrength;