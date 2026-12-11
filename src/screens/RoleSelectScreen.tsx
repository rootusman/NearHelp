import React from 'react';
import {
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import Icon from '../components/Icon';
import RoleCard from '../components/RoleCard';
import ScreenHeader from '../components/ScreenHeader';
import {useDraftState} from '../hooks/useDraftState';
import {COLORS} from '../constants/colors';

export type UserRole = 'seeker' | 'provider';

type Props = {
  onBack: () => void;
  onSkip?: () => void;
  onContinue: (role: UserRole) => void;
};

const RoleSelectScreen = ({onBack, onSkip, onContinue}: Props) => {
  const [role, setRole] = useDraftState<UserRole>('role', 'seeker');

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <ScreenHeader onBack={onBack} onSkip={onSkip} />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}>
        <Text style={styles.heading}>How will you use NearHelp?</Text>
        <Text style={styles.subtitle}>
          Select how you want to get started. You can switch anytime.
        </Text>

        <View style={styles.cards}>
          <RoleCard
            icon="search"
            tone="blue"
            title="I need a service"
            description="Find verified neighbors for plumbing, repairs, tutoring, and more."
            selected={role === 'seeker'}
            onPress={() => setRole('seeker')}
          />
          <RoleCard
            icon="tools"
            tone="teal"
            title="I provide a service"
            description="Offer your skills, get notified of nearby requests, and earn locally."
            selected={role === 'provider'}
            onPress={() => setRole('provider')}
          />
        </View>

        <View style={styles.trustRow}>
          <Icon name="shield" size={20} color={COLORS.teal} />
          <Text style={styles.trustText}>
            All community members are identity verified
          </Text>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Pressable
          onPress={() => onContinue(role)}
          style={({pressed}) => [styles.button, pressed && styles.pressed]}>
          <Text style={styles.buttonText}>Continue</Text>
          <Icon name="arrowRight" size={20} color={COLORS.white} />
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
    paddingTop: 24,
    paddingBottom: 24,
  },
  heading: {
    fontSize: 20,
    color: COLORS.dark,
  },
  subtitle: {
    marginTop: 10,
    fontSize: 16,
    lineHeight: 24,
    color: COLORS.text,
  },
  cards: {
    marginTop: 22,
    gap: 8,
  },
  trustRow: {
    marginTop: 26,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  trustText: {
    fontSize: 14,
    color: COLORS.text,
  },
  footer: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderTopWidth: 1,
    borderTopColor: COLORS.divider,
    backgroundColor: COLORS.background,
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

export default RoleSelectScreen;