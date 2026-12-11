import React, {useState} from 'react';
import {Pressable, ScrollView, StatusBar, StyleSheet, Text, View} from 'react-native';
import BottomTabBar, {TabKey} from '../components/BottomTabBar';
import FilterTabs from '../components/FilterTabs';
import Icon from '../components/Icon';
import ScreenHeader from '../components/ScreenHeader';
import {COLORS} from '../constants/colors';
import {common} from '../constants/commonStyles';
import {Notice, NoticeKind} from '../data/notices';
import {formatTimeAgo} from '../utils/time';

type Props = {
  notices: Notice[];
  chatUnread: boolean;
  onBack: () => void;
  onTabPress: (tab: TabKey) => void;
  onMarkAllRead: () => void;
  onAction: (notice: Notice) => void;
  onPreferences: () => void;
};

type Filter = 'all' | NoticeKind;

const FILTERS: {key: Filter; label: string}[] = [
  {key: 'all', label: 'All'},
  {key: 'offer', label: 'Offers'},
  {key: 'message', label: 'Messages'},
  {key: 'update', label: 'Updates'},
];

const DAY = 24 * 60 * 60 * 1000;

const InboxScreen = ({
  notices,
  chatUnread,
  onBack,
  onTabPress,
  onMarkAllRead,
  onAction,
  onPreferences,
}: Props) => {
  const [filter, setFilter] = useState<Filter>('all');
  const shown = notices.filter(n => filter === 'all' || n.kind === filter);
  const recent = shown.filter(n => Date.now() - n.createdAt < DAY);
  const sections = [
    {title: 'TODAY', items: recent},
    {title: 'EARLIER', items: shown.filter(n => !recent.includes(n))},
  ];

  return (
    <View style={common.screen}>
      <StatusBar barStyle="dark-content" />
      <ScreenHeader
        title="Notifications"
        onBack={onBack}
        right={
          <Pressable
            onPress={onMarkAllRead}
            hitSlop={10}
            accessibilityRole="button"
            accessibilityLabel="Mark all read">
            <Text style={common.link}>Mark all read</Text>
          </Pressable>
        }
      />
      <FilterTabs options={FILTERS} value={filter} onChange={setFilter} />

      <ScrollView
        style={common.flex}
        contentContainerStyle={[common.content, styles.content]}
        showsVerticalScrollIndicator={false}>
        {shown.length === 0 ? (
          <Text style={[common.body, common.center]}>Nothing here yet.</Text>
        ) : null}

        {sections.map(section =>
          section.items.length > 0 ? (
            <React.Fragment key={section.title}>
              <Text style={common.caption}>{section.title}</Text>
              {section.items.map(notice => (
                <View
                  key={notice.id}
                  style={[styles.card, notice.unread && styles.cardUnread]}>
                  <View style={styles.icon}>
                    <Icon name={notice.icon} size={20} color={COLORS.brand} />
                  </View>
                  <View style={common.flex}>
                    <View style={common.between}>
                      <Text style={styles.title}>{notice.title}</Text>
                      <View style={common.row}>
                        <Text style={common.small}>
                          {formatTimeAgo(notice.createdAt)}
                        </Text>
                        {notice.unread ? <View style={styles.dot} /> : null}
                      </View>
                    </View>
                    <Text style={styles.text}>{notice.text}</Text>
                    {notice.action ? (
                      <Pressable
                        onPress={() => onAction(notice)}
                        hitSlop={8}
                        accessibilityRole="button"
                        accessibilityLabel={notice.action.label}
                        style={styles.action}>
                        <Text style={common.link}>{notice.action.label}</Text>
                        <Icon
                          name="arrowRight"
                          size={16}
                          color={COLORS.primary}
                        />
                      </Pressable>
                    ) : null}
                  </View>
                </View>
              ))}
            </React.Fragment>
          ) : null,
        )}

        <Pressable
          onPress={onPreferences}
          accessibilityRole="button"
          accessibilityLabel="Notification preferences"
          style={[common.box, common.row]}>
          <Icon name="sliders" size={20} color={COLORS.text} />
          <View style={common.flex}>
            <Text style={common.label}>Notification Preferences</Text>
            <Text style={common.small}>Control SMS and push alerts</Text>
          </View>
          <Text style={common.link}>Edit</Text>
        </Pressable>
      </ScrollView>

      <BottomTabBar active="home" onPress={onTabPress} chatUnread={chatUnread} />
    </View>
  );
};

const styles = StyleSheet.create({
  content: {
    paddingTop: 4,
  },
  card: {
    flexDirection: 'row',
    gap: 12,
    padding: 16,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.inputBorder,
    borderRadius: 14,
  },
  cardUnread: {
    borderColor: COLORS.pillTrack,
  },
  icon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.iconBlueBg,
  },
  title: {
    flexShrink: 1,
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.brand,
  },
  text: {
    marginTop: 4,
    fontSize: 15,
    lineHeight: 22,
    color: COLORS.dark,
  },
  action: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 10,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.primary,
  },
});

export default InboxScreen;
