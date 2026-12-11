import React, {useState} from 'react';
import {Pressable, ScrollView, StatusBar, StyleSheet, Text, View} from 'react-native';
import Clipboard from '@react-native-clipboard/clipboard';
import Avatar from '../components/Avatar';
import Button from '../components/Button';
import Card from '../components/Card';
import DetailRow from '../components/DetailRow';
import Icon from '../components/Icon';
import Pill from '../components/Pill';
import ScreenFooter from '../components/ScreenFooter';
import ScreenHeader from '../components/ScreenHeader';
import StepTimeline from '../components/StepTimeline';
import SuccessBadge from '../components/SuccessBadge';
import {COLORS} from '../constants/colors';
import {common} from '../constants/commonStyles';
import {ActiveRequest, Offer} from '../data/homeData';
import {getProvider} from '../data/providers';
import {formatRupees} from '../utils/budget';
import {openDialer} from '../utils/call';
import {getFirstName} from '../utils/name';

type Props = {
  request: ActiveRequest;
  offer: Offer;
  onBack: () => void;
  onMessage: () => void;
  onDone: () => void;
  onCancel: () => void;
};

const BookingScreen = ({
  request,
  offer,
  onBack,
  onMessage,
  onDone,
  onCancel,
}: Props) => {
  const [copied, setCopied] = useState(false);
  const provider = getProvider(offer.providerId);
  const firstName = getFirstName(provider.name);

  return (
    <View style={common.screen}>
      <StatusBar barStyle="dark-content" />
      <ScreenHeader title="Booking Confirmed" onBack={onBack} />

      <ScrollView
        contentContainerStyle={common.content}
        showsVerticalScrollIndicator={false}>
        <View style={styles.hero}>
          <SuccessBadge />
          <View>
            <Pill label="HIRED & CONFIRMED" tone="teal" />
          </View>
          <Text style={[common.title, common.center]}>
            {`${firstName} is booked!`}
          </Text>
          <Text style={[common.small, common.center]}>
            {`Booking reference #${request.reference} • ${provider.trade}`}
          </Text>
        </View>

        <Card style={styles.gap}>
          <View style={common.row}>
            <Avatar name={provider.name} verified />
            <View style={common.flex}>
              <Text style={common.label}>{provider.name}</Text>
              <Text style={common.small}>
                {`★ ${provider.rating} • ${provider.jobs} jobs completed`}
              </Text>
            </View>
          </View>
          <View style={[common.box, common.between]}>
            <View>
              <Text style={common.small}>Direct phone number</Text>
              <Text style={common.label}>{provider.phone}</Text>
            </View>
            <Pressable
              onPress={() => {
                Clipboard.setString(provider.phone);
                setCopied(true);
              }}
              hitSlop={10}
              accessibilityRole="button"
              accessibilityLabel="Copy phone number">
              <Icon
                name={copied ? 'check' : 'copy'}
                size={20}
                color={copied ? COLORS.teal : COLORS.dark}
              />
            </Pressable>
          </View>
          <View style={common.row}>
            <Button
              compact
              variant="teal"
              icon="phone"
              label="Call"
              onPress={() => openDialer(provider.phone)}
              style={common.flex}
            />
            <Button
              compact
              variant="outline"
              icon="message"
              label="Message"
              onPress={onMessage}
              style={common.flex}
            />
          </View>
        </Card>

        <Card>
          <Text style={common.heading}>Job Details</Text>
          <DetailRow icon="tools" caption="Service" value={request.title} />
          <DetailRow
            icon="cash"
            caption="Agreed price"
            value={`${formatRupees(offer.price)} fixed`}
          />
          <DetailRow
            icon="clock"
            caption="Estimated arrival"
            value={offer.availability}
          />
          <DetailRow
            icon="pin"
            caption="Service address"
            value={request.address}
          />
        </Card>

        <Card style={styles.gap}>
          <Text style={common.heading}>What happens next</Text>
          <StepTimeline
            steps={[
              {
                title: 'Track arrival',
                description: `${firstName} will call or text when outside your gate.`,
                state: 'current',
              },
              {
                title: 'Inspect the work',
                description: 'Make sure the job is fully done before payment.',
                state: 'pending',
              },
              {
                title: 'Pay & review',
                description: `Pay ${formatRupees(offer.price)} and rate ${firstName}.`,
                state: 'pending',
              },
            ]}
          />
        </Card>
      </ScrollView>

      <ScreenFooter>
        <Button label="View on home / Done" onPress={onDone} />
        <Pressable
          onPress={onCancel}
          accessibilityRole="button"
          accessibilityLabel="Need to cancel?"
          style={common.textButton}>
          <Text style={common.small}>Need to cancel?</Text>
        </Pressable>
      </ScreenFooter>
    </View>
  );
};

const styles = StyleSheet.create({
  hero: {
    alignItems: 'center',
    gap: 10,
    paddingVertical: 8,
  },
  gap: {
    gap: 12,
  },
});

export default BookingScreen;
