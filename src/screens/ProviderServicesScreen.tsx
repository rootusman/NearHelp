import React, {useState} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import Card from '../components/Card';
import InfoNote from '../components/InfoNote';
import Pill from '../components/Pill';
import ProviderSetupLayout from '../components/ProviderSetupLayout';
import SelectChip from '../components/SelectChip';
import {common} from '../constants/commonStyles';
import {NEED_CATEGORIES} from '../data/needData';
import {SKILLS} from '../data/providers';
import {useDraftState} from '../hooks/useDraftState';
import {getServiceName} from '../utils/serviceNames';

type Props = {
  initialCategoryId: string;
  initialSkills: string[];
  editing: boolean;
  onBack: () => void;
  onSkip: () => void;
  onNext: (data: {categoryId: string; skills: string[]}) => void;
};

const ProviderServicesScreen = ({
  initialCategoryId,
  initialSkills,
  editing,
  onBack,
  onSkip,
  onNext,
}: Props) => {
  const [categoryId, setCategoryId] = useDraftState(
    'provider.services.category',
    initialCategoryId,
  );
  const [skills, setSkills] = useDraftState(
    'provider.services.skills',
    initialSkills,
  );
  const [error, setError] = useState<string | null>(null);
  const category =
    NEED_CATEGORIES.find(c => c.id === categoryId) ?? NEED_CATEGORIES[0];

  const handleCategory = (id: string) => {
    if (id !== categoryId) {
      setCategoryId(id);
      setSkills([]);
      setError(null);
    }
  };

  const toggle = (skill: string) => {
    setError(null);
    setSkills(prev =>
      prev.includes(skill) ? prev.filter(s => s !== skill) : [...prev, skill],
    );
  };

  return (
    <ProviderSetupLayout
      step={1}
      label="Services & skills"
      title="What services do you offer?"
      subtitle="Select your primary category and specialized skills."
      buttonLabel="Continue"
      error={error}
      editing={editing}
      onBack={onBack}
      onSkip={onSkip}
      onNext={() =>
        skills.length > 0
          ? onNext({categoryId, skills})
          : setError('Select at least one skill')
      }>
      <View style={common.between}>
        <Text style={common.label}>Primary Category</Text>
        <Text style={common.small}>Choose one</Text>
      </View>
      <View style={common.wrap}>
        {NEED_CATEGORIES.map(c => (
          <SelectChip
            key={c.id}
            label={c.label}
            selected={c.id === categoryId}
            onPress={() => handleCategory(c.id)}
          />
        ))}
      </View>

      <Card style={styles.card}>
        <View style={common.between}>
          <Text style={common.heading}>
            {`${getServiceName(category.label)} skills`}
          </Text>
          <Pill label={`${skills.length} Selected`} tone="teal" />
        </View>
        <Text style={common.small}>
          Select all specific tasks you are qualified to execute safely.
        </Text>
        <View style={common.wrap}>
          {SKILLS[category.id].map(skill => (
            <SelectChip
              key={skill}
              multiple
              label={skill}
              selected={skills.includes(skill)}
              onPress={() => toggle(skill)}
            />
          ))}
        </View>
      </Card>

      <InfoNote
        icon="info"
        text="You can add more skills later from your profile settings."
      />
    </ProviderSetupLayout>
  );
};

const styles = StyleSheet.create({
  card: {
    gap: 12,
  },
});

export default ProviderServicesScreen;
