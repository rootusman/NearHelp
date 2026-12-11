import React, {useEffect, useState} from 'react';
import {
  Alert,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import AddPhotoTile from '../components/AddPhotoTile';
import Icon from '../components/Icon';
import PhotoTile from '../components/PhotoTile';
import StepHeader from '../components/StepHeader';
import {PhotoItem, usePhotoUploads} from '../hooks/usePhotoUploads';
import {
  MAX_PHOTOS,
  PickOutcome,
  pickFromGallery,
  takePhoto,
} from '../utils/photoPicker';
import {useDraftState} from '../hooks/useDraftState';
import {COLORS} from '../constants/colors';

type Props = {
  initialPhotos?: PhotoItem[];
  onBack: () => void;
  onNext: (photos: PhotoItem[]) => void;
  onSkip: () => void;
};

const TOTAL_STEPS = 5;
const COLUMNS = 3;
const GAP = 10;
const PADDING = 16;

const NeedPhotosScreen = ({initialPhotos, onBack, onNext, onSkip}: Props) => {
  const {width} = useWindowDimensions();
  const tileSize = Math.floor(
    (width - PADDING * 2 - GAP * (COLUMNS - 1)) / COLUMNS,
  );

  const [draft, setDraft] = useDraftState<PhotoItem[]>(
    'need.photos',
    initialPhotos ?? [],
  );
  const {photos, add, remove, retry, isUploading, hasFailed} =
    usePhotoUploads(draft);
  const [notice, setNotice] = useState<string | null>(null);
  const [picking, setPicking] = useState(false);

  useEffect(() => setDraft(photos), [photos, setDraft]);

  const canAddMore = photos.length < MAX_PHOTOS;

  const applyOutcome = (outcome: PickOutcome) => {
    if (outcome.error) {
      setNotice(outcome.error);
      return;
    }
    if (outcome.photos.length === 0 && outcome.rejected === 0) {
      return; // the person closed the picker
    }

    const room = MAX_PHOTOS - photos.length;
    const accepted = outcome.photos.slice(0, room);
    const skipped = outcome.rejected + (outcome.photos.length - accepted.length);

    if (accepted.length > 0) {
      add(accepted);
    }
    setNotice(
      skipped > 0
        ? `${skipped} photo${skipped > 1 ? 's were' : ' was'} skipped. Use JPG, PNG or HEIC under 10 MB, up to ${MAX_PHOTOS} photos.`
        : null,
    );
  };

  const choose = (source: 'camera' | 'gallery') => async () => {
    if (picking) {
      return;
    }
    setPicking(true);
    try {
      const outcome =
        source === 'camera'
          ? await takePhoto()
          : await pickFromGallery(MAX_PHOTOS - photos.length);
      applyOutcome(outcome);
    } catch {
      setNotice('Could not open your photos. Please try again.');
    } finally {
      setPicking(false);
    }
  };

  const handleAdd = () => {
    Alert.alert('Add photo', 'Choose how to add your photo', [
      {text: 'Take photo', onPress: choose('camera')},
      {text: 'Choose from gallery', onPress: choose('gallery')},
      {text: 'Cancel', style: 'cancel'},
    ]);
  };

  const handleRemove = (id: string) => {
    remove(id);
    setNotice(null);
  };

  const handleNext = () => {
    if (isUploading) {
      setNotice('Please wait for your photos to finish uploading.');
      return;
    }
    if (hasFailed) {
      setNotice('Some photos failed to upload. Tap them to retry or remove them.');
      return;
    }
    onNext(photos);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <StepHeader
        step={3}
        total={TOTAL_STEPS}
        layout="centered"
        progress="segments"
        onBack={onBack}
      />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>
          Add photos <Text style={styles.optional}>(optional)</Text>
        </Text>
        <Text style={styles.subtitle}>
          Clear photos help providers diagnose the issue and give accurate
          quotes.
        </Text>

        {/* Photos */}
        <View style={styles.grid}>
          {photos.map(photo => (
            <PhotoTile
              key={photo.id}
              photo={photo}
              size={tileSize}
              onRemove={() => handleRemove(photo.id)}
              onRetry={() => retry(photo)}
            />
          ))}
          {canAddMore ? (
            <AddPhotoTile size={tileSize} onPress={handleAdd} />
          ) : null}
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.info}>Supported: JPG, PNG, HEIC</Text>
          <Text style={styles.info}>Max 10 MB each</Text>
        </View>

        {notice ? (
          <View style={styles.notice}>
            <Icon name="alert" size={18} color={COLORS.error} />
            <Text style={styles.noticeText}>{notice}</Text>
          </View>
        ) : null}

        {/* Tip */}
        <View style={styles.tip}>
          <View style={styles.tipIcon}>
            <Icon name="lightbulb" size={20} color={COLORS.brand} />
          </View>
          <View style={styles.tipBody}>
            <Text style={styles.tipTitle}>Helpful Tip</Text>
            <Text style={styles.tipText}>
              Capture a wide shot of the area and a close-up of the specific
              issue for faster, more accurate quotes.
            </Text>
          </View>
        </View>
      </ScrollView>

      {/* Footer */}
      <View style={styles.footer}>
        <Pressable
          onPress={handleNext}
          accessibilityRole="button"
          style={({pressed}) => [styles.button, pressed && styles.pressed]}>
          <Text style={styles.buttonText}>Next</Text>
          <Icon name="arrowRight" size={20} color={COLORS.white} />
        </Pressable>

        <Pressable onPress={onSkip} hitSlop={10} style={styles.skip}>
          <Text style={styles.skipText}>Skip for now</Text>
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
    paddingHorizontal: PADDING,
    paddingTop: 26,
    paddingBottom: 24,
  },
  title: {
    fontSize: 27,
    fontWeight: '800',
    color: COLORS.dark,
    letterSpacing: -0.5,
  },
  optional: {
    fontSize: 18,
    fontWeight: '400',
    color: COLORS.text,
    letterSpacing: 0,
  },
  subtitle: {
    marginTop: 10,
    fontSize: 16,
    lineHeight: 24,
    color: COLORS.text,
  },
  grid: {
    marginTop: 28,
    flexDirection: 'row',
    flexWrap: 'wrap',
    columnGap: GAP,
    rowGap: 16,
  },
  infoRow: {
    marginTop: 16,
    paddingHorizontal: 4,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  info: {
    fontSize: 14,
    color: COLORS.muted,
  },
  notice: {
    marginTop: 14,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
  },
  noticeText: {
    flex: 1,
    fontSize: 14,
    lineHeight: 20,
    color: COLORS.error,
  },
  tip: {
    marginTop: 28,
    flexDirection: 'row',
    gap: 14,
    padding: 16,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.inputBorder,
    borderRadius: 16,
  },
  tipIcon: {
    width: 30,
    height: 30,
    borderRadius: 8,
    backgroundColor: COLORS.iconBlueBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tipBody: {
    flex: 1,
  },
  tipTitle: {
    fontSize: 17,
    fontWeight: '500',
    color: COLORS.dark,
  },
  tipText: {
    marginTop: 4,
    fontSize: 15,
    lineHeight: 24,
    color: COLORS.text,
  },
  footer: {
    paddingHorizontal: PADDING,
    paddingTop: 14,
    paddingBottom: 18,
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
  skip: {
    marginTop: 18,
  },
  skipText: {
    fontSize: 17,
    fontWeight: '500',
    color: COLORS.text,
  },
});

export default NeedPhotosScreen;