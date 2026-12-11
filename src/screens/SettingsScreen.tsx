import React, {useState} from 'react';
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
import Icon, {IconName} from '../components/Icon';
import ProfileRow from '../components/ProfileRow';
import ScreenHeader from '../components/ScreenHeader';
import SettingsRow from '../components/SettingsRow';
import SettingsSection from '../components/SettingsSection';
import {requestNotificationPermission} from '../utils/notifications';
import {COLORS} from '../constants/colors';

export type SettingsTarget =
  | 'profile'
  | 'switchMode'
  | 'ratings'
  | 'verification'
  | 'services'
  | 'coverage'
  | 'hours'
  | 'addresses'
  | 'language'
  | 'privacy'
  | 'help'
  | 'terms';

const PROVIDER_ROWS: {
  target: SettingsTarget;
  icon: IconName;
  label: string;
}[] = [
  {target: 'ratings', icon: 'star', label: 'Ratings & reviews'},
  {target: 'verification', icon: 'badgeCheck', label: 'Verification status'},
  {target: 'services', icon: 'tools', label: 'Services & skills'},
  {target: 'coverage', icon: 'map', label: 'Coverage areas'},
  {target: 'hours', icon: 'clock', label: 'Working hours'},
];

type Props = {
  name: string;
  email: string;
  photoUri?: string | null;
  language?: string;
  version?: string;
  pushEnabled?: boolean;
  smsEnabled?: boolean;
  provider?: boolean; // shows the provider rows
  onBack: () => void;
  onNavigate: (target: SettingsTarget) => void;
  onPushChange?: (enabled: boolean) => void;
  onSmsChange?: (enabled: boolean) => void;
  onLogout: () => void;
};

const SettingsScreen = ({
  name,
  email,
  photoUri,
  language = 'English (US)',
  version = 'NearHelp v1.4.2 (Build 204)',
  pushEnabled = false,
  smsEnabled = false,
  provider = false,
  onBack,
  onNavigate,
  onPushChange,
  onSmsChange,
  onLogout,
}: Props) => {
  const [push, setPush] = useState(pushEnabled);
  const [sms, setSms] = useState(smsEnabled);

  const handlePush = async (next: boolean) => {
    if (!next) {
      setPush(false);
      onPushChange?.(false);
      return;
    }

    // Turning it on needs the phone's permission first
    const result = await requestNotificationPermission();
    if (result === 'granted') {
      setPush(true);
      onPushChange?.(true);
      return;
    }

    setPush(false);
    if (result === 'blocked') {
      Alert.alert(
        'Notifications are turned off',
        'Turn them on in your phone settings to get alerts from providers.',
        [
          {text: 'Not now', style: 'cancel'},
          {text: 'Open settings', onPress: () => Linking.openSettings()},
        ],
      );
    }
  };

  const handleSms = (next: boolean) => {
    setSms(next);
    onSmsChange?.(next);
  };

  const handleLogout = () => {
    Alert.alert('Log out', 'Are you sure you want to log out?', [
      {text: 'Cancel', style: 'cancel'},
      {text: 'Log out', style: 'destructive', onPress: onLogout},
    ]);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <ScreenHeader title="Settings" onBack={onBack} />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}>
        <SettingsSection title="ACCOUNT">
          <ProfileRow
            name={name}
            email={email}
            photoUri={photoUri}
            onPress={() => onNavigate('profile')}
          />
          <SettingsRow
            icon="pin"
            label="Saved addresses"
            onPress={() => onNavigate('addresses')}
          />
        </SettingsSection>

        <SettingsSection title={provider ? 'PROVIDER' : 'WORK WITH NEARHELP'}>
          {provider
            ? PROVIDER_ROWS.map(row => (
                <SettingsRow
                  key={row.target}
                  icon={row.icon}
                  label={row.label}
                  onPress={() => onNavigate(row.target)}
                />
              ))
            : null}
          <SettingsRow
            icon="refresh"
            label={provider ? 'Switch to customer' : 'Switch to provider'}
            onPress={() => onNavigate('switchMode')}
          />
        </SettingsSection>

        <SettingsSection title="PREFERENCES & NOTIFICATIONS">
          <SettingsRow
            icon="bell"
            label="Push notifications"
            switchValue={push}
            onSwitchChange={handlePush}
          />
          <SettingsRow
            icon="messageDots"
            label="SMS alerts"
            switchValue={sms}
            onSwitchChange={handleSms}
          />
          <SettingsRow
            icon="globe"
            label="Language"
            value={language}
            onPress={() => onNavigate('language')}
          />
        </SettingsSection>

        <SettingsSection title="PRIVACY & SUPPORT">
          <SettingsRow
            icon="shieldOutline"
            label="Privacy & permissions"
            onPress={() => onNavigate('privacy')}
          />
          <SettingsRow
            icon="helpCircle"
            label="Help center & FAQs"
            onPress={() => onNavigate('help')}
          />
          <SettingsRow
            icon="fileText"
            label="Terms of service"
            onPress={() => onNavigate('terms')}
          />
        </SettingsSection>

        {/* Log out */}
        <Pressable
          onPress={handleLogout}
          accessibilityRole="button"
          style={({pressed}) => [styles.logout, pressed && styles.pressed]}>
          <Icon name="logout" size={24} color={COLORS.error} />
          <Text style={styles.logoutText}>Log out</Text>
        </Pressable>

        <Text style={styles.version}>{version}</Text>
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
    paddingHorizontal: 16,
    paddingTop: 6,
    paddingBottom: 32,
  },
  logout: {
    marginTop: 30,
    height: 54,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.inputBorder,
    borderRadius: 16,
  },
  pressed: {
    opacity: 0.85,
  },
  logoutText: {
    fontSize: 19,
    fontWeight: '600',
    color: COLORS.error,
  },
  version: {
    marginTop: 28,
    textAlign: 'center',
    fontSize: 14,
    letterSpacing: 0.3,
    color: COLORS.placeholder,
  },
});

export default SettingsScreen;