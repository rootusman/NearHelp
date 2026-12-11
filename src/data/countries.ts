export type Country = {
  code: string;
  name: string;
  dial: string;
  flag: string;
};

export const COUNTRIES: Country[] = [
  {code: 'US', name: 'United States', dial: '+1', flag: '🇺🇸'},
  {code: 'PK', name: 'Pakistan', dial: '+92', flag: '🇵🇰'},
  {code: 'IN', name: 'India', dial: '+91', flag: '🇮🇳'},
  {code: 'GB', name: 'United Kingdom', dial: '+44', flag: '🇬🇧'},
  {code: 'AE', name: 'United Arab Emirates', dial: '+971', flag: '🇦🇪'},
  {code: 'SA', name: 'Saudi Arabia', dial: '+966', flag: '🇸🇦'},
  {code: 'CA', name: 'Canada', dial: '+1', flag: '🇨🇦'},
  {code: 'AU', name: 'Australia', dial: '+61', flag: '🇦🇺'},
];