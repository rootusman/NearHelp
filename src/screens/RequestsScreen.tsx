import React, {useState} from 'react';
import {Pressable, ScrollView, StatusBar, StyleSheet, Text, View} from 'react-native';
import BottomTabBar, {TabKey} from '../components/BottomTabBar';
import Button from '../components/Button';
import Card from '../components/Card';
import FilterTabs from '../components/FilterTabs';
import Icon from '../components/Icon';
import Pill, {PillTone} from '../components/Pill';
import ScreenHeader from '../components/ScreenHeader';
import {COLORS} from '../constants/colors';
import {common} from '../constants/commonStyles';
import {ActiveRequest} from '../data/homeData';
import {NEED_CATEGORIES} from '../data/needData';
import {formatRupees} from '../utils/budget';
import {formatTimeAgo} from '../utils/time';

export type RequestsTab = 'open' | 'inProgress' | 'completed' | 'cancelled';

type Props = {
  requests: ActiveRequest[];
  chatUnread: boolean;
  onBack: () => void;
  onTabPress: (tab: TabKey) => void;
  onRequestPress: (request: ActiveRequest) => void;
  onPostNeed: () => void;
};

const TABS: {key: RequestsTab; label: string; empty: string}[] = [
  {key: 'open', label: 'Open', empty: 'No open requests'},
  {key: 'inProgress', label: 'In progress', empty: 'No jobs in progress'},
  {key: 'completed', label: 'Completed', empty: 'No completed jobs'},
  {key: 'cancelled', label: 'Cancelled', empty: 'No cancelled requests'},
];

const STEPS = [
  {title: 'Post your need', text: 'Describe what you need with photos & urgency level.'},
  {title: 'Get upfront quotes', text: 'Receive transparent estimates from verified neighbors.'},
  {title: 'Pick & pay securely', text: 'Pick the best provider and pay when the job is done.'},
];

// An expired request can still be reposted, so it stays under "Open"
const getTab = (request: ActiveRequest): RequestsTab =>
  request.status === 'active' || request.status === 'expired'
    ? 'open'
    : request.status;

const getStatus = (
  r: ActiveRequest,
): {label: string; tone: PillTone; button: string} => {
  switch (r.status) {
    case 'expired':
      return {label: 'Expired', tone: 'danger', button: 'View options'};
    case 'inProgress':
      return {label: 'Booked', tone: 'blue', button: 'View details'};
    case 'completed':
      return {
        label: 'Completed',
        tone: 'teal',
        button: r.rating ? 'View details' : 'Review job',
      };
    case 'cancelled':
      return {label: 'Cancelled', tone: 'neutral', button: 'View details'};
    default:
      return r.offers.length > 0
        ? {label: 'Offers incoming', tone: 'teal', button: 'View offers'}
        : {label: 'Waiting for offers', tone: 'neutral', button: 'View details'};
  }
};

