import React from 'react';
import {ScrollView, StatusBar, StyleSheet, Text, View} from 'react-native';
import BottomTabBar, {TabKey} from '../components/BottomTabBar';
import Button from '../components/Button';
import Card from '../components/Card';
import Icon from '../components/Icon';
import InfoNote from '../components/InfoNote';
import Pill from '../components/Pill';
import ScreenFooter from '../components/ScreenFooter';
import ScreenHeader from '../components/ScreenHeader';
import {COLORS} from '../constants/colors';
import {common} from '../constants/commonStyles';
import {Lead} from '../data/providerData';
import {withCommas} from '../utils/budget';
import {formatTimeAgo} from '../utils/time';

type Props = {
  lead: Lead;
  chatUnread: boolean;
  onBack: () => void;
  onQuote: () => void;
  onNotInterested: () => void;
  onLeads: () => void;
  onJobs: () => void;
  onTabPress: (tab: TabKey) => void;
};

const LeadDetailsScreen = ({
  lead,
  chatUnread,
  onBack,
  onQuote,
  onNotInterested,
  onLeads,
  onJobs,
  onTabPress,
}: Props) => {
  const closed = lead.status === 'closed';

  return (
    <View style={common.screen}>
      <StatusBar barStyle="dark-content" />
      <ScreenHeader title={closed ? 'Lead Status' : 'Lead Details'} onBack={onBack} />

      <ScrollView
        style={common.flex}
        contentContainerStyle={common.content}
        showsVerticalScrollIndicator={false}>
        {closed ? (
          <>
            <View style={styles.closedIcon}>
              <Icon name="clipboard" size={54} color={COLORS.avatarGray} />
            </View>
            <Text style={[common.heading, common.center]}>
              This lead is no longer available
            </Text>
            <Text style={[common.body, common.center]}>
              It was filled by another provider, cancelled by the customer, or you
              passed on it. New requests in your area arrive frequently.
            </Text>
            <View style={[common.box, styles.gap]}>
              <Text style={common.caption}>INACTIVE REFERENCE</Text>
              <Text style={common.heading}>{lead.title}</Text>
              <Text style={common.small}>{`${lead.area} • ${lead.tag}`}</Text>
            </View>
            <InfoNote
              icon="lightbulb"
              title="Tip"
              text="Providers who respond within 5 minutes are more likely to get booked."
            />
          </>
        ) : (
          <>
            <Card style={styles.gap}>
              <Text style={common.heading}>{lead.title}</Text>
              <View style={common.wrap}>
                <Pill label={`${lead.area} (${lead.distance})`} icon="pin" />
                <Pill
                  label={lead.tag}
                  tone={lead.emergency ? 'danger' : 'blue'}
                  icon={lead.emergency ? 'alertTriangle' : 'clock'}
                />
                <Pill label={`Budget: ${lead.budget}`} icon="cash" />
                <Pill
                  label={`Posted ${formatTimeAgo(lead.createdAt).toLowerCase()}`}
                  tone="neutral"
                  icon="clock"
                />
              </View>
            </Card>

            {lead.quote ? (
              <Card style={styles.gap}>
                <View style={common.between}>
                  <Text style={common.heading}>Your quote</Text>
                  <Pill
                    label={lead.quote.accepted ? 'Accepted' : 'Awaiting response'}
                    tone={lead.quote.accepted ? 'teal' : 'neutral'}
                  />
                </View>
                <Text style={common.price}>{`PKR ${withCommas(lead.quote.price)}`}</Text>
                <Text style={common.small}>{lead.quote.availability}</Text>
                {lead.quote.message ? (
                  <Text style={common.body}>{lead.quote.message}</Text>
                ) : null}
              </Card>
            ) : (
              <View style={[common.box, common.row]}>
                <Icon name="users" size={20} color={COLORS.brand} />
                <Text style={common.small}>
                  {`Shared with 5 providers (${lead.offersSent} ${lead.offersSent === 1 ? 'quote' : 'quotes'} sent)`}
                </Text>
              </View>
            )}

            <Card style={styles.gap}>
              <Text style={common.heading}>Issue Description</Text>
              <Text style={common.body}>{lead.description}</Text>
              {lead.facts.map(fact => (
                <View key={fact} style={common.row}>
                  <Icon name="checkCircle" size={16} color={COLORS.teal} />
                  <Text style={common.small}>{fact}</Text>
                </View>
              ))}
            </Card>

            <InfoNote
              icon="lock"
              title={`Customer: ${lead.customer}`}
              text={
                lead.quote?.accepted
                  ? 'Your quote was accepted. Call or message the customer from Jobs.'
                  : 'Phone number hidden until your quote is accepted.'
              }
            />
          </>
        )}
      </ScrollView>

      <ScreenFooter>
        {closed ? (
          <Button label="Back to leads" iconRight="arrowRight" onPress={onLeads} />
        ) : lead.quote ? (
          <Button
            label={lead.quote.accepted ? 'View in Jobs' : 'Back to leads'}
            onPress={lead.quote.accepted ? onJobs : onLeads}
          />
        ) : (
          <>
            <Button label="Send quote" icon="send" onPress={onQuote} />
            <Button
              compact
              variant="outline"
              label="Not interested"
              onPress={onNotInterested}
            />
          </>
        )}
      </ScreenFooter>
      <BottomTabBar
        provider
        active="leads"
        chatUnread={chatUnread}
        onPress={onTabPress}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  gap: {
    gap: 10,
  },
  closedIcon: {
    alignSelf: 'center',
    marginTop: 16,
    width: 130,
    height: 130,
    borderRadius: 65,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.segmentBg,
  },
});

export default LeadDetailsScreen;
