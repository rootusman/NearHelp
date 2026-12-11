import React, {useState} from 'react';
import {Image, Pressable, ScrollView, StatusBar, StyleSheet, Text, View} from 'react-native';
import Avatar from '../components/Avatar';
import Button from '../components/Button';
import Card from '../components/Card';
import Icon from '../components/Icon';
import InfoNote from '../components/InfoNote';
import Pill, {PillTone} from '../components/Pill';
import RequestProgress from '../components/RequestProgress';
import ScreenHeader from '../components/ScreenHeader';
import Stars from '../components/Stars';
import {COLORS} from '../constants/colors';
import {common} from '../constants/commonStyles';
import {ActiveRequest, Offer} from '../data/homeData';
import {getProvider} from '../data/providers';
import {formatRupees} from '../utils/budget';
import {formatTimeAgo} from '../utils/time';

type Props = {
  request: ActiveRequest;
  onBack: () => void;
  onOfferPress: (offer: Offer) => void;
  onChat: (offer: Offer) => void;
  onAccept: (offer: Offer) => void;
  onViewBooking: () => void;
  onComplete: () => void;
  onReview: () => void;
  onCancel: () => void;
};

const getSummary = (r: ActiveRequest): {label: string; tone: PillTone; step: number} => {
  switch (r.status) {
    case 'inProgress':
      return {label: 'Booked', tone: 'blue', step: 3};
    case 'completed':
      return {label: 'Completed', tone: 'teal', step: 5};
    case 'cancelled':
      return {label: 'Cancelled', tone: 'neutral', step: -1};
    case 'expired':
      return {label: 'Expired', tone: 'danger', step: -1};
    default:
      return r.offers.length > 0
        ? {label: `${r.offers.length} Offers Received`, tone: 'teal', step: 2}
        : {label: 'Waiting for offers', tone: 'neutral', step: 1};
  }
};

