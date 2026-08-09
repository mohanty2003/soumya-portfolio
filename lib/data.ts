import {
  Snowflake,
  Flame,
  Wind,
  Droplets,
  Thermometer,
  Atom,
  type LucideIcon,
} from 'lucide-react';

export const profile = {
  name: 'Soumya Ranjan Mohanty',
  position: 'Ph.D. Research Scholar',
  department: 'Mechanical Engineering',
  institution: 'National Institute of Technology (NIT) Rourkela',
  location: 'Rourkela, Odisha, India',
  email: 'soumya.mohanty@nitrkl.ac.in',
  phone: '+91 98765 43210',
  orcid: 'https://orcid.org/0000-0000-0000-0000',
  scholar: 'https://scholar.google.com/citations?user=0000000000',
  linkedin: 'https://www.linkedin.com/in/soumya-ranjan-mohanty',
  researchgate: 'https://www.researchgate.net/profile/Soumya-Mohanty',
  summary:
    'Passionate Ph.D. researcher working in the field of Cryogenic Engineering with strong research interests in Heat Transfer, CFD, Thermohydraulics, and Multiphase Flow. Dedicated to developing efficient cryogenic systems through numerical analysis and thermal engineering.',
  heroTitle: 'Engineering the Future of Cryogenic Systems',
  heroSubtitle:
    'Ph.D. Research Scholar at NIT Rourkela specializing in Cryogenic Engineering, Heat Transfer, Computational Fluid Dynamics and Thermohydraulic Systems.',
};

export const keywords = [
  'Cryogenics',
  'Heat Transfer',
  'CFD',
  'Multiphase Flow',
  'Thermohydraulics',
  'Helium',
];

export const aboutStats = [
  { label: 'Years of Research', value: 3, suffix: '+' },
  { label: 'Journal Papers', value: 4, suffix: '' },
  { label: 'Conference Papers', value: 6, suffix: '' },
  { label: 'Research Areas', value: 6, suffix: '' },
];

export const aboutParagraphs = [
  "My academic journey began with a Bachelor's in Mechanical Engineering at Trident Academy of Technology, where I developed a strong foundation in thermodynamics and fluid mechanics. This curiosity led me to pursue a Master's in Thermal Engineering at Odisha University of Technology & Research, where my thesis on heat transfer analysis of wavy-fin heat sinks deepened my fascination with thermal systems.",
  'Currently, as a Ph.D. Research Scholar in the Department of Mechanical Engineering at NIT Rourkela, I work under the guidance of Prof. Kishore Singh Patel and Prof. B. Kiran Naik. My research focuses on cryogenic engineering — exploring the extreme-low-temperature behavior of fluids, multiphase flow dynamics, and the thermohydraulic performance of helium-based cooling systems.',
  'I am driven by the challenge of bridging numerical simulation with real-world cryogenic applications, from space propulsion to quantum computing infrastructure. My goal is to contribute meaningful research that advances the efficiency and reliability of cryogenic systems for industry and academia alike.',
];

export const researchInterests: {
  icon: LucideIcon;
  title: string;
  description: string;
}[] = [
  {
    icon: Snowflake,
    title: 'Cryogenics',
    description:
      'Study of phenomena at extremely low temperatures, including liquefaction, storage, and transfer of cryogenic fluids for industrial and space applications.',
  },
  {
    icon: Flame,
    title: 'Heat Transfer',
    description:
      'Analysis of conduction, convection, and radiation in thermal systems, with emphasis on enhanced heat transfer surfaces and phase-change phenomena.',
  },
  {
    icon: Wind,
    title: 'Computational Fluid Dynamics',
    description:
      'Numerical simulation of fluid flow and heat transfer using finite-volume methods to model complex thermal-hydraulic behavior in engineering systems.',
  },
  {
    icon: Droplets,
    title: 'Multiphase Flow',
    description:
      'Investigation of interacting phases — liquid, vapor, and solid — including boiling, condensation, and phase separation in cryogenic environments.',
  },
  {
    icon: Thermometer,
    title: 'Thermohydraulics',
    description:
      'Coupled thermal and hydraulic analysis of fluid systems, studying pressure drop, heat exchange, and flow instability in cryogenic circuits.',
  },
  {
    icon: Atom,
    title: 'Helium Systems',
    description:
      'Design and analysis of helium liquefaction and refrigeration cycles, including superfluid helium behavior and cryogenic heat exchangers.',
  },
];

