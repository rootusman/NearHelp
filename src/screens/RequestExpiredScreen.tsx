import React, {useState} from 'react';
import {
  ActivityIndicator,
  Alert,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import Icon from '../components/Icon';
import InsightRow from '../components/InsightRow';
import NoRepliesIllustration from '../components/NoRepliesIllustration';
import ScreenHeader from '../components/ScreenHeader';
import {COLORS} from '../constants/colors';

type Props = {
  reference: string;
  serviceName: string; // e.g. "Plumbing"
  areaName: string;
  currentRadiusKm?: number;
  expandedRadiusKm?: number;
  providersNearby?: number;
  providersActive?: number;
  responseMinutes?: number;
  connectMinutes?: number;
  onBack: () => void;
  onSkip?: () => void;
  onRepost: () => Promise<void> | void;
  onCancelRequest: () => void;
};

const RequestExpiredScreen = ({
  reference,
  serviceName,
  areaName,
  currentRadiusKm = 3,
  expandedRadiusKm = 8,
  providersNearby = 12,
  providersActive = 9,
  responseMinutes = 25,
  connectMinutes = 15,
  onBack,
  onSkip,
  onRepost,
  onCancelRequest,
}: Props) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleRepost = async () => {
    if (loading) {
      return;
    }
    setError(null);
    setLoading(true);
    try {
      await onRepost();
    } catch {
      setError('Could not repost your request. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    Alert.alert(
      'Cancel this request?',
      'Providers will no longer be able to reply to it.',
      [
        {text: 'Keep request', style: 'cancel'},
        {text: 'Cancel request', style: 'destructive', onPress: onCancelRequest},
      ],
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <ScreenHeader onBack={onBack} onSkip={onSkip} />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}>
        {/* Reference + status */}
        <View style={styles.topRow}>
          <View style={styles.refChip}>
            <View style={styles.refDot} />
            <Text style={styles.refText} numberOfLines={1}>
              {`${reference} • ${serviceName}`}
            </Text>
          </View>
          <View style={styles.expired}>
            <Text style={styles.expiredText}>Expired</Text>
          </View>
        </View>

        {/* Illustration */}
        <View style={styles.illustration}>
          <NoRepliesIllustration />
        </View>

        <Text style={styles.title}>No replies yet</Text>
        <Text style={styles.subtitle}>
          {`Your request has expired without receiving offers from nearby providers in ${areaName}. You can expand your search radius or repost to more neighborhoods.`}
        </Text>

        {/* Insights */}
        <View style={styles.card}>
          <View style={styles.cardTop}>
            <View style={styles.cardTitleRow}>
              <Icon name="sliders" size={22} color={COLORS.brand} />
              <Text style={styles.cardTitle}>Search Coverage Insights</Text>
            </View>
            <Text style={styles.cardArea} numberOfLines={1}>
              {areaName}
            </Text>
          </View>
          <View style={styles.cardDivider} />

          <InsightRow
            icon="target"
            tone="blue"
            caption="Current search area"
            value={`Current radius: ${currentRadiusKm} km`}
            trailing={{text: 'Limited', kind: 'muted'}}
          />
          <InsightRow
            icon="users"
            tone="teal"
            caption="Potential nearby matches"
            value={`${providersNearby} providers within ${expandedRadiusKm} km`}
            trailing={{text: `+${providersActive} active`, kind: 'teal'}}
          />
          <InsightRow
            icon="clock"
            tone="blue"
            caption="Average response time"
            value={`~${responseMinutes} mins with wider radius`}
            trailing={{text: 'Fast', kind: 'pill'}}
          />

          <View style={styles.cardDivider} />
          <View style={styles.tip}>
            <Icon name="lightbulb" size={20} color={COLORS.teal} />
            <Text style={styles.tipText}>
              {`Expanding to ${expandedRadiusKm} km typically connects within ${connectMinutes} minutes.`}
            </Text>
          </View>
        </View>

        {error ? <Text style={styles.error}>{error}</Text> : null}
      </ScrollView>

      {/* Footer */}
      <View style={styles.footer}>
        <Pressable
          onPress={handleRepost}
          disabled={loading}
          accessibilityRole="button"
          style={({pressed}) => [styles.button, pressed && styles.pressed]}>
          {loading ? (
            <ActivityIndicator color={COLORS.white} />
          ) : (
            <>
              <Icon name="send" size={22} color={COLORS.white} />
              <Text style={styles.buttonText}>Repost to more providers</Text>
            </>
          )}
        </Pressable>

        <Pressable
          onPress={handleCancel}
          disabled={loading}
          hitSlop={10}
          style={styles.cancel}>
          <Text style={styles.cancelText}>Cancel request</Text>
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
    paddingTop: 16,
    paddingBottom: 24,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  refChip: {
    flexShrink: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 8,
    paddingHorizontal: 14,
    backgroundColor: COLORS.white,
    borderWidth: 1.5,
    borderColor: COLORS.inputBorder,
    borderRadius: 999,
  },
  refDot: {
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: COLORS.muted,
  },
  refText: {
    flexShrink: 1,
    fontSize: 16,
    color: COLORS.text,
  },
  expired: {
    paddingVertical: 5,
    paddingHorizontal: 14,
    borderRadius: 999,
    backgroundColor: COLORS.dangerBg,
  },
  expiredText: {
    fontSize: 16,
    color: COLORS.errorStrong,
  },
  illustration: {
    marginTop: 28,
    alignItems: 'center',
  },
  title: {
    marginTop: 30,
    fontSize: 26,
    fontWeight: '700',
    color: COLORS.dark,
    textAlign: 'center',
  },
  subtitle: {
    marginTop: 12,
    paddingHorizontal: 4,
    fontSize: 17,
    lineHeight: 26,
    color: COLORS.text,
    textAlign: 'center',
  },
  card: {
    marginTop: 30,
    padding: 15,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.inputBorder,
    borderRadius: 16,
  },
  cardTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  cardTitleRow: {
    flexShrink: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  cardTitle: {
    flexShrink: 1,
    fontSize: 17,
    fontWeight: '600',
    color: COLORS.dark,
  },
  cardArea: {
    flexShrink: 0,
    maxWidth: '35%',
    fontSize: 15,
    color: COLORS.muted,
  },
  cardDivider: {
    marginVertical: 12,
    height: 1,
    backgroundColor: COLORS.divider,
  },
  tip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  tipText: {
    flex: 1,
    fontSize: 16,
    lineHeight: 23,
    color: COLORS.text,
  },
  error: {
    marginTop: 12,
    fontSize: 14,
    color: COLORS.error,
    textAlign: 'center',
  },
  footer: {
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 16,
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
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  pressed: {
    opacity: 0.85,
  },
  buttonText: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.white,
  },
  cancel: {
    marginTop: 18,
  },
  cancelText: {
    fontSize: 18,
    fontWeight: '500',
    color: COLORS.dark,
  },
});

export default RequestExpiredScreen;