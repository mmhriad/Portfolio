export const navRoutes = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'stack', label: 'Stack' },
  { id: 'experience', label: 'Experience' },
  { id: 'awards', label: 'Awards' },
  { id: 'contact', label: 'Contact' },
]

export function socialIconName(name) {
  const key = name.toLowerCase()
  if (key.includes('github')) return 'github'
  if (key.includes('linkedin')) return 'linkedin'
  if (key.includes('research')) return 'researchgate'
  return 'arrow-up-right'
}

export const profile = {
  name: 'Md. Mahmud Hossain',
  shortRole: 'FULL STACK DEVELOPER',
  statusBadge: 'TEACHING ASSISTANT @ SOUTHEAST UNIVERSITY · FULL STACK DEVELOPER',
  location: 'Dhaka, Bangladesh',
  email: 'mahmudhriad251@gmail.com',
  avatar: '/profile.jpeg',
  cvUrl: '/Md-Mahmud-Hossain_CV.pdf',
  cvFilename: 'Md-Mahmud-Hossain_CV.pdf',
  tagline:
    'I architect end-to-end web applications, structured relational databases, and data-driven software with clean engineering and solid Computer Science fundamentals.',
  quote:
    'Bridging deep Computer Science fundamentals with full-stack execution — turning complex workflows into fast, reliable, and intuitive software.',
  roles: ['FULL STACK DEVELOPER', 'TEACHING ASSISTANT (CSE)'],
  highlights: ['React.JS', 'Express', 'FastAPI', 'Python', 'Java', 'PostgreSQL', 'MySQL'],
  fullStackSummary: 'React.JS · Express · FastAPI · Java · Python · C++ · PostgreSQL · MySQL · Oracle PL/SQL',
  socials: [
    { name: 'GitHub', url: 'https://github.com/mmhriad' },
    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/md-mahmud-hossain-44b871231/' },
    { name: 'ResearchGate', url: 'https://www.researchgate.net/profile/Md-Hossain-2251' },
  ],
  metrics: [
    { value: '4.00', label: 'PEAK GPA / CGPA (7×)' },
    { value: '8×', label: 'MERIT SCHOLARSHIPS' },
    { value: '10+', label: 'LEADERSHIP ROLES' },
  ],
}

export const architectureLayers = [
  {
    title: 'Frontend Interfaces',
    meta: 'react.js · next.js · vite · html5 · css · tailwind css',
    tag: 'UI',
  },
  {
    title: 'Backend & REST APIs',
    meta: 'express · fastapi · php · javascript · server logic',
    tag: 'API',
  },
  {
    title: 'Core, Graphics & Low-Level',
    meta: 'c/c++ · opengl 3.3 · java · javafx · 8086 assembly',
    tag: 'SYS',
  },
  {
    title: 'Data, ML & Deep Learning',
    meta: 'xgboost · lightgbm · catboost · scikit-learn · dnn/cnn/lstm',
    tag: 'ML',
  },
  {
    title: 'Databases & Networking',
    meta: 'postgresql · mysql · oracle pl/sql · cisco packet tracer',
    tag: 'SQL',
  },
]

