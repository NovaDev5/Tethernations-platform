export interface NationalCoin {
  code: string;        // Original currency code (CAD, RUB, etc.)
  tetherCode: string;  // Tether code (CANT, RUST, etc.)
  tetherName: string;  // Full tether name
  country: string;
  countryCode: string; // ISO 2-letter
  symbol: string;      // Currency symbol
  flag: string;        // Flag emoji for display
  region: string;
  sampleRate: number;  // Sample exchange rate to USD
}

export const nationalCoins: NationalCoin[] = [
  // North America
  { code: 'USD', tetherCode: 'USDT', tetherName: 'US Dollar Tether', country: 'United States', countryCode: 'US', symbol: '$', flag: '🇺🇸', region: 'North America', sampleRate: 1.00 },
  { code: 'CAD', tetherCode: 'CANT', tetherName: 'Canadian Tether', country: 'Canada', countryCode: 'CA', symbol: 'C$', flag: '🇨🇦', region: 'North America', sampleRate: 0.74 },
  { code: 'MXN', tetherCode: 'MXNT', tetherName: 'Mexican Tether', country: 'Mexico', countryCode: 'MX', symbol: 'Mex$', flag: '🇲🇽', region: 'North America', sampleRate: 0.058 },
  
  // Europe
  { code: 'EUR', tetherCode: 'EURT', tetherName: 'Euro Tether', country: 'European Union', countryCode: 'EU', symbol: '€', flag: '🇪🇺', region: 'Europe', sampleRate: 1.08 },
  { code: 'GBP', tetherCode: 'GBPT', tetherName: 'British Tether', country: 'United Kingdom', countryCode: 'GB', symbol: '£', flag: '🇬🇧', region: 'Europe', sampleRate: 1.27 },
  { code: 'CHF', tetherCode: 'CHFT', tetherName: 'Swiss Tether', country: 'Switzerland', countryCode: 'CH', symbol: 'Fr', flag: '🇨🇭', region: 'Europe', sampleRate: 1.13 },
  { code: 'SEK', tetherCode: 'SEKT', tetherName: 'Swedish Tether', country: 'Sweden', countryCode: 'SE', symbol: 'kr', flag: '🇸🇪', region: 'Europe', sampleRate: 0.096 },
  { code: 'NOK', tetherCode: 'NOKT', tetherName: 'Norwegian Tether', country: 'Norway', countryCode: 'NO', symbol: 'kr', flag: '🇳🇴', region: 'Europe', sampleRate: 0.094 },
  { code: 'DKK', tetherCode: 'DKKT', tetherName: 'Danish Tether', country: 'Denmark', countryCode: 'DK', symbol: 'kr', flag: '🇩🇰', region: 'Europe', sampleRate: 0.145 },
  { code: 'PLN', tetherCode: 'PLNT', tetherName: 'Polish Tether', country: 'Poland', countryCode: 'PL', symbol: 'zł', flag: '🇵🇱', region: 'Europe', sampleRate: 0.25 },
  { code: 'CZK', tetherCode: 'CZKT', tetherName: 'Czech Tether', country: 'Czech Republic', countryCode: 'CZ', symbol: 'Kč', flag: '🇨🇿', region: 'Europe', sampleRate: 0.044 },
  { code: 'HUF', tetherCode: 'HUFT', tetherName: 'Hungarian Tether', country: 'Hungary', countryCode: 'HU', symbol: 'Ft', flag: '🇭🇺', region: 'Europe', sampleRate: 0.0028 },
  { code: 'RON', tetherCode: 'RONT', tetherName: 'Romanian Tether', country: 'Romania', countryCode: 'RO', symbol: 'lei', flag: '🇷🇴', region: 'Europe', sampleRate: 0.22 },
  { code: 'BGN', tetherCode: 'BGNT', tetherName: 'Bulgarian Tether', country: 'Bulgaria', countryCode: 'BG', symbol: 'лв', flag: '🇧🇬', region: 'Europe', sampleRate: 0.55 },
  { code: 'HRK', tetherCode: 'HRKT', tetherName: 'Croatian Tether', country: 'Croatia', countryCode: 'HR', symbol: 'kn', flag: '🇭🇷', region: 'Europe', sampleRate: 0.14 },
  { code: 'ISK', tetherCode: 'ISKT', tetherName: 'Icelandic Tether', country: 'Iceland', countryCode: 'IS', symbol: 'kr', flag: '🇮🇸', region: 'Europe', sampleRate: 0.0073 },
  { code: 'RSD', tetherCode: 'RSDT', tetherName: 'Serbian Tether', country: 'Serbia', countryCode: 'RS', symbol: 'din', flag: '🇷🇸', region: 'Europe', sampleRate: 0.0093 },
  { code: 'UAH', tetherCode: 'UAHT', tetherName: 'Ukrainian Tether', country: 'Ukraine', countryCode: 'UA', symbol: '₴', flag: '🇺🇦', region: 'Europe', sampleRate: 0.027 },
  { code: 'GEL', tetherCode: 'GELT', tetherName: 'Georgian Tether', country: 'Georgia', countryCode: 'GE', symbol: '₾', flag: '🇬🇪', region: 'Europe', sampleRate: 0.37 },
  { code: 'MDL', tetherCode: 'MDLT', tetherName: 'Moldovan Tether', country: 'Moldova', countryCode: 'MD', symbol: 'L', flag: '🇲🇩', region: 'Europe', sampleRate: 0.056 },
  { code: 'ALL', tetherCode: 'ALLT', tetherName: 'Albanian Tether', country: 'Albania', countryCode: 'AL', symbol: 'L', flag: '🇦🇱', region: 'Europe', sampleRate: 0.010 },
  { code: 'MKD', tetherCode: 'MKDT', tetherName: 'Macedonian Tether', country: 'North Macedonia', countryCode: 'MK', symbol: 'ден', flag: '🇲🇰', region: 'Europe', sampleRate: 0.018 },
  { code: 'BAM', tetherCode: 'BAMT', tetherName: 'Bosnian Tether', country: 'Bosnia & Herzegovina', countryCode: 'BA', symbol: 'KM', flag: '🇧🇦', region: 'Europe', sampleRate: 0.55 },
  
  // Asia
  { code: 'RUB', tetherCode: 'RUST', tetherName: 'Russian Tether', country: 'Russia', countryCode: 'RU', symbol: '₽', flag: '🇷🇺', region: 'Asia', sampleRate: 0.011 },
  { code: 'JPY', tetherCode: 'JPYT', tetherName: 'Japanese Tether', country: 'Japan', countryCode: 'JP', symbol: '¥', flag: '🇯🇵', region: 'Asia', sampleRate: 0.0067 },
  { code: 'CNY', tetherCode: 'CNYT', tetherName: 'Chinese Tether', country: 'China', countryCode: 'CN', symbol: '¥', flag: '🇨🇳', region: 'Asia', sampleRate: 0.14 },
  { code: 'INR', tetherCode: 'INRT', tetherName: 'Indian Tether', country: 'India', countryCode: 'IN', symbol: '₹', flag: '🇮🇳', region: 'Asia', sampleRate: 0.012 },
  { code: 'KRW', tetherCode: 'KRWT', tetherName: 'Korean Tether', country: 'South Korea', countryCode: 'KR', symbol: '₩', flag: '🇰🇷', region: 'Asia', sampleRate: 0.00075 },
  { code: 'SGD', tetherCode: 'SGDT', tetherName: 'Singaporean Tether', country: 'Singapore', countryCode: 'SG', symbol: 'S$', flag: '🇸🇬', region: 'Asia', sampleRate: 0.75 },
  { code: 'HKD', tetherCode: 'HKDT', tetherName: 'Hong Kong Tether', country: 'Hong Kong', countryCode: 'HK', symbol: 'HK$', flag: '🇭🇰', region: 'Asia', sampleRate: 0.13 },
  { code: 'TWD', tetherCode: 'TWDT', tetherName: 'Taiwanese Tether', country: 'Taiwan', countryCode: 'TW', symbol: 'NT$', flag: '🇹🇼', region: 'Asia', sampleRate: 0.032 },
  { code: 'THB', tetherCode: 'THBT', tetherName: 'Thai Tether', country: 'Thailand', countryCode: 'TH', symbol: '฿', flag: '🇹🇭', region: 'Asia', sampleRate: 0.029 },
  { code: 'MYR', tetherCode: 'MYRT', tetherName: 'Malaysian Tether', country: 'Malaysia', countryCode: 'MY', symbol: 'RM', flag: '🇲🇾', region: 'Asia', sampleRate: 0.22 },
  { code: 'IDR', tetherCode: 'IDRT', tetherName: 'Indonesian Tether', country: 'Indonesia', countryCode: 'ID', symbol: 'Rp', flag: '🇮🇩', region: 'Asia', sampleRate: 0.000064 },
  { code: 'PHP', tetherCode: 'PHPT', tetherName: 'Philippine Tether', country: 'Philippines', countryCode: 'PH', symbol: '₱', flag: '🇵🇭', region: 'Asia', sampleRate: 0.018 },
  { code: 'VND', tetherCode: 'VNDT', tetherName: 'Vietnamese Tether', country: 'Vietnam', countryCode: 'VN', symbol: '₫', flag: '🇻🇳', region: 'Asia', sampleRate: 0.000041 },
  { code: 'PKR', tetherCode: 'PKRT', tetherName: 'Pakistani Tether', country: 'Pakistan', countryCode: 'PK', symbol: '₨', flag: '🇵🇰', region: 'Asia', sampleRate: 0.0036 },
  { code: 'BDT', tetherCode: 'BDTT', tetherName: 'Bangladeshi Tether', country: 'Bangladesh', countryCode: 'BD', symbol: '৳', flag: '🇧🇩', region: 'Asia', sampleRate: 0.0091 },
  { code: 'LKR', tetherCode: 'LKRT', tetherName: 'Sri Lankan Tether', country: 'Sri Lanka', countryCode: 'LK', symbol: 'Rs', flag: '🇱🇰', region: 'Asia', sampleRate: 0.0031 },
  { code: 'NPR', tetherCode: 'NPRT', tetherName: 'Nepalese Tether', country: 'Nepal', countryCode: 'NP', symbol: 'Rs', flag: '🇳🇵', region: 'Asia', sampleRate: 0.0075 },
  { code: 'MMK', tetherCode: 'MMKT', tetherName: 'Myanmar Tether', country: 'Myanmar', countryCode: 'MM', symbol: 'K', flag: '🇲🇲', region: 'Asia', sampleRate: 0.00048 },
  { code: 'KHR', tetherCode: 'KHRT', tetherName: 'Cambodian Tether', country: 'Cambodia', countryCode: 'KH', symbol: '៛', flag: '🇰🇭', region: 'Asia', sampleRate: 0.00025 },
  { code: 'LAK', tetherCode: 'LAKT', tetherName: 'Laotian Tether', country: 'Laos', countryCode: 'LA', symbol: '₭', flag: '🇱🇦', region: 'Asia', sampleRate: 0.000048 },
  { code: 'MNT', tetherCode: 'MNTT', tetherName: 'Mongolian Tether', country: 'Mongolia', countryCode: 'MN', symbol: '₮', flag: '🇲🇳', region: 'Asia', sampleRate: 0.00029 },
  { code: 'KZT', tetherCode: 'KZTT', tetherName: 'Kazakh Tether', country: 'Kazakhstan', countryCode: 'KZ', symbol: '₸', flag: '🇰🇿', region: 'Asia', sampleRate: 0.0022 },
  { code: 'UZS', tetherCode: 'UZST', tetherName: 'Uzbek Tether', country: 'Uzbekistan', countryCode: 'UZ', symbol: 'сўм', flag: '🇺🇿', region: 'Asia', sampleRate: 0.000080 },
  { code: 'KGS', tetherCode: 'KGST', tetherName: 'Kyrgyz Tether', country: 'Kyrgyzstan', countryCode: 'KG', symbol: 'сом', flag: '🇰🇬', region: 'Asia', sampleRate: 0.012 },
  { code: 'TJS', tetherCode: 'TJST', tetherName: 'Tajik Tether', country: 'Tajikistan', countryCode: 'TJ', symbol: 'SM', flag: '🇹🇯', region: 'Asia', sampleRate: 0.091 },
  { code: 'TMT', tetherCode: 'TMTT', tetherName: 'Turkmen Tether', country: 'Turkmenistan', countryCode: 'TM', symbol: 'T', flag: '🇹🇲', region: 'Asia', sampleRate: 0.29 },
  { code: 'AZN', tetherCode: 'AZNT', tetherName: 'Azerbaijani Tether', country: 'Azerbaijan', countryCode: 'AZ', symbol: '₼', flag: '🇦🇿', region: 'Asia', sampleRate: 0.59 },
  { code: 'AMD', tetherCode: 'AMDT', tetherName: 'Armenian Tether', country: 'Armenia', countryCode: 'AM', symbol: '֏', flag: '🇦🇲', region: 'Asia', sampleRate: 0.0026 },
  { code: 'AFN', tetherCode: 'AFNT', tetherName: 'Afghan Tether', country: 'Afghanistan', countryCode: 'AF', symbol: '؋', flag: '🇦🇫', region: 'Asia', sampleRate: 0.014 },
  { code: 'BND', tetherCode: 'BNDT', tetherName: 'Brunei Tether', country: 'Brunei', countryCode: 'BN', symbol: 'B$', flag: '🇧🇳', region: 'Asia', sampleRate: 0.75 },
  
  // Middle East
  { code: 'AED', tetherCode: 'AEDT', tetherName: 'Emirati Tether', country: 'UAE', countryCode: 'AE', symbol: 'د.إ', flag: '🇦🇪', region: 'Middle East', sampleRate: 0.27 },
  { code: 'SAR', tetherCode: 'SART', tetherName: 'Saudi Tether', country: 'Saudi Arabia', countryCode: 'SA', symbol: '﷼', flag: '🇸🇦', region: 'Middle East', sampleRate: 0.27 },
  { code: 'QAR', tetherCode: 'QART', tetherName: 'Qatari Tether', country: 'Qatar', countryCode: 'QA', symbol: 'ر.ق', flag: '🇶🇦', region: 'Middle East', sampleRate: 0.27 },
  { code: 'KWD', tetherCode: 'KWDT', tetherName: 'Kuwaiti Tether', country: 'Kuwait', countryCode: 'KW', symbol: 'د.ك', flag: '🇰🇼', region: 'Middle East', sampleRate: 3.26 },
  { code: 'BHD', tetherCode: 'BHDT', tetherName: 'Bahraini Tether', country: 'Bahrain', countryCode: 'BH', symbol: '.د.ب', flag: '🇧🇭', region: 'Middle East', sampleRate: 2.65 },
  { code: 'OMR', tetherCode: 'OMRT', tetherName: 'Omani Tether', country: 'Oman', countryCode: 'OM', symbol: 'ر.ع.', flag: '🇴🇲', region: 'Middle East', sampleRate: 2.60 },
  { code: 'JOD', tetherCode: 'JODT', tetherName: 'Jordanian Tether', country: 'Jordan', countryCode: 'JO', symbol: 'د.ا', flag: '🇯🇴', region: 'Middle East', sampleRate: 1.41 },
  { code: 'ILS', tetherCode: 'ILST', tetherName: 'Israeli Tether', country: 'Israel', countryCode: 'IL', symbol: '₪', flag: '🇮🇱', region: 'Middle East', sampleRate: 0.28 },
  { code: 'TRY', tetherCode: 'TRYT', tetherName: 'Turkish Tether', country: 'Turkey', countryCode: 'TR', symbol: '₺', flag: '🇹🇷', region: 'Middle East', sampleRate: 0.037 },
  { code: 'IQD', tetherCode: 'IQDT', tetherName: 'Iraqi Tether', country: 'Iraq', countryCode: 'IQ', symbol: 'ع.د', flag: '🇮🇶', region: 'Middle East', sampleRate: 0.00076 },
  { code: 'IRR', tetherCode: 'IRRT', tetherName: 'Iranian Tether', country: 'Iran', countryCode: 'IR', symbol: '﷼', flag: '🇮🇷', region: 'Middle East', sampleRate: 0.000024 },
  { code: 'LBP', tetherCode: 'LBPT', tetherName: 'Lebanese Tether', country: 'Lebanon', countryCode: 'LB', symbol: 'ل.ل', flag: '🇱🇧', region: 'Middle East', sampleRate: 0.000011 },
  { code: 'SYP', tetherCode: 'SYPT', tetherName: 'Syrian Tether', country: 'Syria', countryCode: 'SY', symbol: '£', flag: '🇸🇾', region: 'Middle East', sampleRate: 0.000077 },
  { code: 'YER', tetherCode: 'YERT', tetherName: 'Yemeni Tether', country: 'Yemen', countryCode: 'YE', symbol: '﷼', flag: '🇾🇪', region: 'Middle East', sampleRate: 0.0040 },
  
  // Africa
  { code: 'ZAR', tetherCode: 'ZART', tetherName: 'South African Tether', country: 'South Africa', countryCode: 'ZA', symbol: 'R', flag: '🇿🇦', region: 'Africa', sampleRate: 0.055 },
  { code: 'NGN', tetherCode: 'NGNT', tetherName: 'Nigerian Tether', country: 'Nigeria', countryCode: 'NG', symbol: '₦', flag: '🇳🇬', region: 'Africa', sampleRate: 0.00065 },
  { code: 'EGP', tetherCode: 'EGPT', tetherName: 'Egyptian Tether', country: 'Egypt', countryCode: 'EG', symbol: 'E£', flag: '🇪🇬', region: 'Africa', sampleRate: 0.032 },
  { code: 'KES', tetherCode: 'KEST', tetherName: 'Kenyan Tether', country: 'Kenya', countryCode: 'KE', symbol: 'KSh', flag: '🇰🇪', region: 'Africa', sampleRate: 0.0078 },
  { code: 'GHS', tetherCode: 'GHST', tetherName: 'Ghanaian Tether', country: 'Ghana', countryCode: 'GH', symbol: 'GH₵', flag: '🇬🇭', region: 'Africa', sampleRate: 0.082 },
  { code: 'TZS', tetherCode: 'TZST', tetherName: 'Tanzanian Tether', country: 'Tanzania', countryCode: 'TZ', symbol: 'TSh', flag: '🇹🇿', region: 'Africa', sampleRate: 0.00039 },
  { code: 'UGX', tetherCode: 'UGXT', tetherName: 'Ugandan Tether', country: 'Uganda', countryCode: 'UG', symbol: 'USh', flag: '🇺🇬', region: 'Africa', sampleRate: 0.00027 },
  { code: 'ETB', tetherCode: 'ETBT', tetherName: 'Ethiopian Tether', country: 'Ethiopia', countryCode: 'ET', symbol: 'Br', flag: '🇪🇹', region: 'Africa', sampleRate: 0.018 },
  { code: 'MAD', tetherCode: 'MADT', tetherName: 'Moroccan Tether', country: 'Morocco', countryCode: 'MA', symbol: 'د.م.', flag: '🇲🇦', region: 'Africa', sampleRate: 0.10 },
  { code: 'TND', tetherCode: 'TNDT', tetherName: 'Tunisian Tether', country: 'Tunisia', countryCode: 'TN', symbol: 'د.ت', flag: '🇹🇳', region: 'Africa', sampleRate: 0.32 },
  { code: 'DZD', tetherCode: 'DZDT', tetherName: 'Algerian Tether', country: 'Algeria', countryCode: 'DZ', symbol: 'د.ج', flag: '🇩🇿', region: 'Africa', sampleRate: 0.0074 },
  { code: 'XOF', tetherCode: 'XOFT', tetherName: 'West African Tether', country: 'West Africa (CFA)', countryCode: 'SN', symbol: 'CFA', flag: '🏳️', region: 'Africa', sampleRate: 0.0016 },
  { code: 'XAF', tetherCode: 'XAFT', tetherName: 'Central African Tether', country: 'Central Africa (CFA)', countryCode: 'CM', symbol: 'FCFA', flag: '🏳️', region: 'Africa', sampleRate: 0.0016 },
  { code: 'RWF', tetherCode: 'RWFT', tetherName: 'Rwandan Tether', country: 'Rwanda', countryCode: 'RW', symbol: 'FRw', flag: '🇷🇼', region: 'Africa', sampleRate: 0.00078 },
  { code: 'MZN', tetherCode: 'MZNT', tetherName: 'Mozambican Tether', country: 'Mozambique', countryCode: 'MZ', symbol: 'MT', flag: '🇲🇿', region: 'Africa', sampleRate: 0.016 },
  { code: 'AOA', tetherCode: 'AOAT', tetherName: 'Angolan Tether', country: 'Angola', countryCode: 'AO', symbol: 'Kz', flag: '🇦🇴', region: 'Africa', sampleRate: 0.0012 },
  { code: 'ZMW', tetherCode: 'ZMWT', tetherName: 'Zambian Tether', country: 'Zambia', countryCode: 'ZM', symbol: 'ZK', flag: '🇿🇲', region: 'Africa', sampleRate: 0.039 },
  { code: 'BWP', tetherCode: 'BWPT', tetherName: 'Botswana Tether', country: 'Botswana', countryCode: 'BW', symbol: 'P', flag: '🇧🇼', region: 'Africa', sampleRate: 0.074 },
  { code: 'MUR', tetherCode: 'MURT', tetherName: 'Mauritian Tether', country: 'Mauritius', countryCode: 'MU', symbol: '₨', flag: '🇲🇺', region: 'Africa', sampleRate: 0.022 },
  { code: 'SCR', tetherCode: 'SCRT', tetherName: 'Seychellois Tether', country: 'Seychelles', countryCode: 'SC', symbol: '₨', flag: '🇸🇨', region: 'Africa', sampleRate: 0.073 },
  { code: 'NAD', tetherCode: 'NADT', tetherName: 'Namibian Tether', country: 'Namibia', countryCode: 'NA', symbol: 'N$', flag: '🇳🇦', region: 'Africa', sampleRate: 0.055 },
  { code: 'SZL', tetherCode: 'SZLT', tetherName: 'Swazi Tether', country: 'Eswatini', countryCode: 'SZ', symbol: 'E', flag: '🇸🇿', region: 'Africa', sampleRate: 0.055 },
  { code: 'LSL', tetherCode: 'LSLT', tetherName: 'Lesotho Tether', country: 'Lesotho', countryCode: 'LS', symbol: 'M', flag: '🇱🇸', region: 'Africa', sampleRate: 0.055 },
  { code: 'MWK', tetherCode: 'MWKT', tetherName: 'Malawian Tether', country: 'Malawi', countryCode: 'MW', symbol: 'MK', flag: '🇲🇼', region: 'Africa', sampleRate: 0.00058 },
  { code: 'GMD', tetherCode: 'GMDT', tetherName: 'Gambian Tether', country: 'Gambia', countryCode: 'GM', symbol: 'D', flag: '🇬🇲', region: 'Africa', sampleRate: 0.015 },
  { code: 'SLL', tetherCode: 'SLLT', tetherName: 'Sierra Leonean Tether', country: 'Sierra Leone', countryCode: 'SL', symbol: 'Le', flag: '🇸🇱', region: 'Africa', sampleRate: 0.000050 },
  { code: 'LRD', tetherCode: 'LRDT', tetherName: 'Liberian Tether', country: 'Liberia', countryCode: 'LR', symbol: 'L$', flag: '🇱🇷', region: 'Africa', sampleRate: 0.0052 },
  { code: 'CVE', tetherCode: 'CVET', tetherName: 'Cape Verdean Tether', country: 'Cape Verde', countryCode: 'CV', symbol: '$', flag: '🇨🇻', region: 'Africa', sampleRate: 0.0098 },
  { code: 'STN', tetherCode: 'STNT', tetherName: 'São Tomé Tether', country: 'São Tomé & Príncipe', countryCode: 'ST', symbol: 'Db', flag: '🇸🇹', region: 'Africa', sampleRate: 0.043 },
  { code: 'GNF', tetherCode: 'GNFT', tetherName: 'Guinean Tether', country: 'Guinea', countryCode: 'GN', symbol: 'FG', flag: '🇬🇳', region: 'Africa', sampleRate: 0.00012 },
  { code: 'BIF', tetherCode: 'BIFT', tetherName: 'Burundian Tether', country: 'Burundi', countryCode: 'BI', symbol: 'FBu', flag: '🇧🇮', region: 'Africa', sampleRate: 0.00035 },
  { code: 'DJF', tetherCode: 'DJFT', tetherName: 'Djiboutian Tether', country: 'Djibouti', countryCode: 'DJ', symbol: 'Fdj', flag: '🇩🇯', region: 'Africa', sampleRate: 0.0056 },
  { code: 'ERN', tetherCode: 'ERNT', tetherName: 'Eritrean Tether', country: 'Eritrea', countryCode: 'ER', symbol: 'Nfk', flag: '🇪🇷', region: 'Africa', sampleRate: 0.067 },
  { code: 'SOS', tetherCode: 'SOST', tetherName: 'Somali Tether', country: 'Somalia', countryCode: 'SO', symbol: 'Sh', flag: '🇸🇴', region: 'Africa', sampleRate: 0.0018 },
  { code: 'SDG', tetherCode: 'SDGT', tetherName: 'Sudanese Tether', country: 'Sudan', countryCode: 'SD', symbol: 'ج.س.', flag: '🇸🇩', region: 'Africa', sampleRate: 0.0017 },
  { code: 'SSP', tetherCode: 'SSPT', tetherName: 'South Sudanese Tether', country: 'South Sudan', countryCode: 'SS', symbol: '£', flag: '🇸🇸', region: 'Africa', sampleRate: 0.00077 },
  { code: 'CDF', tetherCode: 'CDFT', tetherName: 'Congolese Tether', country: 'DR Congo', countryCode: 'CD', symbol: 'FC', flag: '🇨🇩', region: 'Africa', sampleRate: 0.00036 },
  { code: 'MGA', tetherCode: 'MGAT', tetherName: 'Malagasy Tether', country: 'Madagascar', countryCode: 'MG', symbol: 'Ar', flag: '🇲🇬', region: 'Africa', sampleRate: 0.00022 },
  { code: 'KMF', tetherCode: 'KMFT', tetherName: 'Comorian Tether', country: 'Comoros', countryCode: 'KM', symbol: 'CF', flag: '🇰🇲', region: 'Africa', sampleRate: 0.0022 },
  
  // South America
  { code: 'BRL', tetherCode: 'BRLT', tetherName: 'Brazilian Tether', country: 'Brazil', countryCode: 'BR', symbol: 'R$', flag: '🇧🇷', region: 'South America', sampleRate: 0.20 },
  { code: 'ARS', tetherCode: 'ARST', tetherName: 'Argentine Tether', country: 'Argentina', countryCode: 'AR', symbol: '$', flag: '🇦🇷', region: 'South America', sampleRate: 0.0012 },
  { code: 'CLP', tetherCode: 'CLPT', tetherName: 'Chilean Tether', country: 'Chile', countryCode: 'CL', symbol: '$', flag: '🇨🇱', region: 'South America', sampleRate: 0.0011 },
  { code: 'COP', tetherCode: 'COPT', tetherName: 'Colombian Tether', country: 'Colombia', countryCode: 'CO', symbol: '$', flag: '🇨🇴', region: 'South America', sampleRate: 0.00025 },
  { code: 'PEN', tetherCode: 'PENT', tetherName: 'Peruvian Tether', country: 'Peru', countryCode: 'PE', symbol: 'S/', flag: '🇵🇪', region: 'South America', sampleRate: 0.27 },
  { code: 'UYU', tetherCode: 'UYUT', tetherName: 'Uruguayan Tether', country: 'Uruguay', countryCode: 'UY', symbol: '$U', flag: '🇺🇾', region: 'South America', sampleRate: 0.025 },
  { code: 'PYG', tetherCode: 'PYGT', tetherName: 'Paraguayan Tether', country: 'Paraguay', countryCode: 'PY', symbol: '₲', flag: '🇵🇾', region: 'South America', sampleRate: 0.00013 },
  { code: 'BOB', tetherCode: 'BOBT', tetherName: 'Bolivian Tether', country: 'Bolivia', countryCode: 'BO', symbol: 'Bs', flag: '🇧🇴', region: 'South America', sampleRate: 0.14 },
  { code: 'VES', tetherCode: 'VEST', tetherName: 'Venezuelan Tether', country: 'Venezuela', countryCode: 'VE', symbol: 'Bs.S', flag: '🇻🇪', region: 'South America', sampleRate: 0.027 },
  { code: 'GYD', tetherCode: 'GYDT', tetherName: 'Guyanese Tether', country: 'Guyana', countryCode: 'GY', symbol: 'G$', flag: '🇬🇾', region: 'South America', sampleRate: 0.0048 },
  { code: 'SRD', tetherCode: 'SRDT', tetherName: 'Surinamese Tether', country: 'Suriname', countryCode: 'SR', symbol: '$', flag: '🇸🇷', region: 'South America', sampleRate: 0.028 },
  
  // Central America & Caribbean
  { code: 'GTQ', tetherCode: 'GTQT', tetherName: 'Guatemalan Tether', country: 'Guatemala', countryCode: 'GT', symbol: 'Q', flag: '🇬🇹', region: 'Central America', sampleRate: 0.13 },
  { code: 'HNL', tetherCode: 'HNLT', tetherName: 'Honduran Tether', country: 'Honduras', countryCode: 'HN', symbol: 'L', flag: '🇭🇳', region: 'Central America', sampleRate: 0.041 },
  { code: 'NIO', tetherCode: 'NIOT', tetherName: 'Nicaraguan Tether', country: 'Nicaragua', countryCode: 'NI', symbol: 'C$', flag: '🇳🇮', region: 'Central America', sampleRate: 0.027 },
  { code: 'CRC', tetherCode: 'CRCT', tetherName: 'Costa Rican Tether', country: 'Costa Rica', countryCode: 'CR', symbol: '₡', flag: '🇨🇷', region: 'Central America', sampleRate: 0.0019 },
  { code: 'PAB', tetherCode: 'PABT', tetherName: 'Panamanian Tether', country: 'Panama', countryCode: 'PA', symbol: 'B/.', flag: '🇵🇦', region: 'Central America', sampleRate: 1.00 },
  { code: 'BZD', tetherCode: 'BZDT', tetherName: 'Belizean Tether', country: 'Belize', countryCode: 'BZ', symbol: 'BZ$', flag: '🇧🇿', region: 'Central America', sampleRate: 0.50 },
  { code: 'DOP', tetherCode: 'DOPT', tetherName: 'Dominican Tether', country: 'Dominican Republic', countryCode: 'DO', symbol: 'RD$', flag: '🇩🇴', region: 'Central America', sampleRate: 0.017 },
  { code: 'CUP', tetherCode: 'CUPT', tetherName: 'Cuban Tether', country: 'Cuba', countryCode: 'CU', symbol: '$', flag: '🇨🇺', region: 'Central America', sampleRate: 0.042 },
  { code: 'JMD', tetherCode: 'JMDT', tetherName: 'Jamaican Tether', country: 'Jamaica', countryCode: 'JM', symbol: 'J$', flag: '🇯🇲', region: 'Central America', sampleRate: 0.0065 },
  { code: 'HTG', tetherCode: 'HTGT', tetherName: 'Haitian Tether', country: 'Haiti', countryCode: 'HT', symbol: 'G', flag: '🇭🇹', region: 'Central America', sampleRate: 0.0076 },
  { code: 'TTD', tetherCode: 'TTDT', tetherName: 'Trinidadian Tether', country: 'Trinidad & Tobago', countryCode: 'TT', symbol: 'TT$', flag: '🇹🇹', region: 'Central America', sampleRate: 0.15 },
  { code: 'BBD', tetherCode: 'BBDT', tetherName: 'Barbadian Tether', country: 'Barbados', countryCode: 'BB', symbol: 'Bds$', flag: '🇧🇧', region: 'Central America', sampleRate: 0.50 },
  { code: 'BSD', tetherCode: 'BSDT', tetherName: 'Bahamian Tether', country: 'Bahamas', countryCode: 'BS', symbol: 'B$', flag: '🇧🇸', region: 'Central America', sampleRate: 1.00 },
  { code: 'XCD', tetherCode: 'XCDT', tetherName: 'East Caribbean Tether', country: 'East Caribbean', countryCode: 'AG', symbol: 'EC$', flag: '🏳️', region: 'Central America', sampleRate: 0.37 },
  { code: 'AWG', tetherCode: 'AWGT', tetherName: 'Aruban Tether', country: 'Aruba', countryCode: 'AW', symbol: 'ƒ', flag: '🇦🇼', region: 'Central America', sampleRate: 0.56 },
  { code: 'ANG', tetherCode: 'ANGT', tetherName: 'Antillean Tether', country: 'Curaçao', countryCode: 'CW', symbol: 'ƒ', flag: '🇨🇼', region: 'Central America', sampleRate: 0.56 },
  { code: 'KYD', tetherCode: 'KYDT', tetherName: 'Cayman Tether', country: 'Cayman Islands', countryCode: 'KY', symbol: 'CI$', flag: '🇰🇾', region: 'Central America', sampleRate: 1.22 },
  { code: 'BMD', tetherCode: 'BMDT', tetherName: 'Bermudian Tether', country: 'Bermuda', countryCode: 'BM', symbol: 'BD$', flag: '🇧🇲', region: 'Central America', sampleRate: 1.00 },
  
  // Oceania
  { code: 'AUD', tetherCode: 'AUDT', tetherName: 'Australian Tether', country: 'Australia', countryCode: 'AU', symbol: 'A$', flag: '🇦🇺', region: 'Oceania', sampleRate: 0.65 },
  { code: 'NZD', tetherCode: 'NZDT', tetherName: 'New Zealand Tether', country: 'New Zealand', countryCode: 'NZ', symbol: 'NZ$', flag: '🇳🇿', region: 'Oceania', sampleRate: 0.61 },
  { code: 'FJD', tetherCode: 'FJDT', tetherName: 'Fijian Tether', country: 'Fiji', countryCode: 'FJ', symbol: 'FJ$', flag: '🇫🇯', region: 'Oceania', sampleRate: 0.45 },
  { code: 'PGK', tetherCode: 'PGKT', tetherName: 'Papua New Guinean Tether', country: 'Papua New Guinea', countryCode: 'PG', symbol: 'K', flag: '🇵🇬', region: 'Oceania', sampleRate: 0.27 },
  { code: 'WST', tetherCode: 'WSTT', tetherName: 'Samoan Tether', country: 'Samoa', countryCode: 'WS', symbol: 'WS$', flag: '🇼🇸', region: 'Oceania', sampleRate: 0.37 },
  { code: 'TOP', tetherCode: 'TOPT', tetherName: 'Tongan Tether', country: 'Tonga', countryCode: 'TO', symbol: 'T$', flag: '🇹🇴', region: 'Oceania', sampleRate: 0.43 },
  { code: 'VUV', tetherCode: 'VUVT', tetherName: 'Vanuatu Tether', country: 'Vanuatu', countryCode: 'VU', symbol: 'VT', flag: '🇻🇺', region: 'Oceania', sampleRate: 0.0084 },
  { code: 'SBD', tetherCode: 'SBDT', tetherName: 'Solomon Islands Tether', country: 'Solomon Islands', countryCode: 'SB', symbol: 'SI$', flag: '🇸🇧', region: 'Oceania', sampleRate: 0.12 },
  
  // Additional countries
  { code: 'XPF', tetherCode: 'XPFT', tetherName: 'Pacific Franc Tether', country: 'French Polynesia', countryCode: 'PF', symbol: '₣', flag: '🇵🇫', region: 'Oceania', sampleRate: 0.0091 },
  { code: 'MVR', tetherCode: 'MVRT', tetherName: 'Maldivian Tether', country: 'Maldives', countryCode: 'MV', symbol: 'Rf', flag: '🇲🇻', region: 'Asia', sampleRate: 0.065 },
  { code: 'BTN', tetherCode: 'BTNT', tetherName: 'Bhutanese Tether', country: 'Bhutan', countryCode: 'BT', symbol: 'Nu', flag: '🇧🇹', region: 'Asia', sampleRate: 0.012 },
  { code: 'KPW', tetherCode: 'KPWT', tetherName: 'North Korean Tether', country: 'North Korea', countryCode: 'KP', symbol: '₩', flag: '🇰🇵', region: 'Asia', sampleRate: 0.0011 },
  { code: 'MOP', tetherCode: 'MOPT', tetherName: 'Macanese Tether', country: 'Macau', countryCode: 'MO', symbol: 'MOP$', flag: '🇲🇴', region: 'Asia', sampleRate: 0.12 },
  { code: 'LYD', tetherCode: 'LYDT', tetherName: 'Libyan Tether', country: 'Libya', countryCode: 'LY', symbol: 'ل.د', flag: '🇱🇾', region: 'Africa', sampleRate: 0.21 },
  { code: 'MRU', tetherCode: 'MRUT', tetherName: 'Mauritanian Tether', country: 'Mauritania', countryCode: 'MR', symbol: 'UM', flag: '🇲🇷', region: 'Africa', sampleRate: 0.025 },
  { code: 'TGO', tetherCode: 'TGOT', tetherName: 'Togolese Tether', country: 'Togo', countryCode: 'TG', symbol: 'CFA', flag: '🇹🇬', region: 'Africa', sampleRate: 0.0016 },
];

export const regions = ['All', 'North America', 'Europe', 'Asia', 'Middle East', 'Africa', 'South America', 'Central America', 'Oceania'];

export const featuredCoins = nationalCoins.filter(c => 
  ['USNT', 'CANT', 'EURT', 'GBPT', 'JPYT', 'CNYT', 'INRT', 'BRLT', 'AUDT', 'RUST', 'ZART', 'NGNT', 'AEDT', 'SGDT', 'KRWT', 'CHFT'].includes(c.tetherCode)
);

export const getCoinByTetherCode = (code: string) => nationalCoins.find(c => c.tetherCode === code);
export const getCoinByCountryCode = (code: string) => nationalCoins.find(c => c.countryCode === code);
export const getCoinsByCurrencyCode = (code: string) => nationalCoins.find(c => c.code === code);
export const getRegionCoins = (region: string) => region === 'All' ? nationalCoins : nationalCoins.filter(c => c.region === region);
