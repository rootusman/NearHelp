import React, {useState} from 'react';
import {
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import BottomTabBar, {TabKey} from '../components/BottomTabBar';
import Icon from '../components/Icon';
import RequestCard from '../components/RequestCard';
import ServiceTile from '../components/ServiceTile';
import {
  ActiveRequest,
  SERVICES,
  Service,
} from '../data/homeData';
import {COLORS} from '../constants/colors';

const COLUMNS = 4;

const chunk = <T,>(items: T[], size: number): T[][] => {
  const rows: T[][] = [];
  for (let i = 0; i < items.length; i += size) {
    rows.push(items.slice(i, i + size));
  }
  return rows;
};

type Props = {
  name: string;
  areaName: string;
  requests: ActiveRequest[];
  providersOnline?: number;
  responseMinutes?: number;
  hasUnread?: boolean;
  chatUnread?: boolean;
  activeTab?: TabKey;
  onTabPress: (tab: TabKey) => void;
  onBellPress?: () => void;
  onSearch?: (query: string) => void;
  onLearnMore?: () => void;
  onServicePress?: (service: Service) => void;
  onRequestPress?: (request: ActiveRequest) => void;
  onPostNeed?: () => void;
};

const HomeScreen = ({
  name,
  areaName,
  requests,
  providersOnline = 14,
  responseMinutes = 18,
  hasUnread = false,
  chatUnread = false,
  activeTab = 'home',
  onTabPress,
  onBellPress,
  onSearch,
  onLearnMore,
  onServicePress,
  onRequestPress,
  onPostNeed,
}: Props) => {
  const [query, setQuery] = useState('');
  const firstName = name.trim().split(/\s+/)[0] || 'there';
  const rows = chunk(SERVICES, COLUMNS);
  const activeCount = requests.filter(r => r.status !== 'expired').length;

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerText}>
          <View style={styles.greetingRow}>
            <Text style={styles.greeting} numberOfLines={1}>
              {`Hi, ${firstName}`}
            </Text>
            <View style={styles.areaPill}>
              <Icon name="pin" size={14} color={COLORS.brand} />
              <Text style={styles.areaText} numberOfLines={1}>
                {areaName}
              </Text>
            </View>
          </View>
          <Text style={styles.tagline}>Verified Neighborhood Support</Text>
        </View>

        <Pressable
          onPress={onBellPress}
          hitSlop={10}
          accessibilityLabel="Notifications"
          style={styles.bell}>
          <Icon name="bell" size={24} color={COLORS.dark} />
          {hasUnread ? <View style={styles.bellDot} /> : null}
        </Pressable>
      </View>

      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>
        {/* Search */}
        <View style={styles.search}>
          <Icon name="search" size={22} color={COLORS.text} />
          <TextInput
            style={styles.searchInput}
            value={query}
            onChangeText={setQuery}
            placeholder="What do you need help with?"
            placeholderTextColor={COLORS.text}
            returnKeyType="search"
            onSubmitEditing={() => onSearch?.(query.trim())}
          />
        </View>

        {/* Vetted banner */}
        <View style={styles.banner}>
          <View style={styles.bannerIcon}>
            <Icon name="shield" size={20} color={COLORS.teal} />
          </View>
          <View style={styles.bannerBody}>
            <Text style={styles.bannerTitle}>Vetted Local Specialists</Text>
            <Text style={styles.bannerText}>Background checked & insured</Text>
          </View>
          <Pressable onPress={onLearnMore} hitSlop={10}>
            <Text style={styles.learnMore}>Learn more</Text>
          </Pressable>
        </View>

        {/* Services */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Services in your area</Text>
          <Text style={styles.sectionMeta}>{`${SERVICES.length} categories`}</Text>
        </View>

        <View style={styles.grid}>
          {rows.map((row, rowIndex) => (
            <View key={rowIndex} style={styles.gridRow}>
              {row.map(service => (
                <ServiceTile
                  key={service.id}
                  service={service}
                  onPress={() => onServicePress?.(service)}
                />
              ))}
              {/* keep tiles the same width on a short last row */}
              {Array.from({length: COLUMNS - row.length}).map((_, i) => (
                <View key={`space-${i}`} style={styles.gridSpace} />
              ))}
            </View>
          ))}
        </View>

        {/* Active requests */}
        {requests.length > 0 ? (
          <>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Your active requests</Text>
              <Text style={styles.activeCount}>{`${activeCount} Active`}</Text>
            </View>
            <View style={styles.requestList}>
              {requests.map(request => (
                <RequestCard
                  key={request.id}
                  request={request}
                  onPress={() => onRequestPress?.(request)}
                />
              ))}
            </View>
          </>
        ) : null}

        {/* Live card */}
        <View style={styles.live}>
          <View style={styles.liveTop}>
            <View style={styles.liveTitleRow}>
              <Icon name="bolt" size={20} color={COLORS.teal} />
              <Text style={styles.liveTitle}>{`Live in ${areaName}`}</Text>
            </View>
            <Text style={styles.liveOnline}>
              {`${providersOnline} providers online`}
            </Text>
          </View>
          <Text style={styles.liveText}>
            {`Average emergency response time in ${areaName} is currently `}
            <Text style={styles.liveStrong}>{`${responseMinutes} minutes`}</Text>.
          </Text>
        </View>
      </ScrollView>

      {/* Floating action button */}
      <View style={styles.fabWrap} pointerEvents="box-none">
        <Pressable
          onPress={onPostNeed}
          accessibilityRole="button"
          style={({pressed}) => [styles.fab, pressed && styles.pressed]}>
          <Icon name="plus" size={22} color={COLORS.white} />
          <Text style={styles.fabText}>Post a need</Text>
        </Pressable>
      </View>

      <BottomTabBar
        active={activeTab}
        onPress={onTabPress}
        chatUnread={chatUnread}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    paddingTop: (StatusBar.currentHeight ?? 0) + 12,
    paddingHorizontal: 16,
    paddingBottom: 12,
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.divider,
  },
  headerText: {
    flex: 1,
    marginRight: 12,
  },
  greetingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  greeting: {
    flexShrink: 1,
    fontSize: 21,
    fontWeight: '700',
    color: COLORS.dark,
  },
  areaPill: {
    flexShrink: 0,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 999,
    backgroundColor: COLORS.badgeBg,
    borderWidth: 1,
    borderColor: COLORS.badgeBorder,
  },
  areaText: {
    fontSize: 13,
    fontWeight: '500',
    color: COLORS.brand,
  },
  tagline: {
    marginTop: 2,
    fontSize: 13,
    color: COLORS.text,
  },
  bell: {
    padding: 4,
    marginTop: 2,
  },
  bellDot: {
    position: 'absolute',
    top: 3,
    right: 4,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: COLORS.error,
    borderWidth: 1.5,
    borderColor: COLORS.white,
  },
  content: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 100, // room for the floating button
  },
  search: {
    height: 46,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 14,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.inputBorder,
    borderRadius: 12,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 0,
    fontSize: 16,
    color: COLORS.dark,
  },
  banner: {
    marginTop: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 12,
    paddingHorizontal: 12,
    backgroundColor: COLORS.infoBg,
    borderWidth: 1,
    borderColor: COLORS.infoBorder,
    borderRadius: 12,
  },
  bannerIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.iconTealBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bannerBody: {
    flex: 1,
  },
  bannerTitle: {
    fontSize: 15,
    fontWeight: '500',
    color: COLORS.dark,
  },
  bannerText: {
    marginTop: 2,
    fontSize: 13,
    color: COLORS.text,
  },
  learnMore: {
    fontSize: 13,
    fontWeight: '500',
    color: COLORS.brand,
  },
  sectionHeader: {
    marginTop: 22,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sectionTitle: {
    fontSize: 19,
    fontWeight: '700',
    color: COLORS.dark,
  },
  sectionMeta: {
    fontSize: 13,
    color: COLORS.text,
  },
  activeCount: {
    fontSize: 13,
    fontWeight: '500',
    color: COLORS.brand,
  },
  grid: {
    gap: 8,
  },
  gridRow: {
    flexDirection: 'row',
    gap: 8,
  },
  gridSpace: {
    flex: 1,
  },
  requestList: {
    gap: 12,
  },
  live: {
    marginTop: 16,
    padding: 16,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.inputBorder,
    borderRadius: 14,
  },
  liveTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  liveTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  liveTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: COLORS.dark,
  },
  liveOnline: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.text,
  },
  liveText: {
    marginTop: 10,
    fontSize: 14,
    lineHeight: 22,
    color: COLORS.text,
  },
  liveStrong: {
    fontWeight: '700',
    color: COLORS.dark,
  },
  fabWrap: {
    position: 'absolute',
    left: 16,
    right: 16,
    bottom: 76, // sits just above the tab bar
  },
  fab: {
    height: 52,
    borderRadius: 12,
    backgroundColor: COLORS.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    elevation: 4,
    shadowColor: '#1B2A6B',
    shadowOpacity: 0.2,
    shadowRadius: 8,
    shadowOffset: {width: 0, height: 3},
  },
  pressed: {
    opacity: 0.85,
  },
  fabText: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.white,
  },
});

export default HomeScreen;