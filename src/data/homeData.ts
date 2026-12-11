import {IconName} from '../components/Icon';
import {getProviders} from './providers';

export type Service = {
  id: string;
  label: string;
  icon: IconName;
  isMore?: boolean;
};

export const SERVICES: Service[] = [
  {id: 'plumber', label: 'Plumber', icon: 'wrench'},
  {id: 'electrician', label: 'Electrician', icon: 'bolt'},
  {id: 'tutor', label: 'Home Tutor', icon: 'graduationCap'},
  {id: 'ac', label: 'AC Repair', icon: 'snowflake'},
  {id: 'cleaner', label: 'Cleaner', icon: 'broom'},
  {id: 'carpenter', label: 'Carpenter', icon: 'tools'},
  {id: 'painter', label: 'Painter', icon: 'paintRoller'},
  {id: 'more', label: 'More', icon: 'moreHorizontal', isMore: true},
];

export type RequestStatus =
  | 'active'
  | 'expired'
  | 'inProgress'
  | 'completed'
  | 'cancelled';

export type Offer = {
  id: string;
  providerId: string;
  price: number; // rupees
  availability: string; // "Available today, in 45 mins"
  arrivalOrder: number; // lower arrives sooner
};

export type ActiveRequest = {
  id: string;
  categoryId: string;
  category: string; // the category label, e.g. "Plumber"
  title: string;
  description: string;
  reference: string;
  createdAt: number;
  areaName: string;
  address: string;
  budget: string; // ready to show, e.g. "Rs. 2,000 - 4,000"
  emergency: boolean;
  schedule: string; // "Today (ASAP)"
  photoUris: string[];
  offers: Offer[];
  status: RequestStatus;
  acceptedOfferId?: string;
  rating?: number; // set once the customer has left a review
};

const AVAILABILITY = [
  'Available today, in 45 mins',
  'Available today, 5:00 PM',
  'Tomorrow morning, 9:00 AM',
];

/** Mock offers, priced inside the customer's budget when there is one. */
export const createOffers = (
  categoryId: string,
  budget: string,
  requestId: string,
): Offer[] => {
  const numbers = (budget.match(/\d[\d,]*/g) ?? []).map(n =>
    parseInt(n.replace(/,/g, ''), 10),
  );
  const low = numbers[0] || 2500;
  const high = Math.max(numbers[1] ?? low, low);
  const prices =
    high > low
      ? [low, Math.round((low + high) / 2), high]
      : [low, Math.round(low * 1.1), Math.round(low * 1.25)];

  return getProviders(categoryId).map((provider, i) => ({
    id: `${requestId}-offer-${i + 1}`,
    providerId: provider.id,
    price: prices[i],
    availability: AVAILABILITY[i],
    arrivalOrder: i,
  }));
};

const MINUTE = 60 * 1000;
const DAY = 24 * 60 * MINUTE;

// Sample data. Replace with your API later.
export const createSampleRequests = (): ActiveRequest[] => {
  const now = Date.now();
  const place = {
    areaName: 'Sector F-7/2',
    address: 'Sector F-7/2, Street 14',
    photoUris: [],
  };
  const acOffers = createOffers('ac', 'Rs. 3,000', 'r3');

  return [
    {
      ...place,
      id: 'r1',
      categoryId: 'plumber',
      category: 'Plumber',
      title: 'Emergency Pipe Leak Repair',
      description:
        'The joint under the kitchen sink is leaking steadily onto the cabinet. Needs an urgent repair.',
      reference: 'NH-4F7K2',
      createdAt: now - 12 * MINUTE,
      budget: 'Rs. 2,000 - 4,000',
      emergency: true,
      schedule: 'Today (ASAP)',
      offers: createOffers('plumber', 'Rs. 2,000 - 4,000', 'r1'),
      status: 'active',
    },
    {
      ...place,
      id: 'r2',
      categoryId: 'plumber',
      category: 'Plumber',
      title: 'Kitchen sink drain blocked',
      description: 'Water drains very slowly and backs up after washing dishes.',
      reference: 'NH-9K2M7',
      createdAt: now - DAY,
      budget: 'Rs. 1,500',
      emergency: false,
      schedule: 'Yesterday',
      offers: [],
      status: 'expired',
    },
    {
      ...place,
      id: 'r3',
      categoryId: 'ac',
      category: 'AC Repair',
      title: 'AC filter service',
      description: 'Regular filter and coil cleaning for the bedroom AC.',
      reference: 'NH-7C4T8',
      createdAt: now - 3 * DAY,
      budget: 'Rs. 3,000',
      emergency: false,
      schedule: '3 days ago',
      offers: acOffers,
      acceptedOfferId: acOffers[0].id,
      status: 'completed',
    },
  ];
};