const RequestsScreen = ({
  requests,
  chatUnread,
  onBack,
  onTabPress,
  onRequestPress,
  onPostNeed,
}: Props) => {
  const [tab, setTab] = useState<RequestsTab>('open');
  const shown = requests.filter(r => getTab(r) === tab);

  return (
    <View style={common.screen}>
      <StatusBar barStyle="dark-content" />
      <ScreenHeader title="My requests" onBack={onBack} />
      <FilterTabs
        options={TABS.map(({key, label}) => ({
          key,
          label: `${label} (${requests.filter(r => getTab(r) === key).length})`,
        }))}
        value={tab}
        onChange={setTab}
      />

      <ScrollView
        contentContainerStyle={[common.content, styles.content]}
        showsVerticalScrollIndicator={false}>
        {shown.map(request => {
          const status = getStatus(request);
          const category = NEED_CATEGORIES.find(c => c.id === request.categoryId);
          const open = () => onRequestPress(request);
          const prices = request.offers.map(o => o.price);

          return (
            <Card key={request.id}>
              <Pressable
                onPress={open}
                accessibilityRole="button"
                accessibilityLabel={`Open ${request.title}`}>
                <View style={[common.row, styles.top]}>
                  <View style={styles.icon}>
                    <Icon
                      name={category?.icon ?? 'tools'}
                      size={22}
                      color={COLORS.brand}
                    />
                  </View>
                  <View style={common.flex}>
                    <Text style={common.small}>
                      {`${request.reference} • ${formatTimeAgo(request.createdAt)}`}
                    </Text>
                    <Text style={common.heading}>{request.title}</Text>
                  </View>
                </View>

                <View style={[common.between, styles.status]}>
                  <Pill label={status.label} tone={status.tone} />
                  {request.status === 'active' && prices.length > 0 ? (
                    <Text style={common.link}>
                      {`${prices.length} offers received`}
                    </Text>
                  ) : null}
                </View>

                <View style={[common.box, styles.facts]}>
                  <View style={common.flex}>
                    <Text style={styles.factLabel}>Location</Text>
                    <Text style={styles.fact}>{request.areaName}</Text>
                  </View>
                  <View style={common.flex}>
                    <Text style={styles.factLabel}>Budget</Text>
                    <Text style={styles.fact}>{request.budget}</Text>
                  </View>
                  <View style={common.flex}>
                    <Text style={styles.factLabel}>Urgency</Text>
                    <Text
                      style={[
                        styles.fact,
                        {color: request.emergency ? COLORS.errorStrong : COLORS.teal},
                      ]}>
                      {request.emergency ? 'Emergency' : 'Flexible'}
                    </Text>
                  </View>
                </View>
              </Pressable>

              <View style={[common.between, styles.bottom]}>
                <Text style={common.small}>
                  {request.status === 'active' && prices.length > 0
                    ? `Lowest: ${formatRupees(Math.min(...prices))}`
                    : request.category}
                </Text>
                <Button
                  compact
                  label={status.button}
                  accessibilityLabel={`${status.button}: ${request.title}`}
                  iconRight="arrowRight"
                  onPress={open}
                />
              </View>
            </Card>
          );
        })}

        {shown.length === 0 ? (
          <>
            <View style={styles.emptyIcon}>
              <Icon name="send" size={32} color={COLORS.primary} />
            </View>
            <Text style={[common.title, common.center]}>
              {requests.length === 0
                ? 'No requests yet'
                : TABS.find(t => t.key === tab)?.empty}
            </Text>
            <Text style={[common.body, common.center]}>
              When you post a job, you'll be able to track live quotes, chat with
              vetted providers, and review job status right here.
            </Text>
            <Card style={styles.steps}>
              <Text style={common.heading}>How it works in 3 easy steps</Text>
              {STEPS.map((step, i) => (
                <View key={step.title} style={[common.row, styles.step]}>
                  <View style={styles.number}>
                    <Text style={styles.numberText}>{i + 1}</Text>
                  </View>
                  <View style={common.flex}>
                    <Text style={common.label}>{step.title}</Text>
                    <Text style={common.small}>{step.text}</Text>
                  </View>
                </View>
              ))}
            </Card>
          </>
        ) : null}

        <Button label="Post a need" icon="plus" onPress={onPostNeed} />
      </ScrollView>

      <BottomTabBar
        active="requests"
        onPress={onTabPress}
        chatUnread={chatUnread}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  content: {
    paddingTop: 4,
  },
  top: {
    gap: 12,
  },
  icon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.iconBlueBg,
  },
  status: {
    marginTop: 12,
  },
  facts: {
    marginTop: 14,
    flexDirection: 'row',
    gap: 10,
  },
  factLabel: {
    fontSize: 12,
    color: COLORS.text,
  },
  fact: {
    marginTop: 2,
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.dark,
  },
  bottom: {
    marginTop: 14,
  },
  emptyIcon: {
    alignSelf: 'center',
    marginTop: 16,
    width: 84,
    height: 84,
    borderRadius: 42,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.iconBlueBg,
  },
  steps: {
    gap: 14,
  },
  step: {
    gap: 12,
    alignItems: 'flex-start',
  },
  number: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.iconBlueBg,
  },
  numberText: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.brand,
  },
});

export default RequestsScreen;
