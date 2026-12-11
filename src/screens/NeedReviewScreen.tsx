import React, {useState} from 'react';
import {
  ActivityIndicator,
  Image,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import Icon from '../components/Icon';
import ReviewRow from '../components/ReviewRow';
import StepHeader from '../components/StepHeader';
import {PhotoItem} from '../hooks/usePhotoUploads';
import {NEED_CATEGORIES} from '../data/needData';
import {formatBudget} from '../utils/budget';
import {formatShortDate, parseISODate} from '../utils/dates';
import {NeedSelection} from './NeedCategoryScreen';
import {ProblemData} from './NeedProblemScreen';
import {UrgencyData} from './NeedUrgencyScreen';
import {COLORS} from '../constants/colors';

type Props = {
  need: NeedSelection;
  problem: ProblemData;
  photos: PhotoItem[];
  urgency: UrgencyData;
  locationLabel: string;
  areaName: string;
  providerCount?: number;
  onBack: () => void;
  onEditService: () => void;
  onEditLocation: () => void;
  onEditUrgency: () => void; // urgency, schedule and budget all live in step 4
  onEditDescription: () => void;
  onEditPhotos: () => void;
  onSubmit: () => Promise<void> | void;
};

const SERVICE_NAMES: Record<string, string> = {
  plumber: 'Plumbing',
  electrician: 'Electrical',
  tutor: 'Home tutoring',
  ac: 'AC repair',
  cleaner: 'Cleaning',
  carpenter: 'Carpentry',
  painter: 'Painting',
};

export const getScheduleText = (u: UrgencyData): string => {
  if (u.when === 'today') {
    return u.urgency === 'emergency' ? 'Today (ASAP)' : 'Today';
  }
  if (u.when === 'tomorrow') {
    return 'Tomorrow';
  }
  return formatShortDate(parseISODate(u.dateISO));
};

export const getBudgetText = (u: UrgencyData): string => {
  if (u.budgetUnsure) {
    return 'Quotes from providers';
  }
  return formatBudget(u.budget) ?? 'Not specified';
};

const NeedReviewScreen = ({
  need,
  problem,
  photos,
  urgency,
  locationLabel,
  areaName,
  providerCount = 5,
  onBack,
  onEditService,
  onEditLocation,
  onEditUrgency,
  onEditDescription,
  onEditPhotos,
  onSubmit,
}: Props) => {
  const {width} = useWindowDimensions();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const category =
    NEED_CATEGORIES.find(c => c.id === need.categoryId) ?? NEED_CATEGORIES[0];
  const serviceName = SERVICE_NAMES[need.categoryId] ?? need.categoryLabel;
  const emergency = urgency.urgency === 'emergency';

  // screen padding 16 x 2, card border 2 and padding 15 x 2, gap 10, two columns
  const photoSize = Math.floor((width - 64 - 10) / 2);

  const handleSubmit = async () => {
    if (submitting) {
      return;
    }
    setError(null);
    setSubmitting(true);
    try {
      await onSubmit();
    } catch {
      setError('Could not send your request. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <StepHeader step={5} total={5} layout="centered" onBack={onBack} />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Review your request</Text>
        <Text style={styles.subtitle}>
          Check details before broadcasting to verified local providers.
        </Text>

        <View style={styles.card}>
          {/* Category */}
          <ReviewRow
            icon={category.icon}
            caption="CATEGORY & SERVICE"
            onEdit={onEditService}>
            <Text style={styles.value}>
              {`${serviceName} • ${need.issueTitle}`}
            </Text>
          </ReviewRow>

          {/* Location */}
          <ReviewRow
            icon="pin"
            caption="SERVICE LOCATION"
            onEdit={onEditLocation}>
            <Text style={styles.value}>{locationLabel}</Text>
          </ReviewRow>

          {/* Urgency + schedule */}
          <Pressable
            onPress={onEditUrgency}
            accessibilityRole="button"
            accessibilityLabel="Edit urgency and schedule"
            style={[styles.split, styles.divider]}>
            <View style={styles.splitLeft}>
              <Text style={styles.caption}>URGENCY</Text>
              <View
                style={[
                  styles.pill,
                  emergency ? styles.pillDanger : styles.pillNeutral,
                ]}>
                <Icon
                  name={emergency ? 'alertTriangle' : 'clock'}
                  size={18}
                  color={emergency ? COLORS.errorStrong : COLORS.text}
                />
                <Text
                  style={[
                    styles.pillText,
                    {color: emergency ? COLORS.errorStrong : COLORS.dark},
                  ]}>
                  {emergency
                    ? 'Emergency (Immediate notification)'
                    : 'Flexible (Replies within a day)'}
                </Text>
              </View>
            </View>

            <View style={styles.splitRight}>
              <Text style={styles.caption}>SCHEDULE</Text>
              <View style={styles.schedule}>
                <Icon name="calendar" size={22} color={COLORS.text} />
                <Text style={styles.scheduleText}>
                  {getScheduleText(urgency)}
                </Text>
              </View>
            </View>
          </Pressable>

          {/* Budget */}
          <ReviewRow caption="ESTIMATED BUDGET" onEdit={onEditUrgency}>
            <Text style={styles.budget}>{getBudgetText(urgency)}</Text>
          </ReviewRow>

          {/* Description */}
          <ReviewRow caption="DESCRIPTION" onEdit={onEditDescription}>
            <View style={styles.descBox}>
              <Text style={styles.descText}>{problem.description}</Text>
            </View>
          </ReviewRow>

          {/* Photos */}
          <ReviewRow
            caption={`PHOTOS (${photos.length} ATTACHED)`}
            onEdit={onEditPhotos}
            last>
            {photos.length > 0 ? (
              <View style={styles.photos}>
                {photos.map(photo => (
                  <Image
                    key={photo.id}
                    source={{uri: photo.uri}}
                    resizeMode="cover"
                    style={{
                      width: photoSize,
                      height: Math.round(photoSize * 0.56),
                      borderRadius: 12,
                      borderWidth: 1,
                      borderColor: COLORS.inputBorder,
                    }}
                  />
                ))}
              </View>
            ) : (
              <Text style={styles.empty}>No photos added</Text>
            )}
          </ReviewRow>
        </View>

        {/* Guarantee */}
        <View style={styles.guarantee}>
          <View style={styles.guaranteeIcon}>
            <Icon name="shield" size={22} color={COLORS.teal} />
          </View>
          <View style={styles.guaranteeBody}>
            <Text style={styles.guaranteeTitle}>
              Broadcast & Verification Guarantee
            </Text>
            <Text style={styles.guaranteeText}>
              {'Up to '}
              <Text style={styles.bold}>
                {`${providerCount} matching providers`}
              </Text>
              {emergency ? ' will be notified immediately in ' : ' will be notified in '}
              <Text style={styles.bold}>{areaName}</Text>
              {emergency ? '.' : ' and usually reply within a day.'}
            </Text>
          </View>
        </View>

        {error ? <Text style={styles.error}>{error}</Text> : null}
      </ScrollView>

      {/* Footer */}
      <View style={styles.footer}>
        <Pressable
          onPress={handleSubmit}
          disabled={submitting}
          accessibilityRole="button"
          style={({pressed}) => [styles.button, pressed && styles.pressed]}>
          {submitting ? (
            <ActivityIndicator color={COLORS.white} />
          ) : (
            <>
              <Icon name="send" size={22} color={COLORS.white} />
              <Text style={styles.buttonText}>Submit request</Text>
            </>
          )}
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
    paddingTop: 22,
    paddingBottom: 24,
  },
  title: {
    fontSize: 27,
    fontWeight: '800',
    color: COLORS.dark,
    letterSpacing: -0.5,
  },
  subtitle: {
    marginTop: 8,
    fontSize: 16,
    lineHeight: 24,
    color: COLORS.text,
  },
  card: {
    marginTop: 24,
    paddingHorizontal: 15,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.inputBorder,
    borderRadius: 16,
  },
  divider: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.divider,
  },
  caption: {
    fontSize: 13,
    letterSpacing: 1,
    color: COLORS.text,
  },
  value: {
    fontSize: 17,
    fontWeight: '600',
    lineHeight: 24,
    color: COLORS.dark,
  },
  split: {
    flexDirection: 'row',
    paddingVertical: 16,
  },
  splitLeft: {
    flex: 1,
    paddingRight: 14,
  },
  splitRight: {
    flex: 1,
    paddingLeft: 14,
    borderLeftWidth: 1,
    borderLeftColor: COLORS.divider,
  },
  pill: {
    marginTop: 10,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    padding: 10,
    borderRadius: 10,
  },
  pillDanger: {
    backgroundColor: COLORS.dangerBadge,
  },
  pillNeutral: {
    backgroundColor: COLORS.segmentBg,
  },
  pillText: {
    flex: 1,
    fontSize: 14,
    fontWeight: '500',
    lineHeight: 19,
  },
  schedule: {
    marginTop: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  scheduleText: {
    flexShrink: 1,
    fontSize: 17,
    fontWeight: '500',
    color: COLORS.dark,
  },
  budget: {
    fontSize: 22,
    fontWeight: '600',
    color: COLORS.dark,
  },
  descBox: {
    marginTop: 4,
    padding: 14,
    backgroundColor: COLORS.infoBg,
    borderWidth: 1,
    borderColor: COLORS.badgeBorder,
    borderRadius: 10,
  },
  descText: {
    fontSize: 16,
    lineHeight: 25,
    color: COLORS.dark,
  },
  photos: {
    marginTop: 8,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  empty: {
    marginTop: 4,
    fontSize: 15,
    color: COLORS.muted,
  },
  guarantee: {
    marginTop: 16,
    flexDirection: 'row',
    gap: 14,
    padding: 14,
    backgroundColor: COLORS.infoBg,
    borderWidth: 1,
    borderColor: COLORS.infoBorder,
    borderRadius: 16,
  },
  guaranteeIcon: {
    width: 36,
    height: 40,
    borderRadius: 10,
    backgroundColor: COLORS.iconBlueBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  guaranteeBody: {
    flex: 1,
  },
  guaranteeTitle: {
    fontSize: 17,
    fontWeight: '600',
    color: COLORS.dark,
  },
  guaranteeText: {
    marginTop: 4,
    fontSize: 15,
    lineHeight: 22,
    color: COLORS.text,
  },
  bold: {
    fontWeight: '700',
    color: COLORS.dark,
  },
  error: {
    marginTop: 12,
    fontSize: 14,
    color: COLORS.error,
    textAlign: 'center',
  },
  footer: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderTopWidth: 1,
    borderTopColor: COLORS.divider,
    backgroundColor: COLORS.white,
  },
  button: {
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
});

export default NeedReviewScreen;