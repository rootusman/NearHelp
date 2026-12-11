import {IconName} from '../components/Icon';

export type NoticeKind = 'offer' | 'message' | 'update';

export type Notice = {
  id: string;
  kind: NoticeKind;
  icon: IconName;
  title: string;
  text: string;
  createdAt: number;
  unread: boolean;
  action?: {
    label: string;
    type: 'request' | 'chat' | 'review';
    requestId: string;
  };
};

const MINUTE = 60 * 1000;
const DAY = 24 * 60 * MINUTE;

// Sample data. Replace with your API later.
export const createSampleNotices = (): Notice[] => {
  const now = Date.now();
  return [
    {
      id: 'n1',
      kind: 'offer',
      icon: 'tag',
      title: 'Offer Received',
      text: 'Rashid Khan sent a Rs. 3,000 quote for "Emergency Pipe Leak Repair".',
      createdAt: now - 10 * MINUTE,
      unread: true,
      action: {label: 'View offer', type: 'request', requestId: 'r1'},
    },
    {
      id: 'n2',
      kind: 'message',
      icon: 'message',
      title: 'New Message',
      text: 'Tariq Mehmood wants to discuss "Emergency Pipe Leak Repair".',
      createdAt: now - 11 * MINUTE,
      unread: true,
      action: {label: 'Reply directly', type: 'chat', requestId: 'r1'},
    },
    {
      id: 'n3',
      kind: 'update',
      icon: 'shield',
      title: 'Community Trust',
      text: '5 new verified service providers joined your neighborhood.',
      createdAt: now - DAY,
      unread: false,
    },
    {
      id: 'n4',
      kind: 'update',
      icon: 'wrench',
      title: 'Completed Service',
      text: 'AC filter service marked completed. Please leave a review for your technician.',
      createdAt: now - 3 * DAY,
      unread: false,
      action: {label: 'Write review', type: 'review', requestId: 'r3'},
    },
  ];
};
