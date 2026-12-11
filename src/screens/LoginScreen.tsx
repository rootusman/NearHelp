import React, {useState} from 'react';
import {
  ActivityIndicator,
  Image,
  Keyboard,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import Checkbox from '../components/Checkbox';
import CountryPicker from '../components/CountryPicker';
import Icon from '../components/Icon';
import InputField from '../components/InputField';
import ScreenHeader from '../components/ScreenHeader';
import SegmentedTabs, {TabOption} from '../components/SegmentedTabs';
import SocialButton from '../components/SocialButton';
import {COUNTRIES, Country} from '../data/countries';
import {useDraftState} from '../hooks/useDraftState';
import {COLORS} from '../constants/colors';

export type LoginMethod = 'phone' | 'email';

export type LoginPayload =
  | {method: 'phone'; value: string; dial: string}
  | {method: 'email'; value: string; password: string; remember: boolean};

type Props = {
  onBack: () => void;
  onSkip?: () => void;
  /** Return a string to show it as an error (e.g. "Incorrect email or password"). */
  onSubmit: (payload: LoginPayload) => Promise<string | void> | string | void;
  onForgotPassword: (email: string) => void;
  onSignUp: () => void;
  onGoogle?: () => void;
  onApple?: () => void;
  initialMethod?: LoginMethod;
  initialEmail?: string;
};

const TAB_OPTIONS: TabOption<LoginMethod>[] = [
  {key: 'phone', label: 'Phone number'},
  {key: 'email', label: 'Email'},
];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const LoginScreen = ({
  onBack,
  onSkip,
  onSubmit,
  onForgotPassword,
  onSignUp,
  onGoogle,
  onApple,
  initialMethod = 'email',
  initialEmail = '',
}: Props) => {
  const [method, setMethod] = useDraftState<LoginMethod>(
    'login.method',
    initialMethod,
  );
  const [country, setCountry] = useDraftState<Country>(
    'login.country',
    COUNTRIES[0],
  );
  const [phone, setPhone] = useDraftState('login.phone', '');
  const [email, setEmail] = useDraftState('login.email', initialEmail);
  const [password, setPassword] = useDraftState('login.password', '');
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useDraftState('login.remember', true); // checked by default, as in the design
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const isPhone = method === 'phone';

  const validate = (): string | null => {
    if (isPhone) {
      if (phone.length < 7 || phone.length > 15) {
        return 'Enter a valid phone number';
      }
      return null;
    }
    if (!EMAIL_REGEX.test(email.trim())) {
      return 'Enter a valid email address';
    }
    if (password.length === 0) {
      return 'Enter your password';
    }
    return null;
  };

  const handleSubmit = async () => {
    if (loading) {
      return;
    }
    Keyboard.dismiss();

    const message = validate();
    setError(message);
    if (message) {
      return;
    }

    setLoading(true);
    try {
      const result = isPhone
        ? await onSubmit({
            method: 'phone',
            value: `${country.dial}${phone}`,
            dial: country.dial,
          })
        : await onSubmit({
            method: 'email',
            value: email.trim(),
            password,
            remember,
          });
      if (typeof result === 'string') {
        setError(result);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleMethodChange = (next: LoginMethod) => {
    setMethod(next);
    setError(null);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <ScreenHeader onBack={onBack} onSkip={onSkip} />

      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>
        {/* Logo */}
        <View style={styles.logoBox}>
          <Image
            source={require('../assets/logo.png')}
            style={styles.logo}
            resizeMode="contain"
          />
        </View>

        <Text style={styles.title}>Welcome back to NearHelp</Text>
        <Text style={styles.subtitle}>
          Log in to connect with trusted neighbors and pros in seconds.
        </Text>

        {/* Phone / Email switch */}
        <View style={styles.tabsWrap}>
          <SegmentedTabs
            options={TAB_OPTIONS}
            value={method}
            onChange={handleMethodChange}
          />
        </View>

        {isPhone ? (
          <>
            <Text style={styles.label}>Phone number</Text>
            <View style={styles.phoneRow}>
              <CountryPicker value={country} onChange={setCountry} />
              <InputField
                containerStyle={styles.phoneInput}
                value={phone}
                onChangeText={text => {
                  setPhone(text.replace(/\D/g, ''));
                  setError(null);
                }}
                placeholder="300 1234567"
                keyboardType="phone-pad"
                maxLength={15}
              />
            </View>
            <View style={styles.hintRow}>
              <Icon
                name="info"
                size={16}
                color={error ? COLORS.error : COLORS.muted}
              />
              <Text style={[styles.hint, error ? styles.hintError : null]}>
                {error ?? "We'll send a 6-digit code to log you in"}
              </Text>
            </View>
          </>
        ) : (
          <>
            <Text style={styles.label}>Email address</Text>
            <InputField
              value={email}
              onChangeText={text => {
                setEmail(text);
                setError(null);
              }}
              placeholder="you@example.com"
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              left={<Icon name="mail" size={22} color={COLORS.muted} />}
            />

            <Text style={[styles.label, styles.labelSecond]}>Password</Text>
            <InputField
              value={password}
              onChangeText={text => {
                setPassword(text);
                setError(null);
              }}
              placeholder="Enter your password"
              secureTextEntry={!showPassword}
              autoCapitalize="none"
              autoCorrect={false}
              left={<Icon name="lock" size={22} color={COLORS.muted} />}
              right={
                <Pressable
                  onPress={() => setShowPassword(v => !v)}
                  hitSlop={12}
                  accessibilityLabel={
                    showPassword ? 'Hide password' : 'Show password'
                  }>
                  <Icon
                    name={showPassword ? 'eye' : 'eyeOff'}
                    size={24}
                    color={COLORS.muted}
                  />
                </Pressable>
              }
            />

            <View style={styles.optionsRow}>
              <View style={styles.rememberRow}>
                <Checkbox
                  checked={remember}
                  onToggle={() => setRemember(v => !v)}
                />
                <Text style={styles.rememberText}>Remember me</Text>
              </View>
              <Pressable
                onPress={() => onForgotPassword(email.trim())}
                hitSlop={10}
                accessibilityRole="link">
                <Text style={styles.forgot}>Forgot password?</Text>
              </Pressable>
            </View>

            {error ? <Text style={styles.errorText}>{error}</Text> : null}
          </>
        )}

        {/* Log in button */}
        <Pressable
          onPress={handleSubmit}
          disabled={loading}
          style={({pressed}) => [styles.button, pressed && styles.pressed]}>
          {loading ? (
            <ActivityIndicator color={COLORS.white} />
          ) : (
            <>
              <Text style={styles.buttonText}>
                {isPhone ? 'Send OTP' : 'Log in'}
              </Text>
              <Icon name="arrowRight" size={20} color={COLORS.white} />
            </>
          )}
        </Pressable>

        {/* Social */}
        <View style={styles.orRow}>
          <View style={styles.orLine} />
          <Text style={styles.orText}>or continue with</Text>
          <View style={styles.orLine} />
        </View>

        <View style={styles.socialRow}>
          <SocialButton provider="google" onPress={() => onGoogle?.()} />
          <SocialButton provider="apple" onPress={() => onApple?.()} />
        </View>

        {/* Secure login note */}
        <View style={styles.secure}>
          <View style={styles.secureIcon}>
            <Icon name="shield" size={22} color={COLORS.teal} />
          </View>
          <View style={styles.secureBody}>
            <View style={styles.secureTitleRow}>
              <Text style={styles.secureTitle}>Secure Login</Text>
              <View style={styles.secureDot} />
              <Text style={styles.secureTag}>Encrypted</Text>
            </View>
            <Text style={styles.secureText}>
              Your neighborhood privacy and personal details are always
              protected.
            </Text>
          </View>
        </View>
      </ScrollView>

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>Don't have an account? </Text>
        <Pressable onPress={onSignUp} hitSlop={10}>
          <Text style={styles.footerLink}>Sign up</Text>
        </Pressable>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    flexGrow: 1,
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 24,
  },
  logoBox: {
    alignSelf: 'center',
    width: 52,
    height: 52,
    borderRadius: 16,
    backgroundColor: COLORS.badgeBg,
    borderWidth: 1,
    borderColor: COLORS.badgeBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: {
    width: 30,
    height: 30,
  },
  title: {
    marginTop: 20,
    fontSize: 24,
    fontWeight: '700',
    color: COLORS.dark,
    textAlign: 'center',
    letterSpacing: -0.3,
  },
  subtitle: {
    marginTop: 10,
    paddingHorizontal: 34,
    fontSize: 16,
    lineHeight: 24,
    color: COLORS.text,
    textAlign: 'center',
  },
  tabsWrap: {
    marginTop: 24,
  },
  label: {
    marginTop: 24,
    marginBottom: 8,
    fontSize: 16,
    color: COLORS.dark,
  },
  labelSecond: {
    marginTop: 20,
  },
  phoneRow: {
    flexDirection: 'row',
    gap: 10,
  },
  phoneInput: {
    flex: 1,
  },
  hintRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
    gap: 6,
  },
  hint: {
    fontSize: 14,
    color: COLORS.muted,
  },
  hintError: {
    color: COLORS.error,
  },
  optionsRow: {
    marginTop: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  rememberRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  rememberText: {
    fontSize: 15,
    color: COLORS.text,
  },
  forgot: {
    fontSize: 15,
    fontWeight: '500',
    color: COLORS.primary,
  },
  errorText: {
    marginTop: 12,
    fontSize: 14,
    color: COLORS.error,
  },
  button: {
    marginTop: 22,
    height: 52,
    borderRadius: 12,
    backgroundColor: COLORS.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  pressed: {
    opacity: 0.85,
  },
  buttonText: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.white,
  },
  orRow: {
    marginTop: 22,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  orLine: {
    flex: 1,
    height: 1,
    backgroundColor: COLORS.divider,
  },
  orText: {
    fontSize: 15,
    color: COLORS.text,
  },
  socialRow: {
    marginTop: 18,
    flexDirection: 'row',
    gap: 11,
  },
  secure: {
    marginTop: 28,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    backgroundColor: COLORS.infoBg,
    borderWidth: 1,
    borderColor: COLORS.infoBorder,
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 12,
  },
  secureIcon: {
    width: 30,
    height: 30,
    borderRadius: 8,
    backgroundColor: COLORS.iconTealBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  secureBody: {
    flex: 1,
  },
  secureTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  secureTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: COLORS.dark,
  },
  secureDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.teal,
  },
  secureTag: {
    fontSize: 15,
    color: COLORS.text,
  },
  secureText: {
    marginTop: 2,
    fontSize: 15,
    lineHeight: 21,
    color: COLORS.text,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 18,
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: COLORS.divider,
  },
  footerText: {
    fontSize: 16,
    color: COLORS.text,
  },
  footerLink: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.primary,
  },
});

export default LoginScreen;