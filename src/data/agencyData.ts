export interface AgencyProfile {
  name: string;
  motto: string;
  establishedYear: string;
  tagline: string;
  addressLine1: string;
  addressLine2: string;
  cityPin: string;
  fullAddress: string;
  phoneDisplay: string;
  phoneRaw: string;
  whatsappUrl: string;
  website: string;
  websiteDisplay: string;
  instagramHandle: string;
  instagramUrl: string;
  facebookLabel: string;
  facebookUrl: string;
  hours: string;
  googleRating: string;
  googleReviewsCount: string;
  holidifyRating: string;
  leadCoordinator: string;
  coverageRegions: string[];
  serviceCategories: string[];
}

export interface CircuitStop {
  id: string;
  name: string;
  region: string;
  elevationMeters: number;
  distanceFromShimlaKm: number;
  highlight: string;
  description: string;
  bestMonths: string;
}

export type PackageCategory = 'all' | 'himachal' | 'spiti' | 'honeymoon' | 'pan-india';

export interface TourPackage {
  id: string;
  title: string;
  category: Exclude<PackageCategory, 'all'>;
  categoryLabel: string;
  duration: string;
  nights: number;
  days: number;
  startPoint: string;
  routeSummary: string;
  pricePerPerson: number;
  image?: string;
  featured?: boolean;
  highlights: string[];
  itinerary: { day: string; title: string; detail: string }[];
  inclusions: string[];
}

export interface FleetVehicle {
  id: string;
  name: string;
  category: string;
  seats: string;
  luggage: string;
  bestFor: string;
  perDayRate: number;
  driverAllowance: number;
  specs: string[];
  modelType: 'suv' | 'traveller' | 'sedan' | 'bike';
}

export interface TravelerReview {
  id: string;
  author: string;
  origin: string;
  circuit: string;
  rating: number;
  source: string;
  quote: string;
}

export const AGENCY_PROFILE: AgencyProfile = {
  name: 'Amazing India Travels',
  motto: 'Having Fun Out There',
  establishedYear: 'Est. 2012',
  tagline: 'Shimla-headquartered Himalayan tour operator, custom circuit planner, and mountain fleet specialist since 2012.',
  addressLine1: 'University Teachers Colony Road, Lower Summer Hill',
  addressLine2: 'Near Shimla Railway Station & Mall Road Access',
  cityPin: 'Shimla, Himachal Pradesh 171005',
  fullAddress:
    'University Teachers Colony Road, Near University Teachers Colony, Lower Summer Hill, Shimla, Himachal Pradesh 171005, India',
  phoneDisplay: '+91 94598 79021',
  phoneRaw: '919459879021',
  whatsappUrl:
    'https://wa.me/919459879021?text=Hello%20Amazing%20India%20Travels%20Shimla%2C%20I%20would%20like%20to%20plan%20a%20Himachal%20tour%20package.',
  website: 'https://amazingindiatravels.com',
  websiteDisplay: 'amazingindiatravels.com',
  instagramHandle: '@amazingindiatravels',
  instagramUrl: 'https://www.instagram.com/amazingindiatravels/',
  facebookLabel: 'Amazing India Travels · Facebook',
  facebookUrl: 'https://www.facebook.com/search/top/?q=Amazing%20India%20Travels%20Shimla',
  hours: '9:00 AM – 8:00 PM · Open All 7 Days',
  googleRating: '4.7 / 5',
  googleReviewsCount: '~200 Verified Reviews',
  holidifyRating: '4.0 / 5 Partner Rating',
  leadCoordinator: 'Mohit Thakur & Shimla Operations Desk',
  coverageRegions: [
    'Shimla & Narkanda',
    'Manali & Atal Tunnel',
    'Kinnaur, Sangla & Kalpa',
    'Spiti Valley & Kaza',
    'Dharamshala & Dalhousie',
    'Leh Ladakh',
    'Jammu & Kashmir',
    'Uttarakhand, Rajasthan, Goa & Kerala',
  ],
  serviceCategories: [
    'Customized Himachal & Trans-Himalayan Circuits',
    'Private Taxi, Innova Crysta & Tempo Traveller Rentals',
    'Honeymoon, Family, Trekking, Camping & Homestay Packages',
    'Royal Enfield Bike Expeditions & Corporate MICE Tours',
  ],
};

