import {useCallback, useState} from 'react';
import {useTimers} from './useTimers';

export type MessageContent = {text?: string; photoUri?: string};

export type ChatMessage = MessageContent & {
  id: string;
  mine: boolean;
  sentAt: number;
};

export type Conversation = {
  id: string;
  side: 'customer' | 'provider'; // which mode the person was using
  name: string; // the other person
  topic: string; // what the chat is about
  requestId?: string; // customer chats
  offerId?: string;
  phone?: string; // provider chats, once the job is confirmed
  messages: ChatMessage[];
  unread: boolean;
};

let counter = 0;
const createMessage = (mine: boolean, content: MessageContent): ChatMessage => {
  counter += 1;
  return {id: `message-${counter}`, mine, sentAt: Date.now(), ...content};
};

/** Chats kept in memory, with an automatic reply. TODO: replace with your API. */
export const useChats = () => {
  const [chats, setChats] = useState<Conversation[]>([]);
  const {later, clear} = useTimers();

  const append = useCallback((id: string, message: ChatMessage) => {
    setChats(prev => {
      const chat = prev.find(c => c.id === id);
      if (!chat) {
        return prev;
      }
      const updated: Conversation = {
        ...chat,
        messages: [...chat.messages, message],
        unread: !message.mine,
      };
      return [updated, ...prev.filter(c => c.id !== id)]; // newest first
    });
  }, []);

  /** Creates the chat the first time. `greeting` is the other person's opener. */
  const ensure = useCallback(
    (chat: Omit<Conversation, 'messages' | 'unread'>, greeting: string) => {
      const first = createMessage(false, {text: greeting});
      setChats(prev =>
        prev.some(c => c.id === chat.id)
          ? prev
          : [{...chat, unread: true, messages: [first]}, ...prev],
      );
    },
    [],
  );

  const send = useCallback(
    (id: string, content: MessageContent) => {
      append(id, createMessage(true, content));
      const text = content.photoUri
        ? 'Thanks for the photo, that helps.'
        : 'Got it, thanks. I will keep you posted here.';
      later(() => append(id, createMessage(false, {text})), 1500);
    },
    [append, later],
  );

  const markRead = useCallback((id: string) => {
    setChats(prev =>
      prev.some(c => c.id === id && c.unread)
        ? prev.map(c => (c.id === id ? {...c, unread: false} : c))
        : prev,
    );
  }, []);

  const reset = useCallback(() => {
    clear();
    setChats([]);
  }, [clear]);

  return {chats, ensure, send, markRead, reset};
};

export type Chats = ReturnType<typeof useChats>;
