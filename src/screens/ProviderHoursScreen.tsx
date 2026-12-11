import React, {useState} from 'react';
import {Pressable, StyleSheet, Switch, Text, View} from 'react-native';
import BottomSheet from '../components/BottomSheet';
import Card from '../components/Card';
import Icon from '../components/Icon';
import Pill from '../components/Pill';
import ProviderSetupLayout from '../components/ProviderSetupLayout';
import {COLORS} from '../constants/colors';
import {common} from '../constants/commonStyles';
import {DayHours, HOUR_OPTIONS} from '../data/providerData';
import {useDraftState} from '../hooks/useDraftState';

type Props = {
  initialHours: DayHours[];
  initialEmergency: boolean;
  editing: boolean;
  onBack: () => void;
  onSkip: () => void;
  onNext: (data: {hours: DayHours[]; emergencyCalls: boolean}) => void;
};

const track = {false: COLORS.divider, true: COLORS.primary};

const ProviderHoursScreen = ({
  initialHours,
  initialEmergency,
  editing,
  onBack,
  onSkip,
  onNext,
}: Props) => {
  const [hours, setHours] = useDraftState('provider.hours.days', initialHours);
  const [emergencyCalls, setEmergencyCalls] = useDraftState(
    'provider.hours.emergency',
    initialEmergency,
  );
  const [editingDay, setEditingDay] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const patch = (day: string, changes: Partial<DayHours>) => {
    setError(null);
    setHours(prev => prev.map(h => (h.day === day ? {...h, ...changes} : h)));
  };

  return (
    <>
      <ProviderSetupLayout
        step={3}
        label="Working hours"
        title="When do you work?"
        subtitle="Set your typical daily availability to receive leads during active times."
        buttonLabel="Continue"
        error={error}
        editing={editing}
        onBack={onBack}
        onSkip={onSkip}
        onNext={() =>
          hours.some(h => h.open)
            ? onNext({hours, emergencyCalls})
            : setError('Turn on at least one day')
        }>
        <Card style={common.between}>
          <Text style={[common.small, common.flex]}>
            Same every day (9:00 AM - 6:00 PM)
          </Text>
          <Pressable
            onPress={() => {
              setError(null);
              setHours(prev =>
                prev.map(h => ({...h, open: true, hours: HOUR_OPTIONS[0]})),
              );
            }}
            hitSlop={10}
            accessibilityRole="button"
            accessibilityLabel="Apply to every day">
            <Text style={common.link}>Apply</Text>
          </Pressable>
        </Card>

        <Card style={styles.list}>
          {hours.map((item, i) => (
            <View key={item.day} style={[styles.day, i > 0 && styles.dayLine]}>
              <Switch
                value={item.open}
                onValueChange={open => patch(item.day, {open})}
                accessibilityLabel={`Work on ${item.day}`}
                trackColor={track}
                thumbColor={COLORS.white}
              />
              <View style={common.flex}>
                <Text style={common.label}>{item.day}</Text>
                <Text style={common.small}>
                  {item.open ? item.hours : 'Day off'}
                </Text>
              </View>
              {item.open ? (
                <Pressable
                  onPress={() => setEditingDay(item.day)}
                  hitSlop={10}
                  accessibilityRole="button"
                  accessibilityLabel={`Edit ${item.day} hours`}>
                  <Icon name="edit" size={18} color={COLORS.dark} />
                </Pressable>
              ) : null}
            </View>
          ))}
        </Card>

        <Card style={styles.emergency}>
          <View style={common.between}>
            <Text style={[common.label, common.flex]}>
              Accept emergency calls outside these hours
            </Text>
            <Switch
              value={emergencyCalls}
              onValueChange={setEmergencyCalls}
              accessibilityLabel="Accept emergency calls"
              trackColor={{false: COLORS.divider, true: COLORS.teal}}
              thumbColor={COLORS.white}
            />
          </View>
          <Pill label="1.5x Rate" tone="teal" />
          <Text style={common.small}>
            Receive high-priority emergency alerts 24/7. You can turn this off
            anytime from your profile.
          </Text>
        </Card>
      </ProviderSetupLayout>

      {editingDay ? (
        <BottomSheet onClose={() => setEditingDay(null)}>
          <Text style={common.heading}>{`${editingDay} hours`}</Text>
          {HOUR_OPTIONS.map(option => (
            <Pressable
              key={option}
              onPress={() => {
                patch(editingDay, {hours: option});
                setEditingDay(null);
              }}
              accessibilityRole="button"
              accessibilityLabel={option}
              style={styles.option}>
              <Text style={common.body}>{option}</Text>
              {hours.find(h => h.day === editingDay)?.hours === option ? (
                <Icon name="check" size={18} color={COLORS.primary} />
              ) : null}
            </Pressable>
          ))}
        </BottomSheet>
      ) : null}
    </>
  );
};

const styles = StyleSheet.create({
  list: {
    paddingVertical: 4,
  },
  day: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 12,
  },
  dayLine: {
    borderTopWidth: 1,
    borderTopColor: COLORS.divider,
  },
  emergency: {
    gap: 10,
    borderColor: COLORS.dotRing,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
  },
});

export default ProviderHoursScreen;
