import React from 'react';
import {ScrollView, StatusBar, StyleSheet, Text, View} from 'react-native';
import Avatar from '../components/Avatar';
import Button from '../components/Button';
import Card from '../components/Card';
import Icon, {IconName} from '../components/Icon';
import Pill from '../components/Pill';
import ScreenFooter from '../components/ScreenFooter';
import ScreenHeader from '../components/ScreenHeader';
import Stars from '../components/Stars';
import {COLORS} from '../constants/colors';
import {common} from '../constants/commonStyles';
import {Provider} from '../data/providers';
import {formatRupees} from '../utils/budget';

type Props = {
  provider: Provider;
  price: number;
  onBack: () => void;
  onChat: () => void;
  onAccept?: () => void; // missing once the request is no longer open
};

const CREDENTIALS: {icon: IconName; label: string}[] = [
  {icon: 'idCard', label: 'Identity Verified'},
  {icon: 'shield', label: 'Police Background Checked'},
  {icon: 'badgeCheck', label: 'NearHelp Top Pro'},
];

const ProviderProfileScreen = ({
  provider,
  price,
  onBack,
  onChat,
  onAccept,
}: Props) => {
  const stats = [
    {value: `★ ${provider.rating}`, label: 'Rating'},
    {value: `${provider.reviews}`, label: 'Reviews'},
    {value: `${provider.completion}%`, label: 'Completion'},
  ];

  return (
    <View style={common.screen}>
      <StatusBar barStyle="dark-content" />
      <ScreenHeader title="Provider Profile" onBack={onBack} />

      <ScrollView
        contentContainerStyle={common.content}
        showsVerticalScrollIndicator={false}>
        <Card style={styles.hero}>
          <Avatar name={provider.name} size={92} verified />
          <Text style={common.title}>{provider.name}</Text>
          <View style={styles.pills}>
            <Pill label="Verified Provider" tone="teal" icon="badgeCheck" />
            <Pill
              label={`${provider.trade} • ${provider.distance}`}
              tone="blue"
              icon="pin"
            />
          </View>
          <View style={[common.box, styles.stats]}>
            {stats.map(stat => (
              <View key={stat.label} style={styles.stat}>
                <Text style={common.heading}>{stat.value}</Text>
                <Text style={common.small}>{stat.label}</Text>
              </View>
            ))}
          </View>
        </Card>

        <Card style={styles.gap}>
          <Text style={common.heading}>Verified Credentials</Text>
          {CREDENTIALS.map(item => (
            <View key={item.label} style={[common.box, common.row]}>
              <Icon name={item.icon} size={20} color={COLORS.teal} />
              <Text style={[common.label, common.flex]}>{item.label}</Text>
              <Icon name="checkCircle" size={18} color={COLORS.teal} />
            </View>
          ))}
        </Card>

        <Card style={styles.gap}>
          <Text style={common.heading}>About</Text>
          <Text style={common.body}>{provider.about}</Text>
          <View style={common.divider} />
          <Text style={common.small}>{`Areas served: ${provider.areas}`}</Text>
        </Card>

        <Card style={styles.gap}>
          <Text style={common.heading}>Skills & Services</Text>
          <View style={common.wrap}>
            {provider.skills.map(skill => (
              <Pill key={skill} label={skill} tone="neutral" />
            ))}
          </View>
        </Card>

        <Text style={common.heading}>Recent Reviews</Text>
        {provider.recentReviews.map(review => (
          <Card key={review.name} style={styles.review}>
            <View style={common.between}>
              <Text style={common.label}>{review.name}</Text>
              <Text style={common.small}>{review.timeAgo}</Text>
            </View>
            <Stars rating={review.rating} />
            <Text style={common.body}>{`"${review.text}"`}</Text>
          </Card>
        ))}
      </ScrollView>

      <ScreenFooter>
        <View style={common.row}>
          <Button
            variant="outline"
            icon="message"
            label="Chat"
            onPress={onChat}
            style={onAccept ? undefined : common.flex}
          />
          {onAccept ? (
            <Button
              label={`Accept (${formatRupees(price)})`}
              accessibilityLabel="Accept offer"
              iconRight="arrowRight"
              onPress={onAccept}
              style={common.flex}
            />
          ) : null}
        </View>
      </ScreenFooter>
    </View>
  );
};

const styles = StyleSheet.create({
  hero: {
    alignItems: 'center',
    gap: 10,
  },
  pills: {
    alignItems: 'center',
    gap: 8,
  },
  stats: {
    alignSelf: 'stretch',
    flexDirection: 'row',
  },
  stat: {
    flex: 1,
    alignItems: 'center',
  },
  gap: {
    gap: 12,
  },
  review: {
    gap: 6,
  },
});

export default ProviderProfileScreen;
