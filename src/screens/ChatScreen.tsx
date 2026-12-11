import React, {useEffect, useRef} from 'react';
import {
  Alert,
  Image,
  KeyboardAvoidingView,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import Button from '../components/Button';
import Icon from '../components/Icon';
import ScreenHeader from '../components/ScreenHeader';
import {COLORS} from '../constants/colors';
import {common} from '../constants/commonStyles';
import {Conversation, MessageContent} from '../hooks/useChats';
import {useDraftState} from '../hooks/useDraftState';
import {openDialer} from '../utils/call';
import {pickFromGallery} from '../utils/photoPicker';
import {formatClock} from '../utils/time';

type Props = {
  chat: Conversation;
  price?: string;
  detail?: string; // e.g. "Available today, in 45 mins"
  phone?: string; // only passed once a booking is confirmed
  onBack: () => void;
  onAccept?: () => void;
  onSend: (content: MessageContent) => void;
  onRead: (id: string) => void;
};

const QUICK_REPLIES = {
  customer: ['Can you come sooner?', 'Do you have the parts?', 'Is the price final?'],
  provider: ['I am on my way', 'I am outside', 'The job is done'],
};

const ChatScreen = ({
  chat,
  price,
  detail,
  phone,
  onBack,
  onAccept,
  onSend,
  onRead,
}: Props) => {
  const [text, setText] = useDraftState(`chat.${chat.id}`, '');
  const listRef = useRef<React.ComponentRef<typeof ScrollView>>(null);
  const {id, unread} = chat;

  // Messages that arrive while the chat is open count as read
  useEffect(() => {
    if (unread) {
      onRead(id);
    }
  }, [id, onRead, unread]);

  const handleSend = () => {
    const trimmed = text.trim();
    if (trimmed) {
      onSend({text: trimmed});
      setText('');
    }
  };

  const handlePhoto = async () => {
    const outcome = await pickFromGallery(1);
    if (outcome.photos.length > 0) {
      onSend({photoUri: outcome.photos[0].uri});
    } else if (outcome.error || outcome.rejected > 0) {
      Alert.alert(
        'Could not add the photo',
        outcome.error ?? 'Use JPG, PNG or HEIC under 10 MB.',
      );
    }
  };

  const handleCall = () => {
    if (phone) {
      openDialer(phone);
      return;
    }
    Alert.alert(
      'Phone number hidden',
      'Phone numbers are shared after a booking is confirmed.',
    );
  };

  return (
    <KeyboardAvoidingView behavior="padding" style={common.screen}>
      <StatusBar barStyle="dark-content" />
      <ScreenHeader
        title={chat.name}
        onBack={onBack}
        right={
          <Pressable
            onPress={handleCall}
            hitSlop={10}
            accessibilityRole="button"
            accessibilityLabel={`Call ${chat.name}`}>
            <Icon name="phone" size={22} color={COLORS.primary} />
          </Pressable>
        }
      />

      <View style={styles.summary}>
        <View style={common.flex}>
          <Text style={common.small} numberOfLines={1}>
            {chat.topic}
          </Text>
          {price ? <Text style={common.price}>{price}</Text> : null}
          {detail ? <Text style={common.small}>{detail}</Text> : null}
        </View>
        {onAccept ? (
          <Button compact label="Accept offer" onPress={onAccept} />
        ) : null}
      </View>

      <ScrollView
        ref={listRef}
        style={common.flex}
        contentContainerStyle={styles.messages}
        keyboardShouldPersistTaps="handled"
        onContentSizeChange={() => listRef.current?.scrollToEnd({animated: true})}
        showsVerticalScrollIndicator={false}>
        {chat.messages.map(message => (
          <View
            key={message.id}
            style={[styles.message, message.mine && styles.messageMine]}>
            {message.photoUri ? (
              <Image source={{uri: message.photoUri}} style={styles.photo} />
            ) : (
              <View style={[styles.bubble, message.mine && styles.bubbleMine]}>
                <Text style={[styles.text, message.mine && styles.textMine]}>
                  {message.text}
                </Text>
              </View>
            )}
            <Text style={[styles.time, message.mine && styles.timeMine]}>
              {formatClock(new Date(message.sentAt))}
            </Text>
          </View>
        ))}
      </ScrollView>

      <ScrollView
        horizontal
        keyboardShouldPersistTaps="handled"
        showsHorizontalScrollIndicator={false}
        style={styles.quick}
        contentContainerStyle={styles.quickContent}>
        {QUICK_REPLIES[chat.side].map(reply => (
          <Pressable
            key={reply}
            onPress={() => onSend({text: reply})}
            accessibilityRole="button"
            accessibilityLabel={reply}
            style={styles.quickReply}>
            <Text style={styles.quickText}>{reply}</Text>
          </Pressable>
        ))}
      </ScrollView>

      <View style={styles.composer}>
        <Pressable
          onPress={handlePhoto}
          accessibilityRole="button"
          accessibilityLabel="Send a photo"
          style={styles.camera}>
          <Icon name="camera" size={22} color={COLORS.dark} />
        </Pressable>
        <TextInput
          value={text}
          onChangeText={setText}
          onSubmitEditing={handleSend}
          submitBehavior="submit"
          returnKeyType="send"
          placeholder="Type a message..."
          placeholderTextColor={COLORS.placeholder}
          accessibilityLabel="Message"
          style={styles.input}
        />
        <Pressable
          onPress={handleSend}
          disabled={!text.trim()}
          accessibilityRole="button"
          accessibilityLabel="Send message"
          style={[styles.send, !text.trim() && styles.sendDisabled]}>
          <Icon name="send" size={20} color={COLORS.white} />
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  summary: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: COLORS.iconBlueBg,
  },
  messages: {
    gap: 14,
    padding: 16,
  },
  message: {
    alignSelf: 'flex-start',
    maxWidth: '82%',
  },
  messageMine: {
    alignSelf: 'flex-end',
  },
  bubble: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.inputBorder,
    borderRadius: 14,
    borderBottomLeftRadius: 2,
  },
  bubbleMine: {
    backgroundColor: COLORS.ringFocus,
    borderColor: COLORS.pillTrack,
    borderBottomLeftRadius: 14,
    borderBottomRightRadius: 2,
  },
  text: {
    fontSize: 16,
    lineHeight: 23,
    color: COLORS.dark,
  },
  textMine: {
    color: COLORS.brand,
  },
  photo: {
    width: 220,
    height: 160,
    borderRadius: 14,
    backgroundColor: COLORS.iconBlueBg,
  },
  time: {
    marginTop: 4,
    fontSize: 12,
    color: COLORS.muted,
  },
  timeMine: {
    textAlign: 'right',
  },
  quick: {
    flexGrow: 0,
    flexShrink: 0,
    borderTopWidth: 1,
    borderTopColor: COLORS.divider,
  },
  quickContent: {
    gap: 8,
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  quickReply: {
    paddingVertical: 7,
    paddingHorizontal: 14,
    backgroundColor: COLORS.infoBg,
    borderWidth: 1,
    borderColor: COLORS.badgeBorder,
    borderRadius: 999,
  },
  quickText: {
    fontSize: 14,
    color: COLORS.brand,
  },
  composer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 10,
    paddingHorizontal: 16,
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: COLORS.divider,
  },
  camera: {
    width: 46,
    height: 46,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.inputBorder,
  },
  input: {
    flex: 1,
    minWidth: 0,
    height: 46,
    paddingHorizontal: 14,
    paddingVertical: 0,
    fontSize: 16,
    color: COLORS.dark,
    borderWidth: 1,
    borderColor: COLORS.inputBorder,
    borderRadius: 10,
  },
  send: {
    width: 46,
    height: 46,
    borderRadius: 23,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.primary,
  },
  sendDisabled: {
    opacity: 0.5,
  },
});

export default ChatScreen;
