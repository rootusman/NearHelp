import {Alert, Linking} from 'react-native';

/** Opens the phone's dialer with the number filled in. */
export const openDialer = async (phone: string): Promise<void> => {
  try {
    await Linking.openURL(`tel:${phone.replace(/\s/g, '')}`);
  } catch {
    Alert.alert('Could not open the dialer', `You can call ${phone}.`);
  }
};
