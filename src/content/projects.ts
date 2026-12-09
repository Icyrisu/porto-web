/**
 * ============================================================================
 * PROJECTS CONTENT REGISTRY (Code-First Extensible)
 * ============================================================================
 * To add a new project:
 *   1. Drop thumbnail & full images in `public/assets/image/` (optional)
 *   2. Copy the template below and append to `PROJECTS`:
 *
 *   {
 *     id: 'my-new-project',
 *     number: '05',
 *     year: '2026',
 *     category: 'automation', // 'automation' | 'iot' | 'embedded'
 *     kicker: 'PROJECT / PLC + HMI',
 *     title: 'Your Project Title',
 *     platform: 'Omron PLC / ESP32',
 *     summary: 'One-line engineering summary.',
 *     description: 'Detailed technical explanation shown in the modal.',
 *     thumb: '/assets/image/my-thumb.webp',
 *     fullImg: '/assets/image/my-full.webp',
 *     width: 800,
 *     height: 1131,
 *     alt: 'Accessible image description',
 *     specs: ['PLC', 'Modbus TCP', 'HMI'],
 *   },
 * ============================================================================
 */

export type ProjectCategory = 'all' | 'automation' | 'iot' | 'embedded';

export interface ProjectEntry {
  id: string;
  number: string;
  year: string;
  category: Exclude<ProjectCategory, 'all'>;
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

export const PROJECT_CATEGORIES: Array<{ id: ProjectCategory; label: string }> = [
  { id: 'all', label: 'All Projects' },
  { id: 'iot', label: 'IoT & Telemetry' },
  { id: 'embedded', label: 'Embedded Control' },
  { id: 'automation', label: 'Automation' },
];

export const PROJECTS: ProjectEntry[] = [
  {
    id: 'smart-building-thesis',
    number: '01',
    year: '2025',
    category: 'iot',
    kicker: 'UNDERGRADUATE THESIS / MQTT + WEB',
    title: 'Energy-Efficient Smart Building Monitoring & Control',
    platform: 'ESP32, MQTT, PHP & MySQL',
    summary:
      'Real-time building telemetry and load actuator control linking distributed sensors over MQTT to a web dashboard.',
    description:
      'Undergraduate thesis prototype engineered at Universitas Muhammadiyah Jakarta to monitor environmental conditions and control building electrical loads in real time. Field sensors and actuators communicate over MQTT with a custom PHP and MySQL dashboard for live state control and data logging.',
    specs: ['ESP32', 'MQTT', 'PHP', 'MySQL', 'Real-Time Dashboard'],
    featured: true,
  },
  {
    id: 'dht',
    number: '02',
    year: '2024',
    category: 'embedded',
    kicker: 'PROJECT / ARDUINO UNO',
    title: 'Monitoring Temperature and Humidity',
    platform: 'Arduino Uno',
    summary:
      'Ambient temperature and relative humidity monitor rendering live DHT22 telemetry onto an I2C LCD.',
    description:
      'Ambient temperature and relative humidity monitor built with an Arduino Uno and DHT22 sensor, rendering live readings directly onto an I2C LCD display.',
    thumb: '/assets/image/dht-thumb.webp',
    fullImg: '/assets/image/dht-full.webp',
    width: 800,
    height: 1131,
    alt: 'Monitoring Temperature and Humidity prototype displaying 33.8C and 67 percent',
    specs: ['Arduino Uno', 'DHT22', 'LCD I2C'],
  },
  {
    id: 'soil',
    number: '03',
    year: '2024',
    category: 'automation',
    kicker: 'PROJECT / ARDUINO MEGA 2560',
    title: 'Automatic Watering System',
    platform: 'Arduino Mega 2560',
    summary:
      'Enclosure-mounted irrigation controller driving solenoid valves from soil moisture feedback.',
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
    number: '04',
    year: '2024',
    category: 'embedded',
    kicker: 'PROJECT / ARDUINO NANO',
    title: 'Water Level Indicator',
    platform: 'Arduino Nano',
    summary:
      'Ultrasonic tank level gauge displaying distance in cm and fill percentage with LED level alerts.',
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
