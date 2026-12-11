import React, {useState} from 'react';
import {Pressable, ScrollView, StatusBar, StyleSheet, Text, View} from 'react-native';
import Avatar from '../components/Avatar';
import BottomTabBar, {TabKey} from '../components/BottomTabBar';
import Card from '../components/Card';
import Icon from '../components/Icon';
import InfoNote from '../components/InfoNote';
import Pill from '../components/Pill';
import ScreenHeader from '../components/ScreenHeader';
import Stars from '../components/Stars';
import {COLORS} from '../constants/colors';
import {common} from '../constants/commonStyles';
import {MY_REVIEWS, RATING_BREAKDOWN} from '../data/providerData';

type Props = {
  chatUnread: boolean;
  onBack: () => void;
  onTabPress: (tab: TabKey) => void;
};

const RatingsScreen = ({chatUnread, onBack, onTabPress}: Props) => {
  const [helpful, setHelpful] = useState<string[]>([]);

  const toggle = (name: string) =>
    setHelpful(prev =>
      prev.includes(name) ? prev.filter(n => n !== name) : [...prev, name],
    );

  return (
    <View style={common.screen}>
      <StatusBar barStyle="dark-content" />
      <ScreenHeader title="Ratings & Reviews" onBack={onBack} />

      <ScrollView
        style={common.flex}
        contentContainerStyle={common.content}
        showsVerticalScrollIndicator={false}>
        <Card style={styles.gap}>
          <View style={common.between}>
            <Text style={styles.score}>
              4.8<Text style={common.body}> / 5.0</Text>
            </Text>
            <Pill label="Top Vetted" icon="shield" />
          </View>
          <Stars rating={4.8} size={22} />
          <Text style={common.small}>Based on 47 verified neighbor reviews</Text>
          <View style={common.divider} />
          {RATING_BREAKDOWN.map(row => (
            <View key={row.stars} style={common.row}>
              <Text style={styles.count}>{row.stars}</Text>
              <Stars rating={1} count={1} size={14} />
              <View style={styles.track}>
                <View style={[styles.fill, {width: `${row.percent}%`}]} />
              </View>
              <Text style={styles.percent}>{`${row.percent}%`}</Text>
            </View>
          ))}
          <View style={common.divider} />
          <View style={common.wrap}>
            <Pill label="On time (45)" />
            <Pill label="Expert craft (42)" />
            <Pill label="Polite & clean (39)" />
          </View>
        </Card>

        <Text style={common.heading}>Recent Feedback</Text>
        {MY_REVIEWS.map(review => {
          const marked = helpful.includes(review.name);
          return (
            <Card key={review.name} style={styles.gap}>
              <View style={common.row}>
                <Avatar name={review.name} size={42} />
                <View style={common.flex}>
                  <Text style={common.label}>{review.name}</Text>
                  <View style={common.row}>
                    <Stars rating={review.rating} size={14} />
                    <Text style={common.small}>{review.timeAgo}</Text>
                  </View>
                </View>
                <View>
                  <Pill label={review.tag} tone="neutral" />
                </View>
              </View>
              <Text style={common.body}>{review.text}</Text>
              <Pressable
                onPress={() => toggle(review.name)}
                hitSlop={8}
                accessibilityRole="button"
                accessibilityLabel={`Mark review by ${review.name} as helpful`}
                accessibilityState={{selected: marked}}
                style={[common.row, styles.helpful]}>
                <Icon
                  name="thumbsUp"
                  size={16}
                  color={marked ? COLORS.primary : COLORS.muted}
                />
                <Text style={common.small}>
                  {`Helpful (${review.helpful + (marked ? 1 : 0)})`}
                </Text>
              </Pressable>
            </Card>
          );
        })}

        <InfoNote
          title="NearHelp Guarantee Protected"
          text="All reviews are collected from completed work orders verified through our platform."
        />
      </ScrollView>

      <BottomTabBar
        provider
        active="profile"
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
  score: {
    fontSize: 38,
    fontWeight: '800',
    color: COLORS.dark,
  },
  count: {
    width: 12,
    fontSize: 14,
    color: COLORS.dark,
  },
  track: {
    flex: 1,
    height: 8,
    borderRadius: 4,
    overflow: 'hidden',
    backgroundColor: COLORS.iconBlueBg,
  },
  fill: {
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.star,
  },
  percent: {
    width: 40,
    fontSize: 14,
    textAlign: 'right',
    color: COLORS.dark,
  },
  helpful: {
    alignSelf: 'flex-end',
  },
});

export default RatingsScreen;
