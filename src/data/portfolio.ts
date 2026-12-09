export interface SkillItem {
  name: string;
  category: 'automation' | 'iot' | 'building-robotics';
}

export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  organization: string;
  location?: string;
  isCurrent?: boolean;
  highlights: string[];
}

export interface EducationItem {
  id: string;
  period: string;
  institution: string;
  degree: string;
  metric: string;
  details: string[];
}

export interface ProjectItem {
  id: string;
  kicker: string;
  title: string;
  platform: string;
  summary: string;
  description: string;
  thumb?: string;
  fullImg?: string;
  width?: number;
  height?: number;
  alt?: string;
  specs: string[];
  featured?: boolean;
}

export interface CertificateItem {
  id: string;
  kicker: string;
  title: string;
  issuer: string;
  img: string;
  width: number;
  height: number;
  alt: string;
  description: string;
  specs: string[];
}

export const PROFILE = {
  name: 'Muhammad Kholish',
  fullName: 'Muhammad Kholish, S.T.',
  degreeBadge: 'Bachelor of Electrical Engineering',
  websiteLabel: 'www.icyris.my.id',
  websiteUrl: 'https://icyris.my.id',
  location: 'Bekasi Utara, Indonesia',
  currentRole: 'Engineer (Automation & IoT) at PT Sinergi Generasi Mandiri (JAGO OTOMASI)',
  cvPath: '/files/CV_Muhammad_Kholish.pdf',
  email: 'kholish2511@gmail.com',
  linkedin: 'https://www.linkedin.com/in/muhammad-kholish/',
  github: 'https://github.com/Icyrisu',
  instagram: 'https://www.instagram.com/ri.su___/',
  bio: 'Electrical Engineering graduate specializing in Industrial Electronics and Control at Universitas Muhammadiyah Jakarta. Currently working as an Automation and IoT Engineer designing PLC and HMI control systems, ESP32 embedded devices, Modbus and MQTT industrial communication, and web-based monitoring dashboards for manufacturing, agriculture, and technical training.',
  disciplines: ['Engineer', 'Automation', 'Internet of Things'] as const,
};

export const HERO_PILL_TAGS: Array<{ label: string; variant: 'ink' | 'cobalt' }> = [
  { label: 'ESP32', variant: 'ink' },
  { label: 'Arduino', variant: 'ink' },
  { label: 'MQTT', variant: 'cobalt' },
  { label: 'Modbus RS485', variant: 'cobalt' },
  { label: 'KNX', variant: 'cobalt' },
  { label: 'Dobot', variant: 'ink' },
  { label: 'Modbus TCP', variant: 'cobalt' },
  { label: 'Analog', variant: 'cobalt' },
  { label: 'HMI', variant: 'ink' },
  { label: 'PLC', variant: 'ink' },
];

