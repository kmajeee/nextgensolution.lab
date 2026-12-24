export type ServiceIconKey =
  | 'code'
  | 'smartphone'
  | 'barChart'
  | 'megaphone'
  | 'palette'
  | 'graduationCap';

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  categoryTag: string;
  summary: string;
  detailedIntro: string;
  icon: ServiceIconKey;
  inquiryService: string;
  image: string;
  aspectClass: string;
  deliverables: string[];
  academicTracks?: {
    label: string;
    detail: string;
  }[];
  idealFor: string[];
}

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'software-development',
    number: '01',
    title: 'Software Development',
    shortTitle: 'Software',
    categoryTag: 'Engineering',
    summary: 'Building scalable, secure and modern digital platforms tailored to real operational goals.',
    detailedIntro:
      'From high-impact business websites to full-stack web applications, e-commerce engines and custom internal dashboards, we architect maintainable software built to grow alongside your organization.',
    icon: 'code',
    inquiryService: 'Website Development',
    image: '/assets/service-software.jpg?v=2',
    aspectClass: 'md:aspect-[3/4]',
    deliverables: [
      'Business websites',
      'Custom web applications',
      'E-commerce platforms',
      'Admin dashboards',
      'API integration',
      'Backend development',
      'Database management',
    ],
    idealFor: ['Startups & Founders', 'Growing Businesses', 'Product Teams', 'Institutions'],
  },
  {
    id: 'mobile-development',
    number: '02',
    title: 'Mobile Application Development',
    shortTitle: 'Mobile Apps',
    categoryTag: 'Android & iOS',
    summary: 'Creating powerful, responsive mobile experiences for Android and iOS users.',
    detailedIntro:
      'We craft cross-platform mobile products focused on fluid usability, reliable authentication, real-time cloud synchronization and clean architecture that performs smoothly across devices.',
    icon: 'smartphone',
    inquiryService: 'Mobile Application Development',
    image: '/assets/service-mobile.jpg?v=2',
    aspectClass: 'md:aspect-[16/10]',
    deliverables: [
      'Flutter applications',
      'Cross-platform development',
      'Firebase integration',
      'Authentication systems',
      'Mobile UI/UX',
      'API integration',
      'Application maintenance',
    ],
    idealFor: ['Consumer Apps', 'Field Operations', 'Campus Companion Apps', 'MVP Launches'],
  },
  {
    id: 'ai-data-analytics',
    number: '03',
    title: 'AI & Business Data Analytics',
    shortTitle: 'AI & Analytics',
    categoryTag: 'Intelligence',
    summary: 'Turning business data into actionable intelligence and smarter decisions.',
    detailedIntro:
      'We help organizations unlock clarity from raw datasets through structured dashboards, predictive modeling, intelligent automation and reporting pipelines built around real decision-making.',
    icon: 'barChart',
    inquiryService: 'AI & Data Analytics',
    image: '/assets/service-ai.jpg?v=2',
    aspectClass: 'md:aspect-square',
    deliverables: [
      'Business analytics',
      'Data visualization',
      'AI-powered solutions',
      'Predictive insights',
      'Intelligent automation',
      'Business reporting',
      'Data-driven decision support',
    ],
    idealFor: ['Retail & Operations', 'Service Businesses', 'Leadership Teams', 'Research Labs'],
  },
  {
    id: 'digital-marketing',
    number: '04',
    title: 'Digital Marketing & Social Media Management',
    shortTitle: 'Digital Marketing',
    categoryTag: 'Growth',
    summary: 'Helping businesses increase their digital presence and reach the right audience.',
    detailedIntro:
      'Visibility demands consistency and strategic positioning. We plan and manage social channels, search visibility, digital campaigns and audience engagement systems designed for measurable brand reach.',
    icon: 'megaphone',
    inquiryService: 'Digital Marketing',
    image: '/assets/service-marketing.jpg?v=2',
    aspectClass: 'md:aspect-square',
    deliverables: [
      'Social media management',
      'Instagram and Facebook management',
      'SEO',
      'Digital campaigns',
      'Brand positioning',
      'Marketing strategies',
      'Audience engagement',
      'Social media growth strategies',
    ],
    idealFor: ['Local & Online Brands', 'D2C Launches', 'Hospitality & Retail', 'Startups'],
  },
  {
    id: 'creative-content-studio',
    number: '05',
    title: 'Creative & Content Studio',
    shortTitle: 'Content Studio',
    categoryTag: 'Creative Direction',
    summary: 'Creating meaningful digital content that builds brands and connects with audiences.',
    detailedIntro:
      'Every touchpoint shapes how people perceive your brand. Our creative workflow blends editorial visual design, motion, short-form video and cohesive identity systems built for modern channels.',
    icon: 'palette',
    inquiryService: 'Content Creation',
    image: '/assets/service-content.jpg?v=2',
    aspectClass: 'md:aspect-[3/4]',
    deliverables: [
      'Social media creatives',
      'Promotional videos',
      'Graphic design',
      'Brand identity',
      'Posters and advertisements',
      'Reels and short-form videos',
      'Digital content creation',
    ],
    idealFor: ['Brand Campaigns', 'Product Announcements', 'Creators & Founders', 'Events'],
  },
  {
    id: 'education-technology',
    number: '06',
    title: 'Education Technology & College Solutions',
    shortTitle: 'EdTech & Academic',
    categoryTag: 'Institutions & Students',
    summary:
      'Comprehensive institutional software for colleges alongside structured academic software project development across all years.',
    detailedIntro:
      'We build centralized campus management platforms for educational institutions and provide structured software engineering mentorship and development support for college students from first year through final-year major projects.',
    icon: 'graduationCap',
    inquiryService: 'College Management Software',
    image: '/assets/service-edtech.jpg?v=2',
    aspectClass: 'md:aspect-[16/10]',
    deliverables: [
      'College management systems',
      'Student portals',
      'Faculty dashboards',
      'Attendance management',
      'Examination management',
      'Academic management systems',
      'Department management',
      'Placement management',
      'College event management',
      'Custom institutional software',
    ],
    academicTracks: [
      { label: 'First-Year Projects', detail: 'Foundational programming, web & logic builds.' },
      { label: 'Second-Year Projects', detail: 'Structured database, GUI & mini-project systems.' },
      { label: 'Third-Year Projects', detail: 'Full-stack web, mobile & applied engineering apps.' },
      { label: 'Final-Year Major Projects', detail: 'End-to-end capstone platforms with deployment.' },
      { label: 'Mini Projects', detail: 'Focused, well-documented rapid academic prototypes.' },
      { label: 'Web & Mobile Applications', detail: 'Modern React, Node, Flutter & Firebase builds.' },
      { label: 'AI & Machine Learning', detail: 'Classification, NLP, vision & predictive prototypes.' },
      { label: 'Documentation & Guidance', detail: 'Architecture reports, diagrams & technical walkthroughs.' },
    ],
    idealFor: ['Colleges & Departments', 'First to Final-Year Students', 'Innovation Cells', 'Faculty'],
  },
];

export const ACADEMIC_HIGHLIGHTS = [
  'First-year student projects',
  'Second-year student projects',
  'Third-year student projects',
  'Final-year major projects',
  'Mini projects',
  'Web and mobile applications',
  'AI and machine learning projects',
  'Project documentation and technical guidance',
];
