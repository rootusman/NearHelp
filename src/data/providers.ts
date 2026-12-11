// Mock providers. Replace with your API later.

export type ProviderReview = {
  name: string;
  timeAgo: string;
  rating: number;
  text: string;
};

export type Provider = {
  id: string;
  categoryId: string;
  name: string;
  trade: string; // "Plumber"
  rating: number;
  reviews: number;
  completion: number; // percent
  jobs: number;
  distance: string;
  phone: string;
  about: string;
  areas: string;
  skills: string[];
  recentReviews: ProviderReview[];
};

export const SKILLS: Record<string, string[]> = {
  plumber: [
    'Pipe Repair',
    'Leak Fixing',
    'Drain Cleaning',
    'Tap & Mixer Replacement',
    'Geyser Installation',
    'Water Tank Cleaning',
    'Toilet Repair',
  ],
  electrician: [
    'Fault Finding',
    'Wiring',
    'Switches & Sockets',
    'Fan Installation',
    'Breaker Replacement',
    'Panel Upgrades',
  ],
  tutor: ['Math', 'Science', 'English', 'Computer Basics', 'Exam Preparation'],
  ac: ['Cooling Faults', 'Gas Refill', 'Installation', 'Servicing', 'Leak Repair'],
  cleaner: ['Deep Cleaning', 'Kitchens', 'Bathrooms', 'Sofas & Carpets', 'Post-Renovation'],
  carpenter: ['Furniture Repair', 'Doors & Windows', 'Cabinets', 'Shelves', 'Polishing'],
  painter: ['Interior Walls', 'Exterior Walls', 'Touch-ups', 'Waterproofing', 'Texture'],
};

const TRADES: Record<string, {trade: string; names: [string, string, string]}> = {
  plumber: {trade: 'Plumber', names: ['Tariq Mehmood', 'Rashid Khan', 'Imran Javed']},
  electrician: {trade: 'Electrician', names: ['Kamran Ali', 'Naveed Akhtar', 'Salman Raza']},
  tutor: {trade: 'Home Tutor', names: ['Hina Aslam', 'Usman Tariq', 'Maria Yousaf']},
  ac: {trade: 'AC Technician', names: ['Faisal Iqbal', 'Adnan Shah', 'Waqas Ahmed']},
  cleaner: {trade: 'Cleaner', names: ['Shazia Bibi', 'Nasreen Akhtar', 'Bilal Hussain']},
  carpenter: {trade: 'Carpenter', names: ['Ghulam Rasool', 'Asif Mughal', 'Junaid Khan']},
  painter: {trade: 'Painter', names: ['Arshad Mehmood', 'Zahid Hussain', 'Yasir Ali']},
};

const STATS = [
  {rating: 4.9, reviews: 84, completion: 98, jobs: 184, distance: '1.2 km away'},
  {rating: 4.8, reviews: 112, completion: 96, jobs: 240, distance: '2.0 km away'},
  {rating: 4.7, reviews: 46, completion: 95, jobs: 91, distance: '3.4 km away'},
];

const PROVIDERS: Provider[] = Object.entries(TRADES).flatMap(
  ([categoryId, {trade, names}]) =>
    names.map((name, i) => ({
      id: `${categoryId}-${i + 1}`,
      categoryId,
      name,
      trade,
      ...STATS[i],
      phone: `+92 300 000000${i + 1}`, // placeholder number
      about: `Verified ${trade} with over ${
        10 - i * 2
      } years of experience serving homes nearby. Prompt arrival, tidy work and clear pricing.`,
      areas: 'Sector F-6, Sector F-7, Sector G-11',
      skills: SKILLS[categoryId].slice(0, 5),
      recentReviews: [
        {
          name: 'Amina K.',
          timeAgo: '2d ago',
          rating: 5,
          text: 'Arrived on time and did the job neatly. Very polite and professional!',
        },
        {
          name: 'Bilal S.',
          timeAgo: '1w ago',
          rating: 5,
          text: 'Fair pricing, no hidden charges. Highly recommended.',
        },
      ],
    })),
);

export const getProviders = (categoryId: string): Provider[] =>
  PROVIDERS.filter(p => p.categoryId === categoryId);

export const getProvider = (id: string): Provider =>
  PROVIDERS.find(p => p.id === id) ?? PROVIDERS[0];