export const SKILL_CATEGORIES = [
  { id: 'all', label: 'All Capabilities' },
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

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'sgm',
    period: 'Nov 2025 - Present',
    role: 'Engineer (Automation & IoT)',
    organization: 'PT Sinergi Generasi Mandiri (JAGO OTOMASI)',
    location: 'Depok, West Java',
    isCurrent: true,
    highlights: [
      'Design and build PLC and microcontroller-based automation systems for agriculture, manufacturing, and education.',
      'Integrate industrial control systems with HMI panels and web monitoring dashboards.',
      'Analyze and troubleshoot hardware wiring and control software across automation rigs.',
      'Deliver technical workshops and hands-on training at universities, training centers, and vocational schools.',
    ],
  },
  {
    id: 'pbu-freelance',
    period: 'Jan 2025 - Oct 2025',
    role: 'Freelance Technician',
    organization: 'PT Performa Bisnis Utama',
    location: 'Depok, West Java',
    highlights: [
      'Assisted in ESP32-based IoT and Machine Learning projects streaming telemetry via HTTP and MQTT.',
      'Inspected, tested, and repaired PLC and HMI industrial trainer kits before and after client delivery.',
      'Trained school teachers, university students, and industry staff on operating produced automation hardware.',
    ],
  },
  {
    id: 'pbu-intern',
    period: 'Sep 2024 - Dec 2024',
    role: 'Technical Demonstration Assistant (Intern)',
    organization: 'PT Performa Bisnis Utama',
    location: 'Depok, West Java',
    highlights: [
      'Assembled and wired PLC, HMI, and microcontroller automation trainer kits for schools and universities.',
      'Facilitated practical automation demonstrations for vocational high school (SMK) students.',
    ],
  },
  {
    id: 'imm',
    period: 'Mar 2022 - Dec 2023',
    role: 'Media & Documentation Staff / Coordinator',
    organization: 'Ikatan Mahasiswa Muhammadiyah',
    location: 'Jakarta',
    highlights: [
      'Coordinated visual documentation and event media production across student engineering programs.',
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'umj',
    period: 'Sep 2021 - Aug 2025',
    institution: 'Universitas Muhammadiyah Jakarta',
    degree: 'B.Eng. in Electrical Engineering (Industrial Electronics & Control)',
    metric: 'GPA 3.69 / 4.00',
    details: [
      'Thesis: Real-time Smart Building monitoring and control prototype integrating multiple sensors and actuators over MQTT to a PHP/MySQL web dashboard.',
      'Team lead and seminar speaker for a journal publication on Machine Learning-based disease likelihood detection.',
    ],
  },
  {
    id: 'sman12',
    period: '2018 - 2021',
    institution: 'SMAN 12 Bekasi',
    degree: 'Natural Sciences Track',
    metric: 'Average Grade 87',
    details: [],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'smart-building-thesis',
    kicker: 'UNDERGRADUATE THESIS / MQTT + WEB',
    title: 'Energy-Efficient Smart Building Monitoring & Control',
    platform: 'ESP32, MQTT, PHP & MySQL',
    summary:
      'Real-time building telemetry and actuator control prototype linking distributed sensors via MQTT to a custom web dashboard.',
    description:
      'Undergraduate thesis prototype engineered to monitor environmental conditions and control building loads in real time. Field sensors and relays communicate over MQTT with a PHP and MySQL web dashboard for live status tracking and historical logging.',
    specs: ['ESP32', 'MQTT', 'PHP', 'MySQL', 'Real-Time Dashboard'],
    featured: true,
  },
  {
    id: 'dht',
    kicker: 'PROJECT / ARDUINO UNO',
    title: 'Monitoring Temperature and Humidity',
    platform: 'Arduino Uno',
    summary:
      'Ambient temperature and relative humidity monitor rendering live DHT22 readings onto an I2C LCD.',
    description:
      'Ambient temperature and relative humidity monitor built with an Arduino Uno and DHT22 sensor, rendering live readings directly onto an I2C LCD.',
    thumb: '/assets/image/dht-thumb.webp',
    fullImg: '/assets/image/dht-full.webp',
    width: 800,
    height: 1131,
    alt: 'Monitoring Temperature and Humidity prototype displaying 33.8C and 67 percent',
    specs: ['Arduino Uno', 'DHT22', 'LCD I2C'],
  },
  {
    id: 'soil',
    kicker: 'PROJECT / ARDUINO MEGA 2560',
    title: 'Automatic Watering System',
    platform: 'Arduino Mega 2560',
    summary:
      'Enclosure-mounted irrigation controller driving solenoid valves from soil moisture readings.',
    description:
      'Enclosure-mounted irrigation controller using an Arduino Mega 2560, soil moisture sensor, multi-channel relay module, solenoid valve, and I2C LCD.',
    thumb: '/assets/image/soil-thumb.webp',
    fullImg: '/assets/image/soil-full.webp',
    width: 800,
    height: 1131,
    alt: 'Automatic Watering System enclosure with Arduino Mega 2560 and relays',
    specs: ['Arduino Mega 2560', 'Soil Moisture Sensor', 'Relay', 'Solenoid Valve', 'LCD I2C'],
  },
  {
    id: 'hcsr',
    kicker: 'PROJECT / ARDUINO NANO',
    title: 'Water Level Indicator',
    platform: 'Arduino Nano',
    summary:
      'Ultrasonic tank level gauge displaying distance and fill percentage with LED level alerts.',
    description:
      'Ultrasonic water-level prototype built with an Arduino Nano and HC-SR04 module, displaying tank distance in cm and fill percentage with LED indicators and LCD I2C.',
    thumb: '/assets/image/hcsr-thumb.webp',
    fullImg: '/assets/image/hcsr-full.webp',
    width: 800,
    height: 1131,
    alt: 'Water Level Indicator prototype displaying distance 11cm and 40 percent',
    specs: ['Arduino Nano', 'HC-SR04', 'LED Indicators', 'LCD I2C'],
  },
];

export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'nph',
    kicker: 'CERTIFICATE / AUG 2023',
    title: 'NPH PLC Siemens S7-300 Training',
    issuer: 'PT Nusantara Pelabuhan Handal Tbk',
    img: '/assets/image/nph.webp',
    width: 1000,
    height: 707,
    alt: 'Certificate of Siemens S7-300 PLC Training from PT Nusantara Pelabuhan Handal Tbk',
    description:
      'Hands-on industrial PLC Siemens S7-300 programming training conducted 3-4 August 2023 by PT Nusantara Pelabuhan Handal Tbk.',
    specs: ['Siemens S7-300', 'PLC Programming', 'Industrial Automation'],
  },
  {
    id: 'revou',
    kicker: 'CERTIFICATE / JAN 2024',
    title: 'RevoU Fundamental Course',
    issuer: 'RevoU',
    img: '/assets/image/revou.webp',
    width: 1000,
    height: 707,
    alt: 'RevoU Fundamental Course certificate for Intro to Software Engineering',
    description:
      'Intro to Software Engineering 2-week certified online course offered by RevoU, issued 19 January 2024.',
    specs: ['Software Engineering', 'Web Fundamentals', 'RevoU'],
  },
];
