/**
 * ============================================================================
 * CERTIFICATES CONTENT REGISTRY (Code-First Extensible)
 * ============================================================================
 * To add a new certificate:
 *   1. Place the certificate image (.webp / .png) in `public/assets/image/`
 *   2. Append a new entry to `CERTIFICATES` below:
 *
 *   {
 *     id: 'cert-id',
 *     number: '03',
 *     issued: 'MONTH YEAR',
 *     kicker: 'CERTIFICATE / MONTH YEAR',
 *     title: 'Certificate Name',
 *     issuer: 'Issuing Organization',
 *     img: '/assets/image/your-cert.webp',
 *     width: 1000,
 *     height: 707,
 *     alt: 'Accessible certificate description',
 *     description: 'Short verified description of the training or credential.',
 *     specs: ['Skill 1', 'Skill 2'],
 *   },
 * ============================================================================
 */

export interface CertificateEntry {
  id: string;
  number: string;
  issued: string;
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

export const CERTIFICATES: CertificateEntry[] = [
  {
    id: 'nph',
    number: '01',
    issued: 'AUG 2023',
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
    number: '02',
    issued: 'JAN 2024',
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