export const CIRCUIT_STOPS: CircuitStop[] = [
  {
    id: 'shimla',
    name: 'Shimla HQ',
    region: 'Lower Summer Hill & The Ridge',
    elevationMeters: 2276,
    distanceFromShimlaKm: 0,
    highlight: 'Amazing India Travels Dispatch Base',
    description:
      'Starting point at our Summer Hill office near Shimla Railway Station and Christ Church Ridge. Briefing, verified cab handover, and heritage valley ascent.',
    bestMonths: 'Year-round',
  },
  {
    id: 'narkanda',
    name: 'Narkanda & Hatu',
    region: 'Shimla Apple Belt',
    elevationMeters: 2708,
    distanceFromShimlaKm: 65,
    highlight: 'Deodar Cedar Ridge & Winter Ski Slopes',
    description:
      'Dense Himalayan cedar forests, apple orchards, and the climb toward Hatu Peak overlooking snow-draped Dhauladhar and Greater Himalayan walls.',
    bestMonths: 'Dec – Jun, Sep – Nov',
  },
  {
    id: 'kinnaur',
    name: 'Kinnaur & Kalpa',
    region: 'Sangla & Baspa River Gorge',
    elevationMeters: 2960,
    distanceFromShimlaKm: 225,
    highlight: 'Cliffside Highway & Kinnaur Kailash Views',
    description:
      'Half-tunnel granite cliff roads carved along the Sutlej and Baspa rivers leading to Sangla, Chitkul (last Indian village), and Kalpa sunrise vistas.',
    bestMonths: 'Apr – Nov',
  },
  {
    id: 'spiti',
    name: 'Spiti & Key Monastery',
    region: 'High-Altitude Cold Desert',
    elevationMeters: 4166,
    distanceFromShimlaKm: 425,
    highlight: '1,000-Year Monastery & Kaza High Passes',
    description:
      'Dramatic ochre mountain amphitheaters, Key Monastery perched on a rocky spire, Chicham Bridge, Hikkim Post Office, and glacial Chandratal Lake.',
    bestMonths: 'May – Oct (Winter Jan – Mar)',
  },
  {
    id: 'manali',
    name: 'Manali & Atal Tunnel',
    region: 'Kullu & Solang Snow Valley',
    elevationMeters: 2050,
    distanceFromShimlaKm: 248,
    highlight: 'Solang Snowfields & Pir Panjal Traverse',
    description:
      'Descending through Kunzum and Atal Tunnel into Solang Valley, Old Manali cedar groves, Naggar Castle, and hot springs along the Beas River.',
    bestMonths: 'Year-round',
  },
];