export const skills = [
  { name: 'C/C++', cat: 'Languages' },
  { name: 'Java', cat: 'Languages' },
  { name: 'Python', cat: 'Languages' },
  { name: 'JavaScript', cat: 'Languages' },
  { name: 'PHP', cat: 'Languages' },
  { name: '8086 Assembly', cat: 'Languages' },
  { name: 'React.JS', cat: 'Frontend & UI' },
  { name: 'Next.JS', cat: 'Frontend & UI' },
  { name: 'Vite', cat: 'Frontend & UI' },
  { name: 'HTML5', cat: 'Frontend & UI' },
  { name: 'CSS', cat: 'Frontend & UI' },
  { name: 'Tailwind CSS', cat: 'Frontend & UI' },
  { name: 'JavaFX', cat: 'Frontend & UI' },
  { name: 'Tkinter', cat: 'Frontend & UI' },
  { name: 'Express', cat: 'Backend & DB' },
  { name: 'FastAPI', cat: 'Backend & DB' },
  { name: 'PostgreSQL', cat: 'Backend & DB' },
  { name: 'MySQL', cat: 'Backend & DB' },
  { name: 'Oracle SQL / PL/SQL', cat: 'Backend & DB' },
  { name: 'Pandas', cat: 'Data & ML' },
  { name: 'NumPy', cat: 'Data & ML' },
  { name: 'Scikit-Learn', cat: 'Data & ML' },
  { name: 'Matplotlib', cat: 'Data & ML' },
  { name: 'XGBoost', cat: 'Data & ML' },
  { name: 'LightGBM', cat: 'Data & ML' },
  { name: 'CatBoost', cat: 'Data & ML' },
  { name: 'Deep Learning (DNN/CNN/LSTM)', cat: 'Data & ML' },
  { name: 'OpenGL 3.3', cat: 'Tools & Networking' },
  { name: 'Git & GitHub', cat: 'Tools & Networking' },
  { name: 'Scene Builder', cat: 'Tools & Networking' },
  { name: 'Cisco Packet Tracer', cat: 'Tools & Networking' },
  { name: 'TINA-TI', cat: 'Tools & Networking' },
]

