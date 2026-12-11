import {IconName} from '../components/Icon';

export type Issue = {
  id: string;
  title: string;
  description: string;
};

export type NeedCategory = {
  id: string; // matches the service ids on the Home screen
  label: string;
  icon: IconName;
  heading: string; // "Specific Plumbing Issue"
  providers: string; // "plumbers" (used in the guarantee note)
  issues: Issue[];
};

export const NEED_CATEGORIES: NeedCategory[] = [
  {
    id: 'plumber',
    label: 'Plumber',
    icon: 'wrench',
    heading: 'Specific Plumbing Issue',
    providers: 'plumbers',
    issues: [
      {
        id: 'leak',
        title: 'Pipe leak or burst pipe',
        description: 'Emergency pipe sealing, joint burst repair',
      },
      {
        id: 'drain',
        title: 'Drain blockage or unclogging',
        description: 'Sink, kitchen, and bathroom drainage cleanup',
      },
      {
        id: 'faucet',
        title: 'Faucet or shower installation/repair',
        description: 'Fixture replacement, mixer tap leak fixes',
      },
      {
        id: 'heater',
        title: 'Water heater / geyser repair',
        description: 'Heating element, thermostat check & inlet valves',
      },
      {
        id: 'toilet',
        title: 'Toilet repair or replacement',
        description: 'Flush tank, siphon valves, seal and commode fitting',
      },
      {
        id: 'other',
        title: 'Other plumbing work',
        description: 'Custom setup, water meter or inspection tasks',
      },
    ],
  },
  {
    id: 'electrician',
    label: 'Electrician',
    icon: 'bolt',
    heading: 'Specific Electrical Issue',
    providers: 'electricians',
    issues: [
      {
        id: 'outage',
        title: 'Power outage or tripping breaker',
        description: 'Fault finding, breaker and fuse replacement',
      },
      {
        id: 'wiring',
        title: 'Wiring repair or rewiring',
        description: 'Damaged wires, loose connections, new circuits',
      },
      {
        id: 'fixtures',
        title: 'Switch, socket or light installation',
        description: 'New fittings, replacements and dimmers',
      },
      {
        id: 'fan',
        title: 'Fan or appliance connection',
        description: 'Ceiling fans, geysers, stoves and extractor fans',
      },
      {
        id: 'panel',
        title: 'Distribution board upgrade',
        description: 'Panel inspection, earthing and safety checks',
      },
      {
        id: 'other',
        title: 'Other electrical work',
        description: 'Custom setup or a general safety inspection',
      },
    ],
  },
  {
    id: 'tutor',
    label: 'Home Tutor',
    icon: 'graduationCap',
    heading: 'Specific Subject',
    providers: 'tutors',
    issues: [
      {
        id: 'math-science',
        title: 'Math or science tutoring',
        description: 'Homework help, concept building and revision',
      },
      {
        id: 'languages',
        title: 'English or other languages',
        description: 'Reading, writing, grammar and speaking practice',
      },
      {
        id: 'computer',
        title: 'Computer and coding basics',
        description: 'Typing, office tools and beginner programming',
      },
      {
        id: 'exam',
        title: 'Exam preparation',
        description: 'Test strategy, past papers and mock exams',
      },
      {
        id: 'other',
        title: 'Other subject',
        description: 'Tell us what you want to learn',
      },
    ],
  },
  {
    id: 'ac',
    label: 'AC Repair',
    icon: 'snowflake',
    heading: 'Specific AC Issue',
    providers: 'AC technicians',
    issues: [
      {
        id: 'cooling',
        title: 'AC not cooling properly',
        description: 'Cooling checks, compressor and thermostat diagnosis',
      },
      {
        id: 'gas',
        title: 'Gas refill or leak repair',
        description: 'Leak detection, refrigerant top-up',
      },
      {
        id: 'install',
        title: 'Installation or relocation',
        description: 'New unit fitting, shifting and mounting',
      },
      {
        id: 'service',
        title: 'Servicing and deep cleaning',
        description: 'Filter, coil and drain line cleaning',
      },
      {
        id: 'noise',
        title: 'Noise or water leaking',
        description: 'Fan noise, dripping indoor unit, drain blockage',
      },
      {
        id: 'other',
        title: 'Other AC work',
        description: 'Inspection or any other AC task',
      },
    ],
  },
  {
    id: 'cleaner',
    label: 'Cleaner',
    icon: 'broom',
    heading: 'Specific Cleaning Service',
    providers: 'cleaners',
    issues: [
      {
        id: 'deep',
        title: 'Full home deep cleaning',
        description: 'All rooms, floors, windows and surfaces',
      },
      {
        id: 'kitchen-bath',
        title: 'Kitchen and bathroom cleaning',
        description: 'Grease, tiles, fittings and sanitizing',
      },
      {
        id: 'upholstery',
        title: 'Sofa, carpet and upholstery',
        description: 'Shampoo, stain removal and steam cleaning',
      },
      {
        id: 'renovation',
        title: 'Post-renovation cleaning',
        description: 'Dust, paint and construction debris removal',
      },
      {
        id: 'other',
        title: 'Other cleaning',
        description: 'Regular housekeeping or a custom job',
      },
    ],
  },
  {
    id: 'carpenter',
    label: 'Carpenter',
    icon: 'tools',
    heading: 'Specific Carpentry Work',
    providers: 'carpenters',
    issues: [
      {
        id: 'furniture-repair',
        title: 'Furniture repair',
        description: 'Broken joints, hinges, drawers and legs',
      },
      {
        id: 'doors-windows',
        title: 'Door or window fixing',
        description: 'Alignment, locks, frames and handles',
      },
      {
        id: 'custom',
        title: 'Custom furniture or cabinets',
        description: 'Measured design and fitting at your home',
      },
      {
        id: 'install',
        title: 'Shelves or wardrobe installation',
        description: 'Wall mounting, assembly and fitting',
      },
      {
        id: 'other',
        title: 'Other woodwork',
        description: 'Polishing or any other carpentry task',
      },
    ],
  },
  {
    id: 'painter',
    label: 'Painter',
    icon: 'paintRoller',
    heading: 'Specific Painting Work',
    providers: 'painters',
    issues: [
      {
        id: 'interior',
        title: 'Interior wall painting',
        description: 'Full rooms, ceilings and trim',
      },
      {
        id: 'exterior',
        title: 'Exterior painting',
        description: 'Outer walls, gates and boundary walls',
      },
      {
        id: 'touch-up',
        title: 'Touch-up or single room',
        description: 'Small repairs and one-room refresh',
      },
      {
        id: 'seepage',
        title: 'Seepage and waterproofing fix',
        description: 'Damp patches, cracks and sealing before paint',
      },
      {
        id: 'other',
        title: 'Other painting work',
        description: 'Texture, wall design or polish',
      },
    ],
  },
];