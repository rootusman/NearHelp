const BY_LABEL: Record<string, string> = {
  Plumber: 'Plumbing',
  Electrician: 'Electrical',
  'Home Tutor': 'Home tutoring',
  'AC Repair': 'AC repair',
  Cleaner: 'Cleaning',
  Carpenter: 'Carpentry',
  Painter: 'Painting',
};

export const getServiceName = (categoryLabel: string): string =>
  BY_LABEL[categoryLabel] ?? categoryLabel;