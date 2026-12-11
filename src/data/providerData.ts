import {NEED_CATEGORIES} from './needData';

// Mock data for the provider side. Replace with your API later.

export type LeadStatus = 'new' | 'responded' | 'closed';

export type Quote = {
  price: number;
  availability: string;
  message: string;
  accepted: boolean;
};

export type Lead = {
  id: string;
  title: string;
  description: string;
  tag: string; // "Emergency", "Flexible", "Today by 5 PM"
  emergency: boolean;
  area: string;
  distance: string;
  budget: string;
  createdAt: number;
  offersSent: number;
  customer: string;
  facts: string[];
  status: LeadStatus;
  quote?: Quote;
};

export type Job = {
  id: string;
  customer: string;
  customerNote: string;
  title: string;
  price: number;
  address: string;
  schedule: string;
  status: 'inProgress' | 'upcoming' | 'completed';
  phone: string;
};

export type DayHours = {day: string; open: boolean; hours: string};

export const HOUR_OPTIONS = [
  '09:00 AM - 06:00 PM',
  '08:00 AM - 04:00 PM',
  '10:00 AM - 04:00 PM',
  '12:00 PM - 08:00 PM',
  '09:00 AM - 01:00 PM, 03:00 PM - 06:00 PM',
];

export const DEFAULT_HOURS: DayHours[] = [
  {day: 'Monday', open: true, hours: HOUR_OPTIONS[0]},
  {day: 'Tuesday', open: true, hours: HOUR_OPTIONS[0]},
  {day: 'Wednesday', open: true, hours: HOUR_OPTIONS[0]},
  {day: 'Thursday', open: true, hours: HOUR_OPTIONS[0]},
  {day: 'Friday', open: true, hours: HOUR_OPTIONS[4]},
  {day: 'Saturday', open: true, hours: HOUR_OPTIONS[2]},
  {day: 'Sunday', open: false, hours: HOUR_OPTIONS[0]},
];

/** x and y place the area on the 330 x 205 map drawing. */
export const COVERAGE_AREAS = [
  {name: 'DHA Phase 2', x: 258, y: 146},
  {name: 'Sector F-7', x: 140, y: 62},
  {name: 'Sector G-11', x: 70, y: 124},
  {name: 'Bahria Town', x: 165, y: 165},
  {name: 'Sector F-10', x: 56, y: 44},
  {name: 'Gulberg Greens', x: 262, y: 62},
];

const MINUTE = 60 * 1000;

const PLUMBING: Pick<Lead, 'title' | 'description'>[] = [
  {
    title: 'Kitchen pipe burst & severe leaking',
    description:
      'Under-sink PVC cold water pipe ruptured. Water is actively dripping into the cabinet. Main valve is temporarily shut. Need urgent replacement of the pipe segment.',
  },
  {
    title: 'Install new shower mixer & check water pressure',
    description:
      'New mixer is already bought. Please fit it and check why the pressure is low upstairs.',
  },
  {
    title: 'Water tank cleaning & float valve repair',
    description:
      'Roof tank needs cleaning and the float valve no longer closes, so the tank overflows.',
  },
];

const getCategory = (id: string) =>
  NEED_CATEGORIES.find(c => c.id === id) ?? NEED_CATEGORIES[0];

/** Leads that match the provider's own category. */
export const createLeads = (categoryId: string): Lead[] => {
  const now = Date.now();
  const {issues} = getCategory(categoryId);
  const jobs = categoryId === 'plumber' ? PLUMBING : issues;

  return [
    {
      id: `${categoryId}-lead-1`,
      title: jobs[0].title,
      description: jobs[0].description,
      tag: 'Emergency',
      emergency: true,
      area: 'DHA Phase 2, Sector C',
      distance: '1.2 km away',
      budget: 'PKR 3,500 - 5,000',
      createdAt: now - 4 * MINUTE,
      offersSent: 2,
      customer: 'Sara K.',
      facts: ['Customer is at home', 'Ground floor access'],
      status: 'new',
    },
    {
      id: `${categoryId}-lead-2`,
      title: jobs[1].title,
      description: jobs[1].description,
      tag: 'Flexible',
      emergency: false,
      area: 'Sector F-7/2',
      distance: '2.5 km away',
      budget: 'PKR 2,000',
      createdAt: now - 18 * MINUTE,
      offersSent: 1,
      customer: 'Hamza R.',
      facts: ['Verified resident'],
      status: 'new',
    },
    {
      id: `${categoryId}-lead-3`,
      title: jobs[2].title,
      description: jobs[2].description,
      tag: 'Today by 5 PM',
      emergency: false,
      area: 'Sector G-11/3',
      distance: '4.1 km away',
      budget: 'PKR 4,000',
      createdAt: now - 35 * MINUTE,
      offersSent: 0,
      customer: 'Nadia A.',
      facts: ['Parking available'],
      status: 'new',
    },
    {
      id: `${categoryId}-lead-4`,
      title: issues[3].title,
      description: issues[3].description,
      tag: 'Emergency',
      emergency: true,
      area: 'DHA Phase 2',
      distance: '1.8 km away',
      budget: 'PKR 3,000',
      createdAt: now - 90 * MINUTE,
      offersSent: 5,
      customer: 'Ali M.',
      facts: [],
      status: 'closed',
    },
  ];
};

export const createJobs = (categoryId: string): Job[] => {
  const {issues} = getCategory(categoryId);
  return [
    {
      id: 'job-1',
      customer: 'Sara Khan',
      customerNote: 'Client #4829 • Repeat Client',
      title: issues[0].title,
      price: 3800,
      address: 'DHA Phase 2, Street 14',
      schedule: 'Today, 11:30 AM',
      status: 'inProgress',
      phone: '+92 300 0000004',
    },
    {
      id: 'job-2',
      customer: 'Omar Farooq',
      customerNote: 'Client #9103 • New Request',
      title: issues[2].title,
      price: 2200,
      address: 'Sector F-7/2, House 12',
      schedule: 'Scheduled for Today, 3:00 PM',
      status: 'upcoming',
      phone: '+92 300 0000005',
    },
    {
      id: 'job-3',
      customer: 'Amina Tariq',
      customerNote: 'Client #3372 • Repeat Client',
      title: issues[1].title,
      price: 2500,
      address: 'Sector G-11/3, House 7',
      schedule: 'Completed 2 days ago',
      status: 'completed',
      phone: '+92 300 0000006',
    },
  ];
};

export const RATING_BREAKDOWN = [
  {stars: 5, percent: 82},
  {stars: 4, percent: 14},
  {stars: 3, percent: 4},
  {stars: 2, percent: 0},
  {stars: 1, percent: 0},
];

export const MY_REVIEWS = [
  {
    name: 'Amina Tariq',
    timeAgo: '2 days ago',
    tag: 'Emergency',
    rating: 5,
    text: 'Arrived within 20 minutes for our emergency. Very polite, clean work, and reasonable price.',
    helpful: 6,
  },
  {
    name: 'Zubair Ahmed',
    timeAgo: '1 week ago',
    tag: 'General',
    rating: 5,
    text: 'Excellent work. Fixed the problem quickly and tested everything before leaving.',
    helpful: 4,
  },
];
