import {PermissionsAndroid, Platform} from 'react-native';

export type NotificationPermissionResult = 'granted' | 'denied' | 'blocked';

const androidVersion = (): number => {
  const v = Platform.Version;
  return typeof v === 'number' ? v : parseInt(v, 10);
};

/**
 * Asks for the notification permission.
 * - Android 13+ shows the system dialog.
 * - Older Android versions don't need permission, so they count as granted.
 */
export const requestNotificationPermission =
  async (): Promise<NotificationPermissionResult> => {
    if (Platform.OS !== 'android' || androidVersion() < 33) {
      return 'granted';
    }

    try {
      const result = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS,
      );
      if (result === PermissionsAndroid.RESULTS.GRANTED) {
        return 'granted';
      }
      if (result === PermissionsAndroid.RESULTS.NEVER_ASK_AGAIN) {
        return 'blocked';
      }
      return 'denied';
    } catch {
      return 'denied';
    }
  };