export const projects = [
  {
    id: 'seu-course-guide',
    featured: true,
    name: 'SEU Course Guide',
    subtitle: 'FULL-STACK ACADEMIC PORTAL',
    cat: 'Full-Stack',
    previewUrl: 'mmhriad.github.io/SEU-Course-Guide',
    shortDesc:
      'Full-stack academic resource portal for Southeast University students featuring role-based authentication, course notes directory, question bank, prerequisite course tree map, and top scholars leaderboard.',
    overview:
      'Built as a Software Design Course Project by Team Three Bits for Southeast University (SEU) students. Centralizes study materials, past Mid and Final exam question papers, curriculum prerequisite mapping, and academic rankings behind student and admin moderation roles.',
    tech: ['React', 'Express', 'PostgreSQL', 'JavaScript', 'HTML', 'CSS'],
    highlights: [
      'Role-based Student registration/login and Admin moderation control board',
      'Organized course notes directory manager with PDF/document upload & approval flow',
      'Searchable Mid & Final exam question bank filtered by course code and year',
      'Interactive semester-by-semester CSE curriculum tree map with prerequisites',
      'Top Scholars leaderboard and student profile management requests',
    ],
    github: 'https://github.com/mmhriad/SEU-Course-Guide',
    live: 'https://mmhriad.github.io/SEU-Course-Guide/',
    accentBars: [72, 48, 92, 64, 84, 56],
  },
  {
    id: 'network-intrusion-detection',
    featured: false,
    name: 'Network Intrusion Detection',
    subtitle: 'ML & DEEP LEARNING RESEARCH',
    cat: 'ML & Research',
    previewUrl: 'github.com/mmhriad/Network-Intrusion-Detection',
    shortDesc:
      'Network Intrusion Detection System (NIDS) research comparing Machine Learning (Random Forest, XGBoost, LightGBM, CatBoost) and Deep Learning (DNN, CNN, LSTM, Transformer hybrids) models on unbalanced and SMOTE-balanced network flow data.',
    overview:
      'Comprehensive NIDS benchmark evaluating gradient-boosted trees and deep neural architectures across imbalanced and SMOTE-oversampled network traffic datasets.',
    tech: ['Python', 'Random Forest', 'XGBoost', 'LightGBM', 'CatBoost', 'DNN / CNN / LSTM', 'SMOTE'],
    highlights: [
      'Benchmarks Random Forest, XGBoost, LightGBM, and CatBoost classifiers',
      'Evaluates DNN, CNN, LSTM, and Transformer hybrid deep learning models',
      'Compares model performance on unbalanced vs. SMOTE-balanced network flows',
      'Structured Jupyter Notebook pipeline for reproducible intrusion detection analysis',
    ],
    github: 'https://github.com/mmhriad/Network-Intrusion-Detection',
    live: null,
    accentBars: [88, 66, 94, 72, 85, 90],
  },
  {
    id: 'pos-system',
    featured: false,
    name: 'Point of Sale (POS) System',
    subtitle: 'RETAIL DESKTOP APPLICATION',
    cat: 'Desktop',
    previewUrl: 'github.com/mmhriad/Point-of-Sale-System',
    shortDesc:
      'Desktop Point of Sale system built with Java, JavaFX, SceneBuilder, and MySQL for managing products, inventory stock, cart billing, and persistent sales history.',
    overview:
      'Replaces manual retail record-keeping with a structured desktop POS workflow. Built with Java 17+, JavaFX FXML interfaces designed in SceneBuilder, and MySQL connected via JDBC and Maven.',
    tech: ['Java', 'JavaFX', 'SceneBuilder', 'MySQL', 'JDBC', 'Maven'],
    highlights: [
      'Add, update, delete, and search products with persistent MySQL storage',
      'Automatic inventory stock synchronization after every completed sale',
      'Interactive cart billing, total calculation, and checkout workflow',
      'Full transaction history saved to database for later auditing',
    ],
    github: 'https://github.com/mmhriad/Point-of-Sale-System',
    live: null,
    accentBars: [58, 86, 62, 94, 44, 76],
  },
  {
    id: 'cozy-rainy-night-room',
    featured: false,
    name: 'Cozy Rainy Night Room',
    subtitle: 'C++ & OPENGL 3.3 3D SCENE',
    cat: 'Systems & Graphics',
    previewUrl: 'github.com/mmhriad/Cozy-Rainy-Night-Room-OpenGL',
    shortDesc:
      'Interactive 3D rainy-night bedroom built from one reusable cube primitive in C++ and OpenGL 3.3, featuring Phong lighting, first-person camera, and animated ceiling fan, door, and rain.',
    overview:
      'CSE 444 Computer Graphics Lab project demonstrating hierarchical 3D transformations, custom GLSL shaders, Phong illumination, and real-time animation in modern OpenGL.',
    tech: ['C++', 'OpenGL 3.3', 'GLSL', 'Phong Lighting', '3D Graphics'],
    highlights: [
      'Constructed entirely from a single reusable cube primitive via matrix transforms',
      'Real-time Phong lighting with ambient, diffuse, and specular shading',
      'Interactive first-person camera navigation around the 3D bedroom',
      'Animated ceiling fan, swinging door, and continuous exterior rain particles',
    ],
    github: 'https://github.com/mmhriad/Cozy-Rainy-Night-Room-OpenGL',
    live: null,
    accentBars: [70, 84, 58, 90, 76, 64],
  },
  {
    id: 'office-management-system',
    featured: false,
    name: 'Office Management System',
    subtitle: 'ORACLE SQL & PL/SQL DATABASE',
    cat: 'Database & Network',
    previewUrl: 'github.com/mmhriad/Office-Management-System',
    shortDesc:
      'Relational database system built with Oracle SQL and PL/SQL featuring normalized schemas, stored procedures, triggers, and automated office record management.',
    overview:
      'Designed and implemented on Oracle SQL and PL/SQL to model departments, employees, attendance, payroll, and task tracking with procedural database logic.',
    tech: ['Oracle SQL', 'PL/SQL', 'Relational Schema', 'Triggers', 'Stored Procedures'],
    highlights: [
      'Normalized relational database schema with referential integrity constraints',
      'PL/SQL stored procedures, functions, and cursors for business logic',
      'Automated triggers for auditing and record validation',
      'Complex analytical SQL queries for reporting and office operations',
    ],
    github: 'https://github.com/mmhriad/Office-Management-System',
    live: null,
    accentBars: [62, 78, 88, 54, 82, 74],
  },
  {
    id: 'university-management-system',
    featured: false,
    name: 'University Management System',
    subtitle: '8086 ASSEMBLY CONSOLE APP',
    cat: 'Systems & Graphics',
    previewUrl: 'github.com/mmhriad/University-Management-System',
    shortDesc:
      'Console-based University Management System written in 8086 Assembly Language (emu8086) with Admin, Teacher, and Student portals for course registration, attendance, marks, and grade calculation.',
    overview:
      'Low-level systems project implemented in x86 16-bit 8086 Assembly using DOS interrupts and structured memory arrays to support multi-role academic operations.',
    tech: ['8086 Assembly', 'emu8086', 'DOS Interrupts', 'Low-Level Systems'],
    highlights: [
      'Separate Admin, Teacher, and Student console portals with authentication',
      'Course registration and student enrollment management in assembly',
      'Attendance tracking, marks entry, and automated grade calculation',
      'Custom string I/O, menu navigation, and memory-efficient data structures',
    ],
    github: 'https://github.com/mmhriad/University-Management-System',
    live: null,
    accentBars: [76, 52, 84, 68, 90, 62],
  },
  {
    id: 'hospital-network-management-system',
    featured: false,
    name: 'Hospital Network Management System',
    subtitle: 'CISCO PACKET TRACER TOPOLOGY',
    cat: 'Database & Network',
    previewUrl: 'github.com/mmhriad/Hospital-Network-Management-System-',
    shortDesc:
      'Secure, scalable hospital network designed in Cisco Packet Tracer featuring a 7-router dual-hub topology, 11 VLSM subnets, OSPF dynamic routing, ICU VLAN segmentation, and decentralized servers.',
    overview:
      'Enterprise-grade hospital infrastructure simulation engineered for high availability, segmented critical-care traffic, and automated IP addressing and service delivery.',
    tech: ['Cisco Packet Tracer', 'OSPF', 'VLSM', 'VLAN', 'DHCP', 'DNS'],
    highlights: [
      '7-router dual-hub redundant topology with 11 VLSM-carved subnets',
      'OSPF dynamic routing for resilient multi-branch connectivity',
      'ICU VLAN segmentation using router-on-a-stick architecture',
      'Decentralized DHCP, DNS, HTTP, FTP, and SMTP/POP3 network services',
    ],
    github: 'https://github.com/mmhriad/Hospital-Network-Management-System-',
    live: null,
    accentBars: [84, 72, 64, 92, 78, 86],
  },
  {
    id: 'gpa-calculator',
    featured: false,
    name: 'Semester GPA & CGPA Calculator',
    subtitle: 'PYTHON TKINTER UTILITY',
    cat: 'Desktop',
    previewUrl: 'github.com/mmhriad/Semester-GPA-CGPA-Calculator',
    shortDesc:
      'Object-oriented Python Tkinter desktop application for computing semester-wise GPA and cumulative CGPA across multiple semesters with automated grade conversion and input validation.',
    overview:
      'Designed using Python OOP and Tkinter to help students track multi-semester academic performance. Converts numerical marks into university letter grades and grade points, computing credit-weighted semester GPA and cumulative CGPA.',
    tech: ['Python', 'Tkinter', 'OOP'],
    highlights: [
      'Supports creating multiple semesters and adding dynamic course lists',
      'Automatic marks-to-grade-point conversion (A+ 4.00 down to F 0.00)',
      'Credit-weighted semester GPA and cumulative CGPA calculations',
      'Scrollable desktop interface with built-in course, credit, and marks validation',
    ],
    github: 'https://github.com/mmhriad/Semester-GPA-CGPA-Calculator',
    live: null,
    accentBars: [80, 74, 88, 66, 92, 70],
  },
  {
    id: 'terminal-portfolio',
    featured: false,
    name: 'Interactive Developer Portfolio',
    subtitle: 'FULL-STACK WEB SHOWCASE',
    cat: 'Web',
    previewUrl: 'mahmudhossain.vercel.app',
    shortDesc:
      'Responsive developer portfolio built with React, Vite, Tailwind CSS, and Lenis featuring interactive command exploration, project filtering, and smooth scrolling.',
    overview:
      'A sleek web portfolio combining React component architecture, Tailwind CSS styling, and interactive terminal commands (`help`, `about`, `skills`, `projects`) deployed on Vercel.',
    tech: ['React', 'Vite', 'Tailwind CSS', 'JavaScript', 'Lenis'],
    highlights: [
      'Interactive terminal command interface alongside structured showcase views',
      'Category filtering for skills and project repositories',
      'Smooth Lenis scrolling with reduced-motion accessibility support',
      'Responsive layout deployed live on Vercel',
    ],
    github: 'https://github.com/mmhriad/Portfolio',
    live: 'https://mahmudhossain.vercel.app',
    accentBars: [64, 90, 52, 78, 86, 60],
  },
  {
    id: 'electronic-circuit-design',
    featured: false,
    name: 'Electronic Circuit Design',
    subtitle: 'TINA-TI BJT & MOSFET SIMULATIONS',
    cat: 'Database & Network',
    previewUrl: 'github.com/mmhriad/Electronic-Circuit-Design',
    shortDesc:
      'TINA-TI analog circuit simulations of BJT and MOSFET configurations, including a BC548 common-emitter amplifier, BC547 output characteristics, and IRF340 MOSFET characteristics.',
    overview:
      'Electronic engineering lab repository documenting schematic design, DC/AC sweep analysis, and transistor characteristic curves simulated in TINA-TI.',
    tech: ['TINA-TI', 'BJT', 'MOSFET', 'Analog Circuits'],
    highlights: [
      'BC548 common-emitter amplifier biasing and gain analysis',
      'BC547 BJT output characteristic curve simulations',
      'IRF340 power MOSFET transfer and output characteristic analysis',
    ],
    github: 'https://github.com/mmhriad/Electronic-Circuit-Design',
    live: null,
    accentBars: [54, 72, 68, 82, 60, 74],
  },
]

