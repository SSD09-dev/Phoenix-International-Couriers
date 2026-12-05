import type { Language } from '../types/courier';

export type WorldRegionKey =
  | 'india_domestic'
  | 'north_america'
  | 'uk_europe'
  | 'middle_east'
  | 'asia_pacific'
  | 'oceania'
  | 'africa'
  | 'latin_america';

export interface WorldCountryEntry {
  code: string;
  name: string;
  postalExample: string;
  region: WorldRegionKey;
}

export const POPULAR_COUNTRY_CODES = [
  'US',
  'GB',
  'AE',
  'AU',
  'CA',
  'DE',
  'SG',
  'SA',
  'QA',
  'KW',
  'NZ',
  'FR',
  'IT',
  'JP',
  'IN',
] as const;

export const WORLD_COUNTRIES: WorldCountryEntry[] = [
  { code: 'AF', name: 'Afghanistan', postalExample: '1001', region: 'asia_pacific' },
  { code: 'AL', name: 'Albania', postalExample: '1001', region: 'uk_europe' },
  { code: 'DZ', name: 'Algeria', postalExample: '16000', region: 'africa' },
  { code: 'AD', name: 'Andorra', postalExample: 'AD500', region: 'uk_europe' },
  { code: 'AO', name: 'Angola', postalExample: 'P.O. Box', region: 'africa' },
  { code: 'AG', name: 'Antigua and Barbuda', postalExample: 'P.O. Box', region: 'latin_america' },
  { code: 'AR', name: 'Argentina', postalExample: 'C1002', region: 'latin_america' },
  { code: 'AM', name: 'Armenia', postalExample: '0001', region: 'uk_europe' },
  { code: 'AU', name: 'Australia', postalExample: '2000', region: 'oceania' },
  { code: 'AT', name: 'Austria', postalExample: '1010', region: 'uk_europe' },
  { code: 'AZ', name: 'Azerbaijan', postalExample: 'AZ1000', region: 'asia_pacific' },
  { code: 'BS', name: 'Bahamas', postalExample: 'P.O. Box', region: 'latin_america' },
  { code: 'BH', name: 'Bahrain', postalExample: '317', region: 'middle_east' },
  { code: 'BD', name: 'Bangladesh', postalExample: '1000', region: 'asia_pacific' },
  { code: 'BB', name: 'Barbados', postalExample: 'BB11000', region: 'latin_america' },
  { code: 'BY', name: 'Belarus', postalExample: '220004', region: 'uk_europe' },
  { code: 'BE', name: 'Belgium', postalExample: '1000', region: 'uk_europe' },
  { code: 'BZ', name: 'Belize', postalExample: 'P.O. Box', region: 'latin_america' },
  { code: 'BJ', name: 'Benin', postalExample: 'P.O. Box', region: 'africa' },
  { code: 'BT', name: 'Bhutan', postalExample: '11001', region: 'asia_pacific' },
  { code: 'BO', name: 'Bolivia', postalExample: '0000', region: 'latin_america' },
  { code: 'BA', name: 'Bosnia and Herzegovina', postalExample: '71000', region: 'uk_europe' },
  { code: 'BW', name: 'Botswana', postalExample: 'P.O. Box', region: 'africa' },
  { code: 'BR', name: 'Brazil', postalExample: '01001-000', region: 'latin_america' },
  { code: 'BN', name: 'Brunei', postalExample: 'BS8670', region: 'asia_pacific' },
  { code: 'BG', name: 'Bulgaria', postalExample: '1000', region: 'uk_europe' },
  { code: 'BF', name: 'Burkina Faso', postalExample: 'P.O. Box', region: 'africa' },
  { code: 'BI', name: 'Burundi', postalExample: 'P.O. Box', region: 'africa' },
  { code: 'CV', name: 'Cabo Verde', postalExample: '7600', region: 'africa' },
  { code: 'KH', name: 'Cambodia', postalExample: '12000', region: 'asia_pacific' },
  { code: 'CM', name: 'Cameroon', postalExample: 'P.O. Box', region: 'africa' },
  { code: 'CA', name: 'Canada', postalExample: 'M5V 2T6', region: 'north_america' },
  { code: 'CF', name: 'Central African Republic', postalExample: 'P.O. Box', region: 'africa' },
  { code: 'TD', name: 'Chad', postalExample: 'P.O. Box', region: 'africa' },
  { code: 'CL', name: 'Chile', postalExample: '8320000', region: 'latin_america' },
  { code: 'CN', name: 'China', postalExample: '100000', region: 'asia_pacific' },
  { code: 'CO', name: 'Colombia', postalExample: '110111', region: 'latin_america' },
  { code: 'KM', name: 'Comoros', postalExample: 'P.O. Box', region: 'africa' },
  { code: 'CG', name: 'Congo (Republic of the Congo)', postalExample: 'P.O. Box', region: 'africa' },
  { code: 'CD', name: 'Congo (Democratic Republic)', postalExample: 'P.O. Box', region: 'africa' },
  { code: 'CR', name: 'Costa Rica', postalExample: '10101', region: 'latin_america' },
  { code: 'CI', name: "Côte d'Ivoire", postalExample: 'P.O. Box', region: 'africa' },
  { code: 'HR', name: 'Croatia', postalExample: '10000', region: 'uk_europe' },
  { code: 'CU', name: 'Cuba', postalExample: '10100', region: 'latin_america' },
  { code: 'CY', name: 'Cyprus', postalExample: '1010', region: 'uk_europe' },
  { code: 'CZ', name: 'Czechia (Czech Republic)', postalExample: '110 00', region: 'uk_europe' },
  { code: 'DK', name: 'Denmark', postalExample: '1050', region: 'uk_europe' },
  { code: 'DJ', name: 'Djibouti', postalExample: 'P.O. Box', region: 'africa' },
  { code: 'DM', name: 'Dominica', postalExample: 'P.O. Box', region: 'latin_america' },
  { code: 'DO', name: 'Dominican Republic', postalExample: '10101', region: 'latin_america' },
  { code: 'EC', name: 'Ecuador', postalExample: '170150', region: 'latin_america' },
  { code: 'EG', name: 'Egypt', postalExample: '11511', region: 'middle_east' },
  { code: 'SV', name: 'El Salvador', postalExample: '1101', region: 'latin_america' },
  { code: 'GQ', name: 'Equatorial Guinea', postalExample: 'P.O. Box', region: 'africa' },
  { code: 'ER', name: 'Eritrea', postalExample: 'P.O. Box', region: 'africa' },
  { code: 'EE', name: 'Estonia', postalExample: '10111', region: 'uk_europe' },
  { code: 'SZ', name: 'Eswatini', postalExample: 'H100', region: 'africa' },
  { code: 'ET', name: 'Ethiopia', postalExample: '1000', region: 'africa' },
  { code: 'FJ', name: 'Fiji', postalExample: 'P.O. Box', region: 'oceania' },
  { code: 'FI', name: 'Finland', postalExample: '00100', region: 'uk_europe' },
  { code: 'FR', name: 'France', postalExample: '75001', region: 'uk_europe' },
  { code: 'GA', name: 'Gabon', postalExample: 'P.O. Box', region: 'africa' },
  { code: 'GM', name: 'Gambia', postalExample: 'P.O. Box', region: 'africa' },
  { code: 'GE', name: 'Georgia', postalExample: '0100', region: 'uk_europe' },
  { code: 'DE', name: 'Germany', postalExample: '10115', region: 'uk_europe' },
  { code: 'GH', name: 'Ghana', postalExample: 'GA-107', region: 'africa' },
  { code: 'GR', name: 'Greece', postalExample: '105 57', region: 'uk_europe' },
  { code: 'GD', name: 'Grenada', postalExample: 'P.O. Box', region: 'latin_america' },
  { code: 'GT', name: 'Guatemala', postalExample: '01001', region: 'latin_america' },
  { code: 'GN', name: 'Guinea', postalExample: '001', region: 'africa' },
  { code: 'GW', name: 'Guinea-Bissau', postalExample: '1000', region: 'africa' },
  { code: 'GY', name: 'Guyana', postalExample: 'P.O. Box', region: 'latin_america' },
  { code: 'HT', name: 'Haiti', postalExample: 'HT6110', region: 'latin_america' },
  { code: 'VA', name: 'Holy See (Vatican City)', postalExample: '00120', region: 'uk_europe' },
  { code: 'HN', name: 'Honduras', postalExample: '11101', region: 'latin_america' },
  { code: 'HK', name: 'Hong Kong', postalExample: '999077', region: 'asia_pacific' },
  { code: 'HU', name: 'Hungary', postalExample: '1011', region: 'uk_europe' },
  { code: 'IS', name: 'Iceland', postalExample: '101', region: 'uk_europe' },
  { code: 'IN', name: 'India', postalExample: '522601', region: 'india_domestic' },
  { code: 'ID', name: 'Indonesia', postalExample: '10110', region: 'asia_pacific' },
  { code: 'IR', name: 'Iran', postalExample: '11369', region: 'middle_east' },
  { code: 'IQ', name: 'Iraq', postalExample: '10001', region: 'middle_east' },
  { code: 'IE', name: 'Ireland', postalExample: 'D02 X285', region: 'uk_europe' },
  { code: 'IL', name: 'Israel', postalExample: '6100001', region: 'middle_east' },
  { code: 'IT', name: 'Italy', postalExample: '00184', region: 'uk_europe' },
  { code: 'JM', name: 'Jamaica', postalExample: 'JMAKN01', region: 'latin_america' },
  { code: 'JP', name: 'Japan', postalExample: '100-0001', region: 'asia_pacific' },
  { code: 'JO', name: 'Jordan', postalExample: '11118', region: 'middle_east' },
  { code: 'KZ', name: 'Kazakhstan', postalExample: '010000', region: 'asia_pacific' },
  { code: 'KE', name: 'Kenya', postalExample: '00100', region: 'africa' },
  { code: 'KI', name: 'Kiribati', postalExample: 'P.O. Box', region: 'oceania' },
  { code: 'KW', name: 'Kuwait', postalExample: '13001', region: 'middle_east' },
  { code: 'KG', name: 'Kyrgyzstan', postalExample: '720001', region: 'asia_pacific' },
  { code: 'LA', name: 'Laos', postalExample: '01000', region: 'asia_pacific' },
  { code: 'LV', name: 'Latvia', postalExample: 'LV-1050', region: 'uk_europe' },
  { code: 'LB', name: 'Lebanon', postalExample: '1107', region: 'middle_east' },
  { code: 'LS', name: 'Lesotho', postalExample: '100', region: 'africa' },
  { code: 'LR', name: 'Liberia', postalExample: '1000', region: 'africa' },
  { code: 'LY', name: 'Libya', postalExample: 'P.O. Box', region: 'africa' },
  { code: 'LI', name: 'Liechtenstein', postalExample: '9490', region: 'uk_europe' },
  { code: 'LT', name: 'Lithuania', postalExample: '01100', region: 'uk_europe' },
  { code: 'LU', name: 'Luxembourg', postalExample: 'L-1111', region: 'uk_europe' },
  { code: 'MG', name: 'Madagascar', postalExample: '101', region: 'africa' },
  { code: 'MW', name: 'Malawi', postalExample: 'P.O. Box', region: 'africa' },
  { code: 'MY', name: 'Malaysia', postalExample: '50000', region: 'asia_pacific' },
  { code: 'MV', name: 'Maldives', postalExample: '20026', region: 'asia_pacific' },
  { code: 'ML', name: 'Mali', postalExample: 'P.O. Box', region: 'africa' },
  { code: 'MT', name: 'Malta', postalExample: 'VLT 1117', region: 'uk_europe' },
  { code: 'MH', name: 'Marshall Islands', postalExample: '96960', region: 'oceania' },
  { code: 'MR', name: 'Mauritania', postalExample: 'P.O. Box', region: 'africa' },
  { code: 'MU', name: 'Mauritius', postalExample: '11201', region: 'africa' },
  { code: 'MX', name: 'Mexico', postalExample: '06000', region: 'latin_america' },
  { code: 'FM', name: 'Micronesia', postalExample: '96941', region: 'oceania' },
  { code: 'MD', name: 'Moldova', postalExample: 'MD-2001', region: 'uk_europe' },
  { code: 'MC', name: 'Monaco', postalExample: '98000', region: 'uk_europe' },
  { code: 'MN', name: 'Mongolia', postalExample: '15160', region: 'asia_pacific' },
  { code: 'ME', name: 'Montenegro', postalExample: '81000', region: 'uk_europe' },
  { code: 'MA', name: 'Morocco', postalExample: '10000', region: 'africa' },
  { code: 'MZ', name: 'Mozambique', postalExample: '1100', region: 'africa' },
  { code: 'MM', name: 'Myanmar', postalExample: '11181', region: 'asia_pacific' },
  { code: 'NA', name: 'Namibia', postalExample: '10005', region: 'africa' },
  { code: 'NR', name: 'Nauru', postalExample: 'P.O. Box', region: 'oceania' },
  { code: 'NP', name: 'Nepal', postalExample: '44600', region: 'asia_pacific' },
  { code: 'NL', name: 'Netherlands', postalExample: '1012 JS', region: 'uk_europe' },
  { code: 'NZ', name: 'New Zealand', postalExample: '1010', region: 'oceania' },
  { code: 'NI', name: 'Nicaragua', postalExample: '11001', region: 'latin_america' },
  { code: 'NE', name: 'Niger', postalExample: '8000', region: 'africa' },
  { code: 'NG', name: 'Nigeria', postalExample: '100001', region: 'africa' },
  { code: 'KP', name: 'North Korea', postalExample: 'P.O. Box', region: 'asia_pacific' },
  { code: 'MK', name: 'North Macedonia', postalExample: '1000', region: 'uk_europe' },
  { code: 'NO', name: 'Norway', postalExample: '0150', region: 'uk_europe' },
  { code: 'OM', name: 'Oman', postalExample: '100', region: 'middle_east' },
  { code: 'PK', name: 'Pakistan', postalExample: '44000', region: 'asia_pacific' },
  { code: 'PW', name: 'Palau', postalExample: '96940', region: 'oceania' },
  { code: 'PS', name: 'Palestine (State of Palestine)', postalExample: 'P.O. Box', region: 'middle_east' },
  { code: 'PA', name: 'Panama', postalExample: '0801', region: 'latin_america' },
  { code: 'PG', name: 'Papua New Guinea', postalExample: '111', region: 'oceania' },
  { code: 'PY', name: 'Paraguay', postalExample: '1001', region: 'latin_america' },
  { code: 'PE', name: 'Peru', postalExample: '15001', region: 'latin_america' },
  { code: 'PH', name: 'Philippines', postalExample: '1000', region: 'asia_pacific' },
  { code: 'PL', name: 'Poland', postalExample: '00-001', region: 'uk_europe' },
  { code: 'PT', name: 'Portugal', postalExample: '1000-001', region: 'uk_europe' },
  { code: 'QA', name: 'Qatar', postalExample: 'P.O. Box / 00000', region: 'middle_east' },
  { code: 'RO', name: 'Romania', postalExample: '010011', region: 'uk_europe' },
  { code: 'RU', name: 'Russia', postalExample: '101000', region: 'uk_europe' },
  { code: 'RW', name: 'Rwanda', postalExample: 'P.O. Box', region: 'africa' },
  { code: 'KN', name: 'Saint Kitts and Nevis', postalExample: 'KN0101', region: 'latin_america' },
  { code: 'LC', name: 'Saint Lucia', postalExample: 'LC04 101', region: 'latin_america' },
  { code: 'VC', name: 'Saint Vincent and the Grenadines', postalExample: 'VC0100', region: 'latin_america' },
  { code: 'WS', name: 'Samoa', postalExample: 'WS1338', region: 'oceania' },
  { code: 'SM', name: 'San Marino', postalExample: '47890', region: 'uk_europe' },
  { code: 'ST', name: 'São Tomé and Príncipe', postalExample: 'P.O. Box', region: 'africa' },
  { code: 'SA', name: 'Saudi Arabia', postalExample: '11564', region: 'middle_east' },
  { code: 'SN', name: 'Senegal', postalExample: '12500', region: 'africa' },
  { code: 'RS', name: 'Serbia', postalExample: '11000', region: 'uk_europe' },
  { code: 'SC', name: 'Seychelles', postalExample: 'P.O. Box', region: 'africa' },
  { code: 'SL', name: 'Sierra Leone', postalExample: 'P.O. Box', region: 'africa' },
  { code: 'SG', name: 'Singapore', postalExample: '018956', region: 'asia_pacific' },
  { code: 'SK', name: 'Slovakia', postalExample: '811 01', region: 'uk_europe' },
  { code: 'SI', name: 'Slovenia', postalExample: '1000', region: 'uk_europe' },
  { code: 'SB', name: 'Solomon Islands', postalExample: 'P.O. Box', region: 'oceania' },
  { code: 'SO', name: 'Somalia', postalExample: 'P.O. Box', region: 'africa' },
  { code: 'ZA', name: 'South Africa', postalExample: '2000', region: 'africa' },
  { code: 'KR', name: 'South Korea', postalExample: '03000', region: 'asia_pacific' },
  { code: 'SS', name: 'South Sudan', postalExample: 'P.O. Box', region: 'africa' },
  { code: 'ES', name: 'Spain', postalExample: '28001', region: 'uk_europe' },
  { code: 'LK', name: 'Sri Lanka', postalExample: '00100', region: 'asia_pacific' },
  { code: 'SD', name: 'Sudan', postalExample: '11111', region: 'africa' },
  { code: 'SR', name: 'Suriname', postalExample: 'P.O. Box', region: 'latin_america' },
  { code: 'SE', name: 'Sweden', postalExample: '111 22', region: 'uk_europe' },
  { code: 'CH', name: 'Switzerland', postalExample: '8001', region: 'uk_europe' },
  { code: 'SY', name: 'Syria', postalExample: 'P.O. Box', region: 'middle_east' },
  { code: 'TW', name: 'Taiwan', postalExample: '100', region: 'asia_pacific' },
  { code: 'TJ', name: 'Tajikistan', postalExample: '734001', region: 'asia_pacific' },
  { code: 'TZ', name: 'Tanzania', postalExample: '11101', region: 'africa' },
  { code: 'TH', name: 'Thailand', postalExample: '10100', region: 'asia_pacific' },
  { code: 'TL', name: 'Timor-Leste', postalExample: 'P.O. Box', region: 'asia_pacific' },
  { code: 'TG', name: 'Togo', postalExample: 'P.O. Box', region: 'africa' },
  { code: 'TO', name: 'Tonga', postalExample: 'P.O. Box', region: 'oceania' },
  { code: 'TT', name: 'Trinidad and Tobago', postalExample: 'P.O. Box', region: 'latin_america' },
  { code: 'TN', name: 'Tunisia', postalExample: '1000', region: 'africa' },
  { code: 'TR', name: 'Türkiye (Turkey)', postalExample: '34000', region: 'uk_europe' },
  { code: 'TM', name: 'Turkmenistan', postalExample: '744000', region: 'asia_pacific' },
  { code: 'TV', name: 'Tuvalu', postalExample: 'P.O. Box', region: 'oceania' },
  { code: 'UG', name: 'Uganda', postalExample: 'P.O. Box', region: 'africa' },
  { code: 'UA', name: 'Ukraine', postalExample: '01001', region: 'uk_europe' },
  { code: 'AE', name: 'United Arab Emirates (UAE)', postalExample: 'P.O. Box / 00000', region: 'middle_east' },
  { code: 'GB', name: 'United Kingdom (UK)', postalExample: 'SW1A 1AA', region: 'uk_europe' },
  { code: 'US', name: 'United States (USA)', postalExample: '75001', region: 'north_america' },
  { code: 'UY', name: 'Uruguay', postalExample: '11000', region: 'latin_america' },
  { code: 'UZ', name: 'Uzbekistan', postalExample: '100000', region: 'asia_pacific' },
  { code: 'VU', name: 'Vanuatu', postalExample: 'P.O. Box', region: 'oceania' },
  { code: 'VE', name: 'Venezuela', postalExample: '1010', region: 'latin_america' },
  { code: 'VN', name: 'Vietnam', postalExample: '100000', region: 'asia_pacific' },
  { code: 'YE', name: 'Yemen', postalExample: 'P.O. Box', region: 'middle_east' },
  { code: 'ZM', name: 'Zambia', postalExample: '10101', region: 'africa' },
  { code: 'ZW', name: 'Zimbabwe', postalExample: 'P.O. Box', region: 'africa' },
];