const RequestDetailsScreen = ({
  request,
  onBack,
  onOfferPress,
  onChat,
  onAccept,
  onViewBooking,
  onComplete,
  onReview,
  onCancel,
}: Props) => {
  const [sort, setSort] = useState<'price' | 'arrival'>('price');
  const summary = getSummary(request);
  const active = request.status === 'active';

  const offers = active
    ? [...request.offers].sort((a, b) =>
        sort === 'price' ? a.price - b.price : a.arrivalOrder - b.arrivalOrder,
      )
    : request.offers.filter(o => o.id === request.acceptedOfferId);

  return (
    <View style={common.screen}>
      <StatusBar barStyle="dark-content" />
      <ScreenHeader title="Request Details" onBack={onBack} />

      <ScrollView
        contentContainerStyle={common.content}
        showsVerticalScrollIndicator={false}>
        <Card style={common.between}>
          <Text style={common.caption}>
            {'REF ID  '}
            <Text style={styles.reference}>{request.reference}</Text>
          </Text>
          <Pill label={summary.label} tone={summary.tone} />
        </Card>

        <Card style={styles.gap}>
          <View style={[common.between, styles.alignTop]}>
            <Text style={[common.heading, common.flex]}>{request.title}</Text>
            <Pill
              label={request.emergency ? 'Emergency' : 'Flexible'}
              tone={request.emergency ? 'danger' : 'blue'}
              icon={request.emergency ? 'alertTriangle' : 'clock'}
            />
          </View>
          <Text style={common.body}>{request.description}</Text>
          <View style={common.divider} />
          <View style={common.row}>
            <Icon name="pin" size={18} color={COLORS.brand} />
            <Text style={common.small}>{request.address}</Text>
          </View>
          <View style={common.row}>
            <Icon name="clock" size={18} color={COLORS.brand} />
            <Text style={common.small}>
              {`${request.schedule} • Posted ${formatTimeAgo(request.createdAt).toLowerCase()}`}
            </Text>
          </View>
          <View style={[common.box, common.between]}>
            <Text style={common.small}>Estimated Budget</Text>
            <Text style={common.label}>{request.budget}</Text>
          </View>
          {request.photoUris.length > 0 ? (
            <View style={common.wrap}>
              {request.photoUris.map(uri => (
                <Image key={uri} source={{uri}} style={styles.photo} />
              ))}
            </View>
          ) : null}
        </Card>

        {summary.step >= 0 ? (
          <Card>
            <Text style={common.caption}>REQUEST PROGRESS</Text>
            <RequestProgress current={summary.step} />
          </Card>
        ) : null}

        {active ? (
          <View style={common.between}>
            <Text style={common.heading}>{`Received Offers (${offers.length})`}</Text>
            {offers.length > 1 ? (
              <Pressable
                onPress={() => setSort(sort === 'price' ? 'arrival' : 'price')}
                accessibilityRole="button"
                accessibilityLabel="Change sorting"
                style={styles.sort}>
                <Icon name="sliders" size={16} color={COLORS.text} />
                <Text style={common.small}>
                  {sort === 'price' ? 'Lowest price' : 'Soonest arrival'}
                </Text>
              </Pressable>
            ) : null}
          </View>
        ) : offers.length > 0 ? (
          <Text style={common.heading}>Your provider</Text>
        ) : null}

        {active && offers.length === 0 ? (
          <InfoNote
            icon="clock"
            title="Providers have been notified"
            text="Offers will show up here as soon as nearby providers reply."
          />
        ) : null}

        {offers.map(offer => {
          const provider = getProvider(offer.providerId);
          return (
            <Card key={offer.id} style={styles.gap}>
              <Pressable
                onPress={() => onOfferPress(offer)}
                accessibilityRole="button"
                accessibilityLabel={`View profile of ${provider.name}`}
                style={[common.row, styles.provider]}>
                <Avatar name={provider.name} verified />
                <View style={common.flex}>
                  <Text style={common.label}>{provider.name}</Text>
                  <View style={common.row}>
                    <Stars rating={1} count={1} />
                    <Text style={common.small}>
                      {`${provider.rating} (${provider.reviews} reviews)`}
                    </Text>
                  </View>
                </View>
                <View style={styles.priceBox}>
                  <Text style={common.small}>{active ? 'Offer' : 'Agreed'}</Text>
                  <Text style={common.price}>{formatRupees(offer.price)}</Text>
                </View>
              </Pressable>

              {active ? (
                <>
                  <View style={[common.box, common.row]}>
                    <Icon name="clock" size={18} color={COLORS.brand} />
                    <Text style={common.small}>{offer.availability}</Text>
                  </View>
                  <View style={common.row}>
                    <Button
                      compact
                      variant="outline"
                      icon="messageDots"
                      label="Chat"
                      accessibilityLabel={`Chat with ${provider.name}`}
                      onPress={() => onChat(offer)}
                      style={common.flex}
                    />
                    <Button
                      compact
                      label="Accept"
                      accessibilityLabel={`Accept offer from ${provider.name}`}
                      onPress={() => onAccept(offer)}
                      style={common.flex}
                    />
                  </View>
                </>
              ) : (
                <Button
                  compact
                  variant="outline"
                  icon="messageDots"
                  label="Chat"
                  accessibilityLabel={`Chat with ${provider.name}`}
                  onPress={() => onChat(offer)}
                />
              )}
            </Card>
          );
        })}

        {request.status === 'inProgress' ? (
          <>
            <Button label="View booking" onPress={onViewBooking} />
            <Button
              variant="outline"
              icon="checkCircle"
              label="Mark job as done"
              onPress={onComplete}
            />
          </>
        ) : null}

        {request.status === 'completed' ? (
          request.rating ? (
            <Card style={common.between}>
              <Text style={common.label}>Your review</Text>
              <Stars rating={request.rating} size={20} />
            </Card>
          ) : (
            <Button label="Write a review" icon="star" onPress={onReview} />
          )
        ) : null}

        {active || request.status === 'inProgress' ? (
          <Pressable
            onPress={onCancel}
            accessibilityRole="button"
            accessibilityLabel="Cancel request"
            style={common.textButton}>
            <Text style={[common.textButtonLabel, styles.cancel]}>
              Cancel request
            </Text>
          </Pressable>
        ) : null}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  reference: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.brand,
  },
  gap: {
    gap: 12,
  },
  alignTop: {
    alignItems: 'flex-start',
  },
  photo: {
    width: 88,
    height: 88,
    borderRadius: 10,
    backgroundColor: COLORS.infoBg,
  },
  sort: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.inputBorder,
    borderRadius: 10,
  },
  provider: {
    gap: 12,
  },
  priceBox: {
    alignItems: 'flex-end',
  },
  cancel: {
    color: COLORS.errorStrong,
  },
});

export default RequestDetailsScreen;
