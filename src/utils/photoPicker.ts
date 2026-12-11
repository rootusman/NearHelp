import {
  Asset,
  ImagePickerResponse,
  launchCamera,
  launchImageLibrary,
} from 'react-native-image-picker';

export const MAX_PHOTOS = 6;
export const MAX_FILE_BYTES = 10 * 1024 * 1024; // 10 MB

const ALLOWED_TYPES = [
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/heic',
  'image/heif',
];

export type PickedPhoto = {
  uri: string;
  name: string;
  size: number; // bytes, 0 when unknown
};

export type PickOutcome = {
  photos: PickedPhoto[];
  rejected: number; // files skipped (wrong type or too big)
  error: string | null; // set when the picker itself failed
};

export const formatBytes = (bytes: number): string => {
  if (bytes <= 0) {
    return '';
  }
  if (bytes < 1024 * 1024) {
    return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  }
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
};

const isAllowed = (asset: Asset): boolean => {
  const type = (asset.type ?? '').toLowerCase();
  if (type && !ALLOWED_TYPES.includes(type)) {
    return false;
  }
  return (asset.fileSize ?? 0) <= MAX_FILE_BYTES;
};

const toOutcome = (response: ImagePickerResponse): PickOutcome => {
  if (response.didCancel) {
    return {photos: [], rejected: 0, error: null};
  }

  if (response.errorCode) {
    let message = 'Could not open your photos. Please try again.';
    if (response.errorCode === 'permission') {
      message =
        'Camera permission is needed to take a photo. You can turn it on in your phone settings.';
    } else if (response.errorCode === 'camera_unavailable') {
      message = 'No camera is available on this device.';
    }
    return {photos: [], rejected: 0, error: message};
  }

  const photos: PickedPhoto[] = [];
  let rejected = 0;

  (response.assets ?? []).forEach((asset, index) => {
    if (!asset.uri || !isAllowed(asset)) {
      rejected += 1;
      return;
    }
    photos.push({
      uri: asset.uri,
      name: asset.fileName ?? `photo_${Date.now()}_${index}.jpg`,
      size: asset.fileSize ?? 0,
    });
  });

  return {photos, rejected, error: null};
};

export const pickFromGallery = async (limit: number): Promise<PickOutcome> =>
  toOutcome(
    await launchImageLibrary({
      mediaType: 'photo',
      selectionLimit: Math.max(1, limit),
    }),
  );

export const takePhoto = async (): Promise<PickOutcome> =>
  toOutcome(await launchCamera({mediaType: 'photo', saveToPhotos: false}));