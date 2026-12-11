import React from 'react';
import {ScrollView, StatusBar, Text, View} from 'react-native';
import Button from './Button';
import ScreenFooter from './ScreenFooter';
import ScreenHeader from './ScreenHeader';
import StepProgressHeader from './StepProgressHeader';
import {common} from '../constants/commonStyles';

type Props = {
  step: number;
  label: string;
  title: string;
  subtitle: string;
  buttonLabel: string;
  error?: string | null;
  editing?: boolean; // opened from Settings instead of during sign-up
  onBack: () => void;
  onSkip: () => void;
  onNext: () => void;
  children: React.ReactNode;
};

/** The frame around the four provider onboarding steps. */
const ProviderSetupLayout = ({
  step,
  label,
  title,
  subtitle,
  buttonLabel,
  error,
  editing = false,
  onBack,
  onSkip,
  onNext,
  children,
}: Props) => (
  <View style={common.screen}>
    <StatusBar barStyle="dark-content" />
    {editing ? (
      <ScreenHeader title={label} onBack={onBack} />
    ) : (
      <StepProgressHeader
        step={step}
        total={4}
        label={label}
        onBack={onBack}
        onSkip={onSkip}
      />
    )}
    <ScrollView
      style={common.flex}
      contentContainerStyle={common.content}
      showsVerticalScrollIndicator={false}>
      <Text style={common.title}>{title}</Text>
      <Text style={common.body}>{subtitle}</Text>
      {children}
    </ScrollView>
    <ScreenFooter>
      {error ? <Text style={common.error}>{error}</Text> : null}
      <Button
        label={editing ? 'Save' : buttonLabel}
        iconRight={editing ? undefined : 'arrowRight'}
        onPress={onNext}
      />
    </ScreenFooter>
  </View>
);

export default ProviderSetupLayout;
