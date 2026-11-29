import type { ResumeExperience } from './types';

export const RESUME_EXPERIENCE: ResumeExperience[] = [
  {
    role: 'Engineering Lead (NAB: Engineer, Lead)',
    company: 'NAB',
    period: 'Jan 2026 - Present',
    location: 'Ho Chi Minh City, Vietnam',
    summary:
      'Leading a team of 10 engineers building software that automates home loan application verification.',
    highlights: [
      'Manage 6 engineers, 2 QA engineers and 2 DevOps engineers',
      'Set the technical direction and shape the platform roadmap',
      'Partner with product and design to deliver value in small, safe increments',
    ],
  },
  {
    role: 'Senior Engineer (NAB: Engineer, Senior Analyst)',
    company: 'NAB',
    period: 'Jan 2024 - Dec 2025',
    location: 'Ho Chi Minh City, Vietnam',
    summary:
      'Senior engineer on the home loan verification platform, owning delivery across the full stack.',
    highlights: [
      'Migrated the verification frontend from deprecated AngularJS to React',
      'Enhanced automation capability across the loan verification platform',
      'Designed and shipped scalable services with clear ownership boundaries',
    ],
  },
  {
    role: 'Software Engineer (NAB: Engineer, Analyst)',
    company: 'NAB',
    period: 'Aug 2021 - Dec 2023',
    location: 'Ho Chi Minh City, Vietnam',
    summary:
      'Full-stack engineer who helped build the home loan verification platform from scratch.',
    highlights: [
      'Scaffolded the Home Loan Application Verification system from the beginning',
      'Built data exporting and reporting pipelines for analytics on AWS Lambda',
      'Wrote automated tests that caught regressions early in development',
    ],
  },
  {
    role: 'Back-end Engineer',
    company: 'BoostCommerce',
    period: 'Mar 2019 - Apr 2021',
    location: 'Hanoi, Vietnam',
    summary:
      'Back-end engineer for a growing e-commerce platform processing high-volume orders.',
    highlights: [
      'Built reliable order and payment services on the platform',
      'Optimised database queries and caching to cut response times',
      'Collaborated with front-end engineers to ship integrated features',
    ],
  },
  {
    role: 'Front-end Engineer',
    company: 'admetrics',
    period: 'Mar 2017 - Jan 2019',
    location: 'Frankfurt am Main, Germany',
    summary:
      'Front-end engineer building interactive analytics dashboards for advertisers.',
    highlights: [
      'Developed data visualisations and real-time reporting UIs',
      'Introduced reusable component patterns across the product',
      'Worked closely with designers to turn wireframes into polished UIs',
    ],
  },
  {
    role: 'Front-end Engineer',
    company: 'Witrafi',
    period: 'Jan 2015 - Feb 2017',
    location: 'Helsinki, Finland',
    summary: 'Front-end engineer on an online design and collaboration tool.',
    highlights: [
      'Built canvas-based editing features and UI components',
      'Improved performance and responsiveness of complex screens',
      'Contributed to shared tooling and front-end standards',
    ],
  },
];
