import React, {useMemo, useState} from 'react';
import {
  Keyboard,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import Checkbox from '../components/Checkbox';
import DateChip from '../components/DateChip';
import DatePickerModal from '../components/DatePickerModal';
import Icon from '../components/Icon';
import InputField from '../components/InputField';
import StepHeader from '../components/StepHeader';
import UrgencyCard from '../components/UrgencyCard';
import {
  addDays,
  formatShortDate,
  parseISODate,
  startOfDay,
  toISODate,
} from '../utils/dates';
import {useDraftState} from '../hooks/useDraftState';
import {COLORS} from '../constants/colors';

export type Urgency = 'emergency' | 'flexible';
export type WhenOption = 'today' | 'tomorrow' | 'custom';

export type UrgencyData = {
  urgency: Urgency;
  when: WhenOption;
  dateISO: string; // e.g. "2026-11-07"
  budget: string; // e.g. "2,000 - 4,000", empty when not given
  budgetUnsure: boolean;
};

type Props = {
    initialData?: UrgencyData;
      initialUrgency?: Urgency;
  onBack: () => void;
  onNext: (data: UrgencyData) => void;
};

const TOTAL_STEPS = 5;

/** Returns an error message, or null when the budget text is fine. */
const checkBudget = (text: string): string | null => {
  const trimmed = text.trim();
  if (!trimmed) {
    return null; // optional
  }
  const numbers = (trimmed.match(/\d[\d,]*/g) ?? []).map(n =>
    parseInt(n.replace(/,/g, ''), 10),
  );
  if (numbers.length === 0) {
    return 'Enter an amount like 2,000 - 4,000';
  }
  if (numbers.length > 2) {
    return 'Enter one amount or a range';
  }
  if (numbers.length === 2 && numbers[1] < numbers[0]) {
    return 'The second amount must be higher';
  }
  return null;
};
const NeedUrgencyScreen = ({
  onBack,
  onNext,
  initialUrgency = 'emergency',
  initialData,
}: Props) => {
  const today = useMemo(() => startOfDay(new Date()), []);
  const tomorrow = useMemo(() => addDays(today, 1), [today]);

  const [urgency, setUrgency] = useDraftState<Urgency>(
    'need.urgency.urgency',
    initialData?.urgency ?? initialUrgency,
  );
  const [when, setWhen] = useDraftState<WhenOption>(
    'need.urgency.when',
    initialData?.when ?? 'today',
  );
  const [customDate, setCustomDate] = useDraftState<Date | null>(
    'need.urgency.date',
    initialData?.when === 'custom' ? parseISODate(initialData.dateISO) : null,
  );
  const [pickerOpen, setPickerOpen] = useState(false);
  const [budget, setBudget] = useDraftState(
    'need.urgency.budget',
    initialData?.budget ?? '',
  );
  const [unsure, setUnsure] = useDraftState(
    'need.urgency.unsure',
    initialData?.budgetUnsure ?? false,
  );
  const [error, setError] = useState<string | null>(null);

  const handleUrgency = (next: Urgency) => {
    setUrgency(next);
    if (next === 'emergency') {
      setWhen('today'); // an emergency means today
    }
  };

  const handleWhen = (next: WhenOption) => {
    setWhen(next);
    if (next !== 'today' && urgency === 'emergency') {
      setUrgency('flexible'); // a later date can't be an emergency
    }
  };

  const handlePickDate = (date: Date) => {
    setCustomDate(date);
    setPickerOpen(false);
    handleWhen('custom');
  };

  const handleUnsure = () => {
    setUnsure(v => !v);
    setError(null);
  };

  const handleNext = () => {
    Keyboard.dismiss();

    if (!unsure) {
      const message = checkBudget(budget);
      setError(message);
      if (message) {
        return;
      }
    }

    let date = today;
    if (when === 'tomorrow') {
      date = tomorrow;
    } else if (when === 'custom' && customDate) {
      date = customDate;
    }

    onNext({
      urgency,
      when,
      dateISO: toISODate(date),
      budget: unsure ? '' : budget.trim(),
      budgetUnsure: unsure,
    });
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <StepHeader
        step={4}
        total={TOTAL_STEPS}
        layout="centered"
        onBack={onBack}
      />

      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>How urgent is it?</Text>
        <Text style={styles.subtitle}>
          Choose urgency to match with available providers nearby.
        </Text>

        {/* Urgency */}
        <View style={styles.cards}>
          <UrgencyCard
            tone="danger"
            icon="bolt"
            title="Emergency"
            badge="Urgent"
            description="Notifies providers immediately"
            selected={urgency === 'emergency'}
            onPress={() => handleUrgency('emergency')}
          />
          <UrgencyCard
            tone="neutral"
            icon="clock"
            title="Flexible"
            description="Replies within a day"
            selected={urgency === 'flexible'}
            onPress={() => handleUrgency('flexible')}
          />
        </View>

        {/* When */}
        <Text style={styles.label}>When do you need it?</Text>
        <View style={styles.chips}>
          <DateChip
            label="Today"
            selected={when === 'today'}
            onPress={() => handleWhen('today')}
          />
          <DateChip
            label="Tomorrow"
            selected={when === 'tomorrow'}
            onPress={() => handleWhen('tomorrow')}
          />
          <DateChip
            icon="calendar"
            label={
              when === 'custom' && customDate
                ? formatShortDate(customDate)
                : 'Pick date'
            }
            selected={when === 'custom'}
            onPress={() => setPickerOpen(true)}
          />
        </View>

        {/* Budget */}
        <Text style={[styles.label, styles.labelBudget]}>
          Budget estimate (optional)
        </Text>
        <InputField
          value={budget}
          onChangeText={text => {
            setBudget(text.replace(/[^\d,\-\s]/g, ''));
            setError(null);
          }}
          placeholder="2,000 - 4,000"
          keyboardType="numbers-and-punctuation"
          maxLength={20}
          editable={!unsure}
          left={<Text style={styles.currency}>PKR</Text>}
          containerStyle={[
            error ? styles.inputError : null,
            unsure ? styles.inputDisabled : null,
          ]}
        />
        {error ? <Text style={styles.error}>{error}</Text> : null}

        <Pressable onPress={handleUnsure} style={styles.unsureRow}>
          <Checkbox checked={unsure} onToggle={handleUnsure} />
          <Text style={styles.unsureText}>
            Not sure (request quotes from providers)
          </Text>
        </Pressable>

        {/* Note */}
        <View style={styles.note}>
          <Icon name="shield" size={24} color={COLORS.teal} />
          <Text style={styles.noteText}>
            Verified neighborhood professionals in your sector receive this
            notice directly.
          </Text>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Pressable
          onPress={handleNext}
          style={({pressed}) => [styles.button, pressed && styles.pressed]}>
          <Text style={styles.buttonText}>Next</Text>
        </Pressable>
      </View>

      <DatePickerModal
        visible={pickerOpen}
        today={today}
        selected={customDate}
        onSelect={handlePickDate}
        onClose={() => setPickerOpen(false)}
      />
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
    fontSize: 28,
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
  cards: {
    marginTop: 30,
    gap: 8,
  },
  label: {
    marginTop: 26,
    fontSize: 17,
    fontWeight: '500',
    color: COLORS.dark,
  },
  labelBudget: {
    marginTop: 28,
    marginBottom: 12,
  },
  chips: {
    marginTop: 14,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  currency: {
    fontSize: 16,
    color: COLORS.text,
  },
  inputError: {
    borderColor: COLORS.error,
  },
  inputDisabled: {
    opacity: 0.5,
  },
  error: {
    marginTop: 8,
    fontSize: 14,
    color: COLORS.error,
  },
  unsureRow: {
    marginTop: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  unsureText: {
    flex: 1,
    fontSize: 16,
    color: COLORS.text,
  },
  note: {
    marginTop: 26,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    padding: 16,
    backgroundColor: COLORS.infoBg,
    borderWidth: 1,
    borderColor: COLORS.infoBorder,
    borderRadius: 14,
  },
  noteText: {
    flex: 1,
    fontSize: 15,
    lineHeight: 22,
    color: COLORS.text,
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
    alignItems: 'center',
    justifyContent: 'center',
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

export default NeedUrgencyScreen;