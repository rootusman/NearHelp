import React from 'react';
import {ScrollView, StatusBar, StyleSheet, Text, View} from 'react-native';
import BottomTabBar, {TabKey} from '../components/BottomTabBar';
import Button from '../components/Button';
import Card from '../components/Card';
import DetailRow from '../components/DetailRow';
import Pill from '../components/Pill';
import ScreenHeader from '../components/ScreenHeader';
import SuccessBadge from '../components/SuccessBadge';
import {common} from '../constants/commonStyles';
import {Lead, Quote} from '../data/providerData';
import {withCommas} from '../utils/budget';

type Props = {
  lead: Lead;
  quote: Quote;
  chatUnread: boolean;
  onBack: () => void;
  onViewQuote: () => void;
  onLeads: () => void;
  onTabPress: (tab: TabKey) => void;
};

const QuoteSentScreen = ({
  lead,
  quote,
  chatUnread,
  onBack,
  onViewQuote,
  onLeads,
  onTabPress,
}: Props) => {
  const price = `PKR ${withCommas(quote.price)}`;

  return (
    <View style={common.screen}>
      <StatusBar barStyle="dark-content" />
      <ScreenHeader onBack={onBack} />

      <ScrollView
        style={common.flex}
        contentContainerStyle={common.content}
        showsVerticalScrollIndicator={false}>
        <View style={styles.badge}>
          <SuccessBadge />
        </View>
        <Text style={[common.title, common.center]}>Quote sent successfully!</Text>
        <Text style={[common.body, common.center]}>
          {`${lead.customer} has received your offer of ${price}.`}
        </Text>

        <Card>
          <View style={common.between}>
            <Text style={common.caption}>PROPOSAL SUMMARY</Text>
            <Pill
              label={quote.accepted ? 'Accepted' : 'Awaiting response'}
              tone={quote.accepted ? 'teal' : 'blue'}
            />
          </View>
          <DetailRow icon="tools" caption="Requested Service" value={lead.title} />
          <DetailRow icon="pin" caption="Area & Location" value={lead.area} />
          <DetailRow
            icon="clock"
            caption="Arrival Time Estimate"
            value={quote.availability}
          />
          <DetailRow icon="cash" caption="Your Quoted Price" value={price} />
        </Card>

        <Button label="View my quote" onPress={onViewQuote} />
        <Button variant="outline" label="Back to leads" onPress={onLeads} />
      </ScrollView>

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
  badge: {
    alignItems: 'center',
    paddingVertical: 14,
  },
});

export default QuoteSentScreen;
