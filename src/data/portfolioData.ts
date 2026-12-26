export interface ProofItem {
  technology: string;
  usedIn: string;
  implemented: string;
}

export interface SkillCategory {
  category: string;
  items: string[];
}

export interface ArchitectureLayer {
  layer: string;
  detail: string;
}

export interface ProjectCaseStudy {
  id: string;
  title: string;
  category: string;
  contextBadge: string;
  oneLineProblem: string;
  problem: string;
  solution: string;
  technologies: string[];
  keyEngineeringWork: string[];
  architecture: ArchitectureLayer[];
  keyFeatures: { title: string; detail: string }[];
  challenges: string[];
  outcome: string;
  githubUrl: string;
  repoNote: string;
}

export interface JourneyItem {
  period: string;
  type: 'Education' | 'Certification' | 'Project' | 'Internship' | 'Current';
  title: string;
  organization: string;
  detail: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
  credentialId?: string;
  verifyUrl?: string;
  focus: string;
}

export const PROFILE = {
  name: 'Reddy Akhil Pavan Kumar',
  shortName: 'Akhil Reddy',
  headline: 'Java & Backend-Focused Computer Science Undergraduate',
  positioning:
    'Building database-driven web applications with Java, Spring Boot, REST APIs, JDBC, MySQL, and React.',
  subPositioning:
    'B.Tech CSE student (Class of 2027) focused on clean object-oriented design, relational data modeling, and practical full-stack execution.',
  location: 'Tadepalligudem, India',
  email: 'reddyakhil23455@gmail.com',
  phone: '+91 91332 61098',
  links: {
    github: 'https://github.com/reddyakhil23455-droid',
    linkedin: 'https://www.linkedin.com/in/reddy-akhil-pavan-kumar-5813792a3/',
    hackerrank: 'https://www.hackerrank.com/profile/reddyakhil23455',
    geeksforgeeks: 'https://www.geeksforgeeks.org/profile/reddyakh0ivs',
  },
  education: {
    degree: 'B.Tech in Computer Science and Engineering',
    college: 'Sri Vasavi Engineering College, Tadepalligudem',
    duration: '2023 – 2027',
    cgpa: '7.24',
    intermediate: 'Intermediate (12th) — Sri Chaitanya Junior College (2021 – 2023) | Score: 92.9',
    school: 'Secondary School (10th) — Sri Sarvani Public School (2021) | 9.8 GPA / 9.8% (as listed on resume)',
  },
};

export const RECRUITER_SNAPSHOT = [
  { label: 'Candidate', value: PROFILE.name },
  { label: 'Target Roles', value: 'Software Developer / Java Backend Developer (Fresher)' },
  { label: 'Primary Stack', value: 'Java, Spring Boot, REST APIs, JDBC, MySQL, React' },
  { label: 'Experience', value: 'Infosys Springboard Internship 7.0 (3 months, Jul–Sep 2026)' },
  { label: 'Projects', value: '3 Full-Stack & Java/SQL Applications' },
  { label: 'Education', value: 'B.Tech CSE, Sri Vasavi Engineering College (2027) • CGPA 7.24' },
];

export const ABOUT_TEXT = [
  'I am a Computer Science and Engineering undergraduate graduating in 2027, focused on software development, backend engineering, and practical problem solving. My core technical foundation is built around Java, object-oriented programming, SQL, relational databases, and Spring Boot.',
  'Rather than just listing technologies, I apply them in end-to-end projects—from JDBC-backed billing and inventory workflows to Spring Boot REST APIs paired with React frontends and collaborative travel planning during my 3-month Infosys Springboard internship.',
  'I am actively strengthening my Data Structures & Algorithms, Core Java depth, and backend architecture skills while exploring how modern AI/GenAI tools integrate with software systems as I prepare for entry-level software engineering roles.',
];

export const WHY_ME_PILLARS = [
  {
    key: 'BUILD',
    title: 'Practical Systems, Not Toy Demos',
    description:
      'Every project solves a concrete workflow—supermarket billing & stock tracking, blood-group donor lookup, and group travel itinerary coordination.',
  },
  {
    key: 'LEARN',
    title: 'Verified Continuous Progression',
    description:
      'Progressed from Python & C fundamentals (2023) to Core Java (2024), SQL certifications on HackerRank & CodeChef (2025–2026), and Spring Boot full-stack delivery.',
  },
  {
    key: 'SOLVE',
    title: 'End-to-End Engineering Ownership',
    description:
      'Hands-on across schema design in MySQL, business logic in Java/Spring Boot, REST API integration, and browser interfaces in React and JavaScript.',
  },
  {
    key: 'GROW',
    title: 'Fresher Mindset, Engineering Rigor',
    description:
      'Committed to writing maintainable code, testing APIs with Postman, version-controlling with Git/GitHub, and sharpening DSA for production readiness.',
  },
];