export const TOUR_PACKAGES: TourPackage[] = [
  {
    id: 'spiti-trans-himalayan',
    title: 'Trans-Himalayan Spiti Valley & Kinnaur Loop',
    category: 'spiti',
    categoryLabel: 'Spiti & Kinnaur',
    duration: '9 Days / 8 Nights',
    nights: 8,
    days: 9,
    startPoint: 'Ex-Shimla / Chandigarh',
    routeSummary: 'Shimla · Narkanda · Sangla · Kalpa · Nako · Kaza · Key Monastery · Chandratal · Manali',
    pricePerPerson: 24500,
    image: '/src/assets/images/spiti_key_monastery_1796904349737.jpg',
    featured: true,
    highlights: [
      'Gradual altitude acclimatization via the Hindustan–Tibet Highway from Shimla',
      'Stays in verified Kalpa heritage rooms, Kaza boutique lodges & Chandratal Swiss tents',
      'Visits to Chitkul, Tabo Caves, Dhankar, Key Monastery, Kibber, Langza & Hikkim',
      'Dedicated local hill driver in Innova Crysta or 12-seater Tempo Traveller',
    ],
    itinerary: [
      { day: 'Day 1', title: 'Shimla to Narkanda & Sarahan', detail: 'Pickup from Shimla Summer Hill / Railway Station, apple orchard drive, Bhimakali Temple visit.' },
      { day: 'Day 2', title: 'Sarahan to Sangla & Chitkul', detail: 'Cross Karcham Dam into Baspa Valley; explore Kamru Fort and India’s last village Chitkul.' },
      { day: 'Day 3', title: 'Sangla to Kalpa', detail: 'Drive to Reckong Peo and Kalpa for unobstructed sunset on Kinnaur Kailash (6,050m).' },
      { day: 'Day 4', title: 'Kalpa to Nako & Tabo', detail: 'Cross Khab Sangam, visit Nako Lake and the 1,000-year-old mud monastery at Tabo.' },
      { day: 'Day 5', title: 'Tabo to Dhankar, Pin Valley & Kaza', detail: 'Cliffside Dhankar Monastery, Mudh village in Pin Valley, evening arrival in Kaza.' },
      { day: 'Day 6', title: 'Kaza High-Village Circuit', detail: 'Key Monastery, Kibber, Chicham Bridge, Langza Buddha, Hikkim post office, and Komic.' },
      { day: 'Day 7', title: 'Kaza to Kunzum Pass & Chandratal', detail: 'Cross Losar and Kunzum La (4,551m) to reach crescent-shaped Chandratal alpine lake.' },
      { day: 'Day 8', title: 'Chandratal to Manali via Atal Tunnel', detail: 'Traverse Batal, Chatru, and the 9.02 km Atal Tunnel into Solang & Manali.' },
      { day: 'Day 9', title: 'Manali Local & Departure', detail: 'Hadimba Temple, Old Manali cafes, and drop to Volvo stand or Chandigarh.' },
    ],
    inclusions: ['Written hotel list before booking', 'Private hill-experienced driver', 'MAP meal plan (Breakfast & Dinner)', 'All tolls, parking & Inner Line guidance'],
  },
  {
    id: 'shimla-manali-classic',
    title: 'Shimla, Kufri, Manali & Atal Tunnel Grand Circuit',
    category: 'himachal',
    categoryLabel: 'Himachal Classics',
    duration: '6 Days / 5 Nights',
    nights: 5,
    days: 6,
    startPoint: 'Ex-Shimla / Delhi / Chandigarh',
    routeSummary: 'Shimla · Kufri · Kullu · Manali · Solang Valley · Atal Tunnel · Sissu',
    pricePerPerson: 14900,
    image: '/src/assets/images/manali_solang_snow_1796904351875.jpg',
    featured: true,
    highlights: [
      'Complete Shimla Mall Road, Jakhu Temple, Viceregal Lodge & Kufri snow ridge tour',
      'Scenic Beas Gorge transfer via Pandoh Dam and Kullu Valley rafting point',
      'Full-day Solang Valley, Atal Tunnel North Portal & Sissu Waterfall excursion',
      'Flexible vehicle options: Private Sedan, Innova Crysta, or Tempo Traveller',
    ],
    itinerary: [
      { day: 'Day 1', title: 'Arrival in Shimla & Heritage Walk', detail: 'Check-in, evening stroll along The Ridge, Christ Church, Scandal Point & Lakkar Bazaar.' },
      { day: 'Day 2', title: 'Kufri, Fagu & Mashobra Excursion', detail: 'Himalayan Nature Park, Mahasu Peak panoramic views, and Viceregal Lodge in Summer Hill.' },
      { day: 'Day 3', title: 'Shimla to Manali Scenic Drive', detail: 'Drive via Sundernagar Lake, Pandoh Dam, Hanogi Mata Temple, and Kullu Shawl Factory.' },
      { day: 'Day 4', title: 'Manali Local Sightseeing', detail: 'Hadimba Devi Temple, Vashisht Hot Springs, Tibetan Monastery, and Old Manali.' },
      { day: 'Day 5', title: 'Solang Valley, Atal Tunnel & Sissu', detail: 'Adventure snow point, drive through Atal Tunnel into Lahaul Valley, and Sissu Lake.' },
      { day: 'Day 6', title: 'Departure Transfer', detail: 'Breakfast and scenic drop back to Chandigarh, Shimla, or Delhi.' },
    ],
    inclusions: ['Verified 3-star / 4-star stays', 'Private AC cab (AC off in hills)', 'Daily breakfast & dinner', 'Direct Shimla desk coordinator'],
  },
  {
    id: 'kinnaur-sangla-escape',
    title: 'Kinnaur, Sangla, Chitkul & Kalpa Valley Drive',
    category: 'spiti',
    categoryLabel: 'Spiti & Kinnaur',
    duration: '7 Days / 6 Nights',
    nights: 6,
    days: 7,
    startPoint: 'Ex-Shimla',
    routeSummary: 'Shimla · Narkanda · Sarahan · Sangla · Chitkul · Kalpa · Roghi Cliff',
    pricePerPerson: 17800,
    image: '/src/assets/images/kinnaur_sangla_valley_1796904349855.jpg',
    highlights: [
      'Hatu Peak cedar drive and Narkanda orchard views',
      'Baspa riverside boutique camps and homestays in Rakcham & Sangla',
      'Suicide Point Roghi cliff road and Kalpa heritage wooden village walk',
      'Ideal for couples, photographers, and offbeat Himalayan explorers',
    ],
    itinerary: [
      { day: 'Day 1', title: 'Shimla to Narkanda', detail: 'Easy ascent from Shimla to Narkanda; sunset hike to Hatu Peak Temple (3,400m).' },
      { day: 'Day 2', title: 'Narkanda to Sarahan', detail: 'Drive along Rampur Bushahr to historic Bhimakali Temple overlooking Srikhand Mahadev.' },
      { day: 'Day 3', title: 'Sarahan to Sangla Valley', detail: 'Enter Kinnaur Gate, trace the turbulent Baspa River into lush Sangla meadows.' },
      { day: 'Day 4', title: 'Chitkul & Rakcham Day Trip', detail: 'Visit Chitkul (3,450m), riverside walk, and traditional Kinnauri lunch.' },
      { day: 'Day 5', title: 'Sangla to Kalpa', detail: 'Ascend to Kalpa apple orchards, visit Narayan-Nagini Temple and Suicide Point.' },
      { day: 'Day 6', title: 'Kalpa to Shimla / Mashobra', detail: 'Return along Sutlej Valley with riverside tea stops; overnight near Shimla.' },
      { day: 'Day 7', title: 'Shimla Departure', detail: 'Morning departure to Kalka Railway Station or Chandigarh Airport.' },
    ],
    inclusions: ['Handpicked valley-view stays', 'Experienced Kinnaur-route driver', 'Breakfast & Dinner', '24x7 Shimla emergency desk'],
  },
  {
    id: 'shimla-narkanda-honeymoon',
    title: 'Shimla, Mashobra & Narkanda Luxury Honeymoon',
    category: 'honeymoon',
    categoryLabel: 'Honeymoon & Leisure',
    duration: '4 Days / 3 Nights',
    nights: 3,
    days: 4,
    startPoint: 'Ex-Shimla / Kalka',
    routeSummary: 'Kalka Toy Train Pickup · Shimla Ridge · Mashobra Pine Resort · Narkanda',
    pricePerPerson: 11800,
    image: '/src/assets/images/shimla_heritage_ridge_1796904350612.jpg',
    highlights: [
      'Optional Kalka–Shimla UNESCO Heritage Toy Train arrival coordination',
      'Candlelight dinner, flower bed decor & valley-facing balcony room',
      'Private sunrise tour to Mashobra Reserve Forest & Naldehra Golf Glade',
      'Zero rush itinerary curated by Shimla locals',
    ],
    itinerary: [
      { day: 'Day 1', title: 'Shimla Arrival & Mall Road Sunset', detail: 'Warm welcome at Shimla station, check-in to cedar-view resort, evening Ridge promenade.' },
      { day: 'Day 2', title: 'Kufri, Naldehra & Mashobra', detail: 'Private chauffeured pine forest drive, Naldehra cedar trails, and candlelight dinner.' },
      { day: 'Day 3', title: 'Narkanda & Hatu Peak Escape', detail: 'Full-day orchard and snow-view excursion to Narkanda & Tannu Jubbar Lake.' },
      { day: 'Day 4', title: 'Summer Hill & Departure', detail: 'Viceregal Lodge visit and smooth drop to Kalka or Chandigarh.' },
    ],
    inclusions: ['Boutique valley-view rooms', 'Honeymoon decor & candlelight dinner', 'Private chauffeur-driven sedan/SUV', 'All parking & state taxes'],
  },
  {
    id: 'complete-himachal-10d',
    title: 'Complete Himachal: Shimla, Manali, Dharamshala & Dalhousie',
    category: 'himachal',
    categoryLabel: 'Himachal Classics',
    duration: '10 Days / 9 Nights',
    nights: 9,
    days: 10,
    startPoint: 'Ex-Chandigarh / Delhi',
    routeSummary: 'Shimla · Manali · Solang · Bir Billing · Dharamshala · McLeod Ganj · Dalhousie · Khajjiar',
    pricePerPerson: 23900,
    image: '/src/assets/images/himachal_expedition_fleet_1796904351565.jpg',
    highlights: [
      'All four flagship Himalayan hill stations in one seamless private loop',
      'Dalai Lama Temple, Bhagsunag, Triund foothills & cricket stadium in Dharamshala',
      'Khajjiar meadows ("Mini Switzerland") and Kalatop Wildlife Sanctuary in Dalhousie',
      'Best suited for families and groups with Tempo Traveller or Innova Crysta',
    ],
    itinerary: [
      { day: 'Day 1–2', title: 'Shimla & Kufri', detail: 'Colonial Ridge, Jakhu Hill, Kufri snow slopes, and Summer Hill heritage sights.' },
      { day: 'Day 3–5', title: 'Manali, Solang & Atal Tunnel', detail: 'Beas Valley drive, Old Manali temples, Solang snow adventure, and Sissu excursion.' },
      { day: 'Day 6–7', title: 'Dharamshala & McLeod Ganj', detail: 'Palampur tea gardens, HPCA Stadium, Namgyal Monastery, and Naddi sunset point.' },
      { day: 'Day 8–9', title: 'Dalhousie & Khajjiar', detail: 'Panchpula, Subhash Baoli, Kalatop pine walk, and Khajjiar cedar meadow.' },
      { day: 'Day 10', title: 'Pathankot / Chandigarh Drop', detail: 'Relaxed breakfast and drop to railway station or airport.' },
    ],
    inclusions: ['Confirmed 3/4-star hotels across all 4 hubs', 'Dedicated vehicle for 10 full days', 'Breakfast & Dinner daily', 'Driver & toll charges covered'],
  },
  {
    id: 'kashmir-uttarakhand-pan-india',
    title: 'Kashmir Paradise & Pan-India Custom Extensions',
    category: 'pan-india',
    categoryLabel: 'Pan-India Custom',
    duration: '7 Days / 6 Nights',
    nights: 6,
    days: 7,
    startPoint: 'Ex-Srinagar / Dehradun / Goa / Kochi',
    routeSummary: 'Jammu & Kashmir · Uttarakhand · Rajasthan · Goa · Kerala Backwaters',
    pricePerPerson: 19600,
    highlights: [
      'Srinagar Dal Lake houseboat, Gulmarg Gondola, Pahalgam & Sonamarg circuits',
      'Uttarakhand Mussoorie, Nainital, Rishikesh & Chopta custom departures',
      'Winter sun escapes to Rajasthan royal circuits, Goa beaches & Kerala houseboats',
      'Single point of coordination from our Shimla travel desk for families & corporate MICE',
    ],
    itinerary: [
      { day: 'Day 1', title: 'Srinagar Arrival & Shikara Sunset', detail: 'Airport pickup, deluxe Dal Lake houseboat check-in, and golden-hour Shikara cruise.' },
      { day: 'Day 2', title: 'Gulmarg Meadow & Gondola', detail: 'Day trip to Gulmarg alpine plateau with Gondola Phase 1 & 2 assistance.' },
      { day: 'Day 3–4', title: 'Pahalgam Betaab & Aru Valley', detail: 'Drive through Pampore saffron fields to Lidder River valley and pine trails.' },
      { day: 'Day 5', title: 'Sonamarg Glacier Excursion', detail: 'Thajiwas Glacier pony/walk trail amidst snow-capped Sind Valley peaks.' },
      { day: 'Day 6–7', title: 'Mughal Gardens & Departure', detail: 'Nishat Bagh, Shalimar Bagh, local crafts shopping, and airport transfer.' },
    ],
    inclusions: ['Verified partner hotels & houseboats', 'Private region-certified transport', 'Custom meal & flight/train ticketing support', 'Dedicated Shimla trip manager'],
  },
];

