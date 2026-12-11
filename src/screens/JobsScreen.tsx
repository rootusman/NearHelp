import React, {useState} from 'react';
import {Alert, Pressable, ScrollView, StatusBar, StyleSheet, Text, View} from 'react-native';
import Avatar from '../components/Avatar';
import BottomTabBar, {TabKey} from '../components/BottomTabBar';
import Button from '../components/Button';
import Card from '../components/Card';
import DetailRow from '../components/DetailRow';
import InfoNote from '../components/InfoNote';
import Pill, {PillTone} from '../components/Pill';
import ScreenHeader from '../components/ScreenHeader';
import SegmentedTabs from '../components/SegmentedTabs';
import {common} from '../constants/commonStyles';
import {Job} from '../data/providerData';
import {withCommas} from '../utils/budget';
import {openDialer} from '../utils/call';

type Props = {
  jobs: Job[];
  chatUnread: boolean;
  onBack: () => void;
  onChat: (job: Job) => void;
  onComplete: (job: Job) => void;
  onTabPress: (tab: TabKey) => void;
};

type JobsTab = 'active' | 'completed';

const STATUS: Record<Job['status'], {label: string; tone: PillTone}> = {
  inProgress: {label: 'In Progress', tone: 'teal'},
  upcoming: {label: 'Upcoming', tone: 'blue'},
  completed: {label: 'Completed', tone: 'neutral'},
};

const JobsScreen = ({
  jobs,
  chatUnread,
  onBack,
  onChat,
  onComplete,
  onTabPress,
}: Props) => {
  const [tab, setTab] = useState<JobsTab>('active');
  const active = jobs.filter(j => j.status !== 'completed');
  const completed = jobs.filter(j => j.status === 'completed');
  const shown = tab === 'active' ? active : completed;
  const total = shown.reduce((sum, job) => sum + job.price, 0);

  const confirmComplete = (job: Job) =>
    Alert.alert('Mark as completed?', job.title, [
      {text: 'Not yet', style: 'cancel'},
      {text: 'Completed', onPress: () => onComplete(job)},
    ]);

  return (
    <View style={common.screen}>
      <StatusBar barStyle="dark-content" />
      <ScreenHeader title="My Jobs" onBack={onBack} />

      <ScrollView
        style={common.flex}
        contentContainerStyle={common.content}
        showsVerticalScrollIndicator={false}>
        <SegmentedTabs<JobsTab>
          options={[
            {key: 'active', label: `Active (${active.length})`},
            {key: 'completed', label: `Completed (${completed.length})`},
          ]}
          value={tab}
          onChange={setTab}
        />

        <View style={[common.box, common.between]}>
          <Text style={common.small}>
            {`${shown.length} ${tab === 'active' ? 'active' : 'completed'} ${shown.length === 1 ? 'job' : 'jobs'}`}
          </Text>
          <Text style={common.link}>{`Total: PKR ${withCommas(total)}`}</Text>
        </View>

        {shown.map(job => (
          <Card key={job.id} style={styles.card}>
            <View style={common.row}>
              <Avatar name={job.customer} />
              <View style={common.flex}>
                <Text style={common.label}>{job.customer}</Text>
                <Text style={common.small}>{job.customerNote}</Text>
              </View>
              <View>
                <Pill
                  label={STATUS[job.status].label}
                  tone={STATUS[job.status].tone}
                />
              </View>
            </View>
            <View style={common.box}>
              <View style={common.between}>
                <Text style={[common.label, common.flex]}>{job.title}</Text>
                <Text style={common.price}>{`PKR ${withCommas(job.price)}`}</Text>
              </View>
              <DetailRow icon="pin" caption="Address" value={job.address} />
              <DetailRow icon="clock" caption="Schedule" value={job.schedule} />
            </View>
            <View style={common.row}>
              <Button
                compact
                variant="outline"
                icon="phone"
                label="Call"
                accessibilityLabel={`Call ${job.customer}`}
                onPress={() => openDialer(job.phone)}
                style={common.flex}
              />
              <Button
                compact
                icon="messageDots"
                label="Chat"
                accessibilityLabel={`Chat with ${job.customer}`}
                onPress={() => onChat(job)}
                style={common.flex}
              />
            </View>
            {job.status !== 'completed' ? (
              <Pressable
                onPress={() => confirmComplete(job)}
                accessibilityRole="button"
                accessibilityLabel={`Complete job for ${job.customer}`}
                style={common.textButton}>
                <Text style={common.link}>Mark as completed</Text>
              </Pressable>
            ) : null}
          </Card>
        ))}

        <InfoNote text="Payment is released when the client signs off on completed work." />
      </ScrollView>

      <BottomTabBar
        provider
        active="jobs"
        chatUnread={chatUnread}
        onPress={onTabPress}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    gap: 12,
  },
});

export default JobsScreen;
