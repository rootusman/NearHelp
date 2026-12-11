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
import OtpInput from '../components/OtpInput';
import ScreenHeader from '../components/ScreenHeader';
import {formatTime, useCountdown} from '../hooks/useCountdown';
import {COLORS} from '../constants/colors';

const CODE_LENGTH = 6;
const RESEND_SECONDS = 30;

type Props = {
  target: string; // e.g. "+92 ••••• 1234"
  onBack: () => void;
  onSkip?: () => void;
  onChangeNumber: () => void;
  onVerify: (code: string) => void;
  onResend: () => void;
  onClearError?: () => void; // called when the user edits the code
  loading?: boolean;
  errorMessage?: string | null; // e.g. "Wrong code, try again" from your API
};

const OtpScreen = ({
  target,
  onBack,
  onSkip,
  onChangeNumber,
  onVerify,
  onResend,
  onClearError,
  loading = false,
  errorMessage = null,
}: Props) => {
  const [code, setCode] = useState('');
  const [localError, setLocalError] = useState<string | null>(null);
  const {seconds, reset} = useCountdown(RESEND_SECONDS);

  const error = errorMessage ?? localError;

  const handleChange = (value: string) => {
    setCode(value);
    setLocalError(null);
    onClearError?.();
  };

  const handleVerify = () => {
    if (loading) {
      return;
    }
    Keyboard.dismiss();
    if (code.length < CODE_LENGTH) {
      setLocalError(`Enter the ${CODE_LENGTH}-digit code`);
      return;
    }
    onVerify(code);
  };

  const handleResend = () => {
    setCode('');
    setLocalError(null);
    onClearError?.();
    reset();
    onResend();
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <ScreenHeader onBack={onBack} onSkip={onSkip} />

      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Enter the code</Text>

        <View style={styles.subRow}>
          <Text style={styles.subText}>{`Sent to ${target}`}</Text>
          <Pressable onPress={onChangeNumber} hitSlop={10}>
            <Text style={styles.changeLink}>Change number</Text>
          </Pressable>
        </View>

        {/* OTP boxes */}
        <View style={styles.otpWrap}>
          <OtpInput
            value={code}
            onChange={handleChange}
            length={CODE_LENGTH}
            hasError={!!error}
            onComplete={() => Keyboard.dismiss()}
          />
        </View>

        {/* Error message */}
        {error ? (
          <View style={styles.errorRow}>
            <Icon name="alert" size={20} color={COLORS.errorStrong} />
            <Text style={styles.errorText}>{error}</Text>
          </View>
        ) : null}

        {/* Resend */}
        {seconds > 0 ? (
          <Text style={styles.resendText}>
            {"Didn't receive code? "}
            <Text style={styles.resendStrong}>Resend code in </Text>
            <Text style={styles.timer}>{formatTime(seconds)}</Text>
          </Text>
        ) : (
          <View style={styles.resendRow}>
            <Text style={styles.resendText}>{"Didn't receive code? "}</Text>
            <Pressable onPress={handleResend} hitSlop={10}>
              <Text style={styles.resendLink}>Resend code</Text>
            </Pressable>
          </View>
        )}

        <View style={styles.spacer} />

        {/* Info card */}
        <View style={styles.infoCard}>
          <View style={styles.infoIcon}>
            <Icon name="shield" size={18} color={COLORS.primary} />
          </View>
          <View style={styles.infoBody}>
            <Text style={styles.infoTitle}>Neighborhood Security</Text>
            <Text style={styles.infoText}>
              Two-factor authentication ensures trusted access to local
              emergency services.
            </Text>
          </View>
        </View>
      </ScrollView>

      {/* Footer */}
      <View style={styles.footer}>
        <Pressable
          onPress={handleVerify}
          disabled={loading}
          style={({pressed}) => [styles.button, pressed && styles.pressed]}>
          {loading ? (
            <ActivityIndicator color={COLORS.white} />
          ) : (
            <>
              <Text style={styles.buttonText}>Verify</Text>
              <Icon name="arrowRight" size={20} color={COLORS.white} />
            </>
          )}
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
    paddingTop: 26,
    paddingBottom: 20,
  },
  title: {
    fontSize: 30,
    fontWeight: '800',
    color: COLORS.dark,
    letterSpacing: -0.5,
  },
  subRow: {
    marginTop: 10,
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 8,
  },
  subText: {
    fontSize: 16,
    color: COLORS.text,
  },
  changeLink: {
    fontSize: 16,
    fontWeight: '500',
    color: COLORS.primary,
  },
  otpWrap: {
    marginTop: 30,
  },
  errorRow: {
    marginTop: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  errorText: {
    fontSize: 15,
    fontWeight: '500',
    color: COLORS.errorStrong,
  },
  resendRow: {
    marginTop: 28,
    flexDirection: 'row',
    alignItems: 'center',
  },
  resendText: {
    marginTop: 28,
    fontSize: 15,
    color: COLORS.text,
  },
  resendStrong: {
    fontWeight: '500',
    color: COLORS.dark,
  },
  timer: {
    fontWeight: '700',
    color: COLORS.primary,
  },
  resendLink: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.primary,
  },
  spacer: {
    flex: 1,
    minHeight: 24,
  },
  infoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    backgroundColor: COLORS.infoBg,
    borderWidth: 1,
    borderColor: COLORS.infoBorder,
    borderRadius: 14,
    padding: 14,
  },
  infoIcon: {
    width: 30,
    height: 30,
    borderRadius: 8,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoBody: {
    flex: 1,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.dark,
  },
  infoText: {
    marginTop: 2,
    fontSize: 14,
    lineHeight: 20,
    color: COLORS.text,
  },
  footer: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderTopWidth: 1,
    borderTopColor: COLORS.divider,
    backgroundColor: COLORS.background,
  },
  button: {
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
    fontWeight: '700',
    color: COLORS.white,
  },
});

export default OtpScreen;