export const services = [
  {
    num: '01',
    title: 'Full Stack Web Applications',
    desc: 'Build end-to-end web platforms connecting React.JS, Next.JS, and Tailwind CSS interfaces to FastAPI, PHP, and relational databases.',
    items: [
      'React.JS & Next.JS application architecture',
      'FastAPI & PHP backend API integration',
      'PostgreSQL, MySQL & Oracle schema design',
      'Role-based authentication & admin dashboards',
      'Responsive, accessible UI engineering',
    ],
  },
  {
    num: '02',
    title: 'Backend, APIs & Databases',
    desc: 'Design structured relational schemas, secure endpoints, and reliable server workflows built to stay clean as systems scale.',
    items: [
      'RESTful APIs with FastAPI & Express',
      'PostgreSQL, MySQL & Oracle Database modeling',
      'Academic portals & retail POS backend systems',
      'Query optimization & data integrity checks',
      'Modular, maintainable server architecture',
    ],
  },
  {
    num: '03',
    title: 'Data Analysis & Desktop Systems',
    desc: 'Analyze datasets, build ML pipelines, and craft utility desktop applications using Python, Scikit-Learn, Pandas, and JavaFX.',
    items: [
      'Data processing with Pandas & NumPy',
      'Machine learning workflows via Scikit-Learn',
      'Visualizations & charts with Matplotlib',
      'Desktop GUI software in JavaFX & Tkinter',
      'Algorithmic problem solving in C/C++ & Java',
    ],
  },
]

