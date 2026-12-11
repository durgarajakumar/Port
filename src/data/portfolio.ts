export type ProjectCategory = 'All' | 'AI / ML' | 'Data & Clustering' | 'Cybersecurity';

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  category: Exclude<ProjectCategory, 'All'>;
  tags: string[];
  relatedSkills: string[];
  featured?: boolean;
  repoUrl: string;
}

export interface InternshipItem {
  id: string;
  role: string;
  organization: string;
  duration?: string;
  description: string;
  focusTags: string[];
}

export interface SkillGroup {
  id: string;
  label: string;
  skills: string[];
}

export const CANDIDATE = {
  name: 'Durga R',
  brandMark: 'DR.',
  headline: 'Software Developer & AI/ML Enthusiast | B.E. ECE Student (9.4 CGPA)',
  shortHeadline: 'Bridging ECE Signals with Software, AI/ML & Security.',
  location: 'Chennai, Tamil Nadu, India',
  statusBadge: 'Open to Software Developer, Java Developer & AI/ML Internships',
  photoUrl: '/durga-r-photo.jpg',
  resumePath: '/Durga_R_Resume.pdf',
  contact: {
    email: 'durgarajakumar25@gmail.com',
    phone: '+91 6374205258',
    whatsapp: 'https://wa.me/916374205258',
    github: 'https://github.com/durgarajakumar',
    linkedin: 'https://linkedin.com/in/durga-rajakumar-1649bb38a',
  },
  about:
    'Second-year B.E. Electronics and Communication Engineering student at Panimalar Engineering College (CGPA: 9.4) transitioning academic strengths toward Software Development, Artificial Intelligence, and Machine Learning. Developing core proficiency in Java, Python, SQL, C, and machine learning workflows through internships, NPTEL certification, and hands-on GitHub projects. Seeking Software Developer, Java Developer, or AI/ML internship opportunities to apply analytical problem-solving skills in real-world IT environments.',
  education: {
    institution: 'Panimalar Engineering College',
    location: 'Chennai, Tamil Nadu',
    degree: 'B.E. in Electronics and Communication Engineering (ECE) — Second Year (Pursuing)',
    cgpa: '9.4 (after Second Semester)',
    cgpaNumeric: '9.4',
  },
  certification: {
    title: 'Joy of Python (Elite Certificate)',
    issuer: 'NPTEL',
    badgeLabel: 'NPTEL Elite Certified',
  },
} as const;

export const BENTO_HIGHLIGHTS = [
  {
    id: 'cgpa',
    metric: '9.4 CGPA',
    title: 'Academic Standing',
    detail: 'B.E. ECE, Panimalar Engineering College (after Second Semester)',
    accent: 'cyan' as const,
  },
  {
    id: 'internships',
    metric: '2 Internships',
    title: 'Industry Exposure',
    detail: 'ML Intern (SkillNexis) & AI-Powered Cybersecurity Intern (EWB)',
    accent: 'indigo' as const,
  },
  {
    id: 'projects',
    metric: '5+ GitHub Projects',
    title: 'Applied Builds',
    detail: 'Python, Machine Learning, Clustering & URL Security Tooling',
    accent: 'cyan' as const,
  },
  {
    id: 'certification',
    metric: 'NPTEL Elite Certified',
    title: 'Joy of Python',
    detail: 'Verified Python programming fundamentals & problem-solving credential',
    accent: 'indigo' as const,
  },
] as const;

export const INTERNSHIPS: InternshipItem[] = [
  {
    id: 'skillnexis',
    role: 'Machine Learning Intern',
    organization: 'SkillNexis',
    duration: '6 Weeks',
    description:
      'Completed a six-week practical internship covering foundational machine learning concepts, Python-based workflows, and data analysis fundamentals.',
    focusTags: ['Python', 'Machine Learning Fundamentals', 'Data Analysis'],
  },
  {
    id: 'ewb',
    role: 'AI-Powered Cybersecurity Intern',
    organization: 'EWB',
    description:
      'Explored artificial intelligence applications in cybersecurity awareness, threat identification, and security-focused software concepts.',
    focusTags: ['Cybersecurity', 'AI Applications', 'Threat Identification'],
  },
];

// Swap individual repository URLs here whenever dedicated GitHub repo links are ready.
const GITHUB_PROFILE_URL = CANDIDATE.contact.github;

export const PROJECTS: ProjectItem[] = [
  {
    id: 'phishing-url-checker',
    title: 'Phishing URL Awareness Checker',
    description:
      'Built a Python-based application that analyzes URL characteristics to identify and flag potentially suspicious links.',
    category: 'Cybersecurity',
    tags: ['Python', 'Cybersecurity'],
    relatedSkills: ['Python', 'Cybersecurity', 'GitHub'],
    featured: true,
    // Replace with dedicated repository URL if published separately (e.g. `${GITHUB_PROFILE_URL}/phishing-url-awareness-checker`)
    repoUrl: GITHUB_PROFILE_URL,
  },
  {
    id: 'house-price-prediction',
    title: 'House Price Prediction',
    description:
      'Developed a predictive machine learning project to estimate house prices from structured dataset features.',
    category: 'AI / ML',
    tags: ['Machine Learning', 'Python'],
    relatedSkills: ['Machine Learning Fundamentals', 'Python', 'Data Preprocessing', 'GitHub'],
    // Replace with dedicated repository URL if published separately
    repoUrl: GITHUB_PROFILE_URL,
  },
  {
    id: 'customer-segmentation',
    title: 'Customer Segmentation',
    description:
      'Conducted data analysis and applied clustering techniques to group customer records into meaningful segments.',
    category: 'Data & Clustering',
    tags: ['Data Analysis', 'Clustering'],
    relatedSkills: [
      'Data Analysis',
      'Clustering',
      'Unsupervised Learning',
      'Pandas',
      'Machine Learning Fundamentals',
      'GitHub',
    ],
    // Replace with dedicated repository URL if published separately
    repoUrl: GITHUB_PROFILE_URL,
  },
  {
    id: 'titanic-ml-assignment',
    title: 'Titanic Machine Learning Assignment',
    description:
      'Performed data preprocessing, tabular data handling, and foundational machine learning practice using Python and Pandas.',
    category: 'AI / ML',
    tags: ['Python', 'Pandas'],
    relatedSkills: [
      'Python',
      'Pandas',
      'Data Preprocessing',
      'Data Analysis',
      'Machine Learning Fundamentals',
      'GitHub',
    ],
    // Replace with dedicated repository URL if published separately
    repoUrl: GITHUB_PROFILE_URL,
  },
  {
    id: 'iris-clustering',
    title: 'Iris Clustering',
    description:
      'Implemented an unsupervised learning workflow to cluster observations in the Iris dataset without predefined labels.',
    category: 'Data & Clustering',
    tags: ['Unsupervised Learning', 'Clustering'],
    relatedSkills: [
      'Unsupervised Learning',
      'Clustering',
      'Machine Learning Fundamentals',
      'Python',
      'GitHub',
    ],
    // Replace with dedicated repository URL if published separately
    repoUrl: GITHUB_PROFILE_URL,
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages',
    label: 'Programming Languages',
    skills: ['Java', 'Python', 'C'],
  },
  {
    id: 'database',
    label: 'Database',
    skills: ['SQL'],
  },
  {
    id: 'ml-data',
    label: 'Machine Learning & Data',
    skills: [
      'Machine Learning Fundamentals',
      'Data Preprocessing',
      'Data Analysis',
      'Unsupervised Learning',
      'Clustering',
      'Pandas',
    ],
  },
  {
    id: 'tools',
    label: 'Tools & Platforms',
    skills: ['GitHub'],
  },
];

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'AI / ML',
  'Data & Clustering',
  'Cybersecurity',
];
