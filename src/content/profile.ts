export interface SkillItem {
  name: string;
  category: 'automation' | 'iot' | 'building-robotics';
}

export interface TimelineEntry {
  id: string;
  kind: 'experience' | 'academic';
  period: string;
  yearMark: string;
  title: string;
  organization: string;
  location: string;
  metric?: string;
  isCurrent?: boolean;
  highlights: string[];
}

export const PROFILE = {
  name: 'Muhammad Kholish',
  fullName: 'Muhammad Kholish, S.T.',
  degreeBadge: 'Bachelor of Electrical Engineering',
  websiteLabel: 'www.icyris.my.id',
  websiteUrl: 'https://icyris.my.id',
  location: 'Bekasi Utara, Indonesia',
  currentRole: 'Engineer (Automation & IoT) at PT Sinergi Generasi Mandiri',
  brandTag: 'JAGO OTOMASI',
  cvPath: '/files/CV_Muhammad_Kholish.pdf',
  portraitCutout: '/assets/image/profile-cutout.webp',
  portraitFallback: '/assets/image/profile.webp',
  characters: {
    profile: '/assets/characters/char-profile.webp?v=2',
    engineer: '/assets/characters/char-engineer.webp?v=2',
    connect: '/assets/characters/char-connect.webp?v=2',
  },
  email: 'kholish2511@gmail.com',
  linkedin: 'https://www.linkedin.com/in/muhammad-kholish/',
  github: 'https://github.com/Icyrisu',
  instagram: 'https://www.instagram.com/ri.su___/',
  bio: 'Electrical Engineering graduate specializing in Industrial Electronics and Control at Universitas Muhammadiyah Jakarta. Currently building PLC and HMI control systems, ESP32 embedded devices, Modbus/MQTT industrial communication, and web-based monitoring dashboards for manufacturing, agriculture, and technical training.',
};

export const PROTOCOL_CHIPS: string[] = [
  'PLC',
  'HMI',
  'ESP32',
  'Arduino',
  'MQTT',
  'Modbus RS485',
  'Modbus TCP',
  'KNX',
  'Dobot',
  'Analog',
];

export const SKILL_CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'automation', label: 'Automation & PLC' },
  { id: 'iot', label: 'Embedded & IoT' },
  { id: 'building-robotics', label: 'Smart Building & Robotics' },
] as const;

export type SkillCategoryId = (typeof SKILL_CATEGORIES)[number]['id'];

export const ENGINEERING_TOOLS: SkillItem[] = [
  { name: 'CX-Programmer', category: 'automation' },
  { name: 'CX-Designer', category: 'automation' },
  { name: 'NB-Designer', category: 'automation' },
  { name: 'Haiwell Happy', category: 'automation' },
  { name: 'Haiwell Cloud Scada', category: 'automation' },
  { name: 'Machine Expert', category: 'automation' },
  { name: 'Vijeo Designer', category: 'automation' },
  { name: 'GXWorks', category: 'automation' },
  { name: 'GTDesigner', category: 'automation' },
  { name: 'Modbus Poll', category: 'automation' },
  { name: 'PLC Analog & Modbus', category: 'automation' },
  { name: 'HMI Design', category: 'automation' },
  { name: 'ESP32', category: 'iot' },
  { name: 'Arduino IDE', category: 'iot' },
  { name: 'PlatformIO', category: 'iot' },
  { name: 'MQTT & HTTP IoT', category: 'iot' },
  { name: 'Fritzing', category: 'iot' },
  { name: 'Wokwi', category: 'iot' },
  { name: 'VSCode', category: 'iot' },
  { name: 'Sensor & Actuator Integration', category: 'iot' },
  { name: 'KNX (ETS)', category: 'building-robotics' },
  { name: 'DobotStudio Pro', category: 'building-robotics' },
  { name: 'AutoCAD', category: 'building-robotics' },
  { name: 'Electrical Wiring', category: 'building-robotics' },
];

export const SOFT_SKILLS: string[] = [
  'Fast Learner',
  'Critical Thinking',
  'Problem Solving',
  'Technical Training',
  'Multidisciplinary Collaboration',
];

/**
 * Chronological left-to-right timeline entries combining Academic & Experience
 * milestones for the horizontal desktop track (and vertical mobile track).
 */
export const TIMELINE_ITEMS: TimelineEntry[] = [
  {
    id: 'sman12',
    kind: 'academic',
    period: '2018 - 2021',
    yearMark: '2018',
    title: 'Natural Sciences Track',
    organization: 'SMAN 12 Bekasi',
    location: 'Bekasi',
    metric: 'Avg. Grade 87',
    highlights: ['Completed senior high school science curriculum with focus on physics and mathematics.'],
  },
  {
    id: 'umj',
    kind: 'academic',
    period: 'Sep 2021 - Aug 2025',
    yearMark: '2021',
    title: 'B.Eng. Electrical Engineering',
    organization: 'Universitas Muhammadiyah Jakarta',
    location: 'Industrial Electronics & Control',
    metric: 'GPA 3.69 / 4.00',
    highlights: [
      'Thesis: Real-time Smart Building monitoring and control prototype using MQTT, PHP, and MySQL.',
      'Team lead and seminar speaker for a Machine Learning disease-likelihood journal publication.',
    ],
  },
  {
    id: 'imm',
    kind: 'experience',
    period: 'Mar 2022 - Dec 2023',
    yearMark: '2022',
    title: 'Media & Documentation Staff',
    organization: 'Ikatan Mahasiswa Muhammadiyah',
    location: 'Jakarta',
    highlights: ['Coordinated visual media and documentation across student engineering events.'],
  },
  {
    id: 'pbu-intern',
    kind: 'experience',
    period: 'Sep 2024 - Dec 2024',
    yearMark: '2024',
    title: 'Technical Demo Assistant (Intern)',
    organization: 'PT Performa Bisnis Utama',
    location: 'Depok, West Java',
    highlights: [
      'Produced and wired PLC, HMI, and microcontroller automation trainer kits for schools and universities.',
      'Delivered hands-on automation trainer demonstrations at vocational schools (SMK).',
    ],
  },
  {
    id: 'pbu-freelance',
    kind: 'experience',
    period: 'Jan 2025 - Oct 2025',
    yearMark: '2025',
    title: 'Freelance Technician',
    organization: 'PT Performa Bisnis Utama',
    location: 'Depok, West Java',
    highlights: [
      'Assisted in ESP32 IoT and Machine Learning projects streaming data over HTTP and MQTT.',
      'Inspected and repaired PLC/HMI automation trainer rigs and trained school, campus, and industry users.',
    ],
  },
  {
    id: 'sgm',
    kind: 'experience',
    period: 'Nov 2025 - Present',
    yearMark: 'NOW',
    title: 'Engineer (Automation & IoT)',
    organization: 'PT Sinergi Generasi Mandiri',
    location: 'Depok, West Java',
    isCurrent: true,
    highlights: [
      'Design PLC and microcontroller automation systems for agriculture, manufacturing, and education.',
      'Integrate industrial control systems with HMI panels and web monitoring dashboards.',
      'Lead technical troubleshooting and speak at workshops across universities and training centers.',
    ],
  },
];
