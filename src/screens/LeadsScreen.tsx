import React, {useState} from 'react';
import {Pressable, ScrollView, StatusBar, StyleSheet, Switch, Text, View} from 'react-native';
import BottomTabBar, {TabKey} from '../components/BottomTabBar';
import Button from '../components/Button';
import Card from '../components/Card';
import Icon from '../components/Icon';
import Pill from '../components/Pill';
import SegmentedTabs from '../components/SegmentedTabs';
import {COLORS} from '../constants/colors';
import {common} from '../constants/commonStyles';
import {Lead, LeadStatus} from '../data/providerData';
import {Verification} from '../hooks/useProviderAccount';
import {withCommas} from '../utils/budget';
import {formatTimeAgo} from '../utils/time';

type Props = {
  leads: Lead[];
  available: boolean;
  verification: Verification;
  chatUnread: boolean;
  onAvailableChange: (available: boolean) => void;
  onVerification: () => void;
  onLeadPress: (lead: Lead) => void;
  onQuote: (lead: Lead) => void;
  onTabPress: (tab: TabKey) => void;
};

const TABS: {key: LeadStatus; label: string; empty: string}[] = [
  {key: 'new', label: 'New', empty: 'No new leads right now.'},
  {key: 'responded', label: 'Responded', empty: 'Leads you send a quote to show up here.'},
  {key: 'closed', label: 'Closed', empty: 'No closed leads.'},
];

const LeadsScreen = ({
  leads,
  available,
  verification,
  chatUnread,
  onAvailableChange,
  onVerification,
  onLeadPress,
  onQuote,
  onTabPress,
}: Props) => {
  const [tab, setTab] = useState<LeadStatus>('new');
  const paused = tab === 'new' && !available;
  const shown = paused ? [] : leads.filter(l => l.status === tab);

  return (
    <View style={common.screen}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.header}>
        <Text style={styles.brand}>NearHelp</Text>
      </View>

      <ScrollView
        style={common.flex}
        contentContainerStyle={common.content}
        showsVerticalScrollIndicator={false}>
        <Card style={[common.row, styles.available]}>
          <Switch
            value={available}
            onValueChange={onAvailableChange}
            accessibilityLabel="Available for jobs"
            trackColor={{false: COLORS.divider, true: COLORS.dotTeal}}
            thumbColor={COLORS.white}
          />
          <View style={common.flex}>
            <Text style={common.label}>I'm available for jobs</Text>
            <Text style={common.small}>
              {available ? 'Active in Islamabad' : 'New leads are paused'}
            </Text>
          </View>
        </Card>

        {verification !== 'verified' ? (
          <Pressable
            onPress={onVerification}
            accessibilityRole="button"
            accessibilityLabel="Open verification status"
            style={[common.box, common.row]}>
            <Icon name="badgeCheck" size={20} color={COLORS.brand} />
            <Text style={[common.small, common.flex]}>
              {verification === 'review'
                ? 'Your documents are under review'
                : 'Verify your identity to get the Verified badge'}
            </Text>
            <Icon name="chevronRight" size={18} color={COLORS.brand} />
          </Pressable>
        ) : null}

        <SegmentedTabs
          options={TABS.map(({key, label}) => ({
            key,
            label: `${label} (${leads.filter(l => l.status === key).length})`,
          }))}
          value={tab}
          onChange={setTab}
        />

        {shown.length === 0 ? (
          <Text style={[common.body, common.center, styles.empty]}>
            {paused
              ? 'Turn on "I\'m available for jobs" to see new leads.'
              : TABS.find(t => t.key === tab)?.empty}
          </Text>
        ) : null}

        {shown.map(lead => {
          const urgent = lead.emergency && lead.status === 'new';
          return (
            <Card key={lead.id} style={[styles.lead, urgent && styles.urgent]}>
              <Pressable
                onPress={() => onLeadPress(lead)}
                accessibilityRole="button"
                accessibilityLabel={`Open lead ${lead.title}`}
                style={styles.lead}>
                <View style={common.between}>
                  <Pill label={lead.tag} tone={lead.emergency ? 'danger' : 'blue'} />
                  <Text style={common.small}>{formatTimeAgo(lead.createdAt)}</Text>
                </View>
                <Text style={common.heading}>{lead.title}</Text>
                <View style={common.row}>
                  <Icon name="pin" size={16} color={COLORS.muted} />
                  <Text style={common.small}>{`${lead.area} • ${lead.distance}`}</Text>
                </View>
                <View style={common.divider} />
                <View style={common.between}>
                  <View>
                    <Text style={common.small}>
                      {lead.quote ? 'Your quote' : 'Client budget'}
                    </Text>
                    <Text style={common.label}>
                      {lead.quote
                        ? `PKR ${withCommas(lead.quote.price)}`
                        : lead.budget}
                    </Text>
                  </View>
                  {lead.quote ? (
                    <Pill
                      label={lead.quote.accepted ? 'Accepted' : 'Awaiting response'}
                      tone={lead.quote.accepted ? 'teal' : 'neutral'}
                    />
                  ) : (
                    <Text style={common.small}>
                      {`${lead.offersSent} ${lead.offersSent === 1 ? 'offer' : 'offers'} sent`}
                    </Text>
                  )}
                </View>
              </Pressable>
              {urgent ? (
                <Button
                  compact
                  label="Send Immediate Quote"
                  iconRight="bolt"
                  onPress={() => onQuote(lead)}
                />
              ) : (
                <Button
                  compact
                  variant="outline"
                  label="Review Details"
                  accessibilityLabel={`Review details: ${lead.title}`}
                  onPress={() => onLeadPress(lead)}
                />
              )}
            </Card>
          );
        })}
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
  header: {
    paddingTop: StatusBar.currentHeight ?? 0,
    paddingHorizontal: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.divider,
  },
  brand: {
    marginTop: 12,
    fontSize: 20,
    fontWeight: '800',
    color: COLORS.brand,
  },
  available: {
    gap: 14,
  },
  empty: {
    paddingVertical: 30,
  },
  lead: {
    gap: 12,
  },
  urgent: {
    borderWidth: 2,
    borderColor: COLORS.errorStrong,
  },
});

export default LeadsScreen;
