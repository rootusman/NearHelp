import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import Avatar from './Avatar';
import BottomSheet from './BottomSheet';
import Button from './Button';
import InfoNote from './InfoNote';
import Pill from './Pill';
import {common} from '../constants/commonStyles';
import {ActiveRequest, Offer} from '../data/homeData';
import {getProvider} from '../data/providers';
import {formatRupees} from '../utils/budget';
import {getFirstName} from '../utils/name';

type Props = {
  request: ActiveRequest;
  offer: Offer;
  onConfirm: () => void;
  onClose: () => void;
};

const AcceptOfferSheet = ({request, offer, onConfirm, onClose}: Props) => {
  const provider = getProvider(offer.providerId);

  return (
    <BottomSheet onClose={onClose}>
      <View style={styles.content}>
        <Text style={common.heading}>{`Accept offer from ${provider.name}?`}</Text>
        <Text style={common.small}>
          Review your booking commitment before confirming.
        </Text>

        <View style={[common.box, styles.summary]}>
          <View style={common.row}>
            <Avatar name={provider.name} size={42} verified />
            <View style={common.flex}>
              <Text style={common.label}>{provider.name}</Text>
              <Text style={common.small}>
                {`★ ${provider.rating} • ${provider.trade}`}
              </Text>
            </View>
            <Pill label="Nearby" tone="teal" />
          </View>
          <View style={common.divider} />
          <View style={common.between}>
            <View style={common.flex}>
              <Text style={common.small}>Agreed Service</Text>
              <Text style={common.label} numberOfLines={1}>
                {request.title}
              </Text>
            </View>
            <Text style={common.price}>{formatRupees(offer.price)}</Text>
          </View>
          <View style={common.divider} />
          <Text style={common.small}>{offer.availability}</Text>
        </View>

        <InfoNote text="Other providers will be told this request is closed, and their quotes will be archived." />
        <Text style={common.small}>
          Pay directly to the provider via cash or card upon satisfactory
          completion.
        </Text>

        <Button
          label={`Confirm & hire ${getFirstName(provider.name)}`}
          accessibilityLabel="Confirm and hire"
          iconRight="arrowRight"
          onPress={onConfirm}
        />
        <Pressable
          onPress={onClose}
          accessibilityRole="button"
          accessibilityLabel="Go back to offers"
          style={common.textButton}>
          <Text style={common.textButtonLabel}>Go back to offers</Text>
        </Pressable>
      </View>
    </BottomSheet>
  );
};

const styles = StyleSheet.create({
  content: {
    gap: 12,
  },
  summary: {
    gap: 12,
  },
});

export default AcceptOfferSheet;
