import React from 'react';
import {
  Alert,
  Linking,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import EmailIllustration from '../components/EmailIllustration';
import Icon from '../components/Icon';
import ScreenHeader from '../components/ScreenHeader';
import {formatTime, useCountdown} from '../hooks/useCountdown';
import {COLORS} from '../constants/colors';

const RESEND_SECONDS = 30;

type Props = {
  email: string;
  onBack: () => void;
  onSkip?: () => void;
  onOpenEmailApp?: () => void; // optional override
  onResend: () => void;
  onChangeEmail: () => void;
};

const EmailVerifyScreen = ({
  email,
  onBack,
  onSkip,
  onOpenEmailApp,
  onResend,
  onChangeEmail,
}: Props) => {
  const {seconds, reset} = useCountdown(RESEND_SECONDS);

  const handleOpenEmail = async () => {
    if (onOpenEmailApp) {
      onOpenEmailApp();
      return;
    }
    try {
      await Linking.openURL('mailto:');
    } catch {
      Alert.alert(
        'No email app found',
        'Please open your email app manually to find the link.',
      );
    }
  };

  const handleResend = () => {
    if (seconds > 0) {
      return;
    }
    reset();
    onResend();
  };

  const canResend = seconds === 0;

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <ScreenHeader onBack={onBack} onSkip={onSkip} />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}>
        <EmailIllustration />

        <Text style={styles.title}>Verify your email</Text>
        <Text style={styles.subtitle}>We sent a verification link to</Text>
        <View style={styles.emailRow}>
          <Text style={styles.email} numberOfLines={1}>
            {email}
          </Text>
          <Icon name="lock" size={18} color={COLORS.primary} />
        </View>

        {/* Info card */}
        <View style={styles.infoCard}>
          <View style={styles.infoIcon}>
            <Icon name="inbox" size={20} color={COLORS.primary} />
          </View>
          <View style={styles.infoBody}>
            <Text style={styles.infoTitle}>Instant Activation</Text>
            <Text style={styles.infoText}>
              Check your inbox and click the link to activate your neighborhood
              profile.
            </Text>
          </View>
        </View>

        {/* Trust row */}
        <View style={styles.trustRow}>
          <View style={styles.trustItem}>
            <Icon name="shield" size={20} color={COLORS.teal} />
            <Text style={styles.trustText}>Spam protected</Text>
          </View>
          <View style={styles.sep} />
          <View style={styles.trustItem}>
            <Icon name="clock" size={20} color={COLORS.primary} />
            <Text style={styles.trustText}>Link valid 24h</Text>
          </View>
        </View>
      </ScrollView>

      {/* Footer */}
      <View style={styles.footer}>
        <Pressable
          onPress={handleOpenEmail}
          style={({pressed}) => [styles.button, pressed && styles.pressed]}>
          <Icon name="mail" size={22} color={COLORS.white} />
          <Text style={styles.buttonText}>Open email app</Text>
        </Pressable>

        <Pressable
          onPress={handleResend}
          disabled={!canResend}
          hitSlop={10}
          style={styles.resend}>
          <Icon
            name="refresh"
            size={20}
            color={canResend ? COLORS.primary : COLORS.muted}
          />
          <Text
            style={[
              styles.resendText,
              canResend && styles.resendTextActive,
            ]}>
            {canResend
              ? 'Resend email'
              : `Resend email (${formatTime(seconds)})`}
          </Text>
        </Pressable>

        <Pressable onPress={onChangeEmail} hitSlop={10} style={styles.change}>
          <Text style={styles.changeText}>Use a different email</Text>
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
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  title: {
    marginTop: 8,
    fontSize: 30,
    fontWeight: '800',
    color: COLORS.dark,
    letterSpacing: -0.5,
    textAlign: 'center',
  },
  subtitle: {
    marginTop: 14,
    fontSize: 17,
    color: COLORS.text,
    textAlign: 'center',
  },
  emailRow: {
    marginTop: 6,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    maxWidth: '100%',
  },
  email: {
    flexShrink: 1,
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.dark,
  },
  infoCard: {
    alignSelf: 'stretch',
    marginTop: 28,
    flexDirection: 'row',
    gap: 14,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
    borderRadius: 14,
    padding: 14,
  },
  infoIcon: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: COLORS.iconBlueBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoBody: {
    flex: 1,
  },
  infoTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.dark,
  },
  infoText: {
    marginTop: 4,
    fontSize: 15,
    lineHeight: 22,
    color: COLORS.text,
  },
  trustRow: {
    marginTop: 24,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  trustItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  trustText: {
    fontSize: 15,
    color: COLORS.text,
  },
  sep: {
    width: 5,
    height: 5,
    borderRadius: 3,
    backgroundColor: COLORS.dotInactive,
    marginHorizontal: 16,
  },
  footer: {
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 20,
    borderTopWidth: 1,
    borderTopColor: COLORS.divider,
    backgroundColor: COLORS.background,
    alignItems: 'center',
  },
  button: {
    alignSelf: 'stretch',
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
  resend: {
    marginTop: 18,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  resendText: {
    fontSize: 17,
    color: COLORS.muted,
  },
  resendTextActive: {
    fontWeight: '600',
    color: COLORS.primary,
  },
  change: {
    marginTop: 18,
  },
  changeText: {
    fontSize: 17,
    fontWeight: '500',
    color: COLORS.brand,
  },
});

export default EmailVerifyScreen;