export const experience = [
  {
    role: 'Teaching Assistant (TA)',
    org: 'Department of Computer Science and Engineering · Southeast University',
    period: 'October 2026 – Present',
    type: 'ACADEMIC APPOINTMENT',
    summary:
      'Assisting faculty and undergraduate CSE students with coursework, programming lab sessions, code debugging, core CS concepts, and academic mentoring.',
    tags: ['C/C++', 'Java', 'Python', 'Data Structures', 'Database Systems', 'Academic Mentoring'],
  },
]

export const education = [
  {
    degree: 'BSc in Computer Science and Engineering',
    school: 'Southeast University',
    meta: 'Batch: 66 · Dhaka, Bangladesh',
    highlight: '8× Merit-Based Scholarship Recipient (4.00/4.00 peak GPA/CGPA)',
    tags: ['C/C++', 'Java', 'Python', 'Database Systems', 'Software Design', 'Machine Learning'],
  },
  {
    degree: 'Higher Secondary Certificate (HSC)',
    school: 'BAF Shaheen College Dhaka',
    meta: 'Batch: 2021 · Group: Science',
    highlight: 'Founder & Former Vice President of Math Club · IT Club Advisor & House Commander',
    tags: ['Science', 'Mathematics', 'Leadership'],
  },
  {
    degree: 'Secondary School Certificate (SSC)',
    school: 'BAF Shaheen College Kurmitola',
    meta: 'Batch: 2019 · Group: Science',
    highlight: 'Former House Commander — Kabi Nazrul Islam House',
    tags: ['Science', 'House Leadership'],
  },
]

