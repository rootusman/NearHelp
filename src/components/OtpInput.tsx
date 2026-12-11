import React, {useEffect, useRef, useState} from 'react';
import {Animated, Pressable, StyleSheet, Text, TextInput, View} from 'react-native';
import {COLORS} from '../constants/colors';

type Props = {
  value: string;
  onChange: (value: string) => void;
  length?: number;
  hasError?: boolean;
  autoFocus?: boolean;
  onComplete?: (code: string) => void;
};

const OtpInput = ({
  value,
  onChange,
  length = 6,
  hasError = false,
  autoFocus = true,
  onComplete,
}: Props) => {
  const inputRef = useRef<React.ElementRef<typeof TextInput>>(null);
  const [focused, setFocused] = useState(false);
  const blink = useRef(new Animated.Value(1)).current;
  const shake = useRef(new Animated.Value(0)).current;

  // Blinking cursor
  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(blink, {toValue: 0, duration: 500, useNativeDriver: true}),
        Animated.timing(blink, {toValue: 1, duration: 500, useNativeDriver: true}),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [blink]);

  // Shake when an error appears
  useEffect(() => {
    if (hasError) {
      Animated.sequence([
        Animated.timing(shake, {toValue: 8, duration: 60, useNativeDriver: true}),
        Animated.timing(shake, {toValue: -8, duration: 60, useNativeDriver: true}),
        Animated.timing(shake, {toValue: 6, duration: 60, useNativeDriver: true}),
        Animated.timing(shake, {toValue: -6, duration: 60, useNativeDriver: true}),
        Animated.timing(shake, {toValue: 0, duration: 60, useNativeDriver: true}),
      ]).start();
    }
  }, [hasError, shake]);

  const handleChange = (text: string) => {
    const digits = text.replace(/\D/g, '').slice(0, length);
    onChange(digits);
    if (digits.length === length) {
      onComplete?.(digits);
    }
  };

  const activeIndex = Math.min(value.length, length - 1);

  return (
    <Animated.View style={{transform: [{translateX: shake}]}}>
      <Pressable onPress={() => inputRef.current?.focus()} style={styles.row}>
        {Array.from({length}).map((_, i) => {
          const char = value[i];
          const isActive = focused && !hasError && i === activeIndex;
          return (
            <View key={i} style={[styles.wrap, isActive && styles.wrapActive]}>
              <View
                style={[
                  styles.cell,
                  isActive && styles.cellActive,
                  hasError && styles.cellError,
                ]}>
                {char ? (
                  <Text style={styles.digit}>{char}</Text>
                ) : isActive ? (
                  <Animated.View style={[styles.caret, {opacity: blink}]} />
                ) : (
                  <View style={styles.dot} />
                )}
              </View>
            </View>
          );
        })}

        <TextInput
          ref={inputRef}
          value={value}
          onChangeText={handleChange}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          style={styles.hiddenInput}
          maxLength={length}
          keyboardType="number-pad"
          autoFocus={autoFocus}
          caretHidden
          autoComplete="sms-otp"
          textContentType="oneTimeCode"
          accessibilityLabel="Verification code"
        />
      </Pressable>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    marginHorizontal: -3,
  },
  wrap: {
    flex: 1,
    padding: 3,
    borderRadius: 17,
  },
  wrapActive: {
    backgroundColor: COLORS.ringFocus,
  },
  cell: {
    height: 52,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.inputBorder,
    borderRadius: 14,
  },
  cellActive: {
    borderWidth: 2,
    borderColor: COLORS.primary,
  },
  cellError: {
    borderWidth: 2,
    borderColor: COLORS.errorStrong,
    backgroundColor: COLORS.errorBg,
  },
  digit: {
    fontSize: 24,
    fontWeight: '600',
    color: COLORS.dark,
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: COLORS.otpDot,
  },
  caret: {
    width: 2,
    height: 26,
    borderRadius: 1,
    backgroundColor: COLORS.primary,
  },
  hiddenInput: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    opacity: 0,
  },
});

export default OtpInput;