import React, {useEffect, useState} from 'react';
import {Image, Pressable, StyleSheet, Text, View} from 'react-native';
import Button from './Button';
import Card from './Card';
import Icon, {IconName} from './Icon';
import {COLORS} from '../constants/colors';
import {common} from '../constants/commonStyles';
import {useDraftState} from '../hooks/useDraftState';
import {PhotoItem, usePhotoUploads} from '../hooks/usePhotoUploads';
import {pickFromGallery} from '../utils/photoPicker';

type Props = {
  draftKey: string;
  icon: IconName;
  title: string;
  description: string;
  onChange: (items: PhotoItem[]) => void;
};

/** Lets the person choose one photo of a document and uploads it. */
const DocumentCard = ({draftKey, icon, title, description, onChange}: Props) => {
  const [draft, setDraft] = useDraftState<PhotoItem[]>(draftKey, []);
  const {photos, add, remove, retry} = usePhotoUploads(draft);
  const [error, setError] = useState<string | null>(null);
  const file = photos[0];

  useEffect(() => {
    setDraft(photos);
    onChange(photos);
  }, [onChange, photos, setDraft]);

  const handlePick = async () => {
    const outcome = await pickFromGallery(1);
    if (outcome.photos.length > 0) {
      add(outcome.photos.slice(0, 1));
    }
    setError(
      outcome.error ??
        (outcome.rejected > 0 ? 'Use JPG, PNG or HEIC under 10 MB.' : null),
    );
  };

  return (
    <Card style={styles.card}>
      <View style={[common.row, styles.top]}>
        <View style={styles.icon}>
          <Icon name={icon} size={20} color={COLORS.brand} />
        </View>
        <View style={common.flex}>
          <Text style={common.label}>{title}</Text>
          <Text style={common.small}>{description}</Text>
        </View>
        {file ? (
          <Pressable
            onPress={() => remove(file.id)}
            hitSlop={10}
            accessibilityRole="button"
            accessibilityLabel={`Remove ${title}`}>
            <Icon name="trash" size={20} color={COLORS.text} />
          </Pressable>
        ) : null}
      </View>

      {file ? (
        <View style={[common.box, common.row, styles.top]}>
          <Image source={{uri: file.uri}} style={styles.thumb} />
          <View style={[common.flex, styles.progress]}>
            <Text style={common.small} numberOfLines={1}>
              {file.name}
            </Text>
            <View style={styles.track}>
              <View style={[styles.fill, {width: `${file.progress}%`}]} />
            </View>
            {file.status === 'error' ? (
              <Pressable
                onPress={() => retry(file)}
                accessibilityRole="button"
                accessibilityLabel={`Retry ${title}`}>
                <Text style={common.error}>Upload failed. Tap to retry.</Text>
              </Pressable>
            ) : (
              <Text style={common.small}>
                {file.status === 'uploaded'
                  ? 'Uploaded - 100%'
                  : `Uploading... ${file.progress}%`}
              </Text>
            )}
          </View>
        </View>
      ) : (
        <Button
          compact
          variant="outline"
          icon="camera"
          label="Choose photo"
          accessibilityLabel={`Choose ${title}`}
          onPress={handlePick}
        />
      )}
      {error ? <Text style={common.error}>{error}</Text> : null}
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    gap: 14,
  },
  top: {
    gap: 12,
  },
  icon: {
    width: 38,
    height: 38,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.segmentBg,
  },
  thumb: {
    width: 64,
    height: 48,
    borderRadius: 6,
    backgroundColor: COLORS.iconBlueBg,
  },
  progress: {
    gap: 4,
  },
  track: {
    height: 6,
    borderRadius: 3,
    overflow: 'hidden',
    backgroundColor: COLORS.strengthOff,
  },
  fill: {
    height: 6,
    backgroundColor: COLORS.teal,
  },
});

export default DocumentCard;