export const coCurricular = [
  {
    role: 'Volunteer',
    org: 'UIU Computer Club',
    period: 'November 2022 – January 2024',
  },
  {
    role: 'Executive of Human Resource',
    org: 'Students’ International Affairs Society',
    period: 'January 2023 – January 2024',
  },
  {
    role: 'Joint Director',
    org: 'Bangladesh Science & Innovation Society',
    period: 'April 2023 – October 2023',
  },
  {
    role: 'Vice President',
    org: 'YounkerX',
    period: 'September 2022 – March 2023',
  },
  {
    role: 'Vice President of Event Management',
    org: 'Multiple Scientific Society',
    period: 'December 2020 – August 2022',
  },
  {
    role: 'Founder & Vice President',
    org: 'BAF Shaheen College Dhaka Math Club',
    period: 'December 2020 – April 2022',
  },
  {
    role: 'Advisor & Co-Ordinator',
    org: 'BAF Shaheen College Dhaka IT Club',
    period: 'October 2020 – November 2021',
  },
  {
    role: 'Executive Leader',
    org: 'Bangladesh Science Congress Association',
    period: 'March 2019 – April 2021',
  },
  {
    role: 'House Commander',
    org: 'Nazrul House · BAF Shaheen College Dhaka',
    period: 'January 2020 – January 2021',
  },
  {
    role: 'Campus Ambassador',
    org: 'Dhaka Shaheen Quiz Club presents Global Mind O Pedias 1.0',
    period: 'July 2020 – September 2020',
  },
  {
    role: 'House Commander',
    org: 'Kabi Nazrul Islam House · BAF Shaheen College Kurmitola',
    period: 'January 2016 – January 2019',
  },
]

export const awards = [
  {
    title: 'Champion in Gadget Geek Competition',
    organizer: 'BAFSDITC Presents Tech Mania Online',
    badge: '1ST PLACE / CHAMPION',
  },
  {
    title: 'Top Campus Ambassador',
    organizer: 'DSQC Presents Global Mind O Pedias 1.0',
    badge: 'TOP CAMPUS AMBASSADOR',
  },
]

export const scholarships = [
  { semester: 'Summer 2026', score: '4.00 / 4.00', label: 'CGPA' },
  { semester: 'Spring 2026', score: '4.00 / 4.00', label: 'CGPA' },
  { semester: 'Fall 2025', score: '4.00 / 4.00', label: 'CGPA' },
  { semester: 'Summer 2025', score: '3.93 / 4.00', label: 'CGPA' },
  { semester: 'Spring 2025', score: '4.00 / 4.00', label: 'GPA' },
  { semester: 'Fall 2024', score: '4.00 / 4.00', label: 'GPA' },
  { semester: 'Summer 2024', score: '4.00 / 4.00', label: 'GPA' },
  { semester: 'Spring 2024', score: '4.00 / 4.00', label: 'GPA' },
]

export const workflowSteps = [
  { num: '01', title: 'Understand', desc: 'Map the problem, user flow, and constraints clearly.' },
  { num: '02', title: 'Architect', desc: 'Structure schemas, APIs, and component hierarchy.' },
  { num: '03', title: 'Build', desc: 'Write clean, modular full-stack code.' },
  { num: '04', title: 'Analyze', desc: 'Validate logic, edge cases, and data accuracy.' },
  { num: '05', title: 'Refine', desc: 'Polish responsiveness, speed, and accessibility.' },
  { num: '06', title: 'Ship', desc: 'Deploy reliably with maintainable documentation.' },
]
