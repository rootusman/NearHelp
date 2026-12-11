import React, {useState} from 'react';
import {
  Keyboard,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import AvatarPicker from '../components/AvatarPicker';
import Icon from '../components/Icon';
import InputField from '../components/InputField';
import ScreenHeader from '../components/ScreenHeader';
import {useDraftState} from '../hooks/useDraftState';
import {COLORS} from '../constants/colors';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export type ProfileData = {
  name: string;
  email: string;
  photoUri: string | null;
};

type Props = {
  draftKey?: string; // where the typed values are remembered
  initialName?: string;
  initialEmail?: string;
  photoUri?: string | null;
  onPickPhoto: () => void;
  onBack: () => void;
  onSkip?: () => void;
  onSave: (profile: ProfileData) => void;
};

const ProfileScreen = ({
  draftKey = 'profile',
  initialName = '',
  initialEmail = '',
  photoUri = null,
  onPickPhoto,
  onBack,
  onSkip,
  onSave,
}: Props) => {
  const [name, setName] = useDraftState(`${draftKey}.name`, initialName);
  const [email, setEmail] = useDraftState(`${draftKey}.email`, initialEmail);
  const [nameError, setNameError] = useState<string | null>(null);
  const [emailError, setEmailError] = useState<string | null>(null);

  const nameValid = name.trim().length >= 2;

  const handleSave = () => {
    Keyboard.dismiss();
    const trimmedEmail = email.trim();

    const nErr = nameValid ? null : 'Please enter your full name';
    const eErr =
      trimmedEmail.length > 0 && !EMAIL_REGEX.test(trimmedEmail)
        ? 'Enter a valid email address'
        : null;

    setNameError(nErr);
    setEmailError(eErr);
    if (nErr || eErr) {
      return;
    }

    onSave({name: name.trim(), email: trimmedEmail, photoUri});
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <ScreenHeader onBack={onBack} onSkip={onSkip} />

      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Basic profile</Text>
        <Text style={styles.subtitle}>
          Help neighbors recognize you when you connect.
        </Text>

        <View style={styles.avatar}>
          <AvatarPicker uri={photoUri} onPress={onPickPhoto} />
        </View>

        {/* Full name */}
        <Text style={styles.label}>Full name</Text>
        <InputField
          value={name}
          onChangeText={text => {
            setName(text);
            setNameError(null);
          }}
          placeholder="Alex Morgan"
          autoCapitalize="words"
          autoCorrect={false}
          right={
            nameValid ? (
              <Icon name="checkCircle" size={24} color={COLORS.teal} />
            ) : null
          }
        />
        {nameError ? <Text style={styles.error}>{nameError}</Text> : null}

        {/* Email */}
        <View style={[styles.labelRow, styles.labelSecond]}>
          <Text style={styles.labelPlain}>Email</Text>
          <Text style={styles.optional}>(Optional)</Text>
        </View>
        <InputField
          value={email}
          onChangeText={text => {
            setEmail(text);
            setEmailError(null);
          }}
          placeholder="alex@example.com"
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
        />
        {emailError ? (
          <Text style={styles.error}>{emailError}</Text>
        ) : (
          <Text style={styles.hint}>
            Used for booking receipts and security notices.
          </Text>
        )}

        {/* Privacy card */}
        <View style={styles.privacy}>
          <View style={styles.privacyIcon}>
            <Icon name="lock" size={20} color={COLORS.brand} />
          </View>
          <Text style={styles.privacyText}>
            Your contact details are only shared after a booking is confirmed.
          </Text>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Pressable
          onPress={handleSave}
          style={({pressed}) => [styles.button, pressed && styles.pressed]}>
          <Text style={styles.buttonText}>Save and continue</Text>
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
    paddingHorizontal: 16,
    paddingTop: 24,
    paddingBottom: 24,
  },
  title: {
    fontSize: 30,
    fontWeight: '800',
    color: COLORS.dark,
    letterSpacing: -0.5,
  },
  subtitle: {
    marginTop: 10,
    fontSize: 17,
    color: COLORS.text,
  },
  avatar: {
    marginTop: 36,
    marginBottom: 30,
  },
  label: {
    marginBottom: 8,
    fontSize: 17,
    color: COLORS.dark,
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  labelSecond: {
    marginTop: 20,
  },
  labelPlain: {
    fontSize: 17,
    color: COLORS.dark,
  },
  optional: {
    fontSize: 14,
    color: COLORS.text,
  },
  hint: {
    marginTop: 10,
    fontSize: 15,
    color: COLORS.text,
  },
  error: {
    marginTop: 8,
    fontSize: 14,
    color: COLORS.error,
  },
  privacy: {
    marginTop: 28,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.inputBorder,
    borderRadius: 14,
    padding: 16,
  },
  privacyIcon: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: COLORS.iconBlueBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  privacyText: {
    flex: 1,
    fontSize: 15,
    lineHeight: 24,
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
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: {
    opacity: 0.85,
  },
  buttonText: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.white,
  },
});

export default ProfileScreen;