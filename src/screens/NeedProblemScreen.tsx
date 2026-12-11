import React, {useState} from 'react';
import {
  Keyboard,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from 'react-native';
import Icon from '../components/Icon';
import StepProgressHeader from '../components/StepProgressHeader';
import {NEED_CATEGORIES} from '../data/needData';
import {NeedSelection} from './NeedCategoryScreen';
import {useDraftState} from '../hooks/useDraftState';
import {COLORS} from '../constants/colors';

export type ProblemData = {
  description: string;
  urgent: boolean;
};

type Props = {
  selection: NeedSelection; // what was chosen in step 1
  initialDescription?: string;
  initialUrgent?: boolean;
  onBack: () => void;
  onEditCategory: () => void;
  onNext: (data: ProblemData) => void;
};

const TOTAL_STEPS = 5;
const MIN_LENGTH = 20;
const MAX_LENGTH = 500;

const DEFAULT_EXAMPLE =
  'Describe what is wrong, where it is, and when you need help.';

const EXAMPLES: Record<string, string> = {
  plumber:
    'Main kitchen drain is clogged and overflowing when dishwasher runs. Need help this afternoon.',
  electrician:
    'Living room sockets stopped working after a loud pop and the breaker keeps tripping. Need someone today.',
  tutor:
    'Grade 8 student needs help with algebra before exams. Looking for evening sessions, 3 days a week.',
  ac: 'Bedroom AC is running but not cooling and drips water indoors. Need a technician this afternoon.',
  cleaner:
    '3-bedroom apartment needs a full deep clean before guests arrive on Saturday.',
  carpenter:
    'Wardrobe door has come off its hinge and a drawer rail is broken. Need a repair this week.',
  painter:
    'Two bedrooms need repainting after water damage on the ceiling. Looking for a quote.',
};

const NeedProblemScreen = ({
  selection,
  initialDescription = '',
  initialUrgent = true,
  onBack,
  onEditCategory,
  onNext,
}: Props) => {
  const category =
    NEED_CATEGORIES.find(c => c.id === selection.categoryId) ??
    NEED_CATEGORIES[0];

  const [text, setText] = useDraftState(
    'need.problem.text',
    initialDescription,
  );
  const [urgent, setUrgent] = useDraftState(
    'need.problem.urgent',
    initialUrgent,
  );
  const [focused, setFocused] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const length = text.trim().length;
  const good = length >= MIN_LENGTH;
  const example = EXAMPLES[category.id] ?? DEFAULT_EXAMPLE;

  const handleNext = () => {
    Keyboard.dismiss();

    if (!good) {
      setError(
        length === 0
          ? 'Please describe the problem'
          : `Add a little more detail (at least ${MIN_LENGTH} characters)`,
      );
      return;
    }

    onNext({description: text.trim(), urgent});
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <StepProgressHeader
        step={2}
        total={TOTAL_STEPS}
        label="Problem Details"
        onBack={onBack}
      />

      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Describe the problem</Text>
        <Text style={styles.subtitle}>
          Provide details so local providers can send accurate estimates.
        </Text>

        {/* What was chosen in step 1 */}
        <Pressable
          onPress={onEditCategory}
          accessibilityRole="button"
          accessibilityLabel="Change service"
          style={({pressed}) => [styles.chip, pressed && styles.pressed]}>
          <Icon name={category.icon} size={20} color={COLORS.brand} />
          <Text style={styles.chipText} numberOfLines={1}>
            {`${selection.categoryLabel} • ${selection.issueTitle}`}
          </Text>
          <Icon name="edit" size={18} color={COLORS.dark} />
        </Pressable>

        {/* Description */}
        <View style={styles.card}>
          <View style={styles.cardTop}>
            <Text style={styles.cardTitle}>Issue Summary & Location</Text>
            <View style={styles.required}>
              <Text style={styles.requiredText}>Required</Text>
            </View>
          </View>

          <TextInput
            style={[
              styles.textarea,
              focused && styles.textareaFocused,
              error ? styles.textareaError : null,
            ]}
            value={text}
            onChangeText={value => {
              setText(value);
              setError(null);
            }}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            placeholder="Describe what is happening and where. Include the location in your home, since when, and anything you have tried."
            placeholderTextColor={COLORS.placeholder}
            multiline
            maxLength={MAX_LENGTH}
            textAlignVertical="top"
          />

          <View style={styles.metaRow}>
            {error ? (
              <View style={styles.hintRow}>
                <Icon name="alert" size={20} color={COLORS.error} />
                <Text style={[styles.hint, styles.hintError]}>{error}</Text>
              </View>
            ) : good ? (
              <View style={styles.hintRow}>
                <Icon name="checkCircle" size={20} color={COLORS.teal} />
                <Text style={[styles.hint, styles.hintGood]}>
                  Clear and concise details
                </Text>
              </View>
            ) : (
              <View style={styles.hintRow}>
                <Text style={styles.hint}>
                  {`At least ${MIN_LENGTH} characters`}
                </Text>
              </View>
            )}
            <Text style={styles.counter}>{`${text.length} / ${MAX_LENGTH}`}</Text>
          </View>
        </View>

        {/* Helpful prompt */}
        <View style={styles.prompt}>
          <Icon name="info" size={24} color={COLORS.brand} />
          <View style={styles.promptBody}>
            <Text style={styles.promptCaption}>HELPFUL PROMPT</Text>
            <Text style={styles.promptText}>{`Example: “${example}”`}</Text>
          </View>
        </View>

        {/* Urgent switch */}
        <Pressable
          onPress={() => setUrgent(v => !v)}
          accessibilityRole="switch"
          accessibilityState={{checked: urgent}}
          style={styles.toggleCard}>
          <View style={styles.toggleIcon}>
            <Icon name="timer" size={24} color={COLORS.brand} />
          </View>
          <View style={styles.toggleBody}>
            <Text style={styles.toggleTitle}>Urgent or Same-Day Response</Text>
            <Text style={styles.toggleText}>
              {`Flag to alert available nearby ${category.providers} immediately`}
            </Text>
          </View>
          <Switch
            value={urgent}
            onValueChange={setUrgent}
            trackColor={{false: COLORS.divider, true: COLORS.primary}}
            thumbColor={COLORS.white}
            ios_backgroundColor={COLORS.divider}
          />
        </Pressable>
      </ScrollView>

      {/* Footer */}
      <View style={styles.footer}>
        <Pressable
          onPress={onBack}
          accessibilityRole="button"
          style={({pressed}) => [styles.backButton, pressed && styles.pressed]}>
          <Text style={styles.backText}>Back</Text>
        </Pressable>

        <Pressable
          onPress={handleNext}
          accessibilityRole="button"
          style={({pressed}) => [styles.nextButton, pressed && styles.pressed]}>
          <Text style={styles.nextText}>Next</Text>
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
  chip: {
    alignSelf: 'flex-start',
    maxWidth: '100%',
    marginTop: 22,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 8,
    paddingHorizontal: 14,
    backgroundColor: COLORS.iconBlueBg,
    borderWidth: 1,
    borderColor: COLORS.badgeBorder,
    borderRadius: 999,
  },
  chipText: {
    flexShrink: 1,
    fontSize: 15,
    fontWeight: '500',
    color: COLORS.brand,
  },
  pressed: {
    opacity: 0.85,
  },
  card: {
    marginTop: 22,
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
  },
  cardTitle: {
    flex: 1,
    marginRight: 8,
    fontSize: 17,
    fontWeight: '500',
    color: COLORS.dark,
  },
  required: {
    paddingVertical: 3,
    paddingHorizontal: 10,
    borderRadius: 6,
    backgroundColor: COLORS.infoBg,
    borderWidth: 1,
    borderColor: COLORS.infoBorder,
  },
  requiredText: {
    fontSize: 13,
    fontWeight: '500',
    color: COLORS.teal,
  },
  textarea: {
    marginTop: 14,
    minHeight: 150,
    paddingVertical: 12,
    paddingHorizontal: 14,
    fontSize: 16,
    lineHeight: 24,
    color: COLORS.dark,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.inputBorder,
    borderRadius: 12,
  },
  textareaFocused: {
    borderColor: COLORS.primary,
  },
  textareaError: {
    borderColor: COLORS.error,
  },
  metaRow: {
    marginTop: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  hintRow: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  hint: {
    flexShrink: 1,
    fontSize: 14,
    color: COLORS.muted,
  },
  hintGood: {
    color: COLORS.teal,
  },
  hintError: {
    color: COLORS.error,
  },
  counter: {
    fontSize: 14,
    color: COLORS.muted,
  },
  prompt: {
    marginTop: 18,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 14,
    padding: 15,
    backgroundColor: COLORS.infoBg,
    borderWidth: 1,
    borderColor: COLORS.infoBorder,
    borderRadius: 14,
  },
  promptBody: {
    flex: 1,
  },
  promptCaption: {
    fontSize: 13,
    fontWeight: '500',
    letterSpacing: 1.2,
    color: COLORS.text,
  },
  promptText: {
    marginTop: 4,
    fontSize: 15,
    lineHeight: 22,
    color: COLORS.dark,
  },
  toggleCard: {
    marginTop: 18,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    padding: 15,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.inputBorder,
    borderRadius: 16,
  },
  toggleIcon: {
    width: 40,
    height: 46,
    borderRadius: 10,
    backgroundColor: COLORS.iconBlueBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  toggleBody: {
    flex: 1,
  },
  toggleTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: COLORS.dark,
  },
  toggleText: {
    marginTop: 3,
    fontSize: 14,
    lineHeight: 20,
    color: COLORS.text,
  },
  footer: {
    flexDirection: 'row',
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderTopWidth: 1,
    borderTopColor: COLORS.divider,
    backgroundColor: COLORS.white,
  },
  backButton: {
    width: 78,
    height: 52,
    borderRadius: 12,
    backgroundColor: COLORS.white,
    borderWidth: 1.5,
    borderColor: COLORS.inputBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backText: {
    fontSize: 17,
    fontWeight: '600',
    color: COLORS.dark,
  },
  nextButton: {
    flex: 1,
    height: 52,
    borderRadius: 12,
    backgroundColor: COLORS.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  nextText: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.white,
  },
});

export default NeedProblemScreen;