export const FLEET_VEHICLES: FleetVehicle[] = [
  {
    id: 'innova-crysta',
    name: 'Toyota Innova Crysta',
    category: 'Premium Hill MPV',
    seats: '6 + 1 Driver',
    luggage: '4 Large Suitcases + Roof Carrier',
    bestFor: 'Families, Spiti & Kinnaur long mountain highways',
    perDayRate: 4800,
    driverAllowance: 400,
    specs: ['High torque hill climb', 'Captain seat comfort', 'Roof expedition rack', 'Verified mountain driver'],
    modelType: 'suv',
  },
  {
    id: 'tempo-traveller',
    name: 'Force Tempo Traveller',
    category: 'Group & MICE Coach',
    seats: '12 / 14 / 17 Seater',
    luggage: 'Full Rear Boot + Roof Carrier',
    bestFor: 'Friends, college batches, family reunions & corporate retreats',
    perDayRate: 6800,
    driverAllowance: 500,
    specs: ['Pushback recliner seats', 'Wide panoramic windows', 'Spiti & Manali permit ready', 'Music & charging ports'],
    modelType: 'traveller',
  },
  {
    id: 'dzire-etios',
    name: 'Swift Dzire / Toyota Etios',
    category: 'Executive Hill Sedan',
    seats: '4 + 1 Driver',
    luggage: '3 Medium Suitcases',
    bestFor: 'Couples, Shimla–Kufri–Manali sightseeing & airport drops',
    perDayRate: 3000,
    driverAllowance: 350,
    specs: ['Clean heated cabin', 'Nimble narrow hill turns', 'Kalka / Chandigarh transfers', 'Budget-friendly comfort'],
    modelType: 'sedan',
  },
  {
    id: 'himalayan-bike',
    name: 'Royal Enfield Himalayan',
    category: 'Expedition Adventure Bike',
    seats: '1 Rider (+ Pillion)',
    luggage: 'Saddlebags & Jerry Can Mounts',
    bestFor: 'Spiti Valley, Kinnaur & Sach Pass self-ride expeditions',
    perDayRate: 1850,
    driverAllowance: 0,
    specs: ['411cc / 450cc hill-tuned', 'Backup mechanic vehicle option', 'Helmet & riding guards', 'Shimla pickup & drop'],
    modelType: 'bike',
  },
];

