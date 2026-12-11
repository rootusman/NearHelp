import React, {useState} from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import Card from '../components/Card';
import Checkbox from '../components/Checkbox';
import CoverageMap from '../components/CoverageMap';
import InfoNote from '../components/InfoNote';
import ProviderSetupLayout from '../components/ProviderSetupLayout';
import SegmentedTabs, {TabOption} from '../components/SegmentedTabs';
import SelectChip from '../components/SelectChip';
import {common} from '../constants/commonStyles';
import {COVERAGE_AREAS} from '../data/providerData';
import {useDraftState} from '../hooks/useDraftState';

type Props = {
  initialAreas: string[];
  editing: boolean;
  onBack: () => void;
  onSkip: () => void;
  onNext: (areas: string[]) => void;
};

type ViewMode = 'map' | 'list';

const VIEWS: TabOption<ViewMode>[] = [
  {key: 'map', label: 'Map view'},
  {key: 'list', label: 'List view'},
];

const ProviderAreasScreen = ({
  initialAreas,
  editing,
  onBack,
  onSkip,
  onNext,
}: Props) => {
  const [areas, setAreas] = useDraftState('provider.areas', initialAreas);
  const [view, setView] = useState<ViewMode>('map');
  const [error, setError] = useState<string | null>(null);

  const toggle = (name: string) => {
    setError(null);
    setAreas(prev =>
      prev.includes(name) ? prev.filter(a => a !== name) : [...prev, name],
    );
  };

  return (
    <ProviderSetupLayout
      step={2}
      label="Coverage areas"
      title="Where do you work?"
      subtitle="You'll only receive leads within your selected coverage areas."
      buttonLabel="Continue"
      error={error}
      editing={editing}
      onBack={onBack}
      onSkip={onSkip}
      onNext={() =>
        areas.length > 0 ? onNext(areas) : setError('Select at least one area')
      }>
      <SegmentedTabs options={VIEWS} value={view} onChange={setView} />

      {view === 'map' ? (
        <>
          <CoverageMap selected={areas} />
          <View style={common.between}>
            <Text style={common.heading}>Popular Neighborhoods</Text>
            <Text style={common.small}>Tap to add/remove</Text>
          </View>
          <View style={common.wrap}>
            {COVERAGE_AREAS.map(({name}) => (
              <SelectChip
                key={name}
                multiple
                label={name}
                selected={areas.includes(name)}
                onPress={() => toggle(name)}
              />
            ))}
          </View>
        </>
      ) : (
        <Card style={styles.list}>
          {COVERAGE_AREAS.map(({name}) => (
            <View key={name} style={[common.row, styles.row]}>
              <Checkbox
                checked={areas.includes(name)}
                onToggle={() => toggle(name)}
              />
              <Pressable style={common.flex} onPress={() => toggle(name)}>
                <Text style={common.label}>{name}</Text>
              </Pressable>
            </View>
          ))}
        </Card>
      )}

      <InfoNote
        icon="info"
        title="Radius: up to 10 km from your primary base"
        text="You can change your coverage areas anytime from your profile settings."
      />
    </ProviderSetupLayout>
  );
};

const styles = StyleSheet.create({
  list: {
    paddingVertical: 4,
  },
  row: {
    gap: 14,
    paddingVertical: 14,
  },
});

export default ProviderAreasScreen;
