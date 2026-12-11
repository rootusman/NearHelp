import React, {useState} from 'react';
import {StyleSheet, Text, TextInput, View} from 'react-native';
import BottomSheet from './BottomSheet';
import Button from './Button';
import InfoNote from './InfoNote';
import SelectChip from './SelectChip';
import {COLORS} from '../constants/colors';
import {common} from '../constants/commonStyles';

const REASONS = ['Found someone else', 'No longer needed', 'Change of plans', 'Other'];

type Props = {
  onConfirm: (reason: string, feedback: string) => void;
  onClose: () => void;
};

const CancelRequestSheet = ({onConfirm, onClose}: Props) => {
  const [reason, setReason] = useState(REASONS[0]);
  const [feedback, setFeedback] = useState('');

  return (
    <BottomSheet onClose={onClose}>
      <View style={styles.content}>
        <Text style={common.title}>Cancel this request?</Text>
        <Text style={common.small}>
          Please let us know why you want to cancel. Providers who replied will be
          informed.
        </Text>

        <Text style={common.label}>Select a reason</Text>
        <View style={common.wrap}>
          {REASONS.map(item => (
            <SelectChip
              key={item}
              label={item}
              selected={item === reason}
              onPress={() => setReason(item)}
              style={styles.reason}
            />
          ))}
        </View>

        <View style={common.between}>
          <Text style={common.label}>Extra feedback</Text>
          <Text style={common.small}>Optional</Text>
        </View>
        <TextInput
          value={feedback}
          onChangeText={setFeedback}
          placeholder="Tell us more details to help improve neighborhood services..."
          placeholderTextColor={COLORS.placeholder}
          accessibilityLabel="Extra feedback"
          multiline
          maxLength={300}
          style={common.textarea}
        />

        <InfoNote text="Providers who sent quotes will be automatically notified so they can take other bookings." />

        <Button
          variant="danger"
          icon="close"
          label="Cancel request"
          accessibilityLabel="Confirm cancellation"
          onPress={() => onConfirm(reason, feedback.trim())}
        />
        <Button variant="outline" label="Keep request" onPress={onClose} />
      </View>
    </BottomSheet>
  );
};

const styles = StyleSheet.create({
  content: {
    gap: 12,
  },
  reason: {
    flexGrow: 1,
    flexBasis: '45%',
  },
});

export default CancelRequestSheet;