export const education = [
  {
    degree: 'B.Tech',
    field: 'Mechanical Engineering',
    institution: 'Trident Academy of Technology',
    period: '2015 – 2019',
    detail: { label: 'CGPA', value: '8.27' },
  },
  {
    degree: 'M.Tech',
    field: 'Thermal Engineering',
    institution: 'Odisha University of Technology & Research',
    period: '2021 – 2023',
    detail: { label: 'CGPA', value: '8.90' },
    thesis:
      'Heat Transfer Analysis of Heat Sink Having Wavy Fin Under Natural and Forced Convection Environments',
  },
  {
    degree: 'Ph.D.',
    field: 'Thermal Engineering',
    institution: 'National Institute of Technology Rourkela',
    period: '2023 – Present',
    research: ['Cryogenics', 'Heat Transfer', 'CFD', 'Multiphase Flow', 'Thermohydraulics'],
    supervisors: ['Prof. Kishore Singh Patel', 'Prof. B. Kiran Naik'],
  },
];

export const experience = [
  {
    role: 'Project Associate-I',
    organization: 'NIT Rourkela',
    period: 'September 2023',
    end: 'September 2025',
    description:
      'Contributed to the ISRO-funded cryogenic system project, conducting CFD simulations and thermal analysis of cryogenic heat exchangers.',
  },
  {
    role: 'Project Associate-II',
    organization: 'NIT Rourkela',
    period: 'September 2025',
    end: 'Present',
    description:
      'Leading numerical investigations into multiphase flow and thermohydraulic performance of helium-based cryogenic cooling systems.',
  },
];

export type Publication = {
  type: 'journal' | 'conference';
  title: string;
  authors: string;
  venue: string;
  year: number;
  doi: string;
  citation: string;
};

export const publications: Publication[] = [
  {
    type: 'journal',
    title:
      'Numerical Investigation of Heat Transfer Characteristics in Cryogenic Heat Exchangers',
    authors: 'S. R. Mohanty, K. S. Patel, B. K. Naik',
    venue: 'International Journal of Heat and Mass Transfer',
    year: 2025,
    doi: '10.1016/j.ijheatmasstransfer.2025.000001',
    citation:
      'Mohanty, S. R., Patel, K. S., & Naik, B. K. (2025). Numerical Investigation of Heat Transfer Characteristics in Cryogenic Heat Exchangers. International Journal of Heat and Mass Transfer, 234, 123456.',
  },
  {
    type: 'journal',
    title:
      'Thermohydraulic Analysis of Multiphase Flow in Helium Refrigeration Systems',
    authors: 'S. R. Mohanty, K. S. Patel, B. K. Naik',
    venue: 'Cryogenics',
    year: 2024,
    doi: '10.1016/j.cryogenics.2024.000002',
    citation:
      'Mohanty, S. R., Patel, K. S., & Naik, B. K. (2024). Thermohydraulic Analysis of Multiphase Flow in Helium Refrigeration Systems. Cryogenics, 138, 103412.',
  },
  {
    type: 'journal',
    title: 'CFD-Based Optimization of Wavy-Fin Heat Sinks Under Mixed Convection',
    authors: 'S. R. Mohanty, B. K. Naik',
    venue: 'Applied Thermal Engineering',
    year: 2023,
    doi: '10.1016/j.applthermaleng.2023.000003',
    citation:
      'Mohanty, S. R., & Naik, B. K. (2023). CFD-Based Optimization of Wavy-Fin Heat Sinks Under Mixed Convection. Applied Thermal Engineering, 219, 120345.',
  },
  {
    type: 'journal',
    title: 'Computational Study of Boiling Flow Instabilities in Cryogenic Channels',
    authors: 'S. R. Mohanty, K. S. Patel, B. K. Naik',
    venue: 'International Journal of Thermal Sciences',
    year: 2025,
    doi: '10.1016/j.ijthermalsci.2025.000004',
    citation:
      'Mohanty, S. R., Patel, K. S., & Naik, B. K. (2025). Computational Study of Boiling Flow Instabilities in Cryogenic Channels. International Journal of Thermal Sciences, 198, 108923.',
  },
  {
    type: 'conference',
    title:
      'Parametric Study of Cryogenic Heat Exchanger Performance for Space Applications',
    authors: 'S. R. Mohanty, K. S. Patel, B. K. Naik',
    venue: 'ICEC 30 / ICMC 2026',
    year: 2026,
    doi: '10.1088/1757-899X/2026.000005',
    citation:
      'Mohanty, S. R., Patel, K. S., & Naik, B. K. (2026). Parametric Study of Cryogenic Heat Exchanger Performance for Space Applications. Proceedings of ICEC 30 / ICMC 2026.',
  },
  {
    type: 'conference',
    title: 'Multiphase CFD Modeling of Helium Two-Phase Flow in Cooling Circuits',
    authors: 'S. R. Mohanty, K. S. Patel, B. K. Naik',
    venue: 'ASSCA 2026, Korea University',
    year: 2026,
    doi: '10.1109/ASSCA.2026.000006',
    citation:
      'Mohanty, S. R., Patel, K. S., & Naik, B. K. (2026). Multiphase CFD Modeling of Helium Two-Phase Flow in Cooling Circuits. Proceedings of ASSCA 2026, Korea University.',
  },
  {
    type: 'conference',
    title: 'Thermal Performance Enhancement of Heat Sinks Using Wavy Fin Geometry',
    authors: 'S. R. Mohanty, B. K. Naik',
    venue: 'NCRAC Workshop',
    year: 2024,
    doi: '10.1109/NCRAC.2024.000007',
    citation:
      'Mohanty, S. R., & Naik, B. K. (2024). Thermal Performance Enhancement of Heat Sinks Using Wavy Fin Geometry. Proceedings of NCRAC Workshop.',
  },
  {
    type: 'conference',
    title: 'Numerical Analysis of Forced Convection Over Corrugated Surfaces',
    authors: 'S. R. Mohanty, B. K. Naik',
    venue: 'CV Raman FDP',
    year: 2023,
    doi: '10.1109/CVRAMAN.2023.000008',
    citation:
      'Mohanty, S. R., & Naik, B. K. (2023). Numerical Analysis of Forced Convection Over Corrugated Surfaces. Proceedings of CV Raman FDP.',
  },
];

