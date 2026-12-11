import {IconName} from '../components/Icon';

export type Area = {
  id: string;
  name: string;
  city: string;
  distance: string;
  pinLabel: string; // text shown in the map bubble
  icon: IconName;
  nearest?: boolean;
};

export const DEFAULT_QUERY = 'Sector F-7, Islamabad';

export const AREAS: Area[] = [
  {
    id: 'f72',
    name: 'Sector F-7/2',
    city: 'Islamabad',
    distance: 'Within 500m',
    pinLabel: 'Sector F-7/2, Street 14',
    icon: 'navigation',
    nearest: true,
  },
  {
    id: 'f71',
    name: 'Sector F-7/1',
    city: 'Islamabad',
    distance: '0.8 km away',
    pinLabel: 'Sector F-7/1, Street 9',
    icon: 'building',
  },
  {
    id: 'f6',
    name: 'Sector F-6',
    city: 'Islamabad',
    distance: '1.4 km away',
    pinLabel: 'Sector F-6, Street 21',
    icon: 'city',
  },
];