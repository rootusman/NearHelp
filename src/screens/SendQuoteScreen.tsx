import React, {useMemo, useState} from 'react';
import {
  Keyboard,
  KeyboardAvoidingView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import Button from '../components/Button';
import Card from '../components/Card';
import DatePickerModal from '../components/DatePickerModal';
import InfoNote from '../components/InfoNote';
import InputField from '../components/InputField';
import ScreenFooter from '../components/ScreenFooter';
import ScreenHeader from '../components/ScreenHeader';
import SelectChip from '../components/SelectChip';
import {COLORS} from '../constants/colors';
import {common} from '../constants/commonStyles';
import {Lead, Quote} from '../data/providerData';
import {useDraftState} from '../hooks/useDraftState';
import {withCommas} from '../utils/budget';
import {formatShortDate, startOfDay} from '../utils/dates';

type Props = {
  lead: Lead;
  onBack: () => void;
  onSend: (quote: Omit<Quote, 'accepted'>) => void;
};

const TIMES = ['Can come now (Within 30 mins)', 'Later today', 'Tomorrow morning'];
const MAX_MESSAGE = 200;

const SendQuoteScreen = ({lead, onBack, onSend}: Props) => {
  const [price, setPrice] = useDraftState(`quote.${lead.id}.price`, '');
  const [time, setTime] = useDraftState(`quote.${lead.id}.time`, TIMES[0]);
  const [message, setMessage] = useDraftState(`quote.${lead.id}.message`, '');
  const [pickerOpen, setPickerOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const today = useMemo(() => startOfDay(new Date()), []);
  const customDate = !TIMES.includes(time);

  const handleSend = () => {
    Keyboard.dismiss();
    const amount = parseInt(price.replace(/\D/g, ''), 10);
    if (!amount) {
      setError('Enter your price');
      return;
    }
    onSend({price: amount, availability: time, message: message.trim()});
  };

  return (
    <KeyboardAvoidingView behavior="padding" style={common.screen}>
      <StatusBar barStyle="dark-content" />
      <ScreenHeader title="Send Quote" onBack={onBack} />

      <ScrollView
        style={common.flex}
        contentContainerStyle={common.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>
        <InfoNote
          icon={lead.emergency ? 'alertTriangle' : 'clipboard'}
          title={lead.title}
          text={`${lead.area} • ${lead.tag}`}
        />

        <Card style={styles.gap}>
          <Text style={common.label}>Your proposed price (PKR)</Text>
          <InputField
            value={price}
            onChangeText={text => {
              const digits = text.replace(/\D/g, '');
              setPrice(digits ? withCommas(parseInt(digits, 10)) : '');
              setError(null);
            }}
            placeholder="3,800"
            accessibilityLabel="Your price"
            keyboardType="number-pad"
            maxLength={9}
            left={<Text style={common.small}>PKR</Text>}
          />
          {error ? <Text style={common.error}>{error}</Text> : null}
          <Text style={common.small}>{`Customer budget: ${lead.budget}`}</Text>
          <Text style={common.small}>Platform fee 5% deducted on completion.</Text>
        </Card>

        <Card style={styles.gap}>
          <Text style={common.label}>Earliest availability</Text>
          {TIMES.map(option => (
            <SelectChip
              key={option}
              label={option}
              selected={time === option}
              onPress={() => setTime(option)}
            />
          ))}
          <SelectChip
            label={customDate ? time : 'Pick a date'}
            selected={customDate}
            onPress={() => setPickerOpen(true)}
          />
        </Card>

        <Card style={styles.gap}>
          <View style={common.between}>
            <Text style={common.label}>Message to customer (optional)</Text>
            <Text style={common.small}>{`${message.length}/${MAX_MESSAGE}`}</Text>
          </View>
          <TextInput
            value={message}
            onChangeText={setMessage}
            placeholder="Tell the customer what is included."
            placeholderTextColor={COLORS.placeholder}
            accessibilityLabel="Message to customer"
            multiline
            maxLength={MAX_MESSAGE}
            style={common.textarea}
          />
        </Card>
      </ScrollView>

      <ScreenFooter>
        <Button label="Send quote" iconRight="arrowRight" onPress={handleSend} />
      </ScreenFooter>

      <DatePickerModal
        visible={pickerOpen}
        today={today}
        selected={null}
        onSelect={date => {
          setTime(formatShortDate(date));
          setPickerOpen(false);
        }}
        onClose={() => setPickerOpen(false)}
      />
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  gap: {
    gap: 10,
  },
});

export default SendQuoteScreen;
