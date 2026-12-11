import React, {useState} from 'react';
import {ScrollView, StatusBar, StyleSheet, Text, TextInput, View} from 'react-native';
import Avatar from '../components/Avatar';
import Button from '../components/Button';
import Card from '../components/Card';
import ScreenFooter from '../components/ScreenFooter';
import ScreenHeader from '../components/ScreenHeader';
import SelectChip from '../components/SelectChip';
import Stars from '../components/Stars';
import {COLORS} from '../constants/colors';
import {common} from '../constants/commonStyles';
import {ActiveRequest} from '../data/homeData';
import {Provider} from '../data/providers';
import {getFirstName} from '../utils/name';

export type ReviewData = {rating: number; tags: string[]; text: string};

type Props = {
  request: ActiveRequest;
  provider: Provider;
  onBack: () => void;
  onSkip: () => void;
  onSubmit: (review: ReviewData) => void;
};

const TAGS = ['On time', 'Polite & professional', 'Fair price', 'Cleaned up after', 'Quick repair'];
const RATING_LABELS = ['Tap a star to rate', 'Poor', 'Fair', 'Good', 'Very good', 'Excellent'];
const MAX_LENGTH = 500;

const ReviewServiceScreen = ({
  request,
  provider,
  onBack,
  onSkip,
  onSubmit,
}: Props) => {
  const [rating, setRating] = useState(0);
  const [tags, setTags] = useState<string[]>([]);
  const [text, setText] = useState('');

  const toggle = (tag: string) =>
    setTags(prev =>
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag],
    );

  return (
    <View style={common.screen}>
      <StatusBar barStyle="dark-content" />
      <ScreenHeader title="Review service" onBack={onBack} onSkip={onSkip} />

      <ScrollView
        contentContainerStyle={common.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>
        <Card style={[common.row, styles.provider]}>
          <Avatar name={provider.name} verified />
          <View style={common.flex}>
            <Text style={common.label}>{`${provider.name} (${provider.trade})`}</Text>
            <Text style={common.small}>{`${request.title} • Completed`}</Text>
          </View>
        </Card>

        <Text style={[common.title, common.center]}>How was the job?</Text>
        <Text style={[common.body, common.center]}>
          Your feedback helps neighbors find trustworthy help.
        </Text>
        <Stars rating={rating} size={36} onChange={setRating} />
        <Text style={[styles.rating, common.center]}>
          {rating > 0
            ? `${RATING_LABELS[rating]} (${rating}.0)`
            : RATING_LABELS[0]}
        </Text>

        <View style={common.between}>
          <Text style={common.label}>What went well?</Text>
          <Text style={common.small}>Select all that apply</Text>
        </View>
        <View style={common.wrap}>
          {TAGS.map(tag => (
            <SelectChip
              key={tag}
              multiple
              label={tag}
              selected={tags.includes(tag)}
              onPress={() => toggle(tag)}
            />
          ))}
        </View>

        <View style={common.between}>
          <Text style={common.label}>Share more details (optional)</Text>
          <Text style={common.small}>{`${text.length}/${MAX_LENGTH}`}</Text>
        </View>
        <TextInput
          value={text}
          onChangeText={setText}
          placeholder="What should neighbors know about this job?"
          placeholderTextColor={COLORS.placeholder}
          accessibilityLabel="Review details"
          multiline
          maxLength={MAX_LENGTH}
          style={common.textarea}
        />
      </ScrollView>

      <ScreenFooter>
        <Text style={[common.small, common.center]}>
          {`Your review will be public on ${getFirstName(provider.name)}'s profile.`}
        </Text>
        <Button
          label="Submit review"
          iconRight="arrowRight"
          disabled={rating === 0}
          onPress={() => onSubmit({rating, tags, text: text.trim()})}
        />
      </ScreenFooter>
    </View>
  );
};

const styles = StyleSheet.create({
  provider: {
    gap: 12,
  },
  rating: {
    fontSize: 15,
    fontWeight: '500',
    color: COLORS.warnText,
  },
});

export default ReviewServiceScreen;
