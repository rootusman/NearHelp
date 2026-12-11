import React, {useState} from 'react';
import {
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
import PasswordStrength from '../components/PasswordStrength';
import SegmentedTabs, {TabOption} from '../components/SegmentedTabs';
import TrustCard from '../components/TrustCard';
import {COUNTRIES, Country} from '../data/countries';
import {useDraftState} from '../hooks/useDraftState';
import {COLORS} from '../constants/colors';

export type AuthMethod = 'phone' | 'email';

export type AuthPayload =
  | {method: 'phone'; value: string; dial: string}
  | {method: 'email'; value: string; password: string};

type Props = {
  onBack: () => void;
  onSkip: () => void;
  onSubmit: (payload: AuthPayload) => void;
  onLogin: () => void;
  onTermsPress?: () => void;
  onPrivacyPress?: () => void;
};

const TAB_OPTIONS: TabOption<AuthMethod>[] = [
  {key: 'phone', label: 'Phone number'},
  {key: 'email', label: 'Email'},
];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_PASSWORD = 8;

const AuthScreen = ({
  onBack,
  onSkip,
  onSubmit,
  onLogin,
  onTermsPress,
  onPrivacyPress,
}: Props) => {
  const [method, setMethod] = useDraftState<AuthMethod>(
    'auth.method',
    'phone',
  );
  const [country, setCountry] = useDraftState<Country>(
    'auth.country',
    COUNTRIES[0],
  );
  const [phone, setPhone] = useDraftState('auth.phone', '');
  const [email, setEmail] = useDraftState('auth.email', '');
  const [password, setPassword] = useDraftState('auth.password', '');
  const [showPassword, setShowPassword] = useState(false);
  const [agreed, setAgreed] = useDraftState('auth.agreed', true); // checked by default, as in the design
  const [error, setError] = useState<string | null>(null);

  const isPhone = method === 'phone';
  const emailValid = EMAIL_REGEX.test(email.trim());

  const validate = (): string | null => {
    if (isPhone) {
      if (phone.length < 7 || phone.length > 15) {
        return 'Enter a valid phone number';
      }
    } else {
      if (!emailValid) {
        return 'Enter a valid email address';
      }
      if (password.length < MIN_PASSWORD) {
        return `Password must be at least ${MIN_PASSWORD} characters`;
      }
    }
    if (!agreed) {
      return 'Please accept the Terms and Privacy Policy';
    }
    return null;
  };

  const handleSubmit = () => {
    Keyboard.dismiss();
    const message = validate();
    setError(message);
    if (message) {
      return;
    }
        if (isPhone) {
      onSubmit({
        method: 'phone',
        value: `${country.dial}${phone}`,
        dial: country.dial,
      });
    } else {
      onSubmit({method: 'email', value: email.trim(), password});
    }
  };

  const handleMethodChange = (next: AuthMethod) => {
    setMethod(next);
    setError(null);
  };

  const submitButton = (
    <Pressable
      onPress={handleSubmit}
      style={({pressed}) => [styles.button, pressed && styles.pressed]}>
      <Text style={styles.buttonText}>
        {isPhone ? 'Send OTP' : 'Create account'}
      </Text>
    </Pressable>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      {/* Header */}
      <View style={styles.headerWrap}>
        <View style={styles.header}>
          <Pressable
            onPress={onBack}
            hitSlop={12}
            style={styles.headerSide}
            accessibilityLabel="Go back">
            <Icon name="arrowLeft" size={24} color={COLORS.dark} />
          </Pressable>
          <Text style={styles.brand}>NearHelp</Text>
          <Pressable
            onPress={onSkip}
            hitSlop={12}
            style={[styles.headerSide, styles.headerRight]}>
            <Text style={styles.skip}>Skip</Text>
          </Pressable>
        </View>
        <View style={styles.headerLine} />
      </View>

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

        <Text style={styles.title}>Get help from trusted people nearby</Text>
        <Text style={styles.subtitle}>
          Join your neighborhood marketplace in seconds.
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
                {error ?? "We'll send a 6-digit code"}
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
              right={
                emailValid ? (
                  <Icon name="checkCircle" size={24} color={COLORS.teal} />
                ) : null
              }
            />

            <Text style={[styles.label, styles.labelSecond]}>Password</Text>
            <InputField
              value={password}
              onChangeText={text => {
                setPassword(text);
                setError(null);
              }}
              placeholder="Enter password"
              secureTextEntry={!showPassword}
              autoCapitalize="none"
              autoCorrect={false}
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
                    color={COLORS.dark}
                  />
                </Pressable>
              }
            />
            <PasswordStrength password={password} />
          </>
        )}

        {/* Terms */}
        <View style={styles.agreeRow}>
          <Checkbox
            checked={agreed}
            onToggle={() => {
              setAgreed(v => !v);
              setError(null);
            }}
          />
          <Text style={styles.agreeText}>
            I agree to the{' '}
            <Text style={styles.link} onPress={onTermsPress}>
              Terms
            </Text>{' '}
            and{' '}
            <Text style={styles.link} onPress={onPrivacyPress}>
              Privacy Policy
            </Text>
          </Text>
        </View>

        {isPhone ? (
          <>
            {submitButton}
            <View style={styles.divider} />
            <View style={styles.trustRow}>
              <TrustCard
                icon="shield"
                iconColor={COLORS.teal}
                title="Vetted Local"
                subtitle="ID verified neighbors"
              />
              <TrustCard
                icon="lock"
                iconColor={COLORS.primary}
                title="Zero Spam"
                subtitle="Private credentials"
              />
            </View>
            <View style={styles.spacer} />
          </>
        ) : (
          <>
            {error ? <Text style={styles.errorText}>{error}</Text> : null}
            <View style={styles.spacer} />
            {submitButton}
          </>
        )}
      </ScrollView>

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>Already have an account? </Text>
        <Pressable onPress={onLogin} hitSlop={10}>
          <Text style={styles.footerLink}>Log in</Text>
        </Pressable>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingTop: StatusBar.currentHeight ?? 0,
  },
  headerWrap: {
    backgroundColor: COLORS.background,
  },
  header: {
    height: 52,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerSide: {
    width: 60,
    justifyContent: 'center',
  },
  headerRight: {
    alignItems: 'flex-end',
  },
  brand: {
    fontSize: 20,
    fontWeight: '800',
    color: COLORS.brand,
    letterSpacing: -0.3,
  },
  skip: {
    fontSize: 16,
    color: COLORS.text,
  },
  headerLine: {
    height: 1,
    backgroundColor: COLORS.divider,
  },
  content: {
    flexGrow: 1,
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 20,
  },
  logoBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: {
    width: 26,
    height: 26,
  },
  title: {
    marginTop: 18,
    fontSize: 28,
    lineHeight: 34,
    fontWeight: '800',
    color: COLORS.dark,
    letterSpacing: -0.4,
  },
  subtitle: {
    marginTop: 8,
    fontSize: 16,
    color: COLORS.text,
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
  agreeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 22,
    gap: 12,
  },
  agreeText: {
    flex: 1,
    fontSize: 14,
    color: COLORS.text,
  },
  link: {
    color: COLORS.primary,
  },
  errorText: {
    marginTop: 12,
    fontSize: 14,
    color: COLORS.error,
  },
  button: {
    marginTop: 24,
    height: 52,
    borderRadius: 12,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: {
    opacity: 0.85,
  },
  buttonText: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.white,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.divider,
    marginTop: 28,
  },
  trustRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 22,
  },
  spacer: {
    flex: 1,
    minHeight: 16,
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

export default AuthScreen;