export const TRAVELER_REVIEWS: TravelerReview[] = [
  {
    id: 'rev-1',
    author: 'Rohan & Kritika Malhotra',
    origin: 'Gurugram, Haryana',
    circuit: '9-Day Shimla – Kinnaur – Spiti Loop',
    rating: 5,
    source: 'Google Reviews · Verified Traveler',
    quote:
      'Started from their Summer Hill office in Shimla. The gradual acclimatization via Sangla and Kalpa meant none of us struggled in Kaza, and our Innova driver knew every landslide shortcut and hidden monastery viewpoint.',
  },
  {
    id: 'rev-2',
    author: 'Siddharth Nair',
    origin: 'Bengaluru, Karnataka',
    circuit: '6-Day Shimla, Kufri & Manali Family Trip',
    rating: 5,
    source: 'Google Reviews · Verified Traveler',
    quote:
      'Initial planning with Mohit Thakur was crisp and transparent. Hotels near Mall Road and Solang matched the written voucher we received before paying the advance, and transfers from Kalka station were right on schedule.',
  },
  {
    id: 'rev-3',
    author: 'Ananya Deshmukh & Group (12)',
    origin: 'Pune, Maharashtra',
    circuit: '10-Day Complete Himachal by Tempo Traveller',
    rating: 4.5,
    source: 'Holidify Partner Feedback',
    quote:
      'Booked a 14-seater Tempo Traveller covering Shimla, Manali, McLeod Ganj, and Dalhousie. Having direct coordinator and driver contacts saved us time during peak snow traffic near Atal Tunnel.',
  },
];

