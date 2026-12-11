import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import Icon, {IconName} from './Icon';
import {COLORS} from '../constants/colors';

export type TabKey =
  | 'home'
  | 'requests'
  | 'leads'
  | 'jobs'
  | 'chat'
  | 'profile';

type Tab = {key: TabKey; label: string; icon: IconName};

const CUSTOMER_TABS: Tab[] = [
  {key: 'home', label: 'Home', icon: 'home'},
  {key: 'requests', label: 'Requests', icon: 'clipboard'},
  {key: 'chat', label: 'Chat', icon: 'message'},
  {key: 'profile', label: 'Profile', icon: 'user'},
];

const PROVIDER_TABS: Tab[] = [
  {key: 'leads', label: 'Leads', icon: 'inbox'},
  {key: 'jobs', label: 'Jobs', icon: 'briefcase'},
  {key: 'chat', label: 'Chat', icon: 'message'},
  {key: 'profile', label: 'Profile', icon: 'user'},
];

type Props = {
  active: TabKey;
  onPress: (tab: TabKey) => void;
  provider?: boolean; // shows the provider tabs
  chatUnread?: boolean;
};

const BottomTabBar = ({
  active,
  onPress,
  provider = false,
  chatUnread = false,
}: Props) => (
  <View style={styles.bar}>
    {(provider ? PROVIDER_TABS : CUSTOMER_TABS).map(tab => {
      const selected = tab.key === active;
      return (
        <Pressable
          key={tab.key}
          onPress={() => onPress(tab.key)}
          accessibilityRole="tab"
          accessibilityState={{selected}}
          style={styles.tab}>
          <View>
            <Icon
              name={tab.icon}
              size={24}
              strokeWidth={selected ? 2.4 : 1.8}
              color={selected ? COLORS.brand : COLORS.text}
            />
            {tab.key === 'chat' && chatUnread ? (
              <View style={styles.dot} />
            ) : null}
          </View>
          <Text style={[styles.label, selected && styles.labelActive]}>
            {tab.label}
          </Text>
        </Pressable>
      );
    })}
  </View>
);

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    paddingTop: 10,
    paddingBottom: 12,
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: COLORS.divider,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    gap: 4,
  },
  dot: {
    position: 'absolute',
    top: -3,
    right: -4,
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: COLORS.errorStrong,
  },
  label: {
    fontSize: 13,
    color: COLORS.text,
  },
  labelActive: {
    fontWeight: '700',
    color: COLORS.brand,
  },
});

export default BottomTabBar;