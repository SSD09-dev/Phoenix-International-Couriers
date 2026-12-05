import type { Language } from '../types/courier';

export interface TranslationDictionary {
  nav: {
    home: string;
    about: string;
    parcelEstimate: string;
    weightCalculator: string;
    prohibited: string;
    contact: string;
    primaryCta: string;
    textSizeLabel: string;
  };
  hero: {
    headline: string;
    subheadline: string;
    callDirect: string;
  };
  checker: {
    title: string;
    subtitle: string;
    destinationLabel: string;
    destinationPlaceholder: string;
    popularDestinationsGroup: string;
    allCountriesGroup: string;
    pincodeLabel: string;
    pincodePlaceholderIntl: string;
    parcelTypeLabel: string;
    parcelTypePlaceholder: string;
    weightLabel: string;
    weightPlaceholder: string;
    customerNameLabel: string;
    customerNamePlaceholder: string;
    contactNumberLabel: string;
    contactNumberPlaceholder: string;
    validationRequired: string;
    validFormat: string;
    invalidFormat: string;
    enterPincodeHint: string;
    transitLabel: string;
    estimateLabel: string;
    estimateNote: string;
    packingSummaryLabel: string;
    whatsappCta: string;
    parcelTypes: {
      documents: string;
      snacks_pickles: string;
      garments: string;
      medicines: string;
      electronics_gifts: string;
    };
  };
  packing: {
    sectionTitle: string;
    sectionSubtitle: string;
    filterAll: string;
    filterUsaCanada: string;
    filterUkEurope: string;
    filterAustralia: string;
    filterUaeSg: string;
    allowedHeading: string;
    howToPackHeading: string;
    docsHeading: string;
    volumetricTitle: string;
    volumetricSubtitle: string;
    lengthLabel: string;
    widthLabel: string;
    heightLabel: string;
    volumetricResult: string;
    volumetricFormula: string;
    addressFormatLabel: string;
    dimensionsLabel: string;
    resetLabel: string;
    scrollPrev: string;
    scrollNext: string;
  };
  prohibited: {
    sectionTitle: string;
    sectionSubtitle: string;
    warningBanner: string;
    chartFrameTitle: string;
    chartFrameCaption: string;
    zoomBtn: string;
    closeModal: string;
    penaltyTitle: string;
    penaltyNote: string;
    customsNoteTitle: string;
    customsNotes: string[];
  };
  gallery: {
    sectionTitle: string;
    sectionSubtitle: string;
    bannersHeading: string;
    photosHeading: string;
  };
  aboutWhy: {
    aboutEyebrow: string;
    aboutTitle: string;
    aboutDescription: string;
    stats: Array<{ value: string; label: string }>;
    whyTitle: string;
    whySubtitle: string;
    steps: Array<{ title: string; line: string }>;
    photoCaptions: [string, string];
  };
  testimonials: {
    sectionTitle: string;
    sectionSubtitle: string;
  };
  contact: {
    sectionTitle: string;
    sectionSubtitle: string;
    addressLabel: string;
    phoneLabel: string;
    emailLabel: string;
    hoursLabel: string;
    whatsappBtn: string;
    callBtn: string;
    openMapBtn: string;
    mapTitle: string;
    ownerName: string;
    ownerRole: string;
  };
  footer: {
    rights: string;
    branchSummary: string;
    packingLink: string;
    galleryLink: string;
    terms: string;
    privacy: string;
    refund: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationDictionary> = {
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      parcelEstimate: 'Parcel Estimate',
      weightCalculator: 'Weight Calculator',
      prohibited: 'Prohibited Items',
      contact: 'Contact',
      primaryCta: 'Get Quote',
      textSizeLabel: 'Text Size',
    },
    hero: {
      headline: 'Delivering Fast, Delivering with Care.',
      subheadline:
        'From Narasaraopet to 220+ countries worldwide—safe, reliable express shipping for homemade delicacies, documents, medicines, and commercial parcels.',
      callDirect: 'Call 7799477288',
    },
    checker: {
      title: 'Parcel Estimate',
      subtitle:
        'Select your destination, parcel type, and weight to check delivery rules and get an instant shipping estimate.',
      destinationLabel: 'Destination Country',
      destinationPlaceholder: 'Select country',
      popularDestinationsGroup: 'Popular Destinations',
      allCountriesGroup: 'All Countries (A–Z)',
      pincodeLabel: 'ZIP / Postal Code',
      pincodePlaceholderIntl: 'e.g. postal code',
      parcelTypeLabel: 'Parcel Category',
      parcelTypePlaceholder: 'Select category',
      weightLabel: 'Weight (kg)',
      weightPlaceholder: 'e.g. 10',
      customerNameLabel: 'Customer Name (Optional)',
      customerNamePlaceholder: 'e.g. Ravi Kumar',
      contactNumberLabel: 'Customer Contact Number',
      contactNumberPlaceholder: 'e.g. 98480 12345',
      validationRequired:
        'Please complete Destination Country, Parcel Category, Weight, and Customer Contact Number to continue.',
      validFormat: 'Valid Format',
      invalidFormat: 'Check Format',
      enterPincodeHint: 'Enter destination code, e.g.',
      transitLabel: 'Est. Transit',
      estimateLabel: 'Estimated Quote',
      estimateNote:
        'Estimated price may change based on fuel surcharges and international transport conditions.',
      packingSummaryLabel: 'Rule',
      whatsappCta: 'Get Quote on WhatsApp',
      parcelTypes: {
        documents: 'Documents & Certificates',
        snacks_pickles: 'Homemade Snacks & Pickles',
        garments: 'Garments & Sarees',
        medicines: 'Prescription Medicines',
        electronics_gifts: 'Gifts & Household Items',
      },
    },
    packing: {
      sectionTitle: 'Country-Wise Packing Guide',
      sectionSubtitle: 'Allowed items, vacuum sealing steps, and volumetric weight calculation.',
      filterAll: 'All',
      filterUsaCanada: 'USA & Canada',
      filterUkEurope: 'UK & Europe',
      filterAustralia: 'Australia & NZ',
      filterUaeSg: 'UAE & Singapore',
      allowedHeading: 'Allowed',
      howToPackHeading: 'Packing Steps',
      docsHeading: 'Documents',
      volumetricTitle: 'Volumetric Weight Calculator',
      volumetricSubtitle: 'Chargeable weight is the higher of actual weight or (L × W × H cm) ÷ 5000.',
      lengthLabel: 'L (cm)',
      widthLabel: 'W (cm)',
      heightLabel: 'H (cm)',
      volumetricResult: 'Volumetric Weight',
      volumetricFormula: 'IATA Divisor ÷ 5000',
      addressFormatLabel: 'Address Format',
      dimensionsLabel: 'Box Dimensions (cm)',
      resetLabel: 'Reset',
      scrollPrev: 'Scroll left',
      scrollNext: 'Scroll right',
    },
    prohibited: {
      sectionTitle: 'Items Not Allowed in International Couriers',
      sectionSubtitle: 'Review restricted items before sealing to avoid customs seizure or fines.',
      warningBanner:
        'Sending prohibited items carries penalties up to ₹20,000–₹35,000. Full responsibility lies with the sender.',
      chartFrameTitle: 'Official Prohibited Items Chart',
      chartFrameCaption: 'Tap to inspect the complete Telugu & English chart.',
      zoomBtn: 'Zoom Chart',
      closeModal: 'Close',
      penaltyTitle: 'Estimated Penalty Schedule',
      penaltyNote:
        'Note: These are estimated penalty charges only. Actual fines may change according to international customs regulations and global situations.',
      customsNoteTitle: 'Customs Advisories',
      customsNotes: [
        'Customs-held parcels remain under inspection until officially cleared.',
        'Unbranded food packets without ingredient labels risk customs removal.',
        'Carrier is not liable for natural spoilage during transit delays.',
      ],
    },
    gallery: {
      sectionTitle: 'Branch Gallery & Official Banners',
      sectionSubtitle: 'Phoenix Flights, packing standards, and official franchise banners.',
      bannersHeading: 'Official Franchise Banners',
      photosHeading: 'Phoenix Flights & Packing Gallery',
    },
    aboutWhy: {
      aboutEyebrow: 'About',
      aboutTitle: 'Trusted by Families Across the Palnadu Region Since 2018',
      aboutDescription:
        'Operating from Narasaraopet since 2018, Phoenix International Couriers has safely delivered thousands of family parcels worldwide with transparent digital weighing, honest rates, and dedicated doorstep care.',
      stats: [
        { value: 'Since 2018', label: 'Serving Palnadu' },
        { value: '15,000+', label: 'Customers Served' },
        { value: 'Zero Leak', label: 'Export Vacuum Seal' },
      ],
      whyTitle: 'Why Choose Us — Best Packaging Standards',
      whySubtitle: 'Four-step export box packing built for homemade food, medicines, and fragile parcels.',
      steps: [
        {
          title: '1. Vacuum & Leak-Proof Food Sealing',
          line: 'Homemade pickles, sweets, and spice powders are double vacuum-sealed with absorbent food-grade liners.',
        },
        {
          title: '2. Bubble Cushioning & 5-Ply Box Packing',
          line: 'Bottles and containers are bubble-wrapped individually inside heavy-duty double-walled export cartons.',
        },
        {
          title: '3. Tight Strapping & Moisture Shield',
          line: 'Sealed cartons are poly-strapped and moisture-wrapped to survive long-haul flights and airport sorting.',
        },
        {
          title: '4. Open Weighing & Customs Check',
          line: 'Ingredient labels, prescriptions, and digital scale weights are checked in front of you before dispatch.',
        },
      ],
      photoCaptions: [
        'Double vacuum-sealed pouches & digital weighing',
        '5-ply strapped export carton ready for air dispatch',
      ],
    },
    testimonials: {
      sectionTitle: 'Trusted by Families Worldwide',
      sectionSubtitle: 'Verified doorstep international deliveries.',
    },
    contact: {
      sectionTitle: 'Branch Location & Contact',
      sectionSubtitle: 'Walk in for weighing, export cartons, and vacuum sealing.',
      addressLabel: 'Address',
      phoneLabel: 'Phone & WhatsApp',
      emailLabel: 'Email',
      hoursLabel: 'Hours',
      whatsappBtn: 'WhatsApp Us',
      callBtn: 'Call 7799477288',
      openMapBtn: 'Open Maps',
      mapTitle: 'Shop No. 99 · Phoenix International Couriers, KBR Complex, Narasaraopet',
      ownerName: 'P. Venkatarao',
      ownerRole: 'Franchise Owner',
    },
    footer: {
      rights: '© 2026 Phoenix International Couriers. All rights reserved.',
      branchSummary: 'Shop No. 99, 1st Floor, Kasu Brahmananda Reddy Complex, Station Road, Narasaraopet-522601, AP',
      packingLink: 'Packing',
      galleryLink: 'Gallery',
      terms: 'Terms & Conditions',
      privacy: 'Privacy Policy',
      refund: 'Refund & Claims Policy',
    },
  },
  te: {
    nav: {
      home: 'హోమ్',
      about: 'మా గురించి',
      parcelEstimate: 'పార్శిల్ అంచనా',
      weightCalculator: 'బరువు కాలిక్యులేటర్',
      prohibited: 'నిషేధిత వస్తువులు',
      contact: 'సంప్రదించండి',
      primaryCta: 'ధర తెలుసుకోండి',
      textSizeLabel: 'అక్షర పరిమాణం',
    },
    hero: {
      headline: 'వేగవంతమైన డెలివరీ, అపారమైన శ్రద్ధతో.',
      subheadline:
        'నరసరావుపేట నుండి ప్రపంచవ్యాప్తంగా 220+ దేశాలకు—ఇంటి వంటకాలు, డాక్యుమెంట్లు, మందులు మరియు వాణిజ్య పార్సిల్స్ సురక్షితంగా డెలివరీ చేస్తాము.',
      callDirect: 'కాల్: 7799477288',
    },
    checker: {
      title: 'పార్శిల్ అంచనా',
      subtitle:
        'డెలివరీ నియమాలను తనిఖీ చేయడానికి మరియు తక్షణ షిప్పింగ్ అంచనా పొందడానికి మీ గమ్యస్థానం, పార్శిల్ రకం మరియు బరువును ఎంచుకోండి.',
      destinationLabel: 'గమ్యస్థాన దేశం',
      destinationPlaceholder: 'దేశాన్ని ఎంచుకోండి',
      popularDestinationsGroup: 'ప్రముఖ గమ్యస్థానాలు',
      allCountriesGroup: 'అన్ని దేశాలు (A–Z)',
      pincodeLabel: 'ZIP / పోస్టల్ కోడ్',
      pincodePlaceholderIntl: 'ఉదా. పోస్టల్ కోడ్',
      parcelTypeLabel: 'పార్సిల్ రకం',
      parcelTypePlaceholder: 'రకాన్ని ఎంచుకోండి',
      weightLabel: 'బరువు (kg)',
      weightPlaceholder: 'ఉదా. 10',
      customerNameLabel: 'కస్టమర్ పేరు (ఐచ్ఛికం)',
      customerNamePlaceholder: 'ఉదా. రవి కుమార్',
      contactNumberLabel: 'కస్టమర్ ఫోన్ నంబర్',
      contactNumberPlaceholder: 'ఉదా. 98480 12345',
      validationRequired:
        'దయచేసి గమ్యస్థాన దేశం, పార్సిల్ రకం, బరువు మరియు కస్టమర్ ఫోన్ నంబర్ నమోదు చేయండి.',
      validFormat: 'సరైన ఫార్మాట్',
      invalidFormat: 'ఫార్మాట్ సరిచూడండి',
      enterPincodeHint: 'కోడ్ నమోదు చేయండి, ఉదా:',
      transitLabel: 'అంచనా సమయం',
      estimateLabel: 'అంచనా ధర',
      estimateNote:
        'ఇంధన సర్‌చార్జీలు మరియు అంతర్జాతీయ రవాణా పరిస్థితుల ఆధారంగా అంచనా ధర మారవచ్చు.',
      packingSummaryLabel: 'నిబంధన',
      whatsappCta: 'వాట్సాప్‌లో కొటేషన్ పొందండి',
      parcelTypes: {
        documents: 'డాక్యుమెంట్లు',
        snacks_pickles: 'ఇంటి స్వీట్స్ & పచ్చళ్ళు',
        garments: 'బట్టలు & చీరలు',
        medicines: 'మందులు (Medicines)',
        electronics_gifts: 'గిఫ్ట్స్ & ఇంటి సామాన్లు',
      },
    },
    packing: {
      sectionTitle: 'దేశాల వారీగా ప్యాకింగ్ గైడ్',
      sectionSubtitle: 'పంపగల వస్తువులు, వాక్యూమ్ సీలింగ్ మరియు వాల్యూమెట్రిక్ బరువు.',
      filterAll: 'అన్నీ',
      filterUsaCanada: 'USA & కెనడా',
      filterUkEurope: 'UK & యూరప్',
      filterAustralia: 'ఆస్ట్రేలియా',
      filterUaeSg: 'UAE & సింగపూర్',
      allowedHeading: 'అనుమతించబడినవి',
      howToPackHeading: 'ప్యాకింగ్',
      docsHeading: 'పత్రాలు',
      volumetricTitle: 'వాల్యూమెట్రిక్ బరువు కాలిక్యులేటర్',
      volumetricSubtitle: 'అసలు బరువు లేదా (L × W × H cm) ÷ 5000 లలో ఏది ఎక్కువైతే అది వర్తిస్తుంది.',
      lengthLabel: 'L (cm)',
      widthLabel: 'W (cm)',
      heightLabel: 'H (cm)',
      volumetricResult: 'వాల్యూమెట్రిక్ బరువు',
      volumetricFormula: 'IATA సూత్రం ÷ 5000',
      addressFormatLabel: 'చిరునామా ఫార్మాట్',
      dimensionsLabel: 'బాక్స్ కొలతలు (cm)',
      resetLabel: 'రీసెట్',
      scrollPrev: 'ఎడమవైపు స్క్రోల్ చేయండి',
      scrollNext: 'కుడివైపు స్క్రోల్ చేయండి',
    },
    prohibited: {
      sectionTitle: 'కొరియర్‌లో పంపకూడని నిషేధిత వస్తువులు',
      sectionSubtitle: 'కస్టమ్స్ జప్తు మరియు జరిమానాలు నివారించడానికి ప్యాక్ చేసే ముందు తనిఖీ చేయండి.',
      warningBanner:
        'నిషేధిత వస్తువులు పంపిన యెడల ₹20,000–₹35,000 వరకు జరిమానా పడును. పూర్తి బాధ్యత కస్టమర్‌దే.',
      chartFrameTitle: 'అధికారిక నిషేధిత వస్తువుల చార్ట్',
      chartFrameCaption: 'పూర్తి తెలుగు & ఇంగ్లీష్ జాబితాను పెద్దదిగా చూడటానికి క్లిక్ చేయండి.',
      zoomBtn: 'చార్ట్ చూడండి',
      closeModal: 'మూసివేయండి',
      penaltyTitle: 'అంచనా జరిమానా వివరాలు',
      penaltyNote:
        'గమనిక: ఇవి కేవలం అంచనా జరిమానాలు మాత్రమే. అంతర్జాతీయ కస్టమ్స్ పరిస్థితుల ప్రకారం ఈ ఛార్జీలు మారవచ్చు.',
      customsNoteTitle: 'దయచేసి గమనించగలరు',
      customsNotes: [
        'కస్టమ్స్‌లో చిక్కుకున్నవి రిలీజ్ అయ్యేవరకు వేచి ఉండాలి.',
        'బ్రాండెడ్ సీలింగ్ లేని ఆహారాలను కస్టమ్స్‌లో తీసివేసే అవకాశం ఉంది.',
        'ఆలస్యం వల్ల పాడైపోయిన వస్తువులకు కొరియర్ బాధ్యత వహించదు.',
      ],
    },
    gallery: {
      sectionTitle: 'గ్యాలరీ & అధికారిక బ్యానర్లు',
      sectionSubtitle: 'ఫీనిక్స్ ఫ్లైట్స్, ప్యాకింగ్ మరియు అధికారిక బ్రాంచ్ బ్యానర్లు.',
      bannersHeading: 'అధికారిక బ్రాంచ్ బ్యానర్లు',
      photosHeading: 'ఫీనిక్స్ ఫ్లైట్స్ & ప్యాకింగ్ గ్యాలరీ',
    },
    aboutWhy: {
      aboutEyebrow: 'మా గురించి',
      aboutTitle: '2018 నుండి పల్నాడు ప్రాంత కుటుంబాల నమ్మకం',
      aboutDescription:
        '2018 నుండి నరసరావుపేట కేంద్రంగా వేలాది కుటుంబాల ఇంటి పచ్చళ్ళు, స్వీట్లు, మందులు మరియు డాక్యుమెంట్లను పారదర్శక తూకం మరియు సురక్షిత ప్యాకింగ్‌తో ప్రపంచవ్యాప్తంగా డెలివరీ చేస్తున్నాము.',
      stats: [
        { value: '2018 నుండి', label: 'పల్నాడు సేవ' },
        { value: '15,000+', label: 'సంతృప్తి కస్టమర్లు' },
        { value: 'లీక్ ప్రూఫ్', label: 'వాక్యూమ్ సీలింగ్' },
      ],
      whyTitle: 'మమ్మల్నే ఎందుకు ఎంచుకోవాలి — ఉత్తమ ప్యాకింగ్',
      whySubtitle: 'విదేశీ ప్రయాణానికి అనువైన 4-దశల ఎక్స్‌పోర్ట్ బాక్స్ ప్యాకింగ్ విధానం.',
      steps: [
        {
          title: '1. వాక్యూమ్ & లీక్-ప్రూఫ్ ఫుడ్ సీలింగ్',
          line: 'ఇంటి పచ్చళ్ళు, స్వీట్లు మరియు కారం పొడులను నూనె లీక్ కాకుండా డబుల్ వాక్యూమ్ సీలింగ్ చేస్తాము.',
        },
        {
          title: '2. బబుల్ రాప్ & 5-ప్లై బాక్స్ ప్యాకింగ్',
          line: 'ప్రతి బాటిల్‌కు బబుల్ రాప్ వేసి బలమైన డబుల్-వాల్ 5-ప్లై ఎక్స్‌పోర్ట్ కార్టన్ బాక్స్‌లలో ప్యాక్ చేస్తాము.',
        },
        {
          title: '3. టైట్ స్ట్రాపింగ్ & తేమ రక్షణ',
          line: 'విమాన రవాణా మరియు ఎయిర్‌పోర్ట్ హ్యాండ్లింగ్ తట్టుకునేలా స్ట్రాపింగ్ మరియు వాటర్‌ప్రూఫ్ ర్యాపింగ్ చేస్తాము.',
        },
        {
          title: '4. ఖచ్చితమైన తూకం & కస్టమ్స్ తనిఖీ',
          line: 'మీ ముందే డిజిటల్ తూకం వేసి, ఫుడ్ లేబుల్స్ మరియు ప్రిస్క్రిప్షన్లు సరిచూసి పంపిస్తాము.',
        },
      ],
      photoCaptions: [
        'డబుల్ వాక్యూమ్ సీలింగ్ & డిజిటల్ తూకం',
        'ఎయిర్ కార్గో కోసం సిద్ధమైన 5-ప్లై ఎక్స్‌పోర్ట్ బాక్స్',
      ],
    },
    testimonials: {
      sectionTitle: 'కస్టమర్ రివ్యూలు',
      sectionSubtitle: 'ప్రపంచవ్యాప్తంగా సంతోషకరమైన డెలివరీలు.',
    },
    contact: {
      sectionTitle: 'బ్రాంచ్ చిరునామా & సంప్రదింపు',
      sectionSubtitle: 'తూకం, బాక్స్‌లు మరియు వాక్యూమ్ ప్యాకింగ్ కోసం విచ్చేయండి.',
      addressLabel: 'చిరునామా',
      phoneLabel: 'ఫోన్ & వాట్సాప్',
      emailLabel: 'ఈమెయిల్',
      hoursLabel: 'సమయం',
      whatsappBtn: 'వాట్సాప్',
      callBtn: 'కాల్: 7799477288',
      openMapBtn: 'మ్యాప్ చూడండి',
      mapTitle: 'షాప్ నం. 99 · ఫీనిక్స్ ఇంటర్నేషనల్ కొరియర్స్, KBR కాంప్లెక్స్, నరసరావుపేట',
      ownerName: 'P. Venkatarao',
      ownerRole: 'ఫ్రాంచైజ్ యజమాని (Franchise Owner)',
    },
    footer: {
      rights: '© 2026 ఫీనిక్స్ ఇంటర్నేషనల్ కొరియర్స్. అన్ని హక్కులు ప్రత్యేకించబడినవి.',
      branchSummary: 'షాప్ నం. 99, 1వ అంతస్తు, కాసు బ్రహ్మానందరెడ్డి కాంప్లెక్స్, స్టేషన్ రోడ్, నరసరావుపేట-522601, ఆంధ్రప్రదేశ్',
      packingLink: 'ప్యాకింగ్',
      galleryLink: 'గ్యాలరీ',
      terms: 'నిబంధనలు (Terms)',
      privacy: 'గోప్యతా విధానం (Privacy)',
      refund: 'రీఫండ్ విధానం (Refund)',
    },
  },
  hi: {
    nav: {
      home: 'होम',
      about: 'हमारे बारे में',
      parcelEstimate: 'पार्सल अनुमान',
      weightCalculator: 'वजन कैलकुलेटर',
      prohibited: 'प्रतिबंधित वस्तुएँ',
      contact: 'संपर्क',
      primaryCta: 'कोट प्राप्त करें',
      textSizeLabel: 'फ़ॉन्ट आकार',
    },
    hero: {
      headline: 'तेज़ डिलीवरी, पूरी देखभाल के साथ।',
      subheadline:
        'नरसारावपेट से दुनिया भर के 220+ देशों तक—घरेलू खाद्य सामग्री, दस्तावेज़, दवाइयाँ और व्यावसायिक पार्सल की सुरक्षित एक्सप्रेस शिपिंग।',
      callDirect: 'कॉल: 7799477288',
    },
    checker: {
      title: 'पार्सल अनुमान',
      subtitle:
        'डिलीवरी नियम जांचने और तुरंत शिपिंग अनुमान पाने के लिए अपना गंतव्य, पार्सल प्रकार और वजन चुनें।',
      destinationLabel: 'गंतव्य देश',
      destinationPlaceholder: 'देश चुनें',
      popularDestinationsGroup: 'प्रमुख गंतव्य देश',
      allCountriesGroup: 'सभी देश (A–Z)',
      pincodeLabel: 'ZIP / पोस्टल कोड',
      pincodePlaceholderIntl: 'उदा. पोस्टल कोड',
      parcelTypeLabel: 'पार्सल श्रेणी',
      parcelTypePlaceholder: 'श्रेणी चुनें',
      weightLabel: 'वजन (kg)',
      weightPlaceholder: 'उदा. 10',
      customerNameLabel: 'ग्राहक का नाम (वैकल्पिक)',
      customerNamePlaceholder: 'उदा. रवि कुमार',
      contactNumberLabel: 'ग्राहक संपर्क नंबर',
      contactNumberPlaceholder: 'उदा. 98480 12345',
      validationRequired:
        'कृपया गंतव्य देश, पार्सल श्रेणी, वजन और ग्राहक संपर्क नंबर भरें।',
      validFormat: 'सही प्रारूप',
      invalidFormat: 'प्रारूप जांचें',
      enterPincodeHint: 'कोड दर्ज करें, उदा:',
      transitLabel: 'समय',
      estimateLabel: 'अनुमानित शुल्क',
      estimateNote:
        'ईंधन अधिभार और अंतर्राष्ट्रीय परिवहन स्थितियों के आधार पर अनुमानित कीमत बदल सकती है।',
      packingSummaryLabel: 'नियम',
      whatsappCta: 'व्हाट्सएप पर कोटेशन प्राप्त करें',
      parcelTypes: {
        documents: 'दस्तावेज़',
        snacks_pickles: 'घर के स्नैक्स व अचार',
        garments: 'कपड़े व साड़ियाँ',
        medicines: 'दवाइयाँ',
        electronics_gifts: 'उपहार व घरेलू सामान',
      },
    },
    packing: {
      sectionTitle: 'देश-वार पैकिंग गाइड',
      sectionSubtitle: 'अनुमत वस्तुएँ, वैक्यूम सीलिंग और वॉल्यूमेट्रिक वजन गणना।',
      filterAll: 'सभी',
      filterUsaCanada: 'USA व कनाडा',
      filterUkEurope: 'UK व यूरोप',
      filterAustralia: 'ऑस्ट्रेलिया',
      filterUaeSg: 'UAE व सिंगापुर',
      allowedHeading: 'अनुमत',
      howToPackHeading: 'पैकिंग चरण',
      docsHeading: 'दस्तावेज़',
      volumetricTitle: 'वॉल्यूमेट्रिक वजन कैलकुलेटर',
      volumetricSubtitle: 'चार्जेबल वजन वास्तविक वजन या (L × W × H cm) ÷ 5000 में से अधिक होता है।',
      lengthLabel: 'L (cm)',
      widthLabel: 'W (cm)',
      heightLabel: 'H (cm)',
      volumetricResult: 'वॉल्यूमेट्रिक वजन',
      volumetricFormula: 'IATA सूत्र ÷ 5000',
      addressFormatLabel: 'पता प्रारूप',
      dimensionsLabel: 'बॉक्स का माप (cm)',
      resetLabel: 'रीसेट',
      scrollPrev: 'बाएँ स्क्रॉल करें',
      scrollNext: 'दाएँ स्क्रॉल करें',
    },
    prohibited: {
      sectionTitle: 'अंतर्राष्ट्रीय कूरियर में प्रतिबंधित वस्तुएँ',
      sectionSubtitle: 'कस्टम्स जब्ती और जुर्माने से बचने के लिए पैकिंग से पहले सूची जांचें।',
      warningBanner:
        'प्रतिबंधित वस्तुएँ भेजने पर ₹20,000–₹35,000 तक जुर्माना लग सकता है। पूरी जिम्मेदारी ग्राहक की होगी।',
      chartFrameTitle: 'आधिकारिक प्रतिबंधित वस्तु चार्ट',
      chartFrameCaption: 'पूरी सूची व जुर्माना तालिका देखने के लिए क्लिक करें।',
      zoomBtn: 'चार्ट देखें',
      closeModal: 'बंद करें',
      penaltyTitle: 'अनुमानित जुर्माना तालिका',
      penaltyNote:
        'नोट: ये केवल अनुमानित जुर्माना दरें हैं। अंतर्राष्ट्रीय कस्टम्स और वैश्विक परिस्थितियों के अनुसार शुल्क बदल सकते हैं।',
      customsNoteTitle: 'कस्टम्स सूचना',
      customsNotes: [
        'कस्टम्स में रुके पार्सल की रिलीज़ कस्टम्स अधिकारियों पर निर्भर होती है।',
        'बिना लेबल वाले खाद्य पैकेट कस्टम्स जांच में हटाए जा सकते हैं।',
        'देरी से खराब होने वाले खाद्य पदार्थों के लिए कूरियर जिम्मेदार नहीं होगा।',
      ],
    },
    gallery: {
      sectionTitle: 'शाखा गैलरी और आधिकारिक बैनर',
      sectionSubtitle: 'फीनिक्स फ्लाइट्स, पैकिंग सेवा और आधिकारिक बैनर।',
      bannersHeading: 'आधिकारिक फ्रेंचाइजी बैनर',
      photosHeading: 'फीनिक्स फ्लाइट्स व पैकिंग गैलरी',
    },
    aboutWhy: {
      aboutEyebrow: 'हमारे बारे में',
      aboutTitle: '2018 से पलनाडु क्षेत्र के परिवारों का भरोसा',
      aboutDescription:
        '2018 से नरसारावपेट से संचालित फीनिक्स इंटरनेशनल कूरियर्स ने हजारों परिवारों के पार्सल सटीक डिजिटल तौल, उचित दरों और सुरक्षित पैकिंग के साथ दुनिया भर में पहुंचाए हैं।',
      stats: [
        { value: '2018 से', label: 'पलनाडु सेवा' },
        { value: '15,000+', label: 'संतुष्ट ग्राहक' },
        { value: 'लीक-प्रूफ', label: 'वैक्यूम सीलिंग' },
      ],
      whyTitle: 'हमें क्यों चुनें — सर्वश्रेष्ठ बॉक्स पैकिंग',
      whySubtitle: 'घर के बने खाद्य पदार्थों, दवाइयों और नाज़ुक पार्सल के लिए 4-चरणीय एक्सपोर्ट पैकिंग।',
      steps: [
        {
          title: '1. वैक्यूम और लीक-प्रूफ फूड सीलिंग',
          line: 'घर के अचार, मिठाइयों और मसालों को तेल रिसाव से बचाने के लिए डबल वैक्यूम-सील किया जाता है।',
        },
        {
          title: '2. बबल रैप और 5-प्लाई बॉक्स पैकिंग',
          line: 'प्रत्येक डिब्बे को बबल रैप में लपेटकर मजबूत डबल-वॉल 5-प्लाई एक्सपोर्ट कार्टन में रखा जाता है।',
        },
        {
          title: '3. स्ट्रैपिंग और नमी से सुरक्षा',
          line: 'लंबी उड़ानों और एयरपोर्ट हैंडलिंग के लिए कार्टन को मशीन स्ट्रैपिंग व प्रोटेक्टिव रैप से सील किया जाता है।',
        },
        {
          title: '4. पारदर्शी तौल और कस्टम्स जांच',
          line: 'भेजने से पहले आपके सामने डिजिटल तौल, फूड लेबल और प्रिस्क्रिप्शन दस्तावेज़ों की जांच की जाती है।',
        },
      ],
      photoCaptions: [
        'डबल वैक्यूम-सील्ड पैकेट और डिजिटल तौल',
        'एयर डिस्पैच के लिए तैयार 5-प्लाई एक्सपोर्ट कार्टन',
      ],
    },
    testimonials: {
      sectionTitle: 'ग्राहक समीक्षाएं',
      sectionSubtitle: 'दुनिया भर में विश्वसनीय डोरस्टेप डिलीवरी।',
    },
    contact: {
      sectionTitle: 'शाखा पता और संपर्क',
      sectionSubtitle: 'वजन, बॉक्स और वैक्यूम सीलिंग के लिए शाखा में पधारें।',
      addressLabel: 'पता',
      phoneLabel: 'फ़ोन व व्हाट्सएप',
      emailLabel: 'ईमेल',
      hoursLabel: 'समय',
      whatsappBtn: 'व्हाट्सएप',
      callBtn: 'कॉल: 7799477288',
      openMapBtn: 'मैप्स खोलें',
      mapTitle: 'शॉप नं. 99 · फीनिक्स इंटरनेशनल कूरियर्स, KBR कॉम्प्लेक्स, नरसारावपेट',
      ownerName: 'P. Venkatarao',
      ownerRole: 'फ्रैंचाइज़ ओनर (Franchise Owner)',
    },
    footer: {
      rights: '© 2026 फीनिक्स इंटरनेशनल कूरियर्स। सर्वाधिकार सुरक्षित।',
      branchSummary: 'शॉप नं. 99, प्रथम तल, कासू ब्रह्मानंद रेड्डी कॉम्प्लेक्स, स्टेशन रोड, नरसारावपेट-522601, आंध्र प्रदेश',
      packingLink: 'पैकिंग',
      galleryLink: 'गैलरी',
      terms: 'नियम व शर्तें (Terms)',
      privacy: 'गोपनीयता नीति (Privacy)',
      refund: 'रिफंड व क्लेम नीति (Refund)',
    },
  },
};
