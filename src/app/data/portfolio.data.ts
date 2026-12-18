export interface HomeSection {
  id: string;
  order: number;
  label: string;
}

export const HOME_SECTIONS: HomeSection[] = [
  { id: 'home', order: 1, label: 'Hero' },
  { id: 'works', order: 2, label: 'Selected Works' },
  { id: 'case-study', order: 3, label: 'Case Study' },
  { id: 'capabilities', order: 4, label: 'What I Do' },
  { id: 'toolkit', order: 5, label: 'Tech Stack' },
  { id: 'experience', order: 6, label: 'Experience' },
  { id: 'about', order: 7, label: 'About' },
  { id: 'contact', order: 8, label: 'Contact' },
];

export const HOME_SECTION_COUNT = HOME_SECTIONS.length;

/** Flagship builds surfaced in Selected Works + expanded in Case Studies. */
export const FEATURED_PROJECTS: { name: string; platform: 'web' | 'mobile' }[] = [
  { name: 'Blooms & Brews', platform: 'mobile' },
  { name: 'Blooms & Brews Admin', platform: 'web' },
  { name: 'BagVision', platform: 'web' },
  { name: 'BurgerBot', platform: 'web' },
  { name: 'Label Detection', platform: 'web' },
  { name: 'HRM', platform: 'web' },
];

export interface CaseStudyLink {
  label: string;
  url: string;
}

export interface CaseStudySpotlight {
  name: string;
  tagline: string;
  role: string;
  platforms: string;
  stack: string[];
  problem: string;
  solution: string;
  result: string;
  metrics: { value: string; label: string }[];
  laptopImage: { src: string; alt: string };
  phoneImage: { src: string; alt: string };
  links: CaseStudyLink[];
}

// Built from the Blooms & Brews mobile + admin project entries above and details confirmed by the owner:
// 3 stores, ~20 staff, previously managed in Excel, owner defined requirements, designed UI and architecture.
export const CASE_STUDY_SPOTLIGHT: CaseStudySpotlight = {
  name: 'Blooms & Brews',
  tagline: 'One brand, two products: a customer app and the admin portal that replaced Excel',
  role: 'Tech Lead · UI/UX & Developer',
  platforms: 'iOS · Android · Web',
  stack: ['Flutter', 'Dart', 'Riverpod', 'Angular', 'GraphQL', 'Auth0', 'Clean Architecture'],
  problem:
    'A coffee and flower chain with 3 stores and about 20 staff ran its menu, orders, members, promotions and timesheets on Excel spreadsheets.',
  solution:
    'I owned it from idea to release: defined the requirements, met the client, designed the UI and chose the architecture. Then I built a Flutter customer app (ordering, an AI flower assistant, vouchers, bank QR payment) and an Angular admin portal where staff manage the menu, orders, members, promotions, timesheets and reports.',
  result:
    'The customer app is live on the App Store and Google Play, and about 20 staff across 3 stores now run daily work from the admin portal instead of spreadsheets.',
  metrics: [
    { value: '3', label: 'Stores' },
    { value: '~20', label: 'Staff users' },
    { value: '2', label: 'Products shipped' },
  ],
  laptopImage: {
    src: 'images/blooms-admin-bouquets.jpg',
    alt: 'Blooms Admin portal showing the bouquet list with search, filters and product photos',
  },
  phoneImage: {
    src: 'images/blooms-app-home.jpg',
    alt: 'Blooms & Brews customer app home screen',
  },
  links: [
    { label: 'App Store', url: 'https://apps.apple.com/vn/app/blooms-brews/id6798751721' },
    { label: 'Google Play', url: 'https://play.google.com/store/apps/details?id=com.bloomsnbrews.app' },
  ],
};

export interface CapabilityGroup {
  title: string;
  icon: string;
  bullets: string[];
}

export const CAPABILITIES: CapabilityGroup[] = [
  {
    title: 'Web',
    icon: '</>',
    bullets: ['Angular · Vue.js · TypeScript', 'Responsive UI · Design Systems', 'GraphQL'],
  },
  {
    title: 'Mobile',
    icon: '📱',
    bullets: ['Flutter · Dart', 'iOS · Android', 'Clean Architecture'],
  },
  {
    title: 'Product',
    icon: '💡',
    bullets: ['Architecture · API Integration', 'Technical Planning', 'Technical Leadership'],
  },
];

