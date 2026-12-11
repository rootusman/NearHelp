import React, {useEffect, useRef} from 'react';
import {
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import CategoryChip from '../components/CategoryChip';
import Icon from '../components/Icon';
import IssueOption from '../components/IssueOption';
import StepHeader from '../components/StepHeader';
import {NEED_CATEGORIES} from '../data/needData';
import {useDraftState} from '../hooks/useDraftState';
import {COLORS} from '../constants/colors';

export type NeedSelection = {
  categoryId: string;
  categoryLabel: string;
  issueId: string;
  issueTitle: string;
};

type Props = {
  initialCategoryId?: string;
    initialIssueId?: string;
  onBack: () => void;
  onCancel: () => void;
  onNext: (selection: NeedSelection) => void;
};

const TOTAL_STEPS = 5;
const NeedCategoryScreen = ({
  initialCategoryId,
  initialIssueId,
  onBack,
  onCancel,
  onNext,
}: Props) => {
  const startCategory =
    NEED_CATEGORIES.find(c => c.id === initialCategoryId) ??
    NEED_CATEGORIES[0];

  const [categoryId, setCategoryId] = useDraftState(
    'need.category.id',
    startCategory.id,
  );
  const [issueId, setIssueId] = useDraftState(
    'need.category.issue',
    startCategory.issues.find(i => i.id === initialIssueId)?.id ??
      startCategory.issues[0].id,
  );

  const chipsRef = useRef<React.ComponentRef<typeof ScrollView>>(null);
  const chipX = useRef<Record<string, number>>({});
  const didInitialScroll = useRef(false);

  const category =
    NEED_CATEGORIES.find(c => c.id === categoryId) ?? NEED_CATEGORIES[0];
  const issue = category.issues.find(i => i.id === issueId) ?? category.issues[0];

  const scrollToChip = (id: string, animated: boolean) => {
    const x = chipX.current[id];
    if (x !== undefined) {
      chipsRef.current?.scrollTo({x: Math.max(0, x - 16), animated});
    }
  };

  // Keep the chosen chip in view when the category changes
  useEffect(() => {
    scrollToChip(categoryId, true);
  }, [categoryId]);

  const handleCategory = (id: string) => {
    const next = NEED_CATEGORIES.find(c => c.id === id);
    if (!next) {
      return;
    }
    setCategoryId(id);
    setIssueId(next.issues[0].id); // first task is selected, as in the design
  };

  const handleNext = () => {
    onNext({
      categoryId: category.id,
      categoryLabel: category.label,
      issueId: issue.id,
      issueTitle: issue.title,
    });
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <StepHeader
        step={1}
        total={TOTAL_STEPS}
        onBack={onBack}
        onCancel={onCancel}
      />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>What do you need?</Text>
        <Text style={styles.subtitle}>
          Select the category and specific service you need assistance with.
        </Text>

        {/* Category */}
        <View style={styles.sectionRow}>
          <Text style={styles.caption}>SERVICE CATEGORY</Text>
          <Text style={styles.nearby}>
            {`${NEED_CATEGORIES.length} available nearby`}
          </Text>
        </View>

        <ScrollView
         ref={chipsRef}
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.chipsScroll}
          contentContainerStyle={styles.chips}>
          {NEED_CATEGORIES.map(c => (
            <CategoryChip
              key={c.id}
              label={c.label}
              icon={c.icon}
              selected={c.id === categoryId}
              onPress={() => handleCategory(c.id)}
              onLayout={e => {
                chipX.current[c.id] = e.nativeEvent.layout.x;
                if (!didInitialScroll.current && c.id === categoryId) {
                  didInitialScroll.current = true;
                  scrollToChip(c.id, false);
                }
              }}
            />
          ))}
        </ScrollView>

        {/* Issue */}
        <View style={[styles.sectionRow, styles.issueHeader]}>
          <Text style={styles.heading}>{category.heading}</Text>
          <Text style={styles.hint}>Select primary task</Text>
        </View>

        <View style={styles.issues}>
          {category.issues.map(item => (
            <IssueOption
              key={item.id}
              title={item.title}
              description={item.description}
              selected={item.id === issueId}
              onPress={() => setIssueId(item.id)}
            />
          ))}
        </View>

        {/* Guarantee */}
        <View style={styles.guarantee}>
          <Icon name="shield" size={24} color={COLORS.brand} />
          <View style={styles.guaranteeBody}>
            <Text style={styles.guaranteeTitle}>NearHelp Guarantee</Text>
            <Text style={styles.guaranteeText}>
              {`All neighborhood ${category.providers} are background-checked, insured, and verified within your postal code.`}
            </Text>
          </View>
        </View>
      </ScrollView>

      {/* Footer */}
      <View style={styles.footer}>
        <Pressable
          onPress={handleNext}
          style={({pressed}) => [styles.button, pressed && styles.pressed]}>
          <Text style={styles.buttonText}>Next</Text>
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
    paddingTop: 20,
    paddingBottom: 24,
  },
  title: {
    fontSize: 25,
    fontWeight: '700',
    color: COLORS.dark,
    letterSpacing: -0.5,
  },
  subtitle: {
    marginTop: 8,
    fontSize: 16,
    lineHeight: 24,
    color: COLORS.text,
  },
  sectionRow: {
    marginTop: 22,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  caption: {
    fontSize: 14,
    fontWeight: '500',
    letterSpacing: 1,
    color: COLORS.text,
  },
  nearby: {
    fontSize: 14,
    fontWeight: '500',
    color: COLORS.brand,
  },
  chipsScroll: {
    marginTop: 12,
    marginHorizontal: -16, // let the chips run to the screen edges
    flexGrow: 0,
  },
  chips: {
    paddingHorizontal: 16,
    gap: 10,
  },
  issueHeader: {
    marginTop: 26,
  },
  heading: {
    fontSize: 20,
    fontWeight: '600',
    color: COLORS.dark,
  },
  hint: {
    fontSize: 14,
    color: COLORS.text,
  },
  issues: {
    marginTop: 14,
    gap: 10,
  },
  guarantee: {
    marginTop: 22,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 14,
    padding: 16,
    backgroundColor: COLORS.iconBlueBg,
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
    marginTop: 4,
    fontSize: 14,
    lineHeight: 21,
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

export default NeedCategoryScreen;