export const TRANSPARENCY_PROMISES = [
  {
    number: '01',
    title: 'Named Hotels in Writing Before Advance',
    detail:
      'Every quotation lists exact property names, room categories, and MAP meal inclusions upfront—zero last-minute mystery substitutions.',
  },
  {
    number: '02',
    title: 'Direct Driver & Shimla Coordinator Contacts',
    detail:
      'For high-altitude Kinnaur and Spiti circuits where mobile networks fluctuate, you receive both your assigned hill driver’s number and our Summer Hill desk helpline 24 hours prior.',
  },
  {
    number: '03',
    title: 'Exact Vehicle Class Guaranteed',
    detail:
      'Whether you reserve an Innova Crysta, 12-to-17 seater Tempo Traveller, Dzire sedan, or Himalayan motorcycle, vehicle model and luggage carrier specs are locked on your voucher.',
  },
];

export interface TravelFaq {
  id: string;
  question: string;
  answer: string;
}

export const TRAVEL_FAQS: TravelFaq[] = [
  {
    id: 'faq-spiti-window',
    question: 'What is the best time to book the Shimla–Kinnaur–Spiti Valley circuit?',
    answer:
      'The complete Shimla → Kalpa → Kaza → Chandratal → Manali loop runs smoothly from mid-May to mid-October. The Shimla–Kinnaur–Kaza highway remains open almost year-round, including White Spiti winter expeditions between January and March.',
  },
  {
    id: 'faq-pickups',
    question: 'Do you arrange pickups from Kalka Toy Train station or Chandigarh Airport?',
    answer:
      'Yes. Our Shimla dispatch desk coordinates direct private transfers from Kalka Railway Station (including Toy Train arrival schedules), Chandigarh Airport/Station, Delhi NCR, and Shimla Railway Station.',
  },
  {
    id: 'faq-hotels',
    question: 'Will we know our exact hotel names before paying the booking advance?',
    answer:
      'Always. Before you transfer any advance payment, our Shimla coordinator sends a written quotation listing the confirmed property names, room category, MAP meal plan (Breakfast & Dinner), and assigned vehicle class.',
  },
  {
    id: 'faq-permits',
    question: 'Are Atal Tunnel, Rohtang, and Spiti Inner Line permits included in planning?',
    answer:
      'Yes. Our mountain drivers and Shimla operations desk handle route timing, highway updates, and permit guidance for foreign nationals (Inner Line Permit via Reckong Peo / Kaza) and Rohtang/Atal Tunnel excursions.',
  },
];

