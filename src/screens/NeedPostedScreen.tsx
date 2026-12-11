import React, {useEffect, useRef, useState} from 'react';
import {
  Platform,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import Clipboard from '@react-native-clipboard/clipboard';
import Icon from '../components/Icon';
import StepTimeline, {TimelineStep} from '../components/StepTimeline';
import SuccessBadge from '../components/SuccessBadge';
import {COLORS} from '../constants/colors';

type Props = {
  referenceId: string;
  providers: string; // e.g. "plumbers"
  areaName: string;
  onViewRequest: () => void;
  onHome: () => void;
};

const STEPS: TimelineStep[] = [
  {
    title: 'Providers notified',
    description: 'Nearby verified professionals alerted',
    state: 'done',
  },
  {
    title: 'Review quotes & profiles',
    description: 'Expect first responses within 3–5 minutes',
    state: 'current',
  },
  {
    title: 'Accept and connect',
    description: 'Compare pricing, ratings, and finalize the schedule',
    state: 'pending',
  },
];

const NeedPostedScreen = ({
  referenceId,
  providers,
  areaName,
  onViewRequest,
  onHome,
}: Props) => {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timer.current) {
        clearTimeout(timer.current);
      }
    },
    [],
  );

  const handleCopy = () => {
    Clipboard.setString(referenceId);
    setCopied(true);
    if (timer.current) {
      clearTimeout(timer.current);
    }
    timer.current = setTimeout(() => setCopied(false), 2000);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}>
        {/* Top row */}
        <View style={styles.topRow}>
          <View style={styles.live}>
            <View style={styles.liveDot} />
            <Text style={styles.liveText}>Live Dispatch</Text>
          </View>
          <Text style={styles.justNow}>Just now</Text>
        </View>

        {/* Success */}
        <View style={styles.badge}>
          <SuccessBadge />
        </View>

        <Text style={styles.title}>Request posted</Text>
        <Text style={styles.subtitle}>
          {`We're notifying ${providers} in `}
          <Text style={styles.bold}>{areaName}</Text>
          {". You'll receive quotes directly on your phone."}
        </Text>

        {/* Reference */}
        <View style={styles.refCard}>
          <View>
            <Text style={styles.refLabel}>Reference ID</Text>
            <Text style={styles.refValue} selectable>
              {referenceId}
            </Text>
          </View>

          <Pressable
            onPress={handleCopy}
            accessibilityRole="button"
            accessibilityLabel="Copy reference ID"
            style={({pressed}) => [styles.copy, pressed && styles.pressed]}>
            <Icon
              name={copied ? 'check' : 'copy'}
              size={20}
              color={copied ? COLORS.teal : COLORS.dark}
            />
            <Text style={[styles.copyText, copied && styles.copiedText]}>
              {copied ? 'Copied' : 'Copy'}
            </Text>
          </Pressable>
        </View>

        {/* What happens next */}
        <View style={styles.nextCard}>
          <View style={styles.nextHeader}>
            <Text style={styles.nextTitle}>What happens next</Text>
            <View style={styles.broadcast}>
              <View style={styles.broadcastDot} />
              <Text style={styles.broadcastText}>Broadcasting</Text>
            </View>
          </View>
          <View style={styles.nextDivider} />
          <StepTimeline steps={STEPS} />
        </View>

        {/* Guarantee */}
        <View style={styles.guarantee}>
          <Icon name="shield" size={24} color={COLORS.brand} />
          <View style={styles.guaranteeBody}>
            <Text style={styles.guaranteeTitle}>NearHelp Guarantee</Text>
            <Text style={styles.guaranteeText}>
              All contractors are background checked and identity-verified.
            </Text>
          </View>
        </View>

        {/* Buttons */}
        <Pressable
          onPress={onViewRequest}
          accessibilityRole="button"
          style={({pressed}) => [styles.primary, pressed && styles.pressed]}>
          <Text style={styles.primaryText}>View request</Text>
        </Pressable>

        <Pressable onPress={onHome} hitSlop={10} style={styles.home}>
          <Text style={styles.homeText}>Back to home</Text>
        </Pressable>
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
    paddingTop: (StatusBar.currentHeight ?? 0) + 16,
    paddingBottom: 28,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 2,
  },
  live: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  liveDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.teal,
  },
  liveText: {
    fontSize: 16,
    letterSpacing: 0.3,
    color: COLORS.text,
  },
  justNow: {
    fontSize: 15,
    color: COLORS.muted,
  },
  badge: {
    marginTop: 18,
    alignItems: 'center',
  },
  title: {
    marginTop: 22,
    fontSize: 30,
    fontWeight: '800',
    color: COLORS.dark,
    textAlign: 'center',
    letterSpacing: -0.6,
  },
  subtitle: {
    marginTop: 12,
    paddingHorizontal: 12,
    fontSize: 17,
    lineHeight: 26,
    color: COLORS.text,
    textAlign: 'center',
  },
  bold: {
    fontWeight: '700',
    color: COLORS.dark,
  },
  refCard: {
    marginTop: 26,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    paddingHorizontal: 16,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.inputBorder,
    borderRadius: 16,
  },
  refLabel: {
    fontSize: 15,
    color: COLORS.muted,
  },
  refValue: {
    marginTop: 4,
    fontSize: 20,
    fontWeight: '700',
    letterSpacing: 2,
    color: COLORS.dark,
    fontFamily: Platform.select({ios: 'Menlo', default: 'monospace'}),
  },
  copy: {
    height: 42,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 16,
    backgroundColor: COLORS.background,
    borderWidth: 1,
    borderColor: COLORS.inputBorder,
    borderRadius: 10,
  },
  copyText: {
    fontSize: 16,
    fontWeight: '500',
    color: COLORS.dark,
  },
  copiedText: {
    color: COLORS.teal,
  },
  nextCard: {
    marginTop: 22,
    padding: 16,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.inputBorder,
    borderRadius: 16,
  },
  nextHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  nextTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.dark,
  },
  broadcast: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  broadcastDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: COLORS.teal,
  },
  broadcastText: {
    fontSize: 16,
    fontWeight: '500',
    color: COLORS.teal,
  },
  nextDivider: {
    marginTop: 14,
    marginBottom: 20,
    height: 1,
    backgroundColor: COLORS.divider,
  },
  guarantee: {
    marginTop: 22,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    padding: 16,
    backgroundColor: COLORS.infoBg,
    borderWidth: 1,
    borderColor: COLORS.infoBorder,
    borderRadius: 16,
  },
  guaranteeBody: {
    flex: 1,
  },
  guaranteeTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.dark,
  },
  guaranteeText: {
    marginTop: 2,
    fontSize: 16,
    lineHeight: 24,
    color: COLORS.text,
  },
  primary: {
    marginTop: 30,
    height: 52,
    borderRadius: 12,
    backgroundColor: COLORS.brand,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: {
    opacity: 0.85,
  },
  primaryText: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.white,
  },
  home: {
    marginTop: 20,
    alignItems: 'center',
  },
  homeText: {
    fontSize: 18,
    fontWeight: '500',
    color: COLORS.text,
  },
});

export default NeedPostedScreen;