export const PROOF_NOT_CLAIMS: ProofItem[] = [
  {
    technology: 'Java & OOP',
    usedIn: 'Mini Supermarket Billing & Inventory System',
    implemented: 'Business logic for product catalog, stock updates, purchase flows, and transaction handling using OOP and JDBC.',
  },
  {
    technology: 'Spring Boot & Spring Data JPA',
    usedIn: 'Searching Donors by Blood Group',
    implemented: 'RESTful CRUD APIs for donor registration, management, and blood-group-based filtering connected to MySQL.',
  },
  {
    technology: 'MySQL & SQL',
    usedIn: 'All 3 Projects + HackerRank & CodeChef Certs',
    implemented: 'Relational tables and queries backing inventory, donor records, and collaborative trip itineraries.',
  },
  {
    technology: 'React, HTML5, CSS3 & JS',
    usedIn: 'Donor Search & Infosys Travel Platform',
    implemented: 'Responsive frontend views consuming Spring Boot REST endpoints and handling user search/billing workflows.',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    category: 'Programming Languages',
    items: ['Java', 'SQL', 'Python', 'C'],
  },
  {
    category: 'Backend & Java Ecosystem',
    items: ['Spring Boot', 'Spring Security', 'Spring Data JPA', 'Hibernate', 'REST APIs', 'JDBC', 'Maven'],
  },
  {
    category: 'Frontend Technologies',
    items: ['React', 'JavaScript', 'HTML5', 'CSS3'],
  },
  {
    category: 'Databases',
    items: ['MySQL'],
  },
  {
    category: 'Core CS & Java Concepts',
    items: [
      'Object-Oriented Programming (OOP)',
      'Data Structures & Algorithms',
      'DBMS',
      'Operating Systems',
      'Computer Networks',
      'Collections',
      'Exception Handling',
      'Multithreading',
      'Recursion',
    ],
  },
  {
    category: 'Tools & Platforms',
    items: ['Git', 'GitHub', 'Postman', 'VS Code', 'Eclipse'],
  },
];

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'blood-donor-search',
    title: 'Searching Donors by Blood Group',
    category: 'Full-Stack Web Application',
    contextBadge: 'Personal Project',
    oneLineProblem:
      'Enables fast donor registration, record management, and blood-group-based lookup through a RESTful full-stack architecture.',
    problem:
      'Locating compatible blood donors quickly is difficult when donor contact and blood-group records are scattered or unindexed.',
    solution:
      'Built a decoupled full-stack application with a Spring Boot REST backend, Spring Data JPA persistence over MySQL, and a responsive React frontend.',
    technologies: ['Java', 'Spring Boot', 'Spring Data JPA', 'REST APIs', 'MySQL', 'React'],
    keyEngineeringWork: [
      'Designed and implemented RESTful CRUD endpoints in Spring Boot for donor registration, updates, and retrieval.',
      'Integrated Spring Data JPA with MySQL to persist donor profiles and execute blood-group-based search queries.',
      'Built a responsive React frontend and connected UI state to backend REST APIs.',
    ],
    architecture: [
      { layer: 'Frontend', detail: 'React UI (Donor registration form, blood-group filter & results view)' },
      { layer: 'Backend / API', detail: 'Spring Boot REST Controllers + Service Layer + Spring Data JPA' },
      { layer: 'Database', detail: 'MySQL relational schema storing donor & blood-group records' },
    ],
    keyFeatures: [
      { title: 'Blood-Group Filtering', detail: 'Targeted search queries to match donors by exact blood group.' },
      { title: 'RESTful CRUD APIs', detail: 'Clean separation between React client and Spring Boot resource endpoints.' },
      { title: 'Responsive Interface', detail: 'Accessible layout across desktop and mobile viewports.' },
    ],
    challenges: [
      'Aligning JSON request/response contracts between React components and Spring Boot REST controllers.',
      'Handling input validation and clean error states when no matching donors exist for a queried blood group.',
    ],
    outcome:
      'Delivered a working full-stack donor management and search application demonstrating end-to-end Java + Spring Boot + React + MySQL integration.',
    githubUrl: 'https://github.com/reddyakhil23455-droid',
    repoNote: 'Repository available via GitHub profile',
  },
  {
    id: 'travel-management-platform',
    title: 'Collaborative Travel Management System',
    category: 'Java Full-Stack Platform',
    contextBadge: 'Infosys Springboard Internship 7.0 (Jul–Sep 2026)',
    oneLineProblem:
      'Centralizes itinerary planning, trip details, and group coordination in a Java full-stack web platform.',
    problem:
      'Coordinating group travel involves tracking destinations, schedules, and shared trip details across multiple participants without a unified structure.',
    solution:
      'Collaborated during the 3-month Infosys Springboard Internship 7.0 (B2) to build a Java Full Stack Travel Planning & Trip Management Platform backed by Spring Boot and MySQL.',
    technologies: ['Java', 'Spring Boot', 'HTML5', 'CSS3', 'JavaScript', 'MySQL'],
    keyEngineeringWork: [
      'Developed backend application logic and data persistence using Java, Spring Boot, and MySQL.',
      'Built interactive web pages using HTML, CSS, and JavaScript for itinerary planning and trip management.',
      'Completed mandatory internship deliverables for collaborative itinerary planning and group coordination.',
    ],
    architecture: [
      { layer: 'Frontend', detail: 'HTML5, CSS3 & JavaScript trip planning interface' },
      { layer: 'Backend / API', detail: 'Java & Spring Boot application services' },
      { layer: 'Database', detail: 'MySQL database storing itineraries, schedules & trip records' },
    ],
    keyFeatures: [
      { title: 'Itinerary Planning', detail: 'Structured management of destinations, schedules, and trip details.' },
      { title: 'Group Coordination', detail: 'Organized trip workflows designed for collaborative travel planning.' },
      { title: 'Database Persistence', detail: 'Relational storage in MySQL for reliable trip state.' },
    ],
    challenges: [
      'Structuring trip and itinerary entities cleanly so multiple trip details remain consistent in MySQL.',
      'Connecting frontend JavaScript interactions with Spring Boot endpoints under internship timelines.',
    ],
    outcome:
      'Successfully completed the Infosys Springboard Internship 7.0 (July 15 – September 20, 2026) and earned official certification (issued Nov 9, 2026).',
    githubUrl: 'https://github.com/reddyakhil23455-droid',
    repoNote: 'Verified via Infosys Springboard (verify.onwingspan.com)',
  },
  {
    id: 'supermarket-billing-inventory',
    title: 'Mini Supermarket Billing & Inventory System',
    category: 'Java & JDBC Application',
    contextBadge: 'Personal Project',
    oneLineProblem:
      'Automates product catalog management, stock tracking, purchases, and billing transactions using Java OOP and JDBC.',
    problem:
      'Manual billing and stock tracking become error-prone and slow as product counts and daily purchase transactions grow.',
    solution:
      'Engineered an object-oriented Java application with direct JDBC connectivity to MySQL, paired with an HTML/CSS/JavaScript web interface.',
    technologies: ['Java', 'OOP', 'JDBC', 'MySQL', 'HTML5', 'CSS3', 'JavaScript'],
    keyEngineeringWork: [
      'Modeled products, stock levels, purchases, and billing transactions using Core Java OOP principles.',
      'Implemented CRUD operations and database queries directly via JDBC against MySQL.',
      'Built a web interface with HTML, CSS, and JavaScript for product search, billing, and inventory updates.',
    ],
    architecture: [
      { layer: 'Frontend', detail: 'HTML, CSS & JavaScript UI for product search, billing & inventory' },
      { layer: 'Backend / Logic', detail: 'Java OOP domain classes + JDBC data access layer' },
      { layer: 'Database', detail: 'MySQL tables for products, stock quantities & transactions' },
    ],
    keyFeatures: [
      { title: 'Inventory & Stock CRUD', detail: 'Add, search, update, and track product stock levels.' },
      { title: 'Billing & Transactions', detail: 'Calculates purchase totals and records transaction entries.' },
      { title: 'Product Search', detail: 'Quick lookup of items during checkout and inventory review.' },
    ],
    challenges: [
      'Ensuring stock quantities stay synchronized with purchase transactions using raw JDBC statements and exception handling.',
      'Designing clean OOP class responsibilities without relying on high-level ORM abstractions.',
    ],
    outcome:
      'Strengthened foundational mastery of Core Java, OOP, JDBC connection management, and SQL CRUD operations.',
    githubUrl: 'https://github.com/reddyakhil23455-droid',
    repoNote: 'Repository available via GitHub profile',
  },
];

