import React from 'react';
import {Image, Pressable, StyleSheet, Text, View} from 'react-native';
import Icon from './Icon';
import ProgressRing from './ProgressRing';
import {PhotoItem} from '../hooks/usePhotoUploads';
import {formatBytes} from '../utils/photoPicker';
import {COLORS} from '../constants/colors';

type Props = {
  photo: PhotoItem;
  size: number;
  onRemove: () => void;
  onRetry: () => void;
};

const PhotoTile = ({photo, size, onRemove, onRetry}: Props) => {
  const uploading = photo.status === 'uploading';
  const failed = photo.status === 'error';
  const light = uploading || failed; // light close button on the white tile
  const sizeText = formatBytes(photo.size);

  return (
    <View style={{width: size}}>
      <View style={[styles.tile, {width: size, height: size}]}>
        {uploading ? (
          <View style={styles.center}>
            <ProgressRing progress={photo.progress} />
            <Text style={styles.stateText}>Uploading</Text>
          </View>
        ) : failed ? (
          <Pressable
            onPress={onRetry}
            accessibilityLabel="Retry upload"
            style={styles.center}>
            <Icon name="refresh" size={26} color={COLORS.error} />
            <Text style={[styles.stateText, styles.stateError]}>
              Tap to retry
            </Text>
          </Pressable>
        ) : (
          <Image
            source={{uri: photo.uri}}
            style={styles.image}
            resizeMode="cover"
          />
        )}

        <Pressable
          onPress={onRemove}
          hitSlop={8}
          accessibilityLabel="Remove photo"
          style={[styles.close, light ? styles.closeLight : styles.closeDark]}>
          <Icon
            name="close"
            size={14}
            strokeWidth={2.6}
            color={light ? COLORS.dark : COLORS.white}
          />
        </Pressable>
      </View>

      {/* caption */}
      {photo.status === 'uploaded' ? (
        <View style={styles.caption}>
          <Icon name="checkCircle" size={18} color={COLORS.teal} />
          <Text style={[styles.captionText, styles.captionDone]} numberOfLines={1}>
            {sizeText ? `Uploaded (${sizeText})` : 'Uploaded'}
          </Text>
        </View>
      ) : failed ? (
        <Text style={[styles.fileName, styles.stateError]} numberOfLines={1}>
          Upload failed
        </Text>
      ) : (
        <Text style={styles.fileName} numberOfLines={1}>
          {photo.name}
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  tile: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.inputBorder,
    borderRadius: 16,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  stateText: {
    fontSize: 13,
    color: COLORS.text,
  },
  stateError: {
    color: COLORS.error,
  },
  close: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeDark: {
    backgroundColor: COLORS.photoClose,
  },
  closeLight: {
    backgroundColor: COLORS.iconBlueBg,
  },
  caption: {
    marginTop: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  captionText: {
    flexShrink: 1,
    fontSize: 15,
  },
  captionDone: {
    color: COLORS.teal,
  },
  fileName: {
    marginTop: 8,
    marginLeft: 3,
    fontSize: 15,
    color: COLORS.dark,
  },
});

export default PhotoTile;