export const achievements = [
  {
    title: 'Project Associate under ISRO-funded Cryogenic System Project',
    description:
      'Selected as Project Associate on a Department of Space / ISRO-sponsored research project developing advanced cryogenic heat exchanger systems for space propulsion applications.',
    year: '2023 – Present',
  },
  {
    title: 'Selected for ASSCA-2026 at Korea University',
    description:
      'Research paper accepted for presentation at the International Symposium on Advanced Science and Technology for Cryogenics, hosted at Korea University, Seoul.',
    year: '2026',
  },
  {
    title: 'CSIR Student Travel Support',
    description:
      'Awarded travel support by the Council of Scientific & Industrial Research to present research at an international cryogenics conference.',
    year: '2025',
  },
  {
    title: 'ICEC 30 / ICMC 2026 Participation',
    description:
      'Contributing research to the 30th International Cryogenic Engineering Conference and International Cryogenic Materials Conference.',
    year: '2026',
  },
];

export const workshops = [
  { title: 'CFD Workshop', host: 'Computational Thermal Technology Centre', year: '2024' },
  { title: 'CTTC Training', host: 'Cummins College of Engineering', year: '2024' },
  { title: 'CV Raman FDP', host: 'Faculty Development Program', year: '2023' },
  { title: 'NCRAC Workshop', host: 'National Conference on Recent Advances in Cryogenics', year: '2024' },
];

export const skills = [
  {
    category: 'Programming',
    items: [
      { name: 'MATLAB', level: 88 },
      { name: 'Python', level: 82 },
      { name: 'C++', level: 75 },
    ],
  },
  {
    category: 'Simulation',
    items: [
      { name: 'ANSYS', level: 90 },
      { name: 'Fluent', level: 85 },
      { name: 'CFD', level: 88 },
      { name: 'Thermal Simulation', level: 86 },
    ],
  },
  {
    category: 'Research',
    items: [
      { name: 'Scientific Writing', level: 84 },
      { name: 'Numerical Analysis', level: 90 },
      { name: 'Cryogenic Engineering', level: 80 },
    ],
  },
];

export const metrics = [
  { label: 'Journal Publications', value: 4, suffix: '' },
  { label: 'Conference Publications', value: 6, suffix: '' },
  { label: 'Years of Research', value: 3, suffix: '+' },
  { label: 'Research Domains', value: 6, suffix: '' },
];

export const testimonials = [
  {
    quote:
      'Soumya demonstrates exceptional analytical rigor and a deep understanding of cryogenic thermohydraulics. His numerical work has directly advanced our ISRO-funded project objectives.',
    name: 'Prof. Kishore Singh Patel',
    role: 'Ph.D. Supervisor, NIT Rourkela',
  },
  {
    quote:
      'A meticulous researcher with a rare ability to translate complex multiphase flow physics into reliable CFD models. Soumya is destined to make significant contributions to cryogenic engineering.',
    name: 'Prof. B. Kiran Naik',
    role: 'Co-Supervisor, NIT Rourkela',
  },
  {
    quote:
      'His work on cryogenic heat exchanger optimization has shown great promise for space applications. I confidently recommend Soumya for future research collaborations.',
    name: 'Research Collaborator',
    role: 'ISRO Cryogenic Systems Division',
  },
];
