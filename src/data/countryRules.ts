import type { DestinationRule, PenaltyRow, ProhibitedCategory } from '../types/courier';

export const DESTINATION_RULES: DestinationRule[] = [
  {
    id: 'usa',
    name: {
      en: 'United States (USA)',
      te: 'అమెరికా (USA)',
      hi: 'संयुक्त राज्य अमेरिका (USA)',
    },
    kind: 'international',
    regionGroup: 'usa_canada',
    countryCode: 'US',
    zone: 'Express Air (4–6 Days)',
    transitAir: {
      en: '4–6 Working Days',
      te: '4–6 పని దినాలు',
      hi: '4–6 कार्य दिवस',
    },
    transitSea: {
      en: '35–45 Days (Heavy Cargo)',
      te: '35–45 రోజులు (భారీ కార్గో)',
      hi: '35–45 दिन (भारी कार्गो)',
    },
    postalFormat: '5-digit ZIP Code (e.g., 75001)',
    postalExample: '75001',
    postalRegex: '^[0-9]{5}(-[0-9]{4})?$',
    ratePerKgMinInr: 850,
    ratePerKgMaxInr: 1050,
    docFlatRateInr: 2200,
    allowedHighlights: {
      en: [
        'Homemade dry sweets, karappusa, chekkalu & millet snacks (vacuum-sealed)',
        'Vegetarian homemade pickles (double vacuum-sealed, leak-proof jars)',
        'Cotton/silk garments, festival sarees & puja brassware (no camphor)',
        'Personal prescription medicines (max 90-day supply with doctor Rx)',
        'University transcripts, property & legal documents',
      ],
      te: [
        'ఇంటిలో తయారుచేసిన స్వీట్లు, కారప్పూస, చెక్కలు, పిండివంటలు (వాక్యూమ్ సీలింగ్)',
        'శాకాహార పచ్చళ్ళు (డబుల్ వాక్యూమ్ సీలింగ్, లీక్ ప్రూఫ్ ప్యాకింగ్)',
        'బట్టలు, పట్టు చీరలు, ఇత్తడి పూజా సామాన్లు (కర్పూరం లేకుండా)',
        'డాక్టర్ ప్రిస్క్రిప్షన్‌తో వ్యక్తిగత మందులు (గరిష్టంగా 90 రోజుల సరఫరా)',
        'యూనివర్సిటీ సర్టిఫికెట్లు, లీగల్ డాక్యుమెంట్లు',
      ],
      hi: [
        'घर की बनी मिठाइयाँ, नमकीन और स्नैक्स (वैक्यूम-सील पैकिंग)',
        'शाकाहारी अचार (डबल वैक्यूम-सील, लीक-प्रूफ जार)',
        'कपड़े, सिल्क साड़ियाँ और पूजा पीतल सामग्री (कपूर रहित)',
        'डॉक्टर के पर्चे के साथ व्यक्तिगत दवाइयाँ (अधिकतम 90 दिन की आपूर्ति)',
        'विश्वविद्यालय दस्तावेज़ और कानूनी कागज़ात',
      ],
    },
    packingSteps: {
      en: [
        'Vacuum-seal every snack and pickle pack individually before placing in food-grade pouches.',
        'Wrap pickle packets in absorbent wrap + zip-lock + heavy polythene to prevent oil seepage.',
        'Pack in a 5-ply export corrugated box; separate dry garments from food boxes with bubble cushioning.',
        'Attach itemized packing list with clear net weights (e.g., Mango Pickle 1kg, Laddu 1kg).',
      ],
      te: [
        'ప్రతి స్వీట్ మరియు పచ్చడి ప్యాకెట్‌ను విడిగా వాక్యూమ్ సీల్ చేసి ఫుడ్-గ్రేడ్ పౌచ్‌లలో ఉంచాలి.',
        'నూనె కారకుండా పచ్చడి ప్యాకెట్లను అబ్జార్బెంట్ షీట్, జిప్-లాక్ మరియు మందపాటి పాలిథిన్‌తో చుట్టాలి.',
        '5-ప్లై ఎక్స్‌పోర్ట్ కార్డ్‌బోర్డ్ బాక్స్‌లో బట్టలు మరియు ఆహార పదార్థాలను వేరుగా బబుల్ ర్యాప్‌తో ప్యాక్ చేయాలి.',
        'ప్రతి వస్తువు బరువుతో కూడిన స్పష్టమైన ప్యాకింగ్ జాబితా జతచేయాలి.',
      ],
      hi: [
        'हर स्नैक्स और अचार पैक को अलग-अलग वैक्यूम-सील करके फूड-ग्रेड पाउच में रखें।',
        'तेल रिसाव रोकने के लिए अचार पैकेट को ज़िप-लॉक और मोटी पॉलीथीन में लपेटें।',
        '5-प्लाई एक्सपोर्ट बॉक्स में कपड़े और खाद्य सामग्री को बबल रैप से अलग पैक करें।',
        'शुद्ध वजन के साथ वस्तुओं की स्पष्ट पैकिंग सूची संलग्न करें।',
      ],
    },
    requiredDocs: {
      en: [
        'Sender Aadhaar / PAN / Passport KYC copy (mandatory Indian customs export rule)',
        'Receiver complete US street address, 5-digit ZIP, and active US mobile number',
        'FDA Prior Notice (handled by Phoenix branch for food parcels)',
        'Doctor Prescription + Pharmacy GST bill (mandatory if sending medicines)',
      ],
      te: [
        'పంపేవారి ఆధార్ / పాన్ / పాస్‌పోర్ట్ KYC కాపీ (తప్పనిసరి)',
        'తీసుకునేవారి పూర్తి US చిరునామా, 5-అంకెల ZIP కోడ్ మరియు మొబైల్ నంబర్',
        'ఆహార పదార్థాలకు FDA Prior Notice (మా బ్రాంచ్ ద్వారా చేయబడుతుంది)',
        'మందులకు డాక్టర్ ప్రిస్క్రిప్షన్ + ఫార్మసీ GST బిల్లు',
      ],
      hi: [
        'भेजने वाले का आधार / पैन / पासपोर्ट KYC (निर्यात हेतु अनिवार्य)',
        'प्राप्तकर्ता का पूरा US पता, 5-अंकीय ZIP और मोबाइल नंबर',
        'खाद्य पार्सल के लिए FDA Prior Notice (फ़ीनिक्स ब्रांच द्वारा तैयार)',
        'दवाइयों के लिए डॉक्टर का पर्चा + फार्मेसी GST बिल',
      ],
    },
    cautionNote: {
      en: 'Avoid homemade ghee, non-veg pickles, seeds, or unmarked herbal powders to prevent US CBP holds.',
      te: 'US కస్టమ్స్ ఆంక్షల వల్ల నెయ్యి, నాన్-వెజ్ పచ్చళ్ళు, విత్తనాలు, లేబుల్ లేని పొడులు పంపకూడదు.',
      hi: 'US कस्टम्स रोक से बचने के लिए घी, नॉन-वेज अचार, बीज या बिना लेबल पाउडर न भेजें।',
    },
  },
  {
    id: 'canada',
    name: {
      en: 'Canada',
      te: 'కెనడా (Canada)',
      hi: 'कनाडा (Canada)',
    },
    kind: 'international',
    regionGroup: 'usa_canada',
    countryCode: 'CA',
    zone: 'Express Air (5–7 Days)',
    transitAir: {
      en: '5–7 Working Days',
      te: '5–7 పని దినాలు',
      hi: '5–7 कार्य दिवस',
    },
    postalFormat: '6-character Postal Code (e.g., M5V 2T6)',
    postalExample: 'M5V 2T6',
    postalRegex: '^[A-Z][0-9][A-Z] ?[0-9][A-Z][0-9]$',
    ratePerKgMinInr: 900,
    ratePerKgMaxInr: 1120,
    docFlatRateInr: 2400,
    allowedHighlights: {
      en: [
        'Dry sweets, savory snacks, papads & masala spice powders (branded/sealed)',
        'Vegetarian pickles (strictly NO dairy/ghee or non-veg items)',
        'Winter wear, traditional sarees, student books & household utensils',
        'Documents & university admission records',
      ],
      te: [
        'డ్రై స్వీట్లు, కారం స్నాక్స్, అప్పడాలు, బ్రాండెడ్ మసాలా పొడులు',
        'శాకాహార పచ్చళ్ళు (నెయ్యి, పాల ఉత్పత్తులు, నాన్-వెజ్ పూర్తిగా నిషేధం)',
        'శీతాకాలపు దుస్తులు, చీరలు, పుస్తకాలు, వంట సామాన్లు',
        'డాక్యుమెంట్లు మరియు విద్యాపరమైన పత్రాలు',
      ],
      hi: [
        'सूखी मिठाइयाँ, नमकीन, पापड़ और ब्रांडेड सील्ड मसाले',
        'शाकाहारी अचार (डेयरी, घी और नॉन-वेज सख्त वर्जित)',
        'सर्दियों के कपड़े, साड़ियाँ, किताबें और घरेलू बर्तन',
        'दस्तावेज़ और शैक्षणिक प्रमाण पत्र',
      ],
    },
    packingSteps: {
      en: [
        'Declare every food packet truthfully on the invoice; unlabeled food triggers CBSA inspection.',
        'Use factory-sealed branded packs wherever possible; vacuum-seal homemade dry snacks cleanly.',
        'Compress bulky winter jackets & quilts using vacuum compression bags to reduce volumetric weight.',
      ],
      te: [
        'ప్రతి ఆహార ప్యాకెట్ పేరు మరియు బరువును ఇన్‌వాయిస్‌లో ఖచ్చితంగా పేర్కొనాలి.',
        'వీలైనంతవరకు బ్రాండెడ్ సీల్డ్ ప్యాకెట్లు మరియు వాక్యూమ్ సీల్ చేసిన స్నాక్స్ వాడండి.',
        'బరువైన స్వెటర్లు, దుప్పట్లకు వాక్యూమ్ కంప్రెషన్ బ్యాగ్స్ వాడి వాల్యూమెట్రిక్ ఛార్జీలు తగ్గించుకోండి.',
      ],
      hi: [
        'इनवॉइस पर हर खाद्य पैकेट का सही नाम और वजन घोषित करें।',
        'ब्रांडेड सील्ड पैकेट या साफ़ वैक्यूम-सील किए स्नैक्स का उपयोग करें।',
        'भारी सर्दियों के कपड़ों के लिए वैक्यूम कम्प्रेशन बैग का उपयोग करें।',
      ],
    },
    requiredDocs: {
      en: [
        'Sender Aadhaar/Passport KYC + Receiver 6-char Canadian Postal Code',
        'Detailed item declaration (Zero dairy/ghee/meat compliance check)',
      ],
      te: [
        'పంపేవారి ఆధార్/పాస్‌పోర్ట్ KYC + తీసుకునేవారి కెనడా పోస్టల్ కోడ్',
        'వస్తువుల పూర్తి డిక్లరేషన్ (నెయ్యి/మాంసాహారం లేనట్లు నిర్ధారణ)',
      ],
      hi: [
        'भेजने वाले का आधार/पासपोर्ट KYC + प्राप्तकर्ता का 6-अक्षर कनाडाई पोस्टल कोड',
        'वस्तुओं की विस्तृत घोषणा (डेयरी/घी/मांस रहित)',
      ],
    },
    cautionNote: {
      en: 'Canada strictly penalizes ghee/dairy and non-veg pickles (₹1,000–₹1,500+ penalty & customs seizure).',
      te: 'కెనడాకు నెయ్యి మరియు నాన్-వెజ్ పచ్చళ్ళు పంపితే కస్టమ్స్ జప్తు మరియు జరిమానా పడుతుంది.',
      hi: 'कनाडा में घी और नॉन-वेज अचार भेजने पर कस्टम्स जब्ती और जुर्माना लगता है।',
    },
  },
  {
    id: 'uk',
    name: {
      en: 'United Kingdom (UK)',
      te: 'యునైటెడ్ కింగ్‌డమ్ (UK)',
      hi: 'यूनाइटेड किंगडम (UK)',
    },
    kind: 'international',
    regionGroup: 'uk_europe',
    countryCode: 'GB',
    zone: 'Express Air (3–5 Days)',
    transitAir: {
      en: '3–5 Working Days',
      te: '3–5 పని దినాలు',
      hi: '3–5 कार्य दिवस',
    },
    postalFormat: 'Alphanumeric Postcode (e.g., SW1A 1AA)',
    postalExample: 'SW1A 1AA',
    postalRegex: '^[A-Z]{1,2}[0-9][A-Z0-9]? ?[0-9][A-Z]{2}$',
    ratePerKgMinInr: 780,
    ratePerKgMaxInr: 960,
    docFlatRateInr: 1950,
    allowedHighlights: {
      en: [
        'Indian homemade dry snacks, mixture, murukku & vegetarian pickles',
        'Clothing, student essentials, kitchenware & books',
        'Legal & university admission documents (3-day priority)',
        'Personal medicines with NHS-compliant doctor prescription',
      ],
      te: [
        'ఇంటి స్నాక్స్, మిక్చర్, జంతికలు మరియు శాకాహార పచ్చళ్ళు',
        'దుస్తులు, స్టూడెంట్ అవసరాలు, కిచెన్ సామాన్లు, పుస్తకాలు',
        'లీగల్ మరియు యూనివర్సిటీ డాక్యుమెంట్లు (3 రోజుల్లో డెలివరీ)',
        'డాక్టర్ ప్రిస్క్రిప్షన్‌తో వ్యక్తిగత మందులు',
      ],
      hi: [
        'घर के स्नैक्स, मिक्चर, मुरुक्कू और शाकाहारी अचार',
        'कपड़े, छात्र आवश्यकताएँ, रसोई के बर्तन और किताबें',
        'कानूनी और विश्वविद्यालय दस्तावेज़ (3-दिन प्राथमिकता)',
        'डॉक्टर के पर्चे के साथ व्यक्तिगत दवाइयाँ',
      ],
    },
    packingSteps: {
      en: [
        'Ensure zero dairy, paneer, meat, or egg-based items in food shipments.',
        'Double-tape box edges and reinforce corners with strapping for Heathrow hub sorting.',
        'Include accurate declared value for UK VAT/customs clearance.',
      ],
      te: [
        'పాల ఉత్పత్తులు, పనీర్, మాంసం లేదా గుడ్డు కలిగిన ఆహారాలు పంపకూడదు.',
        'లండన్ హబ్ హ్యాండ్లింగ్ కోసం బాక్స్ అంచులకు డబుల్ టేప్ మరియు స్ట్రాపింగ్ వేయాలి.',
        'UK కస్టమ్స్ క్లియరెన్స్ కోసం ఖచ్చితమైన విలువను నమోదు చేయాలి.',
      ],
      hi: [
        'डेयरी, पनीर, मांस या अंडे से बनी वस्तुएँ न भेजें।',
        'UK हब हैंडलिंग के लिए बॉक्स के किनारों पर डबल टेप और स्ट्रैपिंग लगाएं।',
        'कस्टम्स क्लियरेंस के लिए सही घोषित मूल्य दर्ज करें।',
      ],
    },
    requiredDocs: {
      en: [
        'Sender KYC (Aadhaar/PAN) + Receiver full UK Postcode & contact number',
        'Commercial/Gift Proforma Invoice (prepared by Phoenix Narasaraopet desk)',
      ],
      te: [
        'పంపేవారి KYC + తీసుకునేవారి UK పోస్ట్‌కోడ్ మరియు ఫోన్ నంబర్',
        'గిఫ్ట్/పర్సనల్ ఇన్‌వాయిస్ (మా ఆఫీస్‌లో తయారు చేయబడుతుంది)',
      ],
      hi: [
        'भेजने वाले का KYC + प्राप्तकर्ता का पूरा UK पोस्टकोड और फ़ोन नंबर',
        'व्यक्तिगत/गिफ्ट इनवॉइस (हमारी शाखा द्वारा तैयार)',
      ],
    },
    cautionNote: {
      en: 'UK Border Force prohibits dairy, ghee, and meat/fish pickles in personal food parcels.',
      te: 'UK బోర్డర్ ఫోర్స్ నిబంధనల ప్రకారం నెయ్యి, పాలు, మాంసం/చేప పచ్చళ్ళు అనుమతించబడవు.',
      hi: 'UK बॉर्डर नियम के तहत घी, डेयरी और मांस/मछली के अचार की अनुमति नहीं है।',
    },
  },
  {
    id: 'australia',
    name: {
      en: 'Australia & New Zealand',
      te: 'ఆస్ట్రేలియా & న్యూజిలాండ్',
      hi: 'ऑस्ट्रेलिया और न्यूज़ीलैंड',
    },
    kind: 'international',
    regionGroup: 'australia_nz',
    countryCode: 'AU',
    zone: 'Express Air (4–6 Days)',
    transitAir: {
      en: '4–6 Working Days',
      te: '4–6 పని దినాలు',
      hi: '4–6 कार्य दिवस',
    },
    postalFormat: '4-digit Postcode (e.g., 2000)',
    postalExample: '2000',
    postalRegex: '^[0-9]{4}$',
    ratePerKgMinInr: 920,
    ratePerKgMaxInr: 1150,
    docFlatRateInr: 2300,
    allowedHighlights: {
      en: [
        'Commercially packaged dry snacks with printed ingredient labels',
        'Apparel, ethnic wear, steel utensils & home decor (no raw wood/seeds)',
        'Documents & personal prescription medicines (TGA limit: 3 months)',
      ],
      te: [
        'ఇంగ్రీడియంట్స్ లేబుల్ ఉన్న కమర్షియల్ ప్యాక్డ్ డ్రై స్నాక్స్',
        'బట్టలు, స్టీల్ సామాన్లు (చెక్క వస్తువులు, విత్తనాలు నిషేధం)',
        'డాక్యుమెంట్లు మరియు 3 నెలల లోపు వ్యక్తిగత మందులు',
      ],
      hi: [
        'प्रिंटेड सामग्री लेबल वाले कमर्शियल सूखे स्नैक्स',
        'कपड़े, स्टील के बर्तन और सजावटी सामान (कच्ची लकड़ी/बीज वर्जित)',
        'दस्तावेज़ और 3 महीने तक की व्यक्तिगत दवाइयाँ',
      ],
    },
    packingSteps: {
      en: [
        'Australia Biosecurity requires clear ingredient lists on ALL food items—never send unlabeled loose powders.',
        'Strictly exclude raw spices with whole seeds (mustard, coriander seeds), copra, and wooden/bamboo handicrafts.',
        'Clean footwear/utensils thoroughly with zero soil or organic residue.',
      ],
      te: [
        'ఆస్ట్రేలియా బయోసెక్యూరిటీ కోసం ప్రతి ఆహార ప్యాకెట్‌పై స్పష్టమైన ఇంగ్రీడియంట్స్ లేబుల్ తప్పనిసరి.',
        'ఆవాలు, ధనియాలు వంటి గింజలు, కొబ్బరి, చెక్క/వెదురు వస్తువులు పంపకూడదు.',
        'లేబుల్ లేని పొడులు, మసాలాలు పూర్తిగా నివారించాలి.',
      ],
      hi: [
        'ऑस्ट्रेलिया बायोसिक्योरिटी के लिए सभी खाद्य पैकेट पर स्पष्ट सामग्री लेबल अनिवार्य है।',
        'साबुत बीज वाले मसाले, खोपरा और लकड़ी/बांस के सामान सख्त वर्जित हैं।',
        'बिना लेबल वाले घरेलू पाउडर भेजने से बचें।',
      ],
    },
    requiredDocs: {
      en: [
        'Sender Aadhaar/Passport KYC + Receiver 4-digit AU/NZ Postcode',
        'Itemized Food & Ingredient Declaration (strict biosecurity compliance)',
      ],
      te: [
        'పంపేవారి KYC + 4-అంకెల ఆస్ట్రేలియా/న్యూజిలాండ్ పోస్ట్‌కోడ్',
        'పూర్తి ఆహార మరియు ఇంగ్రీడియంట్స్ డిక్లరేషన్',
      ],
      hi: [
        'भेजने वाले का KYC + प्राप्तकर्ता का 4-अंकीय AU/NZ पोस्टकोड',
        'विस्तृत खाद्य और सामग्री घोषणा पत्र',
      ],
    },
    cautionNote: {
      en: 'Australia has the strictest biosecurity worldwide: ZERO seeds, copra, leaves, dairy, or unlabeled home foods.',
      te: 'ఆస్ట్రేలియాలో కఠిన బయోసెక్యూరిటీ ఉంది: విత్తనాలు, ఎండుకొబ్బరి, ఆకులు, లేబుల్ లేని ఆహారాలు పంపరాదు.',
      hi: 'ऑस्ट्रेलिया में सख्त बायोसिक्योरिटी है: बीज, खोपरा, पत्ते और बिना लेबल खाद्य सामग्री न भेजें।',
    },
  },
  {
    id: 'uae_sg',
    name: {
      en: 'UAE, Gulf & Singapore',
      te: 'దుబాయ్ (UAE) & సింగపూర్',
      hi: 'UAE, दुबई और सिंगापुर',
    },
    kind: 'international',
    regionGroup: 'uae_singapore',
    countryCode: 'AE',
    zone: 'Express Air (2–4 Days)',
    transitAir: {
      en: '2–4 Working Days',
      te: '2–4 పని దినాలు',
      hi: '2–4 कार्य दिवस',
    },
    postalFormat: 'UAE P.O. Box / 00000 | Singapore 6-digit PIN (e.g., 018956)',
    postalExample: '018956',
    postalRegex: '^([0-9]{4,6}|PO\\s?BOX\\s?[0-9]{3,6})$',
    ratePerKgMinInr: 620,
    ratePerKgMaxInr: 820,
    docFlatRateInr: 1550,
    allowedHighlights: {
      en: [
        'Fast 2–4 day delivery of homemade snacks, sweets & vegetarian pickles',
        'Garments, gold-plated/imitation jewelry (no real gold/silver), books & gifts',
        'Urgent commercial samples, corporate documents & certificates',
      ],
      te: [
        '2–4 రోజుల్లోనే ఇంటి స్వీట్లు, స్నాక్స్ మరియు పచ్చళ్ళ వేగవంతమైన డెలివరీ',
        'బట్టలు, ఇమిటేషన్ జ్యువెలరీ (అసలు బంగారం/వెండి నిషేధం), పుస్తకాలు',
        'అత్యవసర వ్యాపార శాంపిల్స్ మరియు డాక్యుమెంట్లు',
      ],
      hi: [
        '2–4 दिनों में घर की मिठाइयों, स्नैक्स और अचार की तेज़ डिलीवरी',
        'कपड़े, इमिटेशन ज्वेलरी (असली सोना/चांदी वर्जित), किताबें और उपहार',
        'ज़रूरी व्यावसायिक सैंपल और दस्तावेज़',
      ],
    },
    packingSteps: {
      en: [
        'For UAE shipments without street numbers, always provide receiver mobile number + nearest landmark / P.O. Box.',
        'Ensure zero poppy seeds (gasagasalu / khus-khus), camphor, or restricted painkillers for Gulf customs.',
        'Seal pickles in leak-proof double pouches inside rigid outer cartons.',
      ],
      te: [
        'UAE చిరునామాలో P.O. Box లేదా ఖచ్చితమైన ల్యాండ్‌మార్క్ మరియు లోకల్ మొబైల్ నంబర్ తప్పనిసరి.',
        'గల్ఫ్ దేశాలకు గసగసాలు (Poppy seeds), కర్పూరం, నిషేధిత మందులు పూర్తిగా నిషేధం.',
        'పచ్చళ్ళను లీక్-ప్రూఫ్ డబుల్ ప్యాకింగ్ చేసి దృఢమైన కార్టన్ బాక్స్‌లో ఉంచాలి.',
      ],
      hi: [
        'UAE पते के लिए P.O. Box या सटीक लैंडमार्क और स्थानीय मोबाइल नंबर अवश्य दें।',
        'खसखस (Poppy seeds), कपूर और प्रतिबंधित दर्द निवारक दवाइयाँ खाड़ी देशों में वर्जित हैं।',
        'अचार को डबल लीक-प्रूफ पाउच और मजबूत कार्टन में पैक करें।',
      ],
    },
    requiredDocs: {
      en: [
        'Sender KYC + Receiver Emirates ID / Active local phone (UAE) or 6-digit Postal Code (Singapore)',
      ],
      te: [
        'పంపేవారి KYC + తీసుకునేవారి ఫోన్ నంబర్ / పోస్టల్ కోడ్',
      ],
      hi: [
        'भेजने वाले का KYC + प्राप्तकर्ता का स्थानीय मोबाइल नंबर / पोस्टल कोड',
      ],
    },
    cautionNote: {
      en: 'Poppy seeds (Gasagasalu), camphor, tobacco, and narcotic-class painkillers carry severe penalties in UAE/Singapore.',
      te: 'గసగసాలు, కర్పూరం, పొగాకు మరియు నిషేధిత మందులపై UAE/సింగపూర్‌లో కఠిన జరిమానాలు ఉంటాయి.',
      hi: 'UAE और सिंगापुर में खसखस, कपूर, तम्बाकू और प्रतिबंधित दवाओं पर कठोर जुर्माना है।',
    },
  },
  {
    id: 'europe',
    name: {
      en: 'Europe (Schengen)',
      te: 'యూరప్ (Schengen)',
      hi: 'यूरोप (Schengen)',
    },
    kind: 'international',
    regionGroup: 'uk_europe',
    countryCode: 'EU',
    zone: 'Express Air (4–6 Days)',
    transitAir: {
      en: '4–6 Working Days',
      te: '4–6 పని దినాలు',
      hi: '4–6 कार्य दिवस',
    },
    postalFormat: '5-digit Postal Code (e.g., 10115)',
    postalExample: '10115',
    postalRegex: '^[0-9]{4,5}$',
    ratePerKgMinInr: 820,
    ratePerKgMaxInr: 1020,
    docFlatRateInr: 2100,
    allowedHighlights: {
      en: [
        'Commercially labeled dry snacks, spice powders & festival sweets',
        'Cotton/silk garments, books, student essentials & home textiles',
        'University transcripts, Schengen visa & apostille documents',
      ],
      te: [
        'లేబుల్ ఉన్న డ్రై స్నాక్స్, మసాలా పొడులు మరియు స్వీట్లు',
        'బట్టలు, పుస్తకాలు మరియు స్టూడెంట్ అవసరాలు',
        'యూనివర్సిటీ సర్టిఫికెట్లు మరియు వీసా డాక్యుమెంట్లు',
      ],
      hi: [
        'लेबल वाले सूखे स्नैक्स, मसाले और त्योहार की मिठाइयाँ',
        'कपड़े, किताबें और छात्र आवश्यकताएँ',
        'विश्वविद्यालय दस्तावेज़ और वीज़ा कागज़ात',
      ],
    },
    packingSteps: {
      en: [
        'Exclude all dairy, meat, eggs, and unsealed homemade powders per EU import rules.',
        'Include recipient local phone number + email for EU customs IOSS/VAT SMS clearance.',
      ],
      te: [
        'యూరప్ నిబంధనల ప్రకారం పాల ఉత్పత్తులు, మాంసం మరియు లేబుల్ లేని పొడులు పంపరాదు.',
        'కస్టమ్స్ క్లియరెన్స్ కోసం తీసుకునేవారి ఫోన్ నంబర్ మరియు ఈమెయిల్ ఇవ్వాలి.',
      ],
      hi: [
        'EU नियमों के तहत डेयरी, मांस, अंडे और बिना लेबल पाउडर न भेजें।',
        'कस्टम्स क्लियरेंस के लिए प्राप्तकर्ता का फ़ोन नंबर और ईमेल अवश्य दें।',
      ],
    },
    requiredDocs: {
      en: [
        'Sender Aadhaar/Passport KYC + Receiver 5-digit Postal Code & active email',
        'Detailed itemized proforma invoice prepared at Phoenix branch',
      ],
      te: [
        'పంపేవారి KYC + తీసుకునేవారి 5-అంకెల పోస్టల్ కోడ్ & ఈమెయిల్',
        'వివరణాత్మక ప్రొఫార్మా ఇన్‌వాయిస్',
      ],
      hi: [
        'भेजने वाले का KYC + प्राप्तकर्ता का 5-अंकीय पोस्टल कोड और ईमेल',
        'शाखा द्वारा तैयार विस्तृत प्रोफॉर्मा इनवॉइस',
      ],
    },
    cautionNote: {
      en: 'EU customs strictly confiscate dairy/ghee, meat pickles, and unmarked spice packets.',
      te: 'EU కస్టమ్స్ నెయ్యి, పాల ఉత్పత్తులు, నాన్-వెజ్ పచ్చళ్ళను అనుమతించవు.',
      hi: 'EU कस्टम्स में घी, डेयरी, नॉन-वेज अचार और बिना लेबल मसाले वर्जित हैं।',
    },
  },
  {
    id: 'india_domestic',
    name: {
      en: 'Pan-India (Other States)',
      te: 'భారతదేశంలోని అన్ని రాష్ట్రాలు (Pan-India)',
      hi: 'संपूर्ण भारत (अन्य राज्य)',
    },
    kind: 'domestic',
    regionGroup: 'india_domestic',
    countryCode: 'IN',
    zone: 'Domestic Express (2–4 Days)',
    transitAir: {
      en: '2–4 Working Days',
      te: '2–4 పని దినాలు',
      hi: '2–4 कार्य दिवस',
    },
    postalFormat: '6-digit Indian PIN Code (e.g., 560001)',
    postalExample: '500001',
    postalRegex: '^[1-9][0-9]{5}$',
    ratePerKgMinInr: 120,
    ratePerKgMaxInr: 220,
    docFlatRateInr: 180,
    allowedHighlights: {
      en: [
        'Next-day delivery across Andhra Pradesh & Telangana (Guntur, Vijayawada, Hyderabad, Vizag, Tirupati)',
        'Express air & economical surface cargo to Chennai, Bengaluru, Mumbai, Delhi, Kolkata & all 28 states',
        'Homemade pickles, sweets, clothing, student hostel luggage, electronics & commercial cartons',
      ],
      te: [
        'ఆంధ్రప్రదేశ్ & తెలంగాణ అంతటా మరుసటి రోజే డెలివరీ (గుంటూరు, విజయవాడ, హైదరాబాద్, వైజాగ్, తిరుపతి)',
        'చెన్నై, బెంగళూరు, ముంబై, ఢిల్లీ మరియు దేశంలోని అన్ని రాష్ట్రాలకు ఎయిర్ & సర్ఫేస్ కార్గో',
        'ఇంటి పచ్చళ్ళు, స్వీట్లు, బట్టలు, హాస్టల్ లగేజ్ మరియు వ్యాపార పార్సిల్స్',
      ],
      hi: [
        'आंध्र प्रदेश और तेलंगाना में अगले दिन डिलीवरी (गुंटूर, विजयवाड़ा, हैदराबाद, विजाग, तिरुपति)',
        'चेन्नई, बेंगलुरु, मुंबई, दिल्ली और सभी राज्यों के लिए एक्सप्रेस एयर व सरफेस कार्गो',
        'घर के अचार, मिठाइयाँ, कपड़े, हॉस्टल लगेज और व्यावसायिक पार्सल',
      ],
    },
    packingSteps: {
      en: [
        'For glass jars or liquid pickles inside India, use thick foam/bubble wrap + upright arrow markings.',
        'For student luggage & heavy cartons (10kg+), use double-wall corrugated cartons reinforced with nylon straps.',
        'Verify exact 6-digit destination PIN code before dispatch to avoid hub misrouting.',
      ],
      te: [
        'గాజు సీసాలు లేదా పచ్చళ్ళకు మందపాటి బబుల్ ర్యాప్ మరియు "This Side Up" మార్కింగ్ వాడాలి.',
        'స్టూడెంట్ లగేజ్ మరియు భారీ బాక్స్‌లకు (10kg+) నైలాన్ స్ట్రాపింగ్ వేయాలి.',
        'పంపే ముందు 6-అంకెల పిన్ కోడ్ ఖచ్చితంగా సరిచూసుకోవాలి.',
      ],
      hi: [
        'कांच के जार या तरल अचार के लिए मोटा बबल रैप और ऊपर की ओर तीर का निशान लगाएं।',
        'छात्र सामान और भारी कार्टन (10kg+) के लिए नायलॉन स्ट्रैपिंग का उपयोग करें।',
        'रूटिंग त्रुटि से बचने के लिए 6-अंकीय पिन कोड की पुष्टि करें।',
      ],
    },
    requiredDocs: {
      en: [
        'Sender & Receiver full address with 6-digit PIN & mobile number',
        'GST Invoice / E-Way Bill required only for commercial goods above ₹50,000',
      ],
      te: [
        'పంపేవారు మరియు తీసుకునేవారి పూర్తి చిరునామా, 6-అంకెల PIN మరియు ఫోన్ నంబర్',
        '₹50,000 దాటిన వాణిజ్య సరుకులకు మాత్రమే GST బిల్లు / E-Way బిల్లు అవసరం',
      ],
      hi: [
        'भेजने वाले और प्राप्तकर्ता का पूरा पता, 6-अंकीय पिन और मोबाइल नंबर',
        '₹50,000 से अधिक के व्यावसायिक माल के लिए ही GST बिल / E-Way बिल आवश्यक',
      ],
    },
    cautionNote: {
      en: 'Flammables, loose lithium batteries, alcohol, and cash/gold remain strictly prohibited even in domestic cargo.',
      te: 'దేశీయ కొరియర్‌లో కూడా మండే పదార్థాలు, బ్యాటరీలు, నగదు మరియు బంగారం పంపకూడదు.',
      hi: 'घरेलू कार्गो में भी ज्वलनशील पदार्थ, खुली बैटरी, नकदी और सोना भेजना वर्जित है।',
    },
  },
];

