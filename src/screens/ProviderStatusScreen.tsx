import React from 'react';
import {Pressable, ScrollView, StatusBar, StyleSheet, Text, View} from 'react-native';
import Button from '../components/Button';
import Card from '../components/Card';
import Pill from '../components/Pill';
import ScreenFooter from '../components/ScreenFooter';
import ScreenHeader from '../components/ScreenHeader';
import StepTimeline from '../components/StepTimeline';
import {COLORS} from '../constants/colors';
import {common} from '../constants/commonStyles';
import {Verification} from '../hooks/useProviderAccount';
import {formatShortDate} from '../utils/dates';

type Props = {
  status: Verification;
  submittedAt: number;
  onBack: () => void;
  onUpload: () => void;
  onStartJobs: () => void;
  onSupport: () => void;
  onHome: () => void;
};

const COPY: Record<Verification, {pill: string; title: string; text: string}> = {
  none: {
    pill: 'Not started',
    title: 'Documents needed',
    text: 'Upload your ID card to get the Verified Provider badge.',
  },
  review: {
    pill: 'In Progress',
    title: 'Under review',
    text: 'Our verification team is checking your credentials. Usually reviewed within 24 hours.',
  },
  verified: {
    pill: 'Verified',
    title: "You're verified!",
    text: 'Your badge is visible to neighborhood residents.',
  },
};

const ProviderStatusScreen = ({
  status,
  submittedAt,
  onBack,
  onUpload,
  onStartJobs,
  onSupport,
  onHome,
}: Props) => {
  const copy = COPY[status];
  const submitted = status !== 'none';
  const verified = status === 'verified';

  return (
    <View style={common.screen}>
      <StatusBar barStyle="dark-content" />
      <ScreenHeader title="Verification status" onBack={onBack} />

      <ScrollView
        style={common.flex}
        contentContainerStyle={common.content}
        showsVerticalScrollIndicator={false}>
        <Card style={styles.gap}>
          <View style={common.between}>
            <Text style={common.heading}>{copy.title}</Text>
            <Pill label={copy.pill} tone={verified ? 'teal' : 'blue'} />
          </View>
          <Text style={common.body}>{copy.text}</Text>

          {submitted ? (
            <View style={[common.box, common.between]}>
              <View>
                <Text style={common.small}>Reference Number</Text>
                <Text style={common.label}>VRF-92810</Text>
              </View>
              <View>
                <Text style={common.small}>Submitted</Text>
                <Text style={common.label}>
                  {formatShortDate(new Date(submittedAt))}
                </Text>
              </View>
            </View>
          ) : (
            <Button label="Upload documents" onPress={onUpload} />
          )}

          <Text style={common.label}>Verification Journey</Text>
          <StepTimeline
            steps={[
              {
                title: 'Documents submitted',
                description: submitted ? 'ID card received' : 'Waiting for your ID card',
                state: submitted ? 'done' : 'current',
              },
              {
                title: 'Identity check',
                description: 'Cross-referencing database records',
                state: verified ? 'done' : submitted ? 'current' : 'pending',
              },
              {
                title: 'Profile live',
                description: 'Your badge is shown once approved',
                state: verified ? 'done' : 'pending',
              },
            ]}
          />
        </Card>

        {status === 'review' ? (
          <>
            <View style={common.between}>
              <Text style={common.caption}>REFERENCE STATES</Text>
              <Text style={common.small}>Simulated Statuses</Text>
            </View>
            <Card style={[styles.gap, styles.good]}>
              <View style={common.between}>
                <Text style={common.heading}>You're verified!</Text>
                <Pill label="Preview" tone="neutral" />
              </View>
              <Text style={common.small}>
                Start receiving customer leads in your area.
              </Text>
              <Button
                compact
                icon="bolt"
                label="Start receiving jobs"
                onPress={onStartJobs}
              />
            </Card>
            <Card style={[styles.gap, styles.bad]}>
              <View style={common.between}>
                <Text style={common.heading}>Verification unconfirmed</Text>
                <Pill label="Preview" tone="neutral" />
              </View>
              <Text style={common.error}>
                Reason: ID photo is blurry and edges are cut off
              </Text>
              <Button
                compact
                variant="outline"
                icon="refresh"
                label="Upload again"
                onPress={onUpload}
              />
            </Card>
          </>
        ) : null}

        <View style={[common.box, common.between]}>
          <Text style={[common.small, common.flex]}>
            Have questions about required docs?
          </Text>
          <Pressable
            onPress={onSupport}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel="Contact Support">
            <Text style={common.link}>Contact Support</Text>
          </Pressable>
        </View>
      </ScrollView>

      <ScreenFooter>
        <Button label="Back to Home" onPress={onHome} />
      </ScreenFooter>
    </View>
  );
};

const styles = StyleSheet.create({
  gap: {
    gap: 12,
  },
  good: {
    borderLeftWidth: 4,
    borderLeftColor: COLORS.dotTeal,
  },
  bad: {
    borderLeftWidth: 4,
    borderLeftColor: COLORS.error,
  },
});

export default ProviderStatusScreen;