export const POPULAR_COUNTRIES: WorldCountryEntry[] = POPULAR_COUNTRY_CODES.map((code) => {
  const match = WORLD_COUNTRIES.find((c) => c.code === code);
  if (!match) {
    throw new Error(`Missing popular country code: ${code}`);
  }
  return match;
});

const REGION_GUIDANCE: Record<
  WorldRegionKey,
  {
    transit: Record<Language, string>;
    rule: Record<Language, string>;
  }
> = {
  india_domestic: {
    transit: {
      en: 'Domestic Express (2–4 Working Days)',
      te: 'దేశీయ ఎక్స్‌ప్రెస్ (2–4 పని దినాలు)',
      hi: 'घरेलू एक्सप्रेस (2–4 कार्य दिवस)',
    },
    rule: {
      en: '6-digit PIN required; leak-proof sealing for pickles & glass jars.',
      te: '6-అంకెల PIN కోడ్ తప్పనిసరి; పచ్చళ్ళు & సీసాలకు లీక్-ప్రూఫ్ ప్యాకింగ్.',
      hi: '6-अंकीय पिन अनिवार्य; अचार और कांच के जार के लिए लीक-प्रूफ पैकिंग।',
    },
  },
  north_america: {
    transit: {
      en: 'Express Air (4–6 Working Days)',
      te: 'ఎక్స్‌ప్రెస్ ఎయిర్ (4–6 పని దినాలు)',
      hi: 'एक्सप्रेस एयर (4–6 कार्य दिवस)',
    },
    rule: {
      en: 'Vacuum-sealed dry snacks & veg pickles allowed; no ghee, dairy, or non-veg.',
      te: 'వాక్యూమ్ సీల్డ్ స్నాక్స్ & వెజ్ పచ్చళ్ళు అనుమతి; నెయ్యి/నాన్-వెజ్ నిషేధం.',
      hi: 'वैक्यूम-सील्ड स्नैक्स व शाकाहारी अचार अनुमत; घी/डेयरी/नॉन-वेज वर्जित।',
    },
  },
  uk_europe: {
    transit: {
      en: 'Express Air (3–6 Working Days)',
      te: 'ఎక్స్‌ప్రెస్ ఎయిర్ (3–6 పని దినాలు)',
      hi: 'एक्सप्रेस एयर (3–6 कार्य दिवस)',
    },
    rule: {
      en: 'Zero dairy, meat, or unlabeled spices; sender KYC + receiver phone/email required.',
      te: 'పాలు, మాంసం & లేబుల్ లేని పొడులు నిషేధం; KYC & ఫోన్/ఈమెయిల్ తప్పనిసరి.',
      hi: 'डेयरी, मांस व बिना लेबल मसाले वर्जित; KYC और फ़ोन/ईमेल आवश्यक।',
    },
  },
  middle_east: {
    transit: {
      en: 'Express Air (2–4 Working Days)',
      te: 'ఎక్స్‌ప్రెస్ ఎయిర్ (2–4 పని దినాలు)',
      hi: 'एक्सप्रेस एयर (2–4 कार्य दिवस)',
    },
    rule: {
      en: 'P.O. Box / local phone needed; strictly no poppy seeds, camphor, or restricted meds.',
      te: 'P.O. Box / లోకల్ ఫోన్ తప్పనిసరి; గసగసాలు & కర్పూరం పూర్తిగా నిషేధం.',
      hi: 'P.O. Box / स्थानीय फ़ोन आवश्यक; खसखस और कपूर सख्त वर्जित।',
    },
  },
  asia_pacific: {
    transit: {
      en: 'Express Air (3–6 Working Days)',
      te: 'ఎక్స్‌ప్రెస్ ఎయిర్ (3–6 పని దినాలు)',
      hi: 'एक्सप्रेस एयर (3–6 कार्य दिवस)',
    },
    rule: {
      en: 'Sealed commercial labels on food packs; doctor prescription for personal medicines.',
      te: 'ఆహార ప్యాకెట్లపై సీల్డ్ లేబుల్ తప్పనిసరి; మందులకు డాక్టర్ ప్రిస్క్రిప్షన్ అవసరం.',
      hi: 'खाद्य पैकेट पर सील्ड लेबल अनिवार्य; दवाइयों के लिए डॉक्टर का पर्चा आवश्यक।',
    },
  },
  oceania: {
    transit: {
      en: 'Express Air (4–6 Working Days)',
      te: 'ఎక్స్‌ప్రెస్ ఎయిర్ (4–6 పని దినాలు)',
      hi: 'एक्सप्रेस एयर (4–6 कार्य दिवस)',
    },
    rule: {
      en: 'Strict biosecurity: only labeled commercial snacks; zero seeds, dairy, or copra.',
      te: 'కఠిన బయోసెక్యూరిటీ: లేబుల్ ఉన్న స్నాక్స్ మాత్రమే; విత్తనాలు, కొబ్బరి నిషేధం.',
      hi: 'सख्त बायोसिक्योरिटी: केवल लेबल वाले स्नैक्स; बीज, डेयरी व खोपरा वर्जित।',
    },
  },
  africa: {
    transit: {
      en: 'Express Air (5–8 Working Days)',
      te: 'ఎక్స్‌ప్రెస్ ఎయిర్ (5–8 పని దినాలు)',
      hi: 'एक्सप्रेस एयर (5–8 कार्य दिवस)',
    },
    rule: {
      en: '5-ply export carton + receiver mobile number & landmark required for smooth customs.',
      te: '5-ప్లై ఎక్స్‌పోర్ట్ బాక్స్ + తీసుకునేవారి మొబైల్ నంబర్ & ల్యాండ్‌మార్క్ అవసరం.',
      hi: '5-प्लाई एक्सपोर्ट बॉक्स + प्राप्तकर्ता का मोबाइल नंबर और लैंडमार्क आवश्यक।',
    },
  },
  latin_america: {
    transit: {
      en: 'Express Air (6–9 Working Days)',
      te: 'ఎక్స్‌ప్రెస్ ఎయిర్ (6–9 పని దినాలు)',
      hi: 'एक्सप्रेस एयर (6–9 कार्य दिवस)',
    },
    rule: {
      en: 'Itemized proforma invoice + recipient tax/ID number required for customs clearance.',
      te: 'కస్టమ్స్ క్లియరెన్స్ కోసం వివరాల ఇన్‌వాయిస్ + తీసుకునేవారి ID నంబర్ అవసరం.',
      hi: 'कस्टम्स क्लियरेंस के लिए विस्तृत इनवॉइस व प्राप्तकर्ता का ID नंबर आवश्यक।',
    },
  },
};

export function findWorldCountry(code: string): WorldCountryEntry | null {
  if (!code) return null;
  return WORLD_COUNTRIES.find((c) => c.code === code) || null;
}

export function getWorldCountryGuidance(
  country: WorldCountryEntry,
  language: Language
): { transit: string; rule: string } {
  const guidance = REGION_GUIDANCE[country.region] || REGION_GUIDANCE.asia_pacific;
  return {
    transit: guidance.transit[language],
    rule: guidance.rule[language],
  };
}
