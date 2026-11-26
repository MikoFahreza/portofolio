/**
 * ============================================================
 * PORTFOLIO CONTENT — Edit this file to personalize your site.
 * Populated from Miko Yusrizal Fahreza's CV & GitHub profile.
 *
 * HOW TO SWAP PLACEHOLDER IMAGES:
 * 1. Place real screenshots/photos in `public/images/projects/`
 *    or `public/images/experiences/`.
 * 2. Update `src` / `image` paths below and set `isPlaceholder: false`.
 * ============================================================
 */

const content = {
  /* ---- META ---- */
  meta: {
    siteTitle: 'Miko Yusrizal Fahreza — Portfolio',
  },

  /* ---- NAVBAR ---- */
  nav: {
    brand: 'MikoFahreza',
    links: [
      { label: 'About', href: '#about' },
      { label: 'Skills', href: '#skills' },
      { label: 'Tools', href: '#tools' },
      { label: 'Projects', href: '#projects' },
      { label: 'Experience', href: '#experience' },
      { label: 'Contact', href: '#contact' },
    ],
  },

  /* ---- HERO ---- */
  hero: {
    greeting: 'Hi there! I\'m',
    name: 'Miko Yusrizal Fahreza',
    profession: 'Backend & Fullstack Developer',
    tagline:
      'Informatics Engineering graduate crafting reliable database-centric systems — from Go & Hyperledger Fabric audit middleware to PostGIS geospatial pipelines.',
    location: 'Malang, East Java',
    ctaText: 'See My Work',
    ctaHref: '#projects',
    secondaryCtaText: 'Get in Touch',
    secondaryCtaHref: '#contact',
  },

  /* ---- ABOUT ---- */
  about: {
    title: 'About Me',
    paragraphs: [
      'I\'m an Informatics Engineering graduate from Politeknik Negeri Malang (GPA 3.80/4.00) and a Backend-focused Fullstack Developer based in Malang, East Java. I enjoy building database-centric systems where data integrity, clean architecture, and clear documentation matter.',
      'My recent work spans leading a Go-based blockchain audit middleware (AuditChain Gateway) with Change Data Capture and Hyperledger Fabric, engineering a spatial data automation pipeline for East Java\'s SatuPeta portal using PostgreSQL/PostGIS and Python FastAPI, and building enterprise auditing APIs with CodeIgniter 4 and SQL Server during MSIB Batch 7.',
    ],
    highlights: [
      'Informatics Engineering graduate (Politeknik Negeri Malang, GPA 3.80/4.00)',
      'Backend & database specialist: Go, PostgreSQL/PostGIS, SQL Server, FastAPI, Laravel, CodeIgniter 4',
      'CompTIA DataSys+ ce & BNSP Computer Software Programming certified (TOEIC 865)',
      'Experienced in SRS authoring, ERD design, Agile sprints, and applied research collaboration',
    ],
    education: [
      {
        school: 'Politeknik Negeri Malang',
        degree: 'Undergraduate in Informatics Engineering',
        period: 'Aug 2021 — Jul 2025',
        detail: 'GPA 3.80 / 4.00 • Malang, East Java',
      },
      {
        school: 'SMKN 6 Malang',
        degree: 'High School Diploma in Software Engineering',
        period: 'Jul 2018 — Jun 2021',
        detail: 'Software Engineering (RPL) • Malang, East Java',
      },
    ],
    credentials: [
      {
        title: 'Studi Independen Bersertifikat — Metrodata Academy',
        period: 'Feb 2024 — Jun 2024',
        detail: 'Data Engineer with Database SQL Approach (T-SQL, Oracle SQL, CompTIA DataSys+)',
      },
      {
        title: 'Certifications & Language',
        period: '2023 — 2025',
        detail: 'BNSP Software Programming (2025) • TOEIC 865 (2025) • CompTIA DataSys+ ce (2023) • Dicoding Python, SQL & Data Science (2023)',
      },
      {
        title: 'Workshop Riset Informatika (WRI) — Polinema',
        period: 'Sep 2021 — Dec 2021',
        detail: 'Web Development Class Member (HTML, CSS, PHP, JavaScript, Laravel)',
      },
    ],
  },

  /* ---- SKILLS (Languages, Frameworks, Databases, Engineering Concepts — NO progress bars) ---- */
  skills: {
    title: 'Technical Skills',
    subtitle: 'Programming languages, frameworks, databases, and software engineering concepts I work with.',
    categories: [
      {
        name: 'Programming Languages',
        items: [
          { name: 'Go', icon: 'go' },
          { name: 'PHP', icon: 'php' },
          { name: 'Python', icon: 'python' },
          { name: 'TypeScript', icon: 'typescript' },
          { name: 'JavaScript', icon: 'javascript' },
          { name: 'Java', icon: 'java' },
          { name: 'HTML5', icon: 'html5' },
          { name: 'CSS3', icon: 'css3' },
        ],
      },
      {
        name: 'Frameworks & Libraries',
        items: [
          { name: 'Gin', icon: 'gin' },
          { name: 'GORM', icon: 'gorm' },
          { name: 'Laravel', icon: 'laravel' },
          { name: 'CodeIgniter 4', icon: 'codeigniter' },
          { name: 'FastAPI', icon: 'fastapi' },
          { name: 'React', icon: 'react' },
          { name: 'Next.js 16', icon: 'nextjs' },
          { name: 'Node.js', icon: 'nodejs' },
          { name: 'Tailwind CSS', icon: 'tailwindcss' },
          { name: 'Drizzle ORM', icon: 'drizzle' },
        ],
      },
      {
        name: 'Databases & Spatial Data',
        items: [
          { name: 'PostgreSQL', icon: 'postgresql' },
          { name: 'PostGIS', icon: 'postgis' },
          { name: 'SQL Server (T-SQL)', icon: 'sqlserver' },
          { name: 'MySQL', icon: 'mysql' },
          { name: 'Oracle SQL', icon: 'oracle' },
          { name: 'pgTAP Testing', icon: 'pgtap' },
        ],
      },
      {
        name: 'Architecture & Engineering Concepts',
        items: [
          { name: 'REST API Design', icon: 'restapi' },
          { name: 'Change Data Capture (CDC)', icon: 'cdc' },
          { name: 'SHA3-256 & Merkle Tree', icon: 'merkle' },
          { name: 'OAuth 2.0 & AES-256-GCM', icon: 'security' },
          { name: 'SRS & ERD Modeling', icon: 'erd' },
          { name: 'Agile Development', icon: 'agile' },
        ],
      },
    ],
  },

  /* ---- TOOLS & PLATFORMS (separated from Technical Skills) ---- */
  tools: {
    title: 'Tools & Platforms',
    subtitle: 'Developer tooling, cloud services, GIS engines, and automation platforms used in production.',
    categories: [
      {
        name: 'Developer & DevOps Tools',
        items: [
          { name: 'Git', icon: 'git' },
          { name: 'GitHub', icon: 'github' },
          { name: 'Docker', icon: 'docker' },
          { name: 'Vite', icon: 'vitejs' },
          { name: 'VS Code', icon: 'vscode' },
          { name: 'ESLint', icon: 'eslint' },
          { name: 'Linux', icon: 'linux' },
        ],
      },
      {
        name: 'Platforms & Integrations',
        items: [
          { name: 'Hyperledger Fabric', icon: 'hyperledger' },
          { name: 'Neon Postgres', icon: 'neon' },
          { name: 'Vercel', icon: 'vercel' },
          { name: 'n8n (RAG)', icon: 'n8n' },
          { name: 'GeoServer', icon: 'geoserver' },
          { name: 'GeoNetwork', icon: 'geonetwork' },
          { name: 'Gmail API', icon: 'gmail' },
          { name: 'Auth.js', icon: 'authjs' },
          { name: 'OpenAPI / Swagger', icon: 'swagger' },
        ],
      },
    ],
  },

  /* ---- PROJECTS ---- */
  projects: {
    title: 'Featured Projects',
    subtitle: 'Selected production, research, and engineering projects from my portfolio and GitHub.',
    items: [
      {
        title: 'Payslip Mailer',
        role: 'Fullstack Developer',
        period: 'Oct 2026 — Nov 2026',
        description:
          'Serverless HR application for secure, traceable payslip and transfer receipt distribution. Features role-based authentication, per-user Gmail OAuth 2.0 with AES-256-GCM token encryption, atomic locking to prevent duplicate sends, CSV/Excel bulk import with typo detection, and 161 automated unit tests.',
        tags: ['Next.js 16', 'TypeScript', 'Neon Postgres', 'Drizzle ORM', 'Gmail API', 'Auth.js'],
        liveUrl: 'https://email-payslip.vercel.app/',
        repoUrl: 'https://github.com/MikoFahreza/payslip-mailer',
        repoLabel: 'GitHub',
        image: '/images/projects/payslip-mailer.svg',
        imageAlt: 'Payslip Mailer application preview placeholder',
        isPlaceholder: true,
      },
      {
        title: 'Hiliriset AuditChain Gateway',
        role: 'Lead Fullstack Developer',
        period: 'Mar 2026 — Nov 2026',
        description:
          'Enterprise Go audit middleware piloted in RSUD Kanjuruhan\'s SIMRS. Captures database changes via CDC, verifies integrity with SHA3-256 hashing and Merkle Tree batching, anchors tamper-evident proofs onto Hyperledger Fabric, and includes a Go verification/recovery agent plus React monitoring dashboards.',
        tags: ['Go', 'Hyperledger Fabric', 'CDC', 'SHA3-256', 'PostgreSQL', 'React'],
        liveUrl: 'https://auditchain.id',
        repoUrl: 'https://github.com/MikoFahreza/auditchain-simrs-dummy',
        repoLabel: 'SIMRS Testbed Repo',
        image: '/images/projects/auditchain-gateway.svg',
        imageAlt: 'AuditChain Gateway architecture preview placeholder',
        isPlaceholder: true,
      },
      {
        title: 'Hiliriset Satu Peta Jawa Timur',
        role: 'Backend Developer & System Analyst',
        period: 'Oct 2025 — Mar 2026',
        description:
          'Collaborative spatial data automation pipeline with PT. Link Apisindo and Kominfo Jawa Timur. Combines PostGIS stored procedures for data cleansing, GeoServer REST publishing, AI metadata generation using n8n with RAG, and GeoNetwork cataloging orchestrated by Python FastAPI microservices.',
        tags: ['Python FastAPI', 'PostgreSQL/PostGIS', 'GeoServer', 'GeoNetwork', 'n8n RAG', 'SRS'],
        liveUrl: 'https://satupeta.jatimprov.go.id/',
        repoUrl: '',
        image: '/images/projects/satupeta-jatim.svg',
        imageAlt: 'Satu Peta geospatial pipeline preview placeholder',
        isPlaceholder: true,
      },
      {
        title: 'iCLOP — PostgreSQL Auto-Grader',
        role: 'Fullstack Developer (Thesis)',
        period: 'Jan 2025 — Jun 2025',
        description:
          'Interactive web learning platform developed as my undergraduate thesis to automatically grade student PostgreSQL function and stored procedure submissions. Built with Laravel and MySQL, running submissions inside an isolated PostgreSQL sandbox powered by the pgTAP testing extension.',
        tags: ['Laravel', 'PostgreSQL', 'pgTAP', 'MySQL', 'PHP', 'Sandbox Testing'],
        liveUrl: '',
        repoUrl: 'https://github.com/MikoFahreza/iCLOP-PostgreSQL-Function-StoredProcedure',
        repoLabel: 'GitHub',
        image: '/images/projects/iclop-postgresql.svg',
        imageAlt: 'iCLOP PostgreSQL Function & Stored Procedure preview placeholder',
        isPlaceholder: true,
      },
      {
        // TODO: Sesuaikan deskripsi, tech stack, serta liveUrl/repoUrl Laundry Qyalin sesuai detail proyek aslinya
        title: 'Laundry Qyalin',
        role: 'Fullstack Developer',
        period: 'Client Project',
        description:
          'Web-based laundry service and order management platform for Laundry Qyalin. Built to streamline customer order tracking, service package pricing, transaction records, and daily operational reporting.',
        tags: ['Web App', 'Order Tracking', 'Database', 'REST API'],
        liveUrl: '',
        repoUrl: '',
        image: '/images/projects/laundry-qyalin.svg',
        imageAlt: 'Laundry Qyalin application preview placeholder',
        isPlaceholder: true,
      },
      {
        title: 'Employee Overtime & Salary DB',
        role: 'Data Engineer (Final Project)',
        period: 'Feb 2024 — Jun 2024',
        description:
          'SQL Server database engineering capstone for Metrodata Academy Data Engineer track. Designed normalized relational schemas, T-SQL stored procedures, triggers, and integrity constraints to automate employee overtime calculations and payroll compliance.',
        tags: ['SQL Server', 'T-SQL', 'Stored Procedures', 'Database Design'],
        liveUrl: '',
        repoUrl: 'https://github.com/MikoFahreza/Final-Project-DE-Metrodata_Employee-Overtime-Salary-Management',
        repoLabel: 'GitHub',
        image: '/images/projects/overtime-salary-sql.svg',
        imageAlt: 'Employee Overtime & Salary Management DB preview placeholder',
        isPlaceholder: true,
      },
    ],
  },

  /* ---- EXPERIENCE / TIMELINE (with work/internship documentation photo placeholders) ---- */
  experience: {
    title: 'Work Experience',
    subtitle: 'Roles across applied research, enterprise backend engineering, and ERP/BPM systems — with photo documentation slots ready.',
    items: [
      {
        role: 'Fullstack Developer & Research Assistant',
        company: 'Applied Informatics Laboratory — Politeknik Negeri Malang',
        location: 'Malang, East Java',
        period: 'Oct 2025 — Nov 2026',
        type: 'Research & Development',
        description:
          'Collaborated with industry and government partners on two flagship projects: SatuPeta (East Java Provincial Government) and AuditChain Gateway (hospital information system pilot).',
        highlights: [
          'Led fullstack development of AuditChain Gateway in Go, capturing database changes via CDC and anchoring proofs to Hyperledger Fabric.',
          'Contributed as System Analyst & Fullstack Developer to the SatuPeta spatial data automation pipeline.',
          'Developed PostgreSQL/PostGIS stored procedures and multi-tenant REST APIs with PostgreSQL off-chain storage.',
          'Authored System Requirement Specifications (SRS), technical plans, and research reports.',
        ],
        gallery: [
          {
            src: '/images/experiences/lab-ai-1.svg',
            caption: 'AuditChain Gateway — Research & Hospital Pilot Documentation',
            isPlaceholder: true,
          },
          {
            src: '/images/experiences/lab-ai-2.svg',
            caption: 'SatuPeta Jawa Timur — Collaboration & Pipeline Workshop',
            isPlaceholder: true,
          },
        ],
      },
      {
        role: 'Backend Developer (MSIB Batch 7)',
        company: 'Social Economic Accelerator Lab — PT. Sekawan Media',
        location: 'Malang, East Java',
        period: 'Sep 2024 — Dec 2024',
        type: 'Internship (MSIB)',
        description:
          'Assigned to PT. Sekawan Media to build and maintain internal auditing systems customized for diverse enterprise clients.',
        highlights: [
          'Developed and maintained backend auditing modules using CodeIgniter 4 and SQL Server.',
          'Built RESTful APIs supporting web frontend and mobile application integrations.',
          'Standardized API documentation and JSON response formats in Agile sprints, accelerating frontend integration.',
        ],
        gallery: [
          {
            src: '/images/experiences/sekawan-msib-1.svg',
            caption: 'PT. Sekawan Media — Backend Engineering & API Integration',
            isPlaceholder: true,
          },
          {
            src: '/images/experiences/sekawan-msib-2.svg',
            caption: 'MSIB Batch 7 — Weekly Agile Sprint Review Activity',
            isPlaceholder: true,
          },
        ],
      },
      {
        role: 'Business Process Engineer',
        company: 'PT. Retgoo Sentris Informa',
        location: 'Malang, East Java',
        period: 'Jan 2020 — Jun 2020',
        type: 'Internship',
        description:
          'Contributed to integrated Business Process Management (BPM) and Enterprise Resource Planning (ERP) solutions for operational efficiency.',
        highlights: [
          'Developed management application modules integrating BPM and ERP workflows.',
          'Managed and maintained PostgreSQL databases to support reliable application transactions.',
          'Collaborated closely with engineering mentors on bug diagnosis, targeting a 50% bug reduction in the first three months.',
        ],
        gallery: [
          {
            src: '/images/experiences/retgoo-1.svg',
            caption: 'PT. Retgoo Sentris Informa — ERP & BPM Development Activity',
            isPlaceholder: true,
          },
          {
            src: '/images/experiences/retgoo-2.svg',
            caption: 'PostgreSQL Management & Mentoring Documentation',
            isPlaceholder: true,
          },
        ],
      },
    ],
  },

  /* ---- CONTACT ---- */
  contact: {
    title: 'Get in Touch',
    subtitle: 'Open to backend, database, and fullstack developer opportunities — let\'s build something reliable together!',
    email: 'mikoyusrizal@gmail.com',
    phone: '+62 851-7431-2612',
    location: 'Malang, East Java, Indonesia',
    // Set your form endpoint in .env as VITE_FORM_ENDPOINT
    // Supports Formspree (https://formspree.io/f/xxxx) or Web3Forms
    formFields: {
      namePlaceholder: 'Your Name',
      emailPlaceholder: 'your@email.com',
      messagePlaceholder: 'Tell me about your role, project, or collaboration idea...',
      submitText: 'Send Message',
    },
  },

  /* ---- SOCIAL LINKS ---- */
  socials: [
    { platform: 'GitHub', url: 'https://github.com/MikoFahreza', icon: 'github' },
    { platform: 'LinkedIn', url: 'https://www.linkedin.com/in/miko-yusrizal-fahreza', icon: 'linkedin' },
    { platform: 'Email', url: 'mailto:mikoyusrizal@gmail.com', icon: 'email' },
    { platform: 'Portfolio Links', url: 'https://linktr.ee/PortofolioMiko', icon: 'linktree' },
  ],

  /* ---- FOOTER ---- */
  footer: {
    text: 'Meow, thanks for visiting! 🐾',
    copyright: '© 2026 Miko Yusrizal Fahreza. Built with React, Vite & Tailwind CSS.',
  },
}

export default content
