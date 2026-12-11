import React, {useState} from 'react';
import {
  ActivityIndicator,
  Alert,
  Linking,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import BenefitList from '../components/BenefitList';
import Icon from '../components/Icon';
import NotificationIllustration from '../components/NotificationIllustration';
import ScreenHeader from '../components/ScreenHeader';
import {NOTIFICATION_BENEFITS} from '../data/notificationBenefits';
import {
  NotificationPermissionResult,
  requestNotificationPermission,
} from '../utils/notifications';
import {COLORS} from '../constants/colors';

type Props = {
  onBack: () => void;
  onSkip?: () => void;
  onDone: (result: NotificationPermissionResult | 'skipped') => void;
};

const NotificationScreen = ({onBack, onSkip, onDone}: Props) => {
  const [loading, setLoading] = useState(false);

  const handleAllow = async () => {
    if (loading) {
      return;
    }
    setLoading(true);
    const result = await requestNotificationPermission();
    setLoading(false);

    if (result === 'blocked') {
      Alert.alert(
        'Notifications are turned off',
        'You can turn them on in your phone settings to get alerts from providers.',
        [
          {text: 'Not now', style: 'cancel', onPress: () => onDone('blocked')},
          {text: 'Open settings', onPress: () => Linking.openSettings()},
        ],
      );
      return;
    }

    onDone(result);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <ScreenHeader onBack={onBack} onSkip={onSkip} />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}>
        <View style={styles.illustration}>
          <NotificationIllustration />
        </View>

        <Text style={styles.title}>Get alerts when providers reply</Text>
        <Text style={styles.subtitle}>
          Never miss a quote, instant message, or booking update from verified
          neighbors in your area.
        </Text>

        <View style={styles.benefits}>
          <BenefitList items={NOTIFICATION_BENEFITS} />
        </View>

        <View style={styles.note}>
          <Icon name="shield" size={20} color={COLORS.teal} />
          <Text style={styles.noteText}>
            You can change your preferences anytime in settings
          </Text>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Pressable
          onPress={handleAllow}
          disabled={loading}
          style={({pressed}) => [styles.button, pressed && styles.pressed]}>
          {loading ? (
            <ActivityIndicator color={COLORS.white} />
          ) : (
            <Text style={styles.buttonText}>Allow notifications</Text>
          )}
        </Pressable>

        <Pressable
          onPress={() => onDone('skipped')}
          disabled={loading}
          hitSlop={10}
          style={styles.notNow}>
          <Text style={styles.notNowText}>Not now</Text>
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
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 38,
    paddingBottom: 24,
  },
  illustration: {
    alignItems: 'center',
  },
  title: {
    marginTop: 26,
    fontSize: 22,
    fontWeight: '700',
    color: COLORS.dark,
    textAlign: 'center',
  },
  subtitle: {
    marginTop: 12,
    paddingHorizontal: 14,
    fontSize: 16,
    lineHeight: 24,
    color: COLORS.text,
    textAlign: 'center',
  },
  benefits: {
    alignSelf: 'stretch',
    marginTop: 26,
  },
  note: {
    marginTop: 22,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  noteText: {
    fontSize: 14,
    color: COLORS.text,
  },
  footer: {
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 18,
    borderTopWidth: 1,
    borderTopColor: COLORS.divider,
    backgroundColor: COLORS.white,
    alignItems: 'center',
  },
  button: {
    alignSelf: 'stretch',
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
  notNow: {
    marginTop: 18,
  },
  notNowText: {
    fontSize: 17,
    fontWeight: '500',
    color: COLORS.text,
  },
});

export default NotificationScreen;