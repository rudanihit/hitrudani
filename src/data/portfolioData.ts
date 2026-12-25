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
  id: 'ice-cream-delights' | 'youtube-backend-api';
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

export const RESUME_PATH = '/Hit_Rudani_Resume.pdf';
export const RESUME_FILENAME = 'Hit_Rudani_Resume.pdf';

export const PROFILE = {
  name: 'Hit Rudani',
  shortLogo: 'HIT RUDANI',
  role: 'Full-Stack Web Developer',
  heroHeading: "Hello, I'm Hit Rudani.",
  heroSupporting:
    'I build responsive web applications and scalable backend systems using JavaScript, Node.js, Express.js, PHP, and modern database technologies.',
  heroTagline: 'Turning ideas into functional, reliable, and user-focused web experiences.',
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
  'I am a final-year Information Technology engineering student with a CGPA of 8.11 and hands-on experience in full-stack web development.',
  'I enjoy building practical web applications, developing RESTful APIs, working with databases, and solving real-world technical problems.',
  'My experience includes developing e-commerce platforms, backend systems, authentication workflows, and database-driven applications.',
  'I am currently looking for entry-level Full-Stack Developer or Frontend Developer opportunities where I can contribute, learn, and grow as a developer.',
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
    title: 'Programming Languages',
    description: 'Core languages used across web and problem-solving projects.',
    icon: 'code',
    span: 'lg:col-span-2',
    items: ['JavaScript', 'PHP', 'Python (Beginner)'],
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
      'Developed a referral and rewards backend with milestone-based reward processing.',
      'Built secure REST APIs with JWT authentication.',
      'Implemented validation and centralized error handling.',
      'Worked on transaction-safe reward processing.',
      'Implemented fraud detection and device-risk checks.',
      'Tested and documented APIs using Postman and MongoDB Compass.',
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
      'Developed responsive and cross-browser web pages improving UI consistency across devices.',
      'Built practical web applications using modern web development practices.',
      'Debugged, tested, and optimized application features to improve performance and user experience.',
      'Worked with Git-based version control workflows in a remote team setting.',
      'Improved frontend development and problem-solving skills through deadline-driven project work.',
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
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
    id: 'youtube-backend-api',
    title: 'YouTube-Style Backend API',
    subtitle: 'RESTful Video-Sharing Backend Architecture',
    year: '2026',
    category: 'Backend · REST API',
    description:
      'Architected a RESTful backend API for a YouTube-like video-sharing platform with authentication, media management, and social interaction features.',
    technologies: ['Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'Cloudinary', 'Multer', 'JWT'],
    features: [
      'JWT-based authentication and secure user management',
      'Video upload, CRUD operations, publish and unpublish functionality',
      'Comments and playlists management',
      'Subscriptions, tweets, and likes',
      'Search and pagination',
      'Cloudinary media storage with Multer and asset deletion',
      'MongoDB relationships using Mongoose',
      'API testing and documentation using Postman',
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
  {
    title: 'Real-World Full-Stack Web Applications',
    detail: 'Built multiple real-world web applications using JavaScript, DOM manipulation, PHP, and MySQL.',
    meta: 'Practical Engineering',
  },
];
