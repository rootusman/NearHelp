import React from 'react';
import {Pressable, ScrollView, StatusBar, StyleSheet, Text, View} from 'react-native';
import Avatar from '../components/Avatar';
import BottomTabBar, {TabKey} from '../components/BottomTabBar';
import Icon from '../components/Icon';
import ScreenHeader from '../components/ScreenHeader';
import {COLORS} from '../constants/colors';
import {common} from '../constants/commonStyles';
import {Conversation} from '../hooks/useChats';
import {formatClock} from '../utils/time';

type Props = {
  chats: Conversation[];
  provider: boolean;
  onBack: () => void;
  onTabPress: (tab: TabKey) => void;
  onChatPress: (chat: Conversation) => void;
};

const ChatListScreen = ({
  chats,
  provider,
  onBack,
  onTabPress,
  onChatPress,
}: Props) => (
  <View style={common.screen}>
    <StatusBar barStyle="dark-content" />
    <ScreenHeader title="Chat" onBack={onBack} />

    <ScrollView
      style={common.flex}
      contentContainerStyle={common.content}
      showsVerticalScrollIndicator={false}>
      {chats.length === 0 ? (
        <View style={styles.empty}>
          <Icon name="messageDots" size={40} color={COLORS.primary} />
          <Text style={common.heading}>No chats yet</Text>
          <Text style={[common.body, common.center]}>
            {provider
              ? 'Open Jobs and tap Chat to message a customer.'
              : 'Open one of your requests and tap Chat on an offer to message a provider.'}
          </Text>
        </View>
      ) : null}

      {chats.map(chat => {
        const last = chat.messages[chat.messages.length - 1];
        return (
          <Pressable
            key={chat.id}
            onPress={() => onChatPress(chat)}
            accessibilityRole="button"
            accessibilityLabel={`Open chat with ${chat.name}`}
            style={({pressed}) => [styles.row, pressed && styles.pressed]}>
            <Avatar name={chat.name} />
            <View style={common.flex}>
              <View style={common.between}>
                <Text style={common.label} numberOfLines={1}>
                  {chat.name}
                </Text>
                <Text style={common.small}>{formatClock(new Date(last.sentAt))}</Text>
              </View>
              <Text style={styles.topic} numberOfLines={1}>
                {chat.topic}
              </Text>
              <Text
                style={[common.small, chat.unread && styles.unread]}
                numberOfLines={1}>
                {`${last.mine ? 'You: ' : ''}${last.text ?? 'Photo'}`}
              </Text>
            </View>
            {chat.unread ? <View style={styles.dot} /> : null}
          </Pressable>
        );
      })}
    </ScrollView>

    <BottomTabBar
      active="chat"
      provider={provider}
      chatUnread={chats.some(c => c.unread)}
      onPress={onTabPress}
    />
  </View>
);

const styles = StyleSheet.create({
  empty: {
    alignItems: 'center',
    gap: 10,
    paddingTop: 80,
    paddingHorizontal: 20,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 14,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.inputBorder,
    borderRadius: 14,
  },
  pressed: {
    backgroundColor: COLORS.rowSelected,
  },
  topic: {
    fontSize: 13,
    color: COLORS.primary,
  },
  unread: {
    fontWeight: '700',
    color: COLORS.dark,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: COLORS.errorStrong,
  },
});

export default ChatListScreen;