export const PROHIBITED_CATEGORIES: ProhibitedCategory[] = [
  {
    id: 'flammables',
    iconName: 'flame',
    title: {
      en: 'Flammables, Perfumes & Pooja Hazards',
      te: 'మండే పదార్థాలు, పర్ఫ్యూమ్‌లు & కర్పూరం',
      hi: 'ज्वलनशील पदार्थ, इत्र और कपूर',
    },
    items: {
      en: [
        'Camphor (Karpooram)',
        'Dhoop Sticks & Agarbattis',
        'Match Boxes & Lighters',
        'Perfumes, Aerosols & Party Poppers',
        'Nail Polish, Paints & Petroleum Products',
      ],
      te: [
        'కర్పూరం (Camphor)',
        'ధూప్ స్టిక్స్ & అగరబత్తీలు',
        'అగ్గిపెట్టెలు & లైటర్లు',
        'పర్ఫ్యూమ్‌లు, ఏరోసోల్స్ & పార్టీ పాపర్లు',
        'నెయిల్ పాలిష్, పెయింట్స్ & పెట్రోలియం ఉత్పత్తులు',
      ],
      hi: [
        'कपूर (Camphor)',
        'धूप स्टिक और अगरबत्ती',
        'माचिस और लाइटर',
        'परफ्यूम, एयरोसोल और पार्टी पॉपर',
        'नेल पॉलिश, पेंट और पेट्रोलियम उत्पाद',
      ],
    },
    riskNote: {
      en: 'Air cargo fire-safety ban (IATA Dangerous Goods Class 3/4).',
      te: 'విమాన భద్రతా నిబంధనల ప్రకారం ఎయిర్ కార్గోలో పూర్తిగా నిషేధం.',
      hi: 'हवाई माल सुरक्षा नियमों के तहत पूर्णतः प्रतिबंधित।',
    },
  },
  {
    id: 'batteries',
    iconName: 'battery',
    title: {
      en: 'Batteries, Power Banks & Magnets',
      te: 'బ్యాటరీలు, పవర్ బ్యాంకులు & అయస్కాంతాలు',
      hi: 'बैटरी, पावर बैंक और चुंबक',
    },
    items: {
      en: [
        'Power Banks & Loose Lithium Batteries',
        'Magnets & Magnetized Speakers',
        'M-Seal, Fevi Kwik & Fevicol Adhesives',
        'Carbon Papers & Oxidizing Detergents (Surf)',
      ],
      te: [
        'పవర్ బ్యాంకులు & విడి లిథియం బ్యాటరీలు',
        'అయస్కాంతాలు (Magnets)',
        'ఎం-సీల్, ఫెవిక్విక్ & ఫెవికాల్',
        'కార్బన్ పేపర్లు & సర్ఫ్ / వాషింగ్ పౌడర్లు',
      ],
      hi: [
        'पावर बैंक और खुली लिथियम बैटरी',
        'चुंबक (Magnets)',
        'एम-सील, फेवी क्विक और फेविकोल',
        'कार्बन पेपर और सर्फ / वॉशिंग पाउडर',
      ],
    },
    riskNote: {
      en: 'Triggers airport X-ray security rejection & return penalty.',
      te: 'విమానాశ్రయ X-ray స్కానింగ్‌లో పట్టుబడితే పార్సిల్ వెనక్కి వస్తుంది.',
      hi: 'हवाई अड्डे की X-ray जांच में पकड़े जाने पर पार्सल वापस होगा।',
    },
  },
  {
    id: 'liquids_foods',
    iconName: 'droplets',
    title: {
      en: 'Oils, Ghee, Non-Veg Pickles & Seeds',
      te: 'నూనెలు, నెయ్యి, నాన్-వెజ్ పచ్చళ్ళు & విత్తనాలు',
      hi: 'तेल, घी, नॉन-वेज अचार और बीज',
    },
    items: {
      en: [
        'Cooking Oils & Ghee (strictly banned for Canada/USA/UK)',
        'Non-Veg Pickles (Chicken, Mutton, Prawns, Fish)',
        'Copra (Dry Coconut) in any form',
        'Agricultural Seeds, Leafs & Plant Saplings',
      ],
      te: [
        'వంట నూనెలు & నెయ్యి (కెనడా/US/UK లకు నిషేధం)',
        'నాన్-వెజ్ పచ్చళ్ళు (చికెన్, మటన్, రొయ్యలు, చేపలు)',
        'ఎండుకొబ్బరి (ఏ రూపంలోనైనా)',
        'విత్తనాలు, ఆకులు & మొక్కలు',
      ],
      hi: [
        'खाना पकाने का तेल और घी',
        'नॉन-वेज अचार (चिकन, मटन, झींगा, मछली)',
        'किसी भी रूप में खोपरा (सूखा नारियल)',
        'बीज, पत्ते और पौधों के अंकुर',
      ],
    },
    riskNote: {
      en: 'Customs seizure + ₹1,000 to ₹1,500+ penalty on restricted food corridors.',
      te: 'కస్టమ్స్ జప్తు మరియు ₹1,000 నుండి ₹1,500+ జరిమానా వర్తిస్తుంది.',
      hi: 'कस्टम्स जब्ती और ₹1,000 से ₹1,500+ तक का जुर्माना लागू होता है।',
    },
  },
  {
    id: 'valuables',
    iconName: 'shieldAlert',
    title: {
      en: 'Valuables, Weapons & Contraband',
      te: 'బంగారం, నగదు, ఆయుధాలు & మత్తుపదార్థాలు',
      hi: 'सोना, नकदी, हथियार और नशीले पदार्थ',
    },
    items: {
      en: [
        'Gold, Silver, Precious Metals & Stones',
        'Currency Notes, Coins & Playing Cards',
        'Knives, Scissors & Guns (even if plastic toys)',
        'Narcotics, Tobacco & Prohibited Medicines',
        'Sandalwood Logs or Sandalwood Powder',
      ],
      te: [
        'బంగారం, వెండి, విలువైన లోహాలు & రాళ్ళు',
        'కరెన్సీ నోట్లు, నాణేలు & ప్లేయింగ్ కార్డులు',
        'కత్తులు, కత్తెరలు & తుపాకులు (బొమ్మలైనా సరే)',
        'మత్తుపదార్థాలు, పొగాకు & నిషేధిత మందులు',
        'చందనం చెక్క లేదా గంధపు పొడి',
      ],
      hi: [
        'सोना, चांदी, कीमती धातु और रत्न',
        'करेंसी नोट, सिक्के और ताश के पत्ते',
        'चाकू, कैंची और बंदूकें (भले ही खिलौने हों)',
        'नशीले पदार्थ, तम्बाकू और प्रतिबंधित दवाइयाँ',
        'चंदन की लकड़ी या पाउडर',
      ],
    },
    riskNote: {
      en: 'Up to ₹20,000–₹35,000 fine; customer holds full legal responsibility.',
      te: '₹20,000 నుండి ₹35,000 వరకు జరిమానా; పూర్తి బాధ్యత కస్టమర్‌దే.',
      hi: '₹20,000 से ₹35,000 तक जुर्माना; पूरी जिम्मेदारी ग्राहक की होगी।',
    },
  },
];

export const PENALTY_SCHEDULE: PenaltyRow[] = [
  {
    item: { en: 'Gold', te: 'బంగారం (Gold)', hi: 'सोना (Gold)' },
    fineInr: '₹35,000',
  },
  {
    item: { en: 'Silver', te: 'వెండి (Silver)', hi: 'चांदी (Silver)' },
    fineInr: '₹25,000',
  },
  {
    item: { en: 'Other Prohibited Items', te: 'ఇతర నిషేధిత వస్తువులు', hi: 'अन्य प्रतिबंधित वस्तुएँ' },
    fineInr: '₹10,000 – ₹20,000',
  },
  {
    item: { en: 'Non-Veg Pickles', te: 'నాన్-వెజ్ పచ్చళ్ళు', hi: 'नॉन-वेज अचार' },
    fineInr: '₹1,500',
  },
  {
    item: { en: 'Ghee (Canada / Strict Routes)', te: 'నెయ్యి (కెనడా మొదలైనవి)', hi: 'घी (कनाडा आदि)' },
    fineInr: '₹1,000',
  },
];
