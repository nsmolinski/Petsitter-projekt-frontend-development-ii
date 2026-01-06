export interface Country {
  readonly code: string;
  readonly name: string;
  readonly dialCode: string;
}

export const Countries: readonly Country[] = [
  { code: 'pl', name: 'Poland', dialCode: '+48' },
  { code: 'cz', name: 'Czech Republic', dialCode: '+420' },
  { code: 'us', name: 'United States', dialCode: '+1' },
  { code: 'gb', name: 'United Kingdom', dialCode: '+44' },
  { code: 'de', name: 'Germany', dialCode: '+49' },
  { code: 'fr', name: 'France', dialCode: '+33' },
  { code: 'it', name: 'Italy', dialCode: '+39' },
  { code: 'es', name: 'Spain', dialCode: '+34' },
  { code: 'nl', name: 'Netherlands', dialCode: '+31' },
  { code: 'be', name: 'Belgium', dialCode: '+32' },
  { code: 'ch', name: 'Switzerland', dialCode: '+41' },
  { code: 'at', name: 'Austria', dialCode: '+43' },
  { code: 'se', name: 'Sweden', dialCode: '+46' },
  { code: 'no', name: 'Norway', dialCode: '+47' },
  { code: 'dk', name: 'Denmark', dialCode: '+45' },
  { code: 'fi', name: 'Finland', dialCode: '+358' },
  { code: 'is', name: 'Iceland', dialCode: '+354' },
  { code: 'ie', name: 'Ireland', dialCode: '+353' },
  { code: 'pt', name: 'Portugal', dialCode: '+351' },
  { code: 'ru', name: 'Russia', dialCode: '+7' },
  { code: 'ua', name: 'Ukraine', dialCode: '+380' },
];