export const HOW_I_THINK_STEPS = [
  {
    step: '01',
    title: 'Understand',
    detail: 'Clarify the user workflow, constraints, and what data must be persisted before writing code.',
  },
  {
    step: '02',
    title: 'Break Down',
    detail: 'Split the problem into clear responsibilities: database schema, business logic, API contract, and UI.',
  },
  {
    step: '03',
    title: 'Design',
    detail: 'Model relational tables in MySQL and define clean Java OOP classes or REST endpoints.',
  },
  {
    step: '04',
    title: 'Build',
    detail: 'Implement incrementally—database layer first, then backend logic, then frontend integration.',
  },
  {
    step: '05',
    title: 'Test',
    detail: 'Verify API endpoints with Postman, validate edge cases, and check database state after operations.',
  },
  {
    step: '06',
    title: 'Improve',
    detail: 'Refactor duplicated logic, tighten exception handling, and keep commits clean in Git/GitHub.',
  },
];

export const JOURNEY_TIMELINE: JourneyItem[] = [
  {
    period: '2021 – 2023',
    type: 'Education',
    title: 'Intermediate (12th) & Secondary School (10th)',
    organization: 'Sri Chaitanya Junior College (92.9) • Sri Sarvani Public School',
    detail: 'Built strong analytical and mathematical foundations prior to undergraduate engineering.',
  },
  {
    period: '2023 – 2027',
    type: 'Education',
    title: 'B.Tech in Computer Science & Engineering',
    organization: 'Sri Vasavi Engineering College, Tadepalligudem',
    detail: 'Current CGPA: 7.24. Studying Core CS: OOP, DSA, DBMS, Operating Systems, and Computer Networks.',
  },
  {
    period: '2024 – 2025',
    type: 'Certification',
    title: 'Core Programming & SQL Foundations',
    organization: 'GeeksforGeeks (Java) • Google/Coursera (Python) • HackerRank (SQL Basic)',
    detail: 'Completed structured coursework and skill assessments in Java, Python, and SQL.',
  },
  {
    period: '2025 – 2026',
    type: 'Project',
    title: 'Full-Stack & Java/JDBC Projects',
    organization: 'Personal Engineering Builds',
    detail: 'Built Mini Supermarket Billing & Inventory System (JDBC/MySQL) and Searching Donors by Blood Group (Spring Boot/React).',
  },
  {
    period: 'Jul – Sep 2026',
    type: 'Internship',
    title: 'Infosys Springboard Internship 7.0 (3 Months)',
    organization: 'Infosys Springboard',
    detail: 'Worked on Collaborative Travel Management System for Itinerary Planning & Group Coordination using Java, Spring Boot, and MySQL.',
  },
  {
    period: 'Present (2026–2027)',
    type: 'Current',
    title: 'Preparing for Entry-Level Software Engineering Roles',
    organization: 'Active Focus',
    detail: 'Deepening Java backend skills, DSA problem solving, and exploring AI/GenAI integration with Java applications.',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'Internship 7.0 (B2): Collaborative Travel Management System',
    issuer: 'Infosys Springboard',
    date: 'Jul 15 – Sep 20, 2026 (Issued Nov 9, 2026)',
    verifyUrl: 'https://verify.onwingspan.com',
    focus: 'Java Full-Stack development, itinerary planning, and group coordination project delivery.',
  },
  {
    title: 'Learn SQL (Pro Certificate of Completion)',
    issuer: 'CodeChef',
    date: 'July 3, 2026',
    credentialId: 'f43b5e3 (Username: u23a81a05o7)',
    verifyUrl: 'https://www.codechef.com/certificates/verify',
    focus: 'Completed all lessons and projects in SQL querying and relational data manipulation.',
  },
  {
    title: 'SQL (Basic) — Certificate of Accomplishment',
    issuer: 'HackerRank',
    date: 'May 2, 2025',
    credentialId: '01DADCAA5E10',
    focus: 'Passed HackerRank skill certification test for SQL fundamentals.',
  },
  {
    title: 'Crash Course on Python',
    issuer: 'Google (via Coursera)',
    date: 'March 15, 2025',
    verifyUrl: 'https://coursera.org/verify/MXJRJ55GO0IR',
    focus: 'Python syntax, data structures, scripting, and problem-solving fundamentals.',
  },
  {
    title: 'FREE Java Course (4-Week Course)',
    issuer: 'GeeksforGeeks',
    date: '2024 / Updated 2025',
    verifyUrl: 'https://media.geeksforgeeks.org/courses/certificates/e4bf8b63f7bc7c5ffc91194cc7cafa5e.pdf',
    focus: 'Core Java programming concepts, OOP, collections, and language fundamentals.',
  },
];

export const CURRENTLY_LEARNING = [
  {
    area: 'Java & Backend Depth',
    status: 'Strengthening',
    detail: 'Writing cleaner Spring Boot services, Spring Security patterns, exception handling, and multithreading fundamentals.',
  },
  {
    area: 'Data Structures & Algorithms',
    status: 'Practicing Daily',
    detail: 'Improving problem-solving speed and interview readiness on GeeksforGeeks and HackerRank.',
  },
  {
    area: 'AI / Generative AI Integration',
    status: 'Exploring',
    detail: 'Learning how Java backend applications can integrate with modern AI/LLM APIs for practical user workflows.',
  },
  {
    area: 'Software Testing & API Quality',
    status: 'Improving',
    detail: 'Validating REST APIs with Postman and building more structured test coverage for backend logic.',
  },
];
