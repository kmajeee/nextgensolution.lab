export type ProjectCategory =
  | 'All'
  | 'Web Applications'
  | 'Mobile Applications'
  | 'AI & Machine Learning'
  | 'IoT & Automation'
  | 'Education Technology';

export type ProjectClassification =
  | 'Prototype'
  | 'Academic Project'
  | 'Internal Concept';

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'All'>;
  classification: ProjectClassification;
  description: string;
  highlights: string[];
  stack: string[];
  image: string;
  imageAlt: string;
  yearTag: string;
  surface: 'dark' | 'light';
  projectUrl?: string;
  isCustom?: boolean;
}

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'Web Applications',
  'Mobile Applications',
  'AI & Machine Learning',
  'IoT & Automation',
  'Education Technology',
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'fynd',
    title: 'FYND',
    subtitle: 'AI-Powered Smart Supermarket Platform',
    category: 'AI & Machine Learning',
    classification: 'Internal Concept',
    description:
      'An intelligent retail navigation and smart-checkout concept engineered to connect aisle-level product discovery with inventory analytics and frictionless in-store customer journeys.',
    highlights: [
      'Aisle mapping and spatial item discovery interface',
      'Product recommendation and basket assistance concept',
      'Unified store inventory monitoring workflow',
    ],
    stack: ['React', 'TypeScript', 'Node.js', 'Computer Vision', 'MongoDB'],
    image: '/assets/project-fynd.jpg',
    imageAlt: 'Monochrome spatial smart supermarket kiosk concept for FYND',
    yearTag: 'R&D Concept',
    surface: 'light',
  },
  {
    id: 'avenqra',
    title: 'Avenqra',
    subtitle: 'Student Project & Technology Showcase',
    category: 'Education Technology',
    classification: 'Academic Project',
    description:
      'A curated digital platform designed for engineering students and academic teams to document, present and archive software projects, technical architectures and collaborative builds.',
    highlights: [
      'Structured project repository with stack filtering',
      'Team contribution and documentation presentation layout',
      'Responsive showcase interface for demonstrations and reviews',
    ],
    stack: ['React', 'Vite', 'Tailwind CSS', 'Express', 'MongoDB'],
    image: '/assets/project-avenqra.jpg',
    imageAlt: 'Minimal obsidian laptop displaying monochrome grid layout for Avenqra',
    yearTag: 'Academic Showcase',
    surface: 'light',
  },
  {
    id: 'neurocare',
    title: 'NeuroCare',
    subtitle: 'Healthcare Technology Project',
    category: 'AI & Machine Learning',
    classification: 'Academic Project',
    description:
      'A healthcare technology research prototype exploring structured diagnostic visualization, patient workflow organization and model-assisted insight presentation for academic study.',
    highlights: [
      'Clean diagnostic metric layout focused on readability',
      'Modular data pipeline designed for research datasets',
      'Privacy-conscious role-based access architecture concept',
    ],
    stack: ['Python', 'Machine Learning', 'React', 'FastAPI', 'PostgreSQL'],
    image: '/assets/project-neurocare.jpg',
    imageAlt: 'Sculptural monochrome neural wireframe planes for NeuroCare',
    yearTag: 'Research Prototype',
    surface: 'dark',
  },
  {
    id: 'rydr',
    title: 'RYDR',
    subtitle: 'Rider Group Safety Application',
    category: 'Mobile Applications',
    classification: 'Prototype',
    description:
      'A cross-platform mobile companion prototype built for riding groups to coordinate routes, maintain live group visibility, trigger quick safety check-ins and stay connected on the road.',
    highlights: [
      'Group convoy map visualization and checkpoint tracking',
      'One-tap emergency alert and status check-in flows',
      'Battery-conscious real-time location sync architecture',
    ],
    stack: ['Flutter', 'Firebase', 'Maps API', 'Dart', 'Push Notifications'],
    image: '/assets/project-rydr.jpg',
    imageAlt: 'Matte black smartphones showing monochrome topographic route map for RYDR',
    yearTag: 'Mobile Prototype',
    surface: 'dark',
  },
  {
    id: 'smart-shopping-trolley',
    title: 'Smart Shopping Trolley',
    subtitle: 'Automated Retail IoT Hardware Prototype',
    category: 'IoT & Automation',
    classification: 'Academic Project',
    description:
      'An embedded IoT retail prototype integrating barcode/RFID scanning, real-time basket totals and wireless billing synchronization to reduce checkout bottlenecks in academic demos.',
    highlights: [
      'Sensor-driven item add/remove verification workflow',
      'Live digital cart summary synced over Wi-Fi',
      'Compact hardware enclosure and telemetry dashboard concept',
    ],
    stack: ['ESP32 / Arduino', 'RFID / Barcode', 'MQTT', 'Node.js', 'Web Dashboard'],
    image: '/assets/project-trolley.jpg',
    imageAlt: 'Matte charcoal autonomous smart shopping trolley prototype on warm stone backdrop',
    yearTag: 'IoT Engineering',
    surface: 'light',
  },
  {
    id: 'signbridge',
    title: 'SignBridge',
    subtitle: 'Sign Language Interpretation Project',
    category: 'AI & Machine Learning',
    classification: 'Academic Project',
    description:
      'An assistive communication project applying real-time hand landmark detection and sequence modeling to translate sign language gestures into readable text for inclusive interaction.',
    highlights: [
      'Keypoint-based hand tracking and gesture normalization',
      'Real-time text output interface with minimal visual clutter',
      'Extensible training pipeline for custom gesture vocabularies',
    ],
    stack: ['Python', 'OpenCV', 'MediaPipe', 'TensorFlow', 'React'],
    image: '/assets/project-signbridge.jpg',
    imageAlt: 'Geometric wireframe hand node visualization for SignBridge',
    yearTag: 'Assistive AI',
    surface: 'dark',
  },
  {
    id: 'campuscore',
    title: 'CampusCore',
    subtitle: 'College Management Software Architecture',
    category: 'Education Technology',
    classification: 'Internal Concept',
    description:
      'A modular institutional ERP architecture blueprint uniting student portals, faculty dashboards, attendance tracking, examinations, placement drives and campus event coordination.',
    highlights: [
      'Unified portals for administration, faculty and students',
      'Department, attendance and examination scheduling modules',
      'Placement tracker and campus event workflow engine',
    ],
    stack: ['React', 'TypeScript', 'Node.js', 'Express', 'MongoDB Atlas'],
    image: '/assets/project-campuscore.jpg',
    imageAlt: 'Obsidian tablet on warm stone pedestal representing CampusCore institutional suite',
    yearTag: 'EdTech Blueprint',
    surface: 'light',
  },
  {
    id: 'pulsebi',
    title: 'PulseBI',
    subtitle: 'Business Intelligence & Analytics Workspace',
    category: 'Web Applications',
    classification: 'Internal Concept',
    description:
      'A streamlined web analytics workspace concept transforming multi-channel operational and marketing metrics into crisp executive reports, trends and decision-ready visual summaries.',
    highlights: [
      'Multi-source KPI aggregation and scheduled reporting',
      'Minimal high-contrast executive dashboard layouts',
      'Interactive trend comparison across time windows',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'MongoDB'],
    image: '/assets/project-pulsebi.jpg',
    imageAlt: 'Layered monochrome frosted glass data visualization sculpture for PulseBI',
    yearTag: 'Analytics Concept',
    surface: 'dark',
  },
];
