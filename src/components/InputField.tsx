import React, {useState} from 'react';
import {
  StyleProp,
  StyleSheet,
  TextInput,
  TextInputProps,
  View,
  ViewStyle,
} from 'react-native';
import {COLORS} from '../constants/colors';

type Props = Omit<TextInputProps, 'style'> & {
  left?: React.ReactNode;
  right?: React.ReactNode;
  containerStyle?: StyleProp<ViewStyle>;
};

const InputField = ({
  left,
  right,
  containerStyle,
  onFocus,
  onBlur,
  ...rest
}: Props) => {
  const [focused, setFocused] = useState(false);

  return (
    <View style={[styles.box, focused && styles.boxFocused, containerStyle]}>
      {left ? <View style={styles.left}>{left}</View> : null}
      <TextInput
        {...rest}
        style={styles.input}
        placeholderTextColor={COLORS.placeholder}
        onFocus={e => {
          setFocused(true);
          onFocus?.(e);
        }}
        onBlur={e => {
          setFocused(false);
          onBlur?.(e);
        }}
      />
      {right}
    </View>
  );
};

const styles = StyleSheet.create({
  box: {
    height: 48,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.inputBorder,
    borderRadius: 14,
    paddingHorizontal: 16,
  },
  boxFocused: {
    borderColor: COLORS.primary,
  },
  left: {
    marginRight: 12,
  },
  input: {
    flex: 1,
    paddingVertical: 0,
    fontSize: 17,
    color: COLORS.dark,
  },
});

export default InputField;