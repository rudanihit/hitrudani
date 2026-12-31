export interface NavItem {
  id: string;
  label: string;
}

export interface SkillCategory {
  title: string;
  description: string;
  icon: 'layout' | 'server' | 'database' | 'shield' | 'wrench' | 'code' | 'cpu' | 'sparkles';
  span?: string;
  items: string[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  duration: string;
  location: string;
  mode: string;
  liveDemoUrl?: string;
  liveDemoLabel?: string;
  technologies: string[];
  responsibilities: string[];
}

export interface ProjectItem {
  id: 'ice-cream-delights' | 'driveguard-ai' | 'veloop-rewards' | 'uber-rides-data-analysis' | 'chai-backend';
  title: string;
  subtitle: string;
  year: string;
  category: string;
  description: string;
  technologies: string[];
  features: string[];
  githubUrl?: string;
  liveDemoUrl?: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  board: string;
  period: string;
  scoreLabel: string;
  scoreValue: string;
  extra?: string;
  current?: boolean;
}

export const RESUME_PATH = '/Hit_Rudani_Resume_Final7.pdf';
export const RESUME_FILENAME = 'Hit_Rudani_Resume_Final7.pdf';

export const PROFILE = {
  name: 'Hit Rudani',
  shortLogo: 'HIT RUDANI',
  role: 'Full-Stack & Node.js Backend Developer',
  heroHeading: "Hello, I'm Hit Rudani.",
  heroSupporting:
    'I build secure REST APIs and responsive web applications using JavaScript, Node.js, Express.js, PHP, and modern database technologies.',
  heroTagline: 'Growing in AI and computer vision while delivering reliable, user-focused software.',
  availability: 'Open to Opportunities',
  location: 'Ahmedabad, Gujarat, India',
  email: 'rudanihit@gmail.com',
  phone: '+91-7265948837',
  phoneHref: 'tel:+917265948837',
  linkedin: 'https://www.linkedin.com/in/hit-rudani-57aa20348',
  github: 'https://github.com/rudanihit',
  languages: ['English', 'Hindi', 'Gujarati'],
};

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export const ABOUT_PARAGRAPHS = [
  'I am a final-year Information Technology engineering student with a CGPA of 8.11, seeking entry-level web, backend, Node.js or full-stack developer opportunities.',
  'I build secure REST APIs with Node.js, Express.js, MongoDB and JWT authentication, and create responsive web applications with JavaScript and PHP.',
  'My internship experience includes referral and rewards systems, transaction-safe reward processing, fraud detection, and API testing with Postman and MongoDB Compass.',
  'I am also growing in AI and computer vision, with hands-on experience in real-time facial landmark detection and drowsiness monitoring.',
];

export const ABOUT_HIGHLIGHTS = [
  { label: 'Degree', value: 'B.E. in Information Technology', meta: '2023 – 2027 (7th Semester)' },
  { label: 'Academic Score', value: 'CGPA: 8.11', meta: 'GTU Engineering Curriculum' },
  { label: 'Institution', value: 'Government Engineering College, Modasa', meta: 'Gujarat Technological University' },
  { label: 'Location', value: 'Ahmedabad, Gujarat, India', meta: 'Open to Remote & On-site Roles' },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'Frontend Development',
    description: 'Accessible, responsive interfaces and component-driven web applications.',
    icon: 'layout',
    span: 'lg:col-span-2',
    items: [
      'JavaScript (ES6+)',
      'TypeScript',
      'React.js (Beginner)',
      'HTML5',
      'CSS3',
      'Tailwind CSS',
      'Responsive Web Design',
    ],
  },
  {
    title: 'Backend Development',
    description: 'Scalable server logic, RESTful architectures, and API design.',
    icon: 'server',
    span: 'lg:col-span-2',
    items: [
      'Node.js',
      'Express.js',
      'PHP',
      'RESTful API Development',
      'CRUD Operations',
    ],
  },
  {
    title: 'Databases',
    description: 'Relational and document data modeling with clean schema design.',
    icon: 'database',
    span: 'lg:col-span-2',
    items: ['MongoDB', 'Mongoose', 'MySQL', 'PostgreSQL', 'Database Schema Design'],
  },
  {
    title: 'Authentication & Security',
    description: 'Secure access workflows, validation pipelines, and fault-tolerant APIs.',
    icon: 'shield',
    span: 'lg:col-span-2',
    items: [
      'JWT Authentication',
      'Role-Based Access Control',
      'Secure Session Handling',
      'Input Validation',
      'Error Handling',
    ],
  },
  {
    title: 'Tools & Technologies',
    description: 'Cloud media handling, version control, API testing, and deployment.',
    icon: 'wrench',
    span: 'lg:col-span-2',
    items: [
      'Git',
      'GitHub',
      'Postman',
      'VS Code',
      'Cloudinary',
      'AWS S3',
      'Multer',
      'Netlify',
    ],
  },
  {
    title: 'AI & Computer Vision',
    description: 'Real-time vision pipelines and practical generative AI fundamentals.',
    icon: 'cpu',
    span: 'lg:col-span-3',
    items: [
      'Computer Vision',
      'MediaPipe',
      'OpenCV',
      'NumPy',
      'Facial Landmark Detection',
      'Real-Time Video Processing',
      'Generative AI',
    ],
  },
  {
    title: 'Programming Languages',
    description: 'Core languages used across web and problem-solving projects.',
    icon: 'code',
    span: 'lg:col-span-2',
    items: ['JavaScript', 'TypeScript', 'PHP', 'Python'],
  },
  {
    title: 'Core Concepts',
    description: 'Foundational computer science and software architecture principles.',
    icon: 'cpu',
    span: 'lg:col-span-4',
    items: [
      'MVC Architecture',
      'Object-Oriented Programming',
      'State Management',
      'Data Structures & Algorithms (Intermediate)',
      'DBMS',
      'Operating Systems',
      'Computer Networks',
    ],
  },
  {
    title: 'Collaboration & Languages',
    description: 'Soft skills from remote internships and placement coordination.',
    icon: 'sparkles',
    span: 'lg:col-span-2',
    items: ['Problem Solving', 'Debugging & Troubleshooting', 'Team Collaboration', 'Time Management'],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: 'Backend Developer Intern',
    company: 'VEloop Rewards',
    duration: 'August 2026 – September 2026',
    location: 'Chitarpur, Jharkhand, India',
    mode: 'Remote',
    liveDemoUrl: 'https://veloop-rewards-frontend-5z15.onrender.com/',
    liveDemoLabel: 'Live Demo',
    technologies: ['Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'JWT', 'Postman'],
    responsibilities: [
      'Built a referral and rewards backend with Node.js, Express.js, MongoDB and Mongoose.',
      'Implemented 5 reward milestones and 5 referral API endpoints for creation, dashboards, statistics, progress tracking and completion.',
      'Developed secure REST APIs with JWT authentication, request validation and centralized error handling.',
      'Made reward processing transaction-safe so reward updates complete fully or not at all.',
      'Implemented 5 fraud-detection checks: self-referral, email matching, phone matching, referral history and device association.',
      'Verified referral, reward, authentication and API workflows using Postman and MongoDB Compass.',
    ],
  },
  {
    role: 'Web Development Intern',
    company: 'InternPe',
    duration: 'July 2026',
    location: 'Jaipur, Rajasthan, India',
    mode: 'Remote',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Git'],
    responsibilities: [
      'Developed responsive web pages with HTML5, CSS3 and JavaScript (ES6+) that work across browsers and screen sizes.',
      'Built GrownLocal, a project-based web application, following modern web development practices and Git version control.',
      'Debugged, tested and optimized application features to improve performance and user experience.',
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'veloop-rewards',
    title: 'VEloop Rewards',
    subtitle: 'Referral and Rewards Backend Platform',
    year: '2026',
    category: 'Backend · Rewards System',
    description:
      'Built a referral and rewards platform with secure milestone processing, fraud checks, authentication, and API-driven dashboards.',
    technologies: ['Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'JWT', 'Postman'],
    features: [
      'Built a referral and rewards backend with Node.js, Express.js, MongoDB and Mongoose',
      'Implemented 5 reward milestones and 5 referral API endpoints for creation, dashboards, statistics, progress tracking and completion',
      'Developed secure REST APIs with JWT authentication, request validation and centralized error handling',
      'Made reward processing transaction-safe so reward updates complete fully or not at all',
      'Implemented 5 fraud-detection checks: self-referral, email matching, phone matching, referral history and device association',
      'Verified referral, reward, authentication and API workflows using Postman and MongoDB Compass',
    ],
    liveDemoUrl: 'https://veloop-rewards-frontend-5z15.onrender.com/',
  },
  {
    id: 'uber-rides-data-analysis',
    title: 'Uber Rides Data Analysis',
    subtitle: 'Data Analysis Project',
    year: '2026',
    category: 'Data Analysis · Machine Learning',
    description:
      'Analyzed a 1,156-record Uber rides dataset to uncover ride patterns, data trends, and booking behavior using Python-based data science tools.',
    technologies: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Scikit-learn'],
    features: [
      'Cleaned data by handling null values and removing duplicates',
      'Converted date-time fields and engineered time, month and weekday features',
      'Visualized patterns with count, line, bar, box and distribution plots',
      'Created correlation heatmaps and encoded categories with OneHotEncoder',
      'Found that business rides dominate and afternoon bookings peak',
      'Found that most trips are under 20 miles and winter rides dip',
    ],
  },
  {
    id: 'ice-cream-delights',
    title: 'Ice Cream Delights',
    subtitle: 'Full-Stack E-Commerce Website',
    year: '2025',
    category: 'Full-Stack · E-Commerce',
    description:
      'Developed a full-stack e-commerce platform featuring user authentication, profile management, a MySQL-backed admin panel, and customer communication.',
    technologies: ['JavaScript', 'PHP', 'MySQL', 'HTML5', 'CSS3'],
    features: [
      'User authentication and profile management',
      'Admin panel for managing users and customer messages',
      'Responsive and mobile-friendly interface',
      'Image upload functionality',
      'Customer messaging system',
      'Secure session management',
      'Role-based access control',
    ],
  },
  {
    id: 'driveguard-ai',
    title: 'DriveGuard AI',
    subtitle: 'Real-Time Driver Drowsiness Detection System',
    year: '2025',
    category: 'AI · Computer Vision',
    description:
      'Built a real-time Python system that detects driver drowsiness from a live webcam feed using facial landmarks and temporal decision logic.',
    technologies: ['Python 3.10', 'OpenCV', 'NumPy', 'MediaPipe', 'Face Landmarker'],
    features: [
      'Real-time webcam facial landmark tracking',
      'Eye Aspect Ratio and Mouth Aspect Ratio analysis',
      'Temporal frame logic to avoid accidental alerts',
      'Per-driver calibration with personalized thresholds',
      'Audio alert for detected drowsiness',
      'Department poster documentation',
      'Future scope for ML classification and head-pose tracking',
      'Night-time support identified as a future enhancement',
    ],
  },
  {
    id: 'chai-backend',
    title: 'YouTube-Style Backend API',
    subtitle: 'Chai Backend',
    year: '2026',
    category: 'Backend · REST API',
    description:
      'Developed a maintainable YouTube-style video platform backend with 41 REST API endpoints using Node.js, Express.js, MongoDB and Mongoose.',
    technologies: ['Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'Cloudinary', 'Multer', 'JWT', 'Postman'],
    features: [
      'Implemented JWT authentication and user management',
      'Built video uploads, comments, likes, playlists and subscriptions',
      'Added tweets and watch history features',
      'Integrated Cloudinary and Multer for video and image uploads',
      'Deleted associated media assets when content is removed',
      'Designed MongoDB relationships with Mongoose',
      'Tested endpoints in Postman and documented the API',
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'Bachelor of Engineering (B.E.) — Information Technology',
    institution: 'Government Engineering College, Modasa',
    board: 'Gujarat Technological University (GTU)',
    period: '2023 – 2027',
    scoreLabel: 'CGPA',
    scoreValue: '8.11',
    extra: 'Current Semester: 7th',
    current: true,
  },
  {
    degree: 'Higher Secondary Education (H.S.E.)',
    institution: 'Sheth K.R.K.V Higher Secondary School, Mandvi',
    board: 'GSEB',
    period: '2021 – 2023',
    scoreLabel: 'Percentage',
    scoreValue: '64.30%',
  },
  {
    degree: 'Secondary Education (S.S.E.)',
    institution: 'Shri Ram Krishna Higher Secondary School',
    board: 'GSEB',
    period: '2019 – 2021',
    scoreLabel: 'Percentage',
    scoreValue: '81.00%',
  },
];

export const CERTIFICATIONS = [
  {
    title: 'Generative AI Certification',
    summary: 'Focused on modern AI tools and applications across software development and productivity workflows.',
    tag: 'Certification',
  },
];

export const ACHIEVEMENTS = [
  {
    title: 'Student Coordinator — Placement Drive Activities',
    detail: 'Served as Student Coordinator for Placement Drive Activities at Government Engineering College, Modasa.',
    meta: 'Leadership & Coordination',
  },
];
