import React, {useState} from 'react';
import {
  ActivityIndicator,
  Keyboard,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import Icon from '../components/Icon';
import InputField from '../components/InputField';
import ScreenHeader from '../components/ScreenHeader';
import {COLORS} from '../constants/colors';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Props = {
  initialEmail?: string;
  onBack: () => void;
  onSkip?: () => void;
  onSend: (email: string) => Promise<void> | void;
  onBackToLogin: () => void;
  onContactSupport?: () => void;
};

const ResetPasswordScreen = ({
  initialEmail = '',
  onBack,
  onSkip,
  onSend,
  onBackToLogin,
  onContactSupport,
}: Props) => {
  const [email, setEmail] = useState(initialEmail);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (loading) {
      return;
    }
    Keyboard.dismiss();

    const trimmed = email.trim();
    if (!EMAIL_REGEX.test(trimmed)) {
      setError('Enter a valid email address');
      return;
    }

    setError(null);
    setLoading(true);
    try {
      await onSend(trimmed);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <ScreenHeader onBack={onBack} onSkip={onSkip} />

      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>
        {/* Icon */}
        <View style={styles.iconBox}>
          <Icon name="resetLock" size={28} color={COLORS.brand} />
        </View>

        <Text style={styles.title}>Reset your password</Text>
        <Text style={styles.subtitle}>
          Enter the email associated with your account and we'll send you an
          instruction link to reset your password.
        </Text>

        {/* Email card */}
        <View style={styles.card}>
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
            containerStyle={error ? styles.inputError : undefined}
          />
          <View style={styles.hintRow}>
            <Icon
              name="info"
              size={16}
              color={error ? COLORS.error : COLORS.muted}
            />
            <Text style={[styles.hint, error ? styles.hintError : null]}>
              {error ?? "We'll send a secure reset link to this address."}
            </Text>
          </View>
        </View>

        {/* Security note */}
        <View style={styles.note}>
          <Icon name="shieldOutline" size={22} color={COLORS.brand} />
          <Text style={styles.noteText}>
            For security, password reset links expire after 30 minutes.
          </Text>
        </View>

        {/* Send button */}
        <Pressable
          onPress={handleSend}
          disabled={loading}
          style={({pressed}) => [styles.button, pressed && styles.pressed]}>
          {loading ? (
            <ActivityIndicator color={COLORS.white} />
          ) : (
            <>
              <Text style={styles.buttonText}>Send reset link</Text>
              <Icon name="send" size={20} color={COLORS.white} />
            </>
          )}
        </Pressable>

        <View style={styles.divider} />

        {/* Support */}
        <View style={styles.supportRow}>
          <Text style={styles.supportText}>Need emergency help instead?</Text>
          <Pressable
            onPress={onContactSupport}
            disabled={!onContactSupport}
            hitSlop={10}
            style={styles.supportLink}>
            <Text style={styles.supportLinkText}>Contact support</Text>
            <Icon name="externalLink" size={18} color={COLORS.primary} />
          </Pressable>
        </View>

        <View style={styles.spacer} />

        {/* Back to login */}
        <Pressable onPress={onBackToLogin} hitSlop={12} style={styles.backRow}>
          <Icon name="arrowLeft" size={22} color={COLORS.text} />
          <Text style={styles.backText}>Back to Log in</Text>
        </Pressable>
      </ScrollView>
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
    paddingTop: 22,
    paddingBottom: 36,
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: COLORS.iconBlueBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    marginTop: 24,
    fontSize: 26,
    fontWeight: '800',
    color: COLORS.dark,
    letterSpacing: -0.4,
  },
  subtitle: {
    marginTop: 12,
    fontSize: 16,
    lineHeight: 24,
    color: COLORS.text,
  },
  card: {
    marginTop: 28,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.inputBorder,
    borderRadius: 16,
    padding: 15,
  },
  label: {
    marginBottom: 10,
    fontSize: 17,
    color: COLORS.dark,
  },
  inputError: {
    borderColor: COLORS.error,
  },
  hintRow: {
    marginTop: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  hint: {
    flex: 1,
    fontSize: 14,
    color: COLORS.text,
  },
  hintError: {
    color: COLORS.error,
  },
  note: {
    marginTop: 18,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    backgroundColor: COLORS.infoBg,
    borderWidth: 1,
    borderColor: COLORS.infoBorder,
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 16,
  },
  noteText: {
    flex: 1,
    fontSize: 15,
    lineHeight: 22,
    color: COLORS.text,
  },
  button: {
    marginTop: 26,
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
  divider: {
    marginTop: 28,
    height: 1,
    backgroundColor: COLORS.divider,
  },
  supportRow: {
    marginTop: 24,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    flexWrap: 'wrap',
    gap: 8,
  },
  supportText: {
    fontSize: 15,
    color: COLORS.text,
  },
  supportLink: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  supportLinkText: {
    fontSize: 15,
    fontWeight: '500',
    color: COLORS.primary,
  },
  spacer: {
    flex: 1,
    minHeight: 40,
  },
  backRow: {
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  backText: {
    fontSize: 18,
    fontWeight: '500',
    color: COLORS.text,
  },
});

export default ResetPasswordScreen;