export const BRAND = {
  name: 'EVEN8OK',
  legalName: 'PV EVEN8OK LLP',
  contactPerson: 'Mr. Sharique Ahsan',
  phone: '99588 80822',
  phoneHref: 'tel:+919958880822',
  email: 'even8ok@gmail.com',
  emailHref: 'mailto:even8ok@gmail.com',
  tagline: 'Let your imagination fly',
  website: 'https://even8ok.com/',
  logo: '/images/logo.png',
  favicon: '/images/favicon.png',
  address:
    'TOWER-A, Spectrum Metro Phase-1, A-1620, Sector 75, Noida, Uttar Pradesh 201316',
  shortAddress: 'Spectrum Metro Phase-1, Sector 75, Noida, UP 201316',
  mapsEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3170.7301491255785!2d77.37959599999999!3d28.5766424!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x42fc5b6badf518f1%3A0xb7692c341d74fe1a!2sPV%20EVEN8OK%20LLP!5e0!3m2!1sen!2sin!4v1786102231098!5m2!1sen!2sin',
  mapsSatelliteUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3170.7301491255785!2d77.37959599999999!3d28.5766424!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x42fc5b6badf518f1%3A0xb7692c341d74fe1a!2sPV%20EVEN8OK%20LLP!5e1!3m2!1sen!2sin!4v1786102231098!5m2!1sen!2sin',
  mapsDirectUrl:
    'https://www.google.com/maps/search/?api=1&query=PV+EVEN8OK+LLP+Spectrum+Metro+Phase-1+Sector+75+Noida+201316',
  instagram: 'https://www.instagram.com/even8_ok/',
  privacyPolicy: 'https://even8ok.com/privacy-policy/',
  termsConditions: 'https://even8ok.com/terms-and-conditions/',
  itScenarioUrl: 'https://www.itscenario.com/',
};

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about-us' },
  { label: 'Services', href: '#our-services' },
  { label: 'Why Choose Us', href: '#why-choose-us' },
  { label: 'Our Process', href: '#our-process' },
  { label: 'Event Types', href: '#event-type' },
  { label: 'Contact Us', href: '#contact-us' },
];

export const ABOUT_HIGHLIGHTS = [
  'End-to-End Event Management',
  'Experienced Event Professionals',
  'Nationwide Execution',
  'Creative Production',
  'Technology-Driven Solutions',
];

export const ACHIEVEMENTS = [
  {
    value: 2000,
    suffix: '+',
    label: 'Events Managed',
    detail: 'Corporate conferences, summits, exhibitions, and brand showcases executed across India.',
  },
  {
    value: 100,
    suffix: 'k+',
    label: 'Attendees Served',
    detail: 'Delegates checked in, credentialed, and engaged seamlessly across live and hybrid venues.',
  },
  {
    value: 20,
    suffix: '+',
    label: 'Cities Covered',
    detail: 'Pan-India delivery network spanning Tier-1 metros and major convention destinations.',
  },
  {
    value: 50,
    suffix: '+',
    label: 'Client Satisfaction',
    detail: 'Long-term enterprise, healthcare, and institutional partners trusting EVEN8OK.',
  },
];

export const SERVICES = [
  {
    id: 'medical-conferences',
    title: 'Medical Conferences',
    description:
      'Scientific conferences, CME events, healthcare summits, and pharmaceutical meetings.',
    image: '/images/service-medical.jpg',
    tag: 'CME & Healthcare',
    span: 'md:col-span-2 md:row-span-2',
    deliverables: ['Scientific Program Desk', 'Dual-Projection AV', 'Pharma Expo Compliance'],
    overview:
      'We orchestrate high-precision medical conferences, CME conclaves, and national scientific summits where clinical rigor meets seamless hospitality. From abstract & speaker desk management to compliant pharma exhibition zones, every track runs right on schedule.',
    highlights: [
      'Scientific programme management – speaker sessions, abstracts, faculty schedules and session coordination.',
      'CME management – attendance tracking and digital CME certificates, subject to relevant accreditation requirements.',
      'Speaker management portal – faculty profiles, presentations, travel and accommodation coordination.',
      'Exhibitor management system – stall bookings, floor plans, sponsor packages and exhibitor leads.',
      'Abstract submission portal – online submission, review and acceptance workflows.',
      'Digital conference proceedings – e-books, abstracts and session materials.',
      'Live session management – streaming, recording and speaker interaction.',
      'Post-conference analytics – delegate, sponsor and session performance reports.',
    ],
    idealFor: ['Medical Associations', 'CME Summits', 'Pharma Symposia', 'Clinical Workshops'],
  },
  {
    id: 'corporate-conferences',
    title: 'Corporate Conferences',
    description: 'Professional conference planning with complete delegate management.',
    image: '/images/corporate-event.jpg',
    tag: 'Flagship',
    span: 'md:col-span-1',
    deliverables: ['Keynote Stage & AV', 'Delegate Management'],
    overview:
      'We manage the complete event experience using technology, AI, creativity, data and innovative solutions.',
    highlights: [
      'AI-powered event management',
      'Immersive event production',
      'Own event management software',
      'Hybrid event solutions',
      'Event content and social media studio',
      'Smart networking solutions',
      'Sustainable event management',
      'Event analytics and ROI reporting',
    ],
    idealFor: ['Leadership Summits', 'Annual Conventions', 'Partner Conferences', 'Industry Forums'],
  },
  {
    id: 'annual-meetings',
    title: 'Annual Meetings',
    description: 'Engaging employee meetings, town halls, and leadership events.',
    image: '/images/presentation.jpg',
    tag: 'Enterprise',
    span: 'md:col-span-1',
    deliverables: ['Town Hall Production', 'Executive Engagement'],
    overview:
      'We deliver an end-to-end conference experience — from pre-event planning to digital engagement, delegate management, sponsor ROI and post-event reporting.',
    deliveryGroups: [
      {
        title: '1. Smart registration and delegate experience',
        items: [
          'QR-based instant registration and check-in.',
          'Self-service badge printing kiosks.',
          'WhatsApp registration confirmation.',
          'AI-powered delegate helpdesk.',
          'Live attendance tracking.',
        ],
      },
      {
        title: '2. Dedicated conference mobile app',
        items: [
          'Complete event schedule.',
          'Speaker profiles and session details.',
          'Personalised agendas.',
          'Live notifications and announcements.',
          'Digital certificates and feedback.',
        ],
      },
      {
        title: '3. Live audience engagement',
        items: [
          'Live voting and polling.',
          'Ask-the-speaker questions.',
          'Interactive quizzes.',
          'Audience participation leaderboard.',
          'Digital feedback collection.',
        ],
      },
      {
        title: '4. Smart sponsorship and exhibitor solutions',
        items: [
          'Digital sponsor branding.',
          'QR-based lead scanning.',
          'Exhibitor lead dashboard.',
          'Digital stall booking.',
          'Sponsor visibility and engagement reports.',
          'Sponsor ROI reports.',
        ],
      },
      {
        title: '5. AI networking and matchmaking',
        items: [
          'Connect delegates with similar interests.',
          'Arrange one-to-one meetings.',
          'Connect doctors with industry partners.',
          'Recommend relevant sessions and exhibitors.',
        ],
      },
      {
        title: '6. Advanced AV and hybrid production',
        items: [
          'Multi-camera live production.',
          'International speaker connectivity.',
          'Simultaneous language interpretation.',
          'Session recordings.',
          'On-demand conference library.',
        ],
      },
      {
        title: '7. Same-day content production',
        items: [
          'Daily conference highlights.',
          'Speaker interview videos.',
          'Same-day Instagram reels.',
          'Professional photography.',
          'Social media publishing.',
          'Final conference aftermovie.',
        ],
      },
      {
        title: '8. Digital venue experience',
        items: [
          'Interactive digital signage.',
          'Digital venue maps.',
          'Session hall availability screens.',
          'Digital sponsor directories.',
          'Smart navigation and announcements.',
        ],
      },
    ],
    idealFor: ['Town Halls', 'AGMs', 'Sales Kickoffs', 'Employee Award Nights'],
  },
  {
    id: 'product-launches',
    title: 'Product Launches',
    description:
      'Create impactful product unveilings that generate attention and business opportunities.',
    image: '/images/service-product-launch.jpg',
    tag: 'Experiential',
    span: 'md:col-span-1',
    deliverables: ['Reveal Choreography', 'Media & Press Staging'],
    overview:
      'We offer premium product launch experiences to brands, manufacturers, startups, automobile companies, technology companies and FMCG businesses.',
    highlights: [
      '1. Holographic Product Reveal – Reveal a new product through holographic-style displays, transparent LED screens, dramatic lighting and synchronized audio.',
      '2. 360° Immersive Launch Room – Transform the venue into a branded experience using projection mapping, LED walls, surround sound and interactive visuals.',
      '3. AR and VR Product Experience – Let customers explore products virtually, experience features in 3D and interact with virtual product demonstrations.',
      '4. AI-Powered Personalised Experience – AI-powered product recommendations, personalised demonstrations, smart mirrors and interactive product discovery.',
      '5. Interactive Product Display – Touchscreen product catalogues, feature comparison screens, digital product configurators and self-guided demonstrations.',
    ],
    idealFor: ['Brands & Manufacturers', 'Startups', 'Automobile', 'Technology', 'FMCG Businesses'],
  },
  {
    id: 'exhibitions-trade-shows',
    title: 'Exhibitions & Trade Shows',
    description:
      'Complete exhibition planning, booth management, branding, and visitor engagement.',
    image: '/images/service-exhibition.jpg',
    tag: 'Expo & Pavilions',
    span: 'md:col-span-1',
    deliverables: ['Custom Stall Fabrication', 'Visitor Flow & Lead Capture'],
    overview:
      '360° Exhibition & Trade Show Solutions — Build. Connect. Engage. Generate Business. Complete exhibition management, technology, fabrication, visitor engagement and exhibitor ROI solutions.',
    deliveryGroups: [
      {
        title: '1. Interactive Digital Exhibition Floor Plan',
        items: [
          'Live digital stall map.',
          'Search exhibitors by company or category.',
          'Mobile navigation to each stall.',
          'Digital hall directories.',
          'Real-time stall availability.',
        ],
      },
      {
        title: '2. AI-Powered B2B Matchmaking',
        items: [
          'Match buyers with relevant exhibitors.',
          'Schedule business meetings.',
          'Buyer and seller profiles.',
          'Automated meeting reminders.',
          'Qualified buyer programmes.',
        ],
      },
      {
        title: '3. Smart Visitor Management',
        items: [
          'QR registration and entry.',
          'Self-service badge printing.',
          'Smart visitor passes.',
          'VIP and hosted buyer registration.',
          'Real-time visitor analytics.',
        ],
      },
      {
        title: '4. Modular and Sustainable Stall Fabrication',
        items: [
          'Reusable modular exhibition stands.',
          'Premium customised booths.',
          'Eco-friendly fabrication materials.',
          'Rental furniture and structures.',
          'Quick installation and dismantling.',
        ],
      },
      {
        title: '5. Digital Exhibition Branding',
        items: [
          'Interactive LED displays.',
          'Digital sponsor walls.',
          '3D product presentations.',
          'Digital signage and directories.',
          'Immersive projection mapping.',
        ],
      },
      {
        title: '6. Exhibitor Lead Generation System',
        items: [
          'Scan visitor QR badges.',
          'Collect business enquiries.',
          'Categorise potential buyers.',
          'Assign leads to sales teams.',
          'Export leads and follow-up reports.',
        ],
      },
      {
        title: '7. Hybrid Exhibition Platform',
        items: [
          'Virtual exhibitor booths.',
          'Online product catalogues.',
          'Live product demonstrations.',
          'Virtual business meetings.',
          'Post-event digital exhibition access.',
        ],
      },
      {
        title: '8. Exhibition Media & Marketing Studio',
        items: [
          'Exhibitor interviews.',
          'Daily exhibition highlights.',
          'Social media reels.',
          'Product launch videos.',
          'Press and media coverage.',
          'Post-show promotional videos.',
        ],
      },
    ],
    idealFor: ['Trade Expos', 'MedTech Pavilions', 'B2B Showcases', 'Industry Fairs'],
  },
  {
    id: 'hybrid-virtual-events',
    title: 'Hybrid & Virtual Events',
    description:
      'Deliver engaging digital experiences with advanced streaming and audience interaction.',
    image: '/images/service-hybrid.jpg',
    tag: 'Broadcast',
    span: 'md:col-span-1',
    deliverables: ['Multi-Cam HD Streaming', 'Live Q&A & Polling'],
    overview:
      '360° Hybrid & Virtual Event Solutions — Connect People. Create Experiences. Expand Reach. End-to-end virtual production, digital platforms, interactive experiences and audience analytics.',
    deliveryGroups: [
      {
        title: '1. Professional Hybrid Event Production',
        items: [
          'Multi-camera live production.',
          'Remote speaker integration.',
          'Live audience and online audience interaction.',
          'Broadcast-quality audio and video.',
          'Backup internet and streaming systems.',
          'Multi-platform broadcasting.',
        ],
      },
      {
        title: '2. 3D Virtual Event Environment',
        items: [
          'Virtual conference lobby.',
          '3D exhibition halls.',
          'Virtual sponsor booths.',
          'Digital networking spaces.',
          'Interactive product showcases.',
          'Custom branded virtual venues.',
        ],
      },
      {
        title: '3. AI Virtual Event Assistant',
        items: [
          '24/7 attendee chatbot.',
          'Registration support.',
          'Speaker and session information.',
          'Automated reminders.',
          'Personalised session recommendations.',
          'AI-generated event summaries.',
        ],
      },
      {
        title: '4. Interactive Virtual Audience Engagement',
        items: [
          'Live polls and voting.',
          'Question-and-answer sessions.',
          'Online quizzes.',
          'Audience competitions.',
          'Digital networking activities.',
          'Real-time feedback.',
        ],
      },
      {
        title: '5. Virtual Networking & B2B Meetings',
        items: [
          'One-to-one video meetings.',
          'AI-based attendee matchmaking.',
          'Virtual meeting rooms.',
          'Business appointment scheduling.',
          'Digital business card exchange.',
          'Exhibitor-to-buyer connections.',
        ],
      },
      {
        title: '6. AI Language Translation & Accessibility',
        items: [
          'Live captions.',
          'Multi-language subtitles.',
          'Live interpretation.',
          'Recorded session transcripts.',
          'Accessible content for hearing-impaired attendees.',
          'Translated event materials.',
        ],
      },
      {
        title: '7. Virtual Sponsorship & Exhibition Management',
        items: [
          'Branded virtual booths.',
          'Sponsor video presentations.',
          'Digital advertising placements.',
          'Virtual product demonstrations.',
          'Sponsor lead collection.',
          'Exhibitor engagement reports.',
        ],
      },
      {
        title: '8. On-Demand Content Studio',
        items: [
          'Recorded session library.',
          'Automated video chapters.',
          'AI-generated short clips.',
          'Speaker interview editing.',
          'Downloadable presentations.',
          'Post-event learning portal.',
        ],
      },
      {
        title: '9. Advanced Event Analytics',
        items: [
          'Live attendance dashboard.',
          'Session-wise engagement.',
          'Average watch duration.',
          'Sponsor interaction reports.',
          'Virtual booth visits.',
          'Lead generation and conversion reporting.',
        ],
      },
    ],
    idealFor: ['Global Town Halls', 'Hybrid Conferences', 'Virtual Summits', 'Webinars'],
  },
  {
    id: 'event-registration',
    title: 'Event Registration',
    description:
      'Online registration, QR check-in, badge printing, attendee tracking, and reporting.',
    image: '/images/service-registration.jpg',
    tag: 'Event Tech',
    span: 'md:col-span-1',
    deliverables: ['Instant QR Passes', 'On-Spot Badge Kiosks'],
    overview:
      '360° Smart Event Registration Solutions — Register. Connect. Experience. Complete digital registration, visitor management, smart access and attendee intelligence.',
    deliveryGroups: [
      {
        title: '1. Smart Online Registration Portal',
        items: [
          'Custom branded registration website.',
          'Multiple registration categories.',
          'VIP, delegate, speaker and exhibitor registration.',
          'Early-bird and group registration.',
          'Automatic confirmation emails.',
          'Registration analytics.',
        ],
      },
      {
        title: '2. AI-Powered Registration Assistant',
        items: [
          'WhatsApp registration assistant.',
          '24/7 attendee queries.',
          'Automated registration guidance.',
          'Personalised registration recommendations.',
          'Automatic reminders and follow-ups.',
          'Multilingual assistance.',
        ],
      },
      {
        title: '3. Self-Service Check-in Kiosks',
        items: [
          'QR code scanning.',
          'Instant badge printing.',
          'Self-service registration confirmation.',
          'Reduced registration queues.',
          'Automatic check-in records.',
          'Separate VIP and speaker counters.',
        ],
      },
      {
        title: '4. Smart RFID & NFC Badges',
        items: [
          'Contactless entry.',
          'Session access management.',
          'Exhibition access tracking.',
          'Networking through smart badges.',
          'Controlled VIP access.',
          'Optional cashless event integration.',
        ],
      },
      {
        title: '5. Integrated Payment & Billing System',
        items: [
          'UPI, cards and net banking.',
          'Automatic invoices and receipts.',
          'GST invoice generation.',
          'Refund and cancellation management.',
          'Group booking payments.',
          'Payment reconciliation reports.',
        ],
      },
      {
        title: '6. Personalised Digital & Printed Badges',
        items: [
          'QR-enabled badges.',
          'Digital event passes.',
          'Custom branding.',
          'Delegate category identification.',
          'Speaker and exhibitor badges.',
          'Digital business cards.',
        ],
      },
      {
        title: '7. Real-Time Registration Dashboard',
        items: [
          'Live registration count.',
          'Paid and unpaid delegates.',
          'Attendee category reports.',
          'Check-in status.',
          'Walk-in registration.',
          'Daily attendance reports.',
        ],
      },
      {
        title: '8. Personalised Delegate Experience',
        items: [
          'Personal event schedule.',
          'Session booking.',
          'Workshop registration.',
          'Digital certificates.',
          'Networking and meeting requests.',
          'Event notifications.',
        ],
      },
    ],
    idealFor: ['High-Volume Conferences', 'Trade Shows', 'VIP Guest Lists', 'CME Tracking'],
  },
  {
    id: 'venue-hospitality',
    title: 'Venue & Hospitality',
    description:
      'Venue sourcing, accommodation, transportation, catering, and guest management.',
    image: '/images/service-venue.jpg',
    tag: 'Concierge',
    span: 'md:col-span-2',
    deliverables: ['5-Star Venue Sourcing', 'VIP Transfers & Room Blocks', 'Gala Dining'],
    overview:
      'Venue & Hospitality 360 — We offer a complete Venue & Guest Experience Management Division that handles everything from venue selection to personalised delegate hospitality.',
    deliveryGroups: [
      {
        title: '1. AI-powered venue sourcing',
        items: [
          'Venue recommendations based on budget, capacity and location.',
          'Compare hotels, convention centres and banquet halls.',
          'Shortlist venues with facilities, room capacity and layouts.',
          'Digital venue comparison reports.',
        ],
      },
      {
        title: '2. 3D venue planning and virtual tours',
        items: [
          '3D ballroom previews before booking.',
          'Digital seating and stage-layout planning.',
          'Exhibition and registration-area mapping.',
          'Virtual venue inspection for clients.',
        ],
      },
      {
        title: '3. Complete venue production coordination',
        items: [
          'Ballroom, conference hall and breakout-room management.',
          'Stage, LED, lighting and sound coordination.',
          'Branding, signage and wayfinding.',
          'Vendor and hotel coordination.',
        ],
      },
      {
        title: '4. Smart catering and F&B management',
        items: [
          'Digital food preference collection.',
          'Vegetarian, vegan and allergy-aware meal options.',
          'QR-based meal coupons.',
          'Live meal-count and wastage monitoring.',
          'VIP dining and speaker hospitality.',
        ],
      },
      {
        title: '5. Airport & railway hospitality',
        items: [
          'Airport pickup and drop.',
          'Meet-and-greet desk.',
          'Chauffeur and transport coordination.',
        ],
      },
      {
        title: '6. VIP guest experience',
        items: [
          'Personalised welcome kits.',
          'Dedicated VIP coordinators.',
          'Speaker and international faculty assistance.',
        ],
      },
      {
        title: '7. Smart room management',
        items: [
          'Online room booking portal.',
          'Room allocation and occupancy dashboard.',
          'Automated check-in information.',
        ],
      },
      {
        title: '8. Digital hospitality desk',
        items: [
          'WhatsApp guest assistance.',
          'Live event and transport updates.',
          'Helpdesk and complaint tracking.',
        ],
      },
      {
        title: '9. Delegate concierge',
        items: [
          'Personal event itinerary.',
          'Local travel and restaurant guidance.',
          'Special guest assistance.',
        ],
      },
      {
        title: '10. Social and networking experiences',
        items: [
          'Gala dinners and networking evenings.',
          'Cultural performances.',
          'City tours and curated experiences.',
        ],
      },
      {
        title: 'Special Services for Medical Conferences',
        fullWidth: true,
        items: [
          'International faculty management – flight coordination, airport pickup, hotel booking and personal assistance.',
          'Doctor accommodation portal – online room booking, check-in details and room allocation.',
          'Faculty hospitality desk – dedicated support for speakers, chairpersons and international guests.',
          'CME hospitality packages – accommodation, meals, transfers and conference access coordination.',
          'Medical conference dining – customised menus, dietary preferences and faculty dining.',
          'Speaker lounge management – refreshments, private meeting areas and session coordination.',
          'Destination experiences – local sightseeing and cultural evenings for international delegates.',
        ],
      },
      {
        title: 'Premium Services',
        fullWidth: true,
        items: [
          'Hospitality 360 Digital Portal – One portal for room bookings, airport transfers, guest details, itineraries and support.',
          'Personalised Guest Journey – Each guest receives a personalised welcome message, event schedule, transport details and room information.',
          'Experience Lounge – Premium networking lounge, coffee bar, refreshments and private meeting spaces.',
          'Green Hospitality – Digital menus, reusable bottles, local food sourcing and food-waste tracking.',
        ],
      },
    ],
    idealFor: ['Destination Conferences', 'VIP Delegations', 'Gala Dinners', 'Multi-City Roadshows'],
  },
];

export const WHY_CHOOSE_US = [
  {
    number: '01',
    title: 'Strategic Planning',
    description: 'Every event begins with a detailed execution roadmap.',
  },
  {
    number: '02',
    title: 'Creative Experiences',
    description: 'Unique concepts that leave lasting impressions.',
  },
  {
    number: '03',
    title: 'Flawless Execution',
    description: 'Disciplined on-ground precision from load-in to closing ceremony.',
  },
  {
    number: '04',
    title: 'Technology Integration',
    description:
      'Digital registration, event apps, QR check-ins, analytics, and attendee engagement.',
  },
  {
    number: '05',
    title: 'Dedicated Team',
    description: 'One point of contact from planning to execution.',
  },
  {
    number: '06',
    title: 'Budget Optimization',
    description: 'Maximum impact without unnecessary costs.',
  },
];

export const FEATURED_EVENTS = [
  {
    id: 'yosicon-medical-summit',
    category: 'Medical Conferences',
    title: 'YOSICON 2026 & Scientific Conclaves',
    location: 'Multi-Track Convention Center',
    summary:
      'Full-scale scientific conference production featuring keynote halls, live clinical presentations, delegate registration, and sponsor exhibition zones.',
    highlights: ['Keynote Stage & Dual Projection', 'Scientific Delegate Desk', 'Pharma Expo Pavilions'],
    image: '/images/service-medical.jpg',
    featuredCrop: 'object-center',
  },
  {
    id: 'healthcare-expo-booths',
    category: 'Exhibitions & Trade Shows',
    title: 'Global MedTech & Surgical Optics Pavilions',
    location: 'Exhibition Floor & Brand Zones',
    summary:
      'Custom architectural exhibition booths and illuminated product showcases designed for international healthcare and surgical vision leaders.',
    highlights: ['Custom Modular Fabrication', 'Backlit Brand Displays', 'Lead & Visitor Flow'],
    image: '/images/service-exhibition.jpg',
    featuredCrop: 'object-center',
  },
  {
    id: 'enterprise-leadership-gala',
    category: 'Corporate Conferences & Awards',
    title: 'Enterprise Leadership Summit & Award Night',
    location: 'Five-Star Convention Ballroom',
    summary:
      'High-impact executive conference seamlessly transitioning into an evening awards gala with curated hospitality and VIP speaker management.',
    highlights: ['Executive Keynote Production', 'Awards Ceremony Staging', 'VIP Hospitality & Transfers'],
    image: '/images/banner.jpg',
    featuredCrop: 'object-center',
  },
];

export const TESTIMONIALS = [
  {
    quote:
      'EVEN8OK handled every aspect of our annual conference with exceptional professionalism. The entire experience—from planning to execution—was seamless.',
    author: 'Corporate Client',
    role: 'Annual Corporate Conference Engagement',
    tag: 'Verified Client Feedback',
  },
  {
    quote:
      'From concept development and venue sourcing to QR-enabled delegate check-ins, exhibition booths, and on-ground hospitality, every detail is unified under one dedicated point of contact.',
    author: 'EVEN8OK Delivery Standard',
    role: 'End-to-End Conference & Exhibition Production',
    tag: 'Execution Guarantee',
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Discovery',
    shortLabel: 'Discovery',
    headline: 'Understanding your objectives, audience, and expectations.',
    details:
      'We align on business goals, delegate profile, stakeholder expectations, and success metrics before drafting the event blueprint.',
    deliverables: ['Brief & Objective Audit', 'Audience Mapping', 'Feasibility & Scope'],
  },
  {
    step: '02',
    title: 'Planning',
    shortLabel: 'Planning',
    headline: 'Venue selection, budgeting, timelines, vendors, and logistics.',
    details:
      'Comprehensive run-of-show timelines, transparent budget allocation, hotel & convention negotiations, and vendor orchestration.',
    deliverables: ['Venue & Room Blocks', 'Master Production Schedule', 'Budget Optimization'],
  },
  {
    step: '03',
    title: 'Design',
    shortLabel: 'Design',
    headline: 'Creative concepts, branding, stage design, and attendee experience.',
    details:
      'Spatial 3D stage renders, environmental branding, digital registration touchpoints, and curated touchpoints that bring your brand alive.',
    deliverables: ['Stage & Spatial Branding', 'Registration & Badge UI', 'Show Flow Scripting'],
  },
  {
    step: '04',
    title: 'Execution',
    shortLabel: 'Execution',
    headline: 'Professional event management from setup to closing ceremony.',
    details:
      'Dedicated show-callers, AV engineers, registration kiosks, hospitality concierges, and rapid response teams managing every live minute.',
    deliverables: ['On-Site Command Center', 'QR Check-in & Badging', 'Live AV & Hospitality'],
  },
  {
    step: '05',
    title: 'Reporting',
    shortLabel: 'Reporting',
    headline: 'Post-event analytics, attendee insights, and performance reporting.',
    details:
      'Actionable attendance heatmaps, session engagement metrics, financial reconciliation, and executive debrief reports.',
    deliverables: ['Attendance & Scan Logs', 'Session Analytics', 'Final Cost Reconciliation'],
  },
];

export const EVENT_TYPES = [
  { name: 'Medical Conferences', group: 'Healthcare' },
  { name: 'Corporate Conferences', group: 'Corporate' },
  { name: 'Annual Meetings', group: 'Enterprise' },
  { name: 'Business Summits', group: 'Executive' },
  { name: 'Dealer Meets', group: 'Channel' },
  { name: 'Award Ceremonies', group: 'Gala' },
  { name: 'Product Launches', group: 'Brand' },
  { name: 'Training Programs', group: 'L&D' },
  { name: 'Leadership Meets', group: 'Executive' },
  { name: 'Trade Shows', group: 'Expo' },
  { name: 'Exhibitions', group: 'Expo' },
  { name: 'Hybrid Events', group: 'Digital' },
  { name: 'Virtual Conferences', group: 'Digital' },
  { name: 'Networking Events', group: 'Community' },
  { name: 'Government Events', group: 'Institutional' },
  { name: 'Association Conferences', group: 'Institutional' },
];