export interface BeyondCodeItem {
  label: string;
  description: string;
  icon: string;
}

// TODO: replace with your real interests — this is generic placeholder copy.
export const BEYOND_CODE: BeyondCodeItem[] = [
  { label: 'Coffee', description: 'Good coffee, better days.', icon: '☕' },
  { label: 'Flowers', description: 'Because life is more colorful with flowers.', icon: '💐' },
  { label: 'Photography', description: 'Capturing moments off-screen.', icon: '📷' },
  { label: 'Building Things', description: 'Side projects and tinkering for the fun of it.', icon: '🛠️' },
];

export interface ExtraTool {
  name: string;
  abbr: string;
  color: string;
  dark?: boolean;
}

export const EXTRA_TOOLS: ExtraTool[] = [
  { name: 'GraphQL', abbr: 'GQ', color: '#E535AB' },
  { name: 'Firebase', abbr: 'FB', color: '#FFCA28', dark: true },
  { name: 'Auth0', abbr: 'A0', color: '#EB5424' },
  { name: 'Nx', abbr: 'Nx', color: '#143055' },
];

export const PORTFOLIO = {
  name: 'Nguyễn Thành Nam',
  title: 'Web & Mobile Developer',
  tagline: 'I build digital products from idea to production.',
  about: `Web & Mobile Developer delivering scalable digital products across web and mobile platforms. Progressed from developer to Tech Lead, with a track record of driving technical direction, mentoring development teams, and managing end-to-end project delivery. Experienced in client requirements gathering, UX/UI shaping, and taking products from concept through to production release.`,

  contact: {
    email: 'thanhnamntn96@gmail.com',
    phone: '0976 579 731',
    linkedin: 'https://www.linkedin.com/in/nam-nguyen-thanh-11022a16b/',
    github: 'https://github.com/thanhnamntn',
  },

  stats: [
    { value: '4+', label: 'Years as Tech Lead' },
    { value: '2', label: 'Tech Domains' },
  ],

  skills: [
    { name: 'TypeScript', abbr: 'TS', category: 'Language', color: '#3178C6' },
    { name: 'JavaScript', abbr: 'JS', category: 'Language', color: '#F7DF1E', dark: true },
    { name: 'Dart', abbr: 'Dt', category: 'Language', color: '#0175C2' },
    { name: 'Angular', abbr: 'NG', category: 'Framework', color: '#DD0031' },
    { name: 'Vue.js', abbr: 'VU', category: 'Framework', color: '#42B883' },
    { name: 'Flutter', abbr: 'FL', category: 'Framework', color: '#54C5F8', dark: true },
    { name: 'UX / UI Design', abbr: 'UX', category: 'Design', color: '#EC4899' },
    { name: 'Req. Analysis', abbr: 'RA', category: 'Management', color: '#F59E0B', dark: true },
    { name: 'Technical Leadership', abbr: 'TL', category: 'Management', color: '#8B5CF6' },
    { name: 'Client Relations', abbr: 'CR', category: 'Management', color: '#06B6D4', dark: true },
    { name: 'Project Deployment', abbr: 'PD', category: 'Management', color: '#10B981' },
  ],

  experience: [
    {
      company: 'GoldenEye Technologies',
      role: 'Tech Lead',
      period: '2022 – Present',
      current: true,
      bullets: [
        'Lead a cross-functional team of developers across web and mobile projects',
        'Architect scalable solutions using Angular and Flutter for enterprise clients',
        'Collaborate directly with clients to gather and refine project requirements',
        'Oversee end-to-end delivery from planning, design, development to production',
        'Experienced in releasing mobile apps to the Google Play Store (Android) and Apple App Store (iOS), including TestFlight distribution',
        'Conduct code reviews and establish best practices to maintain code quality',
        'Mentor junior developers, driving team growth and technical excellence',
      ],
      tech: ['Angular', 'Flutter'],
    },
    {
      company: 'GoldenEye Technologies',
      role: 'Web & Mobile Developer',
      period: '2019 – 2022',
      current: false,
      bullets: [
        'Built responsive web applications using Angular and Vue.js with TypeScript',
        'Developed cross-platform mobile applications with Flutter and Dart',
        'Contributed to UX/UI design, creating intuitive and user-centered interfaces',
        'Participated in client meetings for requirements gathering and project updates',
        'Deployed and maintained applications across production environments',
      ],
      tech: ['Angular', 'Vue.js', 'TypeScript', 'Flutter', 'Dart'],
    },
  ],

  education: [
    {
      school: 'Ho Chi Minh City University of Technology and Education',
      schoolVi: 'Đại học Sư phạm Kỹ thuật TP.HCM',
      degree: 'Bachelor of Engineering',
      field: 'Information Technology',
    },
  ],

  projects: [
    {
      name: 'Blooms & Brews',
      category: 'Mobile Ordering App — Coffee & Flower Shop Chain',
      platform: 'mobile',
      image: 'images/blooms-app-home.jpg',
      imageAlt: 'Blooms & Brews app home screen with store selector, stories and daily bouquet showcase',
      imagePosition: 'top center',
      links: [
        { label: 'App Store', url: 'https://apps.apple.com/vn/app/blooms-brews/id6798751721' },
        { label: 'Google Play', url: 'https://play.google.com/store/apps/details?id=com.bloomsnbrews.app' },
      ],
      description:
        'Customer app for a coffee and flower shop chain on Android and iOS, with English and Vietnamese support. I defined the requirements, designed the UI and built the features — from ordering and checkout to an AI flower assistant.',
      highlights: [
        'End-to-end ownership: met with clients, wrote the requirements, designed the screens and interactions, developed the features in Flutter, and reviewed code for the team',
        'Part of a full ecosystem for one brand: this customer app (Flutter) plus the Blooms & Brews Admin portal (Angular) that staff use to run menu, orders and promotions',
        'Shipped to production — live on both the Google Play Store (Android) and the Apple App Store (iOS)',
        'Ordering: coffee & drinks with modifier groups and combos; flowers by bouquet style (wrapping paper, vase, wicker basket) with accessory customization, cart and reorder',
        'AI flower assistant: a guided chat that asks about the occasion and streams bouquet recommendations, lets users edit flowers/accessories and preview a generated bouquet illustration',
        '"Today\'s flower stand" story: draw and annotate on live display-stand photos (pen, eraser, undo), then export high-res images to share or save to the gallery',
        'Checkout: delivery or pickup with lead-time and opening-hour rules, saved addresses, vouchers & promotions, online payment via WebView with deep-link return and bank QR (VietQR)',
        'Account & orders: order history and status tracking, delivery photo viewer, order rating, saved addresses, EN/VI switch and account removal',
        'Clean Architecture with Riverpod 3 (Notifier, sealed states) and a check script enforcing layer dependencies; Auth0 with secure token storage; GraphQL/JSON mapped to typed models and domain entities; mock mode for backend-free development',
        'Handled store releases for both platforms: Fastlane pipeline for Google Play with a signed release build and documented setup, plus iOS App Store submission',
        'Used Claude Code to accelerate and streamline the development workflow — building AI-assisted tooling for code scaffolding, layer-rule checks and review',
      ],
      tech: ['Flutter', 'Dart', 'Riverpod', 'go_router', 'GraphQL', 'Auth0', 'easy_localization', 'flutter_secure_storage', 'InAppWebView', 'flutter_test / Mocktail', 'Git', 'GitHub', 'Claude Code'],
      role: 'Tech Lead · UI/UX & Developer',
    },
    {
      name: 'Blooms & Brews Admin',
      category: 'Back-office Admin Portal — Coffee & Flower Shop Chain',
      platform: 'web',
      image: 'images/blooms-admin-bouquets.jpg',
      imageAlt: 'Blooms Admin bouquet list with search, filters and product photos',
      description:
        'One back-office portal replacing Excel spreadsheets for a 3-store coffee and flower chain — about 20 staff manage menu, orders, members, promotions, timesheets and reports in one place.',
      highlights: [
        'Replaced Excel-based operations with a single system used by ~20 staff across 3 stores',
        'End-to-end ownership: identified the problem, met with the client, defined the product concept and requirements, designed the UI, built and deployed it, and reviewed code for the team',
        'Companion to the Blooms & Brews customer app (Flutter): staff manage the menu, vouchers and orders here, and customers see them in the mobile app — one brand, two platforms, both led by me',
        'Owned the architecture end to end: Clean Architecture (domain / data / presentation) with use cases, repositories and DTO-to-entity mappers over a GraphQL API, so UI and backend can evolve independently',
        'Built 8 feature areas: product catalog (flowers, bouquets, beverages, bread, combos, side items, ingredients), orders, members & tiers, promotions, staff & timesheets, stores, transactions and reports',
        'Auth0 authentication with route guards and permission-based access per role',
        'Delivered reports for sales, peak hours, products, promotions, staff shifts and payment reconciliation',
        'Modern Angular 22 stack: standalone components, signals, lazy-loaded feature routes, Signal Forms, Tailwind CSS v4 and Spartan UI',
        'Used Claude Code to accelerate scaffolding and keep code consistent with project conventions',
      ],
      tech: ['Angular 22', 'TypeScript', 'Signals', 'Tailwind CSS', 'Spartan UI', 'GraphQL', 'Auth0', 'Vitest', 'Nx', 'Claude Code'],
      role: 'Tech Lead · UI/UX & Developer',
    },
    {
      name: 'Label Detection',
      category: 'AI Vision — Pallet & Label Verification',
      platform: 'web',
      description:
        'A web control room for an AI vision system that inspects pallets of bagged products on the production line: it reads each label with OCR, verifies it against the expected product and shows a live pass/fail result from the camera feed.',
      highlights: [
        'End-to-end ownership: met with clients, defined the requirements, designed the UI, built and deployed the product, and reviewed code for the team',
        'Live camera view over WebSocket: original vs detected image, pallet position, product, lot number, net weight, OCR text, confidence and pass/fail result, with connection status, robot status and an emergency-stop state',
        'Per-pallet system configuration: detection thresholds (object, group and OCR confidence), pallet geometry, stacking layout and individual bag dimensions used to compute capacity, with permission-based locking and live apply to the running system',
        'AI training workflow: capture reference images from the camera, queue products for training, review training history and results, and group related products so one OCR setup serves a whole group',
        'OCR region tools: draw the text and lot-number regions directly on the reference image, pick the OCR language and preview the read before saving',
        'Product and bag management with reference photos and min/max weight rules, plus user and group management with permission-based actions and EN/VI support',
        'Angular 21 with signals and NgRx SignalStore on a Clean Architecture (entities, use cases, abstract repositories and datasources) over GraphQL, REST and WebSocket, with a custom design system built to WCAG AA accessibility rules',
      ],
      tech: ['Angular', 'TypeScript', 'NgRx SignalStore', 'WebSocket', 'GraphQL', 'PrimeNG', 'Tailwind CSS', 'Vitest'],
      role: 'Tech Lead · UI/UX & Developer',
    },
    {
      name: 'BurgerBot POS',
      category: 'Restaurant Point of Sale',
      platform: 'mobile',
      description:
        'A full-featured Flutter POS app for restaurant operations — covering table management, order taking, payment processing, tip calculation, and thermal receipt/kitchen-ticket printing via Bluetooth and LAN printers.',
      highlights: [
        'End-to-end ownership: met with clients, defined the requirements, designed the UI, built and deployed the product, and reviewed code for the team',
        'Distributed to internal users via TestFlight (iOS) for in-house restaurant operations',
        'Built end-to-end POS workflow: table check-in → order taking → payment → receipt printing',
        'Integrated Bluetooth & LAN thermal printers (ESC/POS + Star Xpand) for kitchen tickets and guest checks',
        'Implemented Auth0 OAuth 2.0 with multi-environment support (dev/production) and Firebase Remote Config',
        'Architected with clean architecture: Entity → Interactor → Presenter → View separation with Provider',
      ],
      tech: ['Flutter', 'Dart', 'Provider', 'GraphQL', 'Auth0', 'Firebase', 'ESC/POS Printer', 'Bluetooth'],
      role: 'Tech Lead · UI/UX & Developer',
    },
    {
      name: 'BagVision',
      category: 'Logistics & Warehouse Counting',
      platform: 'mobile',
      description:
        'A Flutter mobile app for warehouse staff to count and inspect shipment containers on-site — capturing bag counts, recording defects with photos, and performing pre/post loading verification workflows.',
      highlights: [
        'End-to-end ownership: met with clients, defined the requirements, designed the UI, built and deployed the product, and reviewed code for the team',
        'Built container counting workflow with pre-loading and post-loading verification dialogs',
        'Integrated device camera for real-time defect photo capture during inspection',
        'Implemented offline-resilient architecture with connectivity detection and local token persistence',
        'Delivered landscape-optimized UI with pallet table views for warehouse tablet usage',
      ],
      tech: ['Flutter', 'Dart', 'Provider', 'GraphQL', 'Camera', 'SharedPreferences', 'RxDart'],
      role: 'UI/UX & Developer',
    },
    {
      name: 'Nexus',
      category: 'Multi-tenant Manufacturing ERP',
      platform: 'web',
      description:
        'A large-scale ERP that runs a manufacturer end to end — from quotes and sales orders to bills of materials, production scheduling, procurement, warehouse and quality inspection — built multi-tenant with role-based access and bilingual EN/VI support.',
      highlights: [
        'End-to-end ownership: met with clients, defined the requirements, designed the UI, built and deployed the product, and reviewed code for the team',
        'Architected 9+ modules across the manufacturing lifecycle: Sales (customers, quotes, sales orders with status tracking, combined orders and amendments), BOM, Production Planning, Procurement, Warehouse, Measurement, Quality and Resources',
        'Quality management: configurable inspection templates with drag-and-drop custom fields and inspection points, linked non-conformances, inspection logging and timeslot scheduling',
        'Production scheduling: manufacturing-order sidebar, production order planning and schedule cards that distinguish estimated from in-production work, with configurable colors',
        'Warehouse and supply chain: bin management, material master data, product variants and supplier management with their materials',
        'Multi-tenant authentication (Auth0) with role-based module visibility per tenant, LaunchDarkly feature flags for progressive rollouts and Firebase push notifications',
        'Vue 3 + TypeScript with Pinia, Apollo/GraphQL and PrimeVue, organized as one self-contained module per business service inside an Nx monorepo'
      ],
      tech: ['Vue 3', 'TypeScript', 'GraphQL', 'Pinia', 'Auth0', 'LaunchDarkly', 'Firebase FCM', 'PrimeVue', 'Nx'],
      role: 'Tech Lead · UI/UX & Developer',
    },
    {
      name: 'BurgerBot',
      category: 'Restaurant Platform with Burger-Robot Integration',
      platform: 'web',
      description:
        'The software platform behind BurgerBots, a robotic burger-restaurant concept unveiled with ABB Robotics: real-time kitchen display, Square POS integration, recipes, purchasing and business reports, connected to the burger-making robot.',
      links: [
        { label: 'ABB press release', url: 'https://new.abb.com/news/detail/125513/prsrl-abb-and-burgerbots-unveil-robotic-burger-making-to-revolutionize-fast-food-prep' },
      ],
      highlights: [
        'End-to-end ownership: met with clients, defined the requirements, designed the UI, built and deployed the product, and reviewed code for the team',
        'Built around a robotic kitchen cell (ABB IRB 360 FlexPicker and YuMi cobot, about 27 seconds per burger according to ABB): the platform carries each order from the POS to the kitchen and the robot, and keeps ingredient stock in sync',
        'Real-time Kitchen Display System: order tickets with swipe actions, highlighted items, customer notes and clear banners for modified or voided items, with configurable kitchen stations',
        'Robot integration: sync the BurgerBot robot\'s commands with Square menu modifiers, plus a report on burgers made by the robot',
        'Square POS integration for menu and payments, with sales taxes, discounts, payment methods and tips configured in one place',
        'Inventory and purchasing: ingredients with unit-of-measure conversion, recipes, inventory counts with history, suppliers, purchase orders and invoices, and ingredient usage reports',
        '10+ business reports: sales summary, item sales, profitability, item profitability, discounts, tips, payment methods, comps and ingredient usage',
        'Restaurant setup: floor plans and tables, terminal devices, printers, customer management and user groups with permissions',
        'Vue 3 + TypeScript with Pinia and Apollo/GraphQL on a large use-case architecture with dependency injection, Supabase as BaaS, LaunchDarkly feature flags and Firebase push notifications, in an Nx monorepo'
      ],
      tech: ['Vue 3', 'TypeScript', 'GraphQL', 'Supabase', 'Pinia', 'Square POS', 'LaunchDarkly', 'Firebase FCM', 'ApexCharts', 'Nx'],
      role: 'Tech Lead · UI/UX & Developer',
    },
    {
      name: 'HRM',
      category: 'Factory Workforce & Production Floor Platform',
      platform: 'web',
      description:
        'A web platform that connects people, RFID stations and production processes to a live factory-floor map — so managers see who is working where, how each line performs, and can export attendance and production reports.',
      highlights: [
        'End-to-end ownership: met with clients, defined the requirements, designed the UI, built and deployed the product, and reviewed code for the team',
        'Interactive floor-map editor: draw and edit production areas as polygons on a grid with overlap detection (Turf.js), full insert / update / delete / recover flow and custom colors and labels — plus a view mode showing real-time manpower per area',
        'RFID-based workforce tracking: assign RFID stations to sub-processes on the map, and register, amend or remove employee RFID cards',
        'Bulk data workflows: import employees and fingerprint/check-out records from CSV with validation, correct check-in times, and export Excel files for check-in reconciliation and login history',
        'Production structure management: factories and processes with sub-processes, plus style search, style detail and historical style reports',
        'Line-balancing reports: configure device time slots with targets, style numbers and accumulated quantities, visualized with ApexCharts alongside an embedded 8-SPM report view',
        'Daily summary and daily manpower reports per factory and location',
        'Angular + TypeScript with PrimeNG, GraphQL/Apollo and typed DTO mapping (json2typescript), Auth0 authentication, in an Nx monorepo',
      ],
      tech: ['Angular', 'TypeScript', 'GraphQL', 'PrimeNG', 'ApexCharts', 'Turf.js', 'RFID', 'Auth0', 'Nx'],
      role: 'UI/UX & Developer',
    },
    {
      name: 'BagVision',
      category: 'Container Packing & Inspection Platform',
      platform: 'web',
      description:
        'A web platform that digitizes container packing for export shipments — replacing paper checklists, handwritten logs and scattered photos with one traceable record per container, from pre-loading check to sealed report.',
      highlights: [
        'End-to-end ownership: met with clients, defined the requirements, designed the UI, built and deployed the product, and reviewed code for the team',
        'Replaced paper-based packing records with a single system: every container keeps its checks, layers, defects and photos in one searchable record',
        'Digitized the full workflow: container setup (contract/PO, size, products, lots) → pre-loading check with a photo per checkpoint → layer-by-layer loading → defect logging → post-loading check → mark complete',
        'Photo-based layer counting: operators upload a layer photo and mark the region on the image; AI-assisted bag quantity is shown for the operator to confirm or adjust',
        'Container management with history search by date, product and container number, plus a detail view (layers, pallets, defects, check steps) and one-click Excel report export',
        'Defect management and report view with charts (defects by type, bag quantity by product type) to spot recurring quality issues',
        'Role-based access for QC inspectors, warehouse staff, managers and admins, with user management and automatic token refresh',
        'Bilingual EN/VI interface with an in-app guided tour for onboarding new users',
        'Vue 3 (Composition API) + TypeScript with Pinia and a GraphQL/Apollo data layer using typed DTO mapping; newer features follow Clean Architecture with dependency injection and mock datasources for backend-free development, inside an Nx monorepo',
      ],
      tech: ['Vue 3', 'TypeScript', 'GraphQL', 'Apollo Client', 'Pinia', 'Auth0', 'PrimeVue', 'Nx'],
      role: 'UI/UX & Developer',
    },
  ],
};
