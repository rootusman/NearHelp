import {ImageSourcePropType} from 'react-native';
import {IconName} from '../components/Icon';

export type ChipData = {
  title: string;
  subtitle: string;
  icon: IconName;
  highlight?: boolean; // true = green subtitle
  tone: 'blue' | 'teal';
};

export type OnboardingItem = {
  id: string;
  title: string;
  description: string;
  image: ImageSourcePropType;
  chips: {topRight: ChipData; left: ChipData; bottomRight: ChipData};
};

export const ONBOARDING_DATA: OnboardingItem[] = [
  {
    id: '1',
    title: 'Post what you need',
    description:
      'Tell your neighbors what you need help with and get quick responses.',
    image: require('../assets/onboarding-1.png'),
    chips: {
      topRight: {
        title: 'Plumber',
        subtitle: '5 mins away',
        icon: 'wrench',
        highlight: true,
        tone: 'blue',
      },
      left: {
        title: 'Electrician',
        subtitle: 'Verified local',
        icon: 'bolt',
        tone: 'blue',
      },
      bottomRight: {
        title: 'Cleaning',
        subtitle: '4.9 ★ (120+)',
        icon: 'broom',
        tone: 'teal',
      },
    },
  },
  {
    id: '2',
    title: 'Get matched instantly',
    description:
      'Verified helpers nearby see your request and reply within minutes.',
    image: require('../assets/onboarding-1.png'), // replace with onboarding-2.png
    chips: {
      topRight: {
        title: 'New reply',
        subtitle: 'Just now',
        icon: 'message',
        highlight: true,
        tone: 'blue',
      },
      left: {
        title: 'Carpenter',
        subtitle: 'ID verified',
        icon: 'shield',
        tone: 'blue',
      },
      bottomRight: {
        title: 'Painter',
        subtitle: '4.8 ★ (86+)',
        icon: 'broom',
        tone: 'teal',
      },
    },
  },
  {
    id: '3',
    title: 'Book and relax',
    description:
      'Pick the right neighbor, confirm a time and get the job done.',
    image: require('../assets/onboarding-1.png'), // replace with onboarding-3.png
    chips: {
      topRight: {
        title: 'Booked',
        subtitle: 'Today, 4 PM',
        icon: 'shield',
        highlight: true,
        tone: 'blue',
      },
      left: {
        title: 'Nearby',
        subtitle: '1.2 km away',
        icon: 'pin',
        tone: 'blue',
      },
      bottomRight: {
        title: 'Fast help',
        subtitle: 'Avg. 10 mins',
        icon: 'bolt',
        tone: 'teal',
      },
    },
  },
];