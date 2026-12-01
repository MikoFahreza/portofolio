/**
 * ============================================================
 * BILINGUAL PORTFOLIO CONTENT (EN & ID)
 * Populated from Miko Yusrizal Fahreza's CV & GitHub profile.
 *
 * HOW TO SWAP PLACEHOLDER IMAGES:
 * 1. Place real screenshots/photos in `public/images/projects/`
 *    or `public/images/experiences/`.
 * 2. Update `image` / `src` paths below and set `isPlaceholder: false`.
 *
 * HOW TO ADD INDONESIAN CV PDF:
 * 1. Put your Indonesian CV PDF in `public/cv/cv-id.pdf`.
 * 2. Under `id.cv` below, change `isAvailable: false` to `isAvailable: true`.
 * ============================================================
 */

/* ---- SHARED NON-TRANSLATABLE DATA ---- */
const sharedSkillCategories = {
  languages: [
    { name: 'Go', icon: 'go' },
    { name: 'PHP', icon: 'php' },
    { name: 'Python', icon: 'python' },
    { name: 'TypeScript', icon: 'typescript' },
    { name: 'JavaScript', icon: 'javascript' },
    { name: 'Java', icon: 'java' },
    { name: 'HTML5', icon: 'html5' },
    { name: 'CSS3', icon: 'css3' },
  ],
  frameworks: [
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
  databases: [
    { name: 'PostgreSQL', icon: 'postgresql' },
    { name: 'PostGIS', icon: 'postgis' },
    { name: 'SQL Server (T-SQL)', icon: 'sqlserver' },
    { name: 'MySQL', icon: 'mysql' },
    { name: 'Oracle SQL', icon: 'oracle' },
    { name: 'pgTAP Testing', icon: 'pgtap' },
  ],
  concepts: [
    { name: 'REST API Design', icon: 'restapi' },
    { name: 'JWT Auth & RBAC', icon: 'jwt' },
    { name: 'Change Data Capture (CDC)', icon: 'cdc' },
    { name: 'SHA3-256 & Merkle Tree', icon: 'merkle' },
    { name: 'OAuth 2.0 & AES-256-GCM', icon: 'security' },
    { name: 'SRS & ERD Modeling', icon: 'erd' },
    { name: 'Agile Development', icon: 'agile' },
  ],
}

const sharedToolCategories = {
  devTools: [
    { name: 'Git', icon: 'git' },
    { name: 'GitHub', icon: 'github' },
    { name: 'Docker', icon: 'docker' },
    { name: 'Vite', icon: 'vitejs' },
    { name: 'VS Code', icon: 'vscode' },
    { name: 'ESLint', icon: 'eslint' },
    { name: 'Linux', icon: 'linux' },
  ],
  platforms: [
    { name: 'Hyperledger Fabric', icon: 'hyperledger' },
    { name: 'RabbitMQ', icon: 'rabbitmq' },
    { name: 'Firebase FCM', icon: 'firebase' },
    { name: 'Neon Postgres', icon: 'neon' },
    { name: 'Vercel', icon: 'vercel' },
    { name: 'n8n (RAG)', icon: 'n8n' },
    { name: 'GeoServer', icon: 'geoserver' },
    { name: 'GeoNetwork', icon: 'geonetwork' },
    { name: 'Gmail API', icon: 'gmail' },
    { name: 'Auth.js', icon: 'authjs' },
    { name: 'OpenAPI / Swagger', icon: 'swagger' },
  ],
}

const sharedContact = {
  email: 'mikoyusrizal@gmail.com',
  phone: '+62 851-7431-2612',
  location: 'Malang, East Java, Indonesia',
}

const sharedSocials = [
  { platform: 'GitHub', url: 'https://github.com/MikoFahreza', icon: 'github' },
  { platform: 'LinkedIn', url: 'https://www.linkedin.com/in/miko-yusrizal-fahreza', icon: 'linkedin' },
  { platform: 'Email', url: 'mailto:mikoyusrizal@gmail.com', icon: 'email' },
  { platform: 'Portfolio Links', url: 'https://linktr.ee/PortofolioMiko', icon: 'linktree' },
]

/* ---- ENGLISH & INDONESIAN DICTIONARIES ---- */
const translations = {
  en: {
    meta: {
      siteTitle: 'Miko Yusrizal Fahreza — Portfolio',
    },
    ui: {
      viewPhoto: 'View Photo',
      closePreview: 'Close preview',
      prevPhoto: 'Previous photo',
      nextPhoto: 'Next photo',
      previewPlaceholder: 'Preview Placeholder',
      photoPlaceholder: 'Photo Placeholder',
      liveSite: 'Live Site',
      sending: 'Sending...',
      sent: 'Sent!',
      formError: 'Something went wrong. Please try again.',
      toggleMenu: 'Toggle menu',
      switchToLight: 'Switch to light mode',
      switchToDark: 'Switch to dark mode',
      languageLabel: 'Switch language',
    },
    nav: {
      brand: 'MikoFahreza',
      links: [
        { label: 'About', href: '#about' },
        { label: 'Skills', href: '#skills' },
        { label: 'Tools', href: '#tools' },
        { label: 'Projects', href: '#projects' },
        { label: 'Experience', href: '#experience' },
        { label: 'My CV', action: 'cv' },
        { label: 'Contact', href: '#contact' },
      ],
    },
    hero: {
      greeting: "Hi there! I'm",
      name: 'Miko Yusrizal Fahreza',
      profession: 'Backend & Fullstack Developer',
      tagline:
        'Informatics Engineering graduate experienced in building database-centric and audit-focused systems — from Go & Hyperledger Fabric audit middleware to CodeIgniter 4 internal audit platforms and PostGIS pipelines.',
      location: 'Malang, East Java',
      ctaText: 'See My Work',
      ctaHref: '#projects',
      cvCtaText: 'My CV',
      secondaryCtaText: 'Get in Touch',
      secondaryCtaHref: '#contact',
    },
    about: {
      title: 'About Me',
      educationTitle: 'Education',
      credentialsTitle: 'Organizations & Certifications',
      paragraphs: [
        'Informatics Engineering graduate from Politeknik Negeri Malang (GPA 3.80/4.00) and Backend Developer experienced in building database-centric and audit-focused systems — from an enterprise internal audit platform for government and SOE clients (CodeIgniter 4, SQL Server, RabbitMQ) to a blockchain-based audit middleware in Go and Hyperledger Fabric, and a geospatial data automation pipeline with PostgreSQL/PostGIS and Python FastAPI.',
        'Skilled in REST API design, JWT authentication and hierarchical RBAC, as well as technical documentation including System Requirement Specifications (SRS), ERD modeling, and research reports. Seeking opportunities in backend or fullstack development.',
      ],
      highlights: [
        'Informatics Engineering graduate (Politeknik Negeri Malang, GPA 3.80/4.00)',
        'Experienced in database-centric & audit systems: Go, CodeIgniter 4, Laravel, FastAPI, PostgreSQL/PostGIS, SQL Server, RabbitMQ',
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
    skills: {
      title: 'Technical Skills',
      subtitle: 'Programming languages, frameworks, databases, and software engineering concepts I work with.',
      categories: [
        { name: 'Programming Languages', items: sharedSkillCategories.languages },
        { name: 'Frameworks & Libraries', items: sharedSkillCategories.frameworks },
        { name: 'Databases & Spatial Data', items: sharedSkillCategories.databases },
        { name: 'Architecture & Engineering Concepts', items: sharedSkillCategories.concepts },
      ],
    },
    tools: {
      title: 'Tools & Platforms',
      subtitle: 'Developer tooling, message brokers, cloud services, GIS engines, and automation platforms used in production.',
      categories: [
        { name: 'Developer & DevOps Tools', items: sharedToolCategories.devTools },
        { name: 'Platforms & Integrations', items: sharedToolCategories.platforms },
      ],
    },
    projects: {
      title: 'Featured Projects',
      subtitle: 'Selected production, research, and engineering projects from my portfolio and GitHub.',
      items: [
        {
          title: 'Payslip Mailer',
          role: 'Fullstack Developer',
          period: 'Oct 2026 — Nov 2026',
          description:
            'Serverless HR application built with Next.js 16, TypeScript, Neon Postgres, Drizzle ORM, and Gmail API for secure, traceable payslip distribution. Features role-based auth, per-user Gmail OAuth 2.0 with AES-256-GCM token encryption, atomic locking, CSV/Excel bulk import, and 161 unit tests.',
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
            'Enterprise Go audit middleware piloted in RSUD Kanjuruhan\'s SIMRS. Captures database changes via CDC, verifies integrity with SHA3-256 hashing and Merkle Tree batching, anchors tamper-evident proofs onto Hyperledger Fabric, and includes a Go recovery agent plus React dashboards.',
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
            'Collaborative spatial data automation pipeline with PT. Link Apisindo and Kominfo Jawa Timur. Combines PostGIS stored procedures for data cleansing, GeoServer REST publishing, AI metadata generation using n8n with RAG, and GeoNetwork cataloging via Python FastAPI microservices.',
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
            'Undergraduate thesis titled "PostgreSQL Database Learning Automation: Focus on Function and Stored Procedure". Interactive web learning platform built with Laravel and MySQL that auto-grades student SQL functions and stored procedures in an isolated PostgreSQL + pgTAP sandbox.',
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
    experience: {
      title: 'Work Experience',
      subtitle: 'Roles across applied research, enterprise internal audit systems, and ERP/BPM engineering — with photo documentation slots ready.',
      galleryTitle: 'Activity Documentation',
      items: [
        {
          role: 'Fullstack Developer & Research Assistant',
          company: 'Applied Informatics Laboratory — Politeknik Negeri Malang',
          location: 'Malang, East Java',
          period: 'Oct 2025 — Nov 2026',
          type: 'Research & Development',
          description:
            'Worked on two research-driven projects in collaboration with industry and government partners: SatuPeta (East Java Provincial Government) and AuditChain Gateway (hospital information system pilot).',
          highlights: [
            'Led fullstack development of AuditChain Gateway, a Go-based middleware detecting database changes via CDC and anchoring tamper-evident proofs to Hyperledger Fabric.',
            'Contributed to the SatuPeta spatial data automation pipeline covering data cleansing, layer publishing, and metadata generation.',
            'Developed PostgreSQL/PostGIS stored procedures and functions, plus multi-tenant REST APIs with PostgreSQL off-chain storage.',
            'Authored SRS, technical planning documents, and research reports to guide development and support research activities.',
          ],
          gallery: [
            {
              src: '/images/experiences/lab-ai/lab-ai-1.jpeg',
              caption: 'Research coordination & discussion with mentors at Applied Informatics Lab',
              isPlaceholder: false,
            },
            {
              src: '/images/experiences/lab-ai/lab-ai-2.jpeg',
              caption: 'Applied Informatics Lab research group & project showcase posters',
              isPlaceholder: false,
            },
            {
              src: '/images/experiences/lab-ai/lab-ai-3.jpeg',
              caption: 'Lab AI Polinema research team & industry partner wall',
              isPlaceholder: false,
            },
            {
              src: '/images/experiences/lab-ai/lab-ai-4.jpeg',
              caption: 'Satu Peta development & system integration testing session',
              isPlaceholder: false,
            },
            {
              src: '/images/experiences/lab-ai/lab-ai-5.jpeg',
              caption: 'Geospatial QGIS & Satu Peta technical presentation session',
              isPlaceholder: false,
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
            'Assigned to PT. Sekawan Media to customize Audithink, an internal audit platform for government (BNPT SIMAWAS) and SOE (PT ANTAM SMART) clients, built with CodeIgniter 4, SQL Server, MySQL, RabbitMQ, and Firebase Cloud Messaging (FCM).',
          highlights: [
            'Built and standardized RESTful APIs for web and mobile clients across HMVC and Repository–Service architectures, unifying response formats and API documentation in Agile sprints.',
            'Implemented JWT refresh-token auth, hierarchical RBAC, and external HR data synchronization (employees, positions, auditees) with automated user provisioning.',
            'Developed end-to-end audit modules—covering Risk Maturity, Audit Universe, PKAT, working papers (KKA), findings (Notisi), and reports (LHA)—with multi-tier approvals and audit-trail logs.',
            'Built real-time FCM notifications, automated deadline reminders, and Excel/Word report generation while maintaining transactional integrity and soft deletes across SQL Server and MySQL.',
          ],
          gallery: [
            {
              src: '/images/experiences/sekawan-msib-1.svg',
              caption: 'PT. Sekawan Media — Audithink Backend & API Development',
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
            'Contributed to integrated and unified Business Process Management (BPM) and Enterprise Resource Planning (ERP) application development services.',
          highlights: [
            'Developed management application modules integrating BPM and ERP workflows to increase operational efficiency.',
            'Managed PostgreSQL databases to ensure smooth and reliable application processes.',
            'Communicated with mentors regarding features, errors, and constraints, targeting a 50% bug reduction within the first three months.',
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
    cv: {
      title: 'Curriculum Vitae',
      subtitle: 'Preview or download my English CV directly below. Switch the site language to ID for the Indonesian CV slot.',
      badge: 'English CV • PDF (2 Pages)',
      isAvailable: true,
      pdfUrl: '/cv/cv-en.pdf',
      downloadName: 'CV_Miko_Yusrizal_Fahreza_EN.pdf',
      fallbackPdfUrl: '/cv/cv-en.pdf',
      downloadBtn: 'Download CV (EN)',
      openTabBtn: 'Open in New Tab',
      pdfTabLabel: 'PDF Preview',
      summaryTabLabel: 'Quick Summary',
      unavailableTitle: '',
      unavailableDesc: '',
      fallbackBtn: '',
      iframeTitle: 'Miko Yusrizal Fahreza — English Curriculum Vitae',
      summarySections: {
        profileHeading: 'Professional Summary',
        profileText:
          'Informatics Engineering graduate and Backend Developer experienced in building database-centric and audit-focused systems, from an enterprise internal audit platform for government and SOE clients (CodeIgniter 4, SQL Server, RabbitMQ) to a blockchain-based audit middleware in Go and Hyperledger Fabric, and a geospatial data automation pipeline with PostgreSQL/PostGIS and Python FastAPI.',
        educationHeading: 'Education',
        experienceHeading: 'Work Experience',
        certificationsHeading: 'Organizations, Certifications & Language',
        softSkillsLabel: 'Soft Skills',
        softSkills: 'Time & Priority Management, Teamwork, Leadership, Critical Thinking & Problem Solving',
      },
    },
    contact: {
      title: 'Get in Touch',
      subtitle: "Open to backend, database, and fullstack developer opportunities — let's build something reliable together!",
      ...sharedContact,
      formFields: {
        namePlaceholder: 'Your Name',
        emailPlaceholder: 'your@email.com',
        messagePlaceholder: 'Tell me about your role, project, or collaboration idea...',
        submitText: 'Send Message',
      },
    },
    socials: sharedSocials,
    footer: {
      text: 'Meow, thanks for visiting! 🐾',
      copyright: '© 2026 Miko Yusrizal Fahreza. Built with React, Vite & Tailwind CSS.',
    },
  },

  id: {
    meta: {
      siteTitle: 'Miko Yusrizal Fahreza — Portofolio',
    },
    ui: {
      viewPhoto: 'Lihat Foto',
      closePreview: 'Tutup pratinjau',
      prevPhoto: 'Foto sebelumnya',
      nextPhoto: 'Foto berikutnya',
      previewPlaceholder: 'Placeholder Pratinjau',
      photoPlaceholder: 'Placeholder Foto',
      liveSite: 'Kunjungi Situs',
      sending: 'Mengirim...',
      sent: 'Terkirim!',
      formError: 'Terjadi kesalahan. Silakan coba lagi.',
      toggleMenu: 'Buka menu navigasi',
      switchToLight: 'Ganti ke mode terang',
      switchToDark: 'Ganti ke mode gelap',
      languageLabel: 'Ganti bahasa',
    },
    nav: {
      brand: 'MikoFahreza',
      links: [
        { label: 'Tentang', href: '#about' },
        { label: 'Keahlian', href: '#skills' },
        { label: 'Tools', href: '#tools' },
        { label: 'Proyek', href: '#projects' },
        { label: 'Pengalaman', href: '#experience' },
        { label: 'My CV', action: 'cv' },
        { label: 'Kontak', href: '#contact' },
      ],
    },
    hero: {
      greeting: 'Halo! Saya',
      name: 'Miko Yusrizal Fahreza',
      profession: 'Backend & Fullstack Developer',
      tagline:
        'Lulusan Teknik Informatika yang berpengalaman membangun sistem berorientasi basis data dan audit — mulai dari middleware audit berbasis Go & Hyperledger Fabric hingga platform audit internal CodeIgniter 4 dan pipeline geospasial PostGIS.',
      location: 'Malang, Jawa Timur',
      ctaText: 'Lihat Proyek Saya',
      ctaHref: '#projects',
      cvCtaText: 'My CV',
      secondaryCtaText: 'Hubungi Saya',
      secondaryCtaHref: '#contact',
    },
    about: {
      title: 'Tentang Saya',
      educationTitle: 'Pendidikan',
      credentialsTitle: 'Organisasi & Sertifikasi',
      paragraphs: [
        'Saya adalah lulusan Teknik Informatika dari Politeknik Negeri Malang (IPK 3,80/4,00) sekaligus Backend Developer yang berpengalaman merancang dan membangun sistem berfokus pada basis data serta keandalan audit — mulai dari platform audit internal untuk instansi pemerintah dan BUMN (CodeIgniter 4, SQL Server, RabbitMQ), middleware audit berbasis blockchain dengan Go dan Hyperledger Fabric, hingga pipeline otomasi data geospasial menggunakan PostgreSQL/PostGIS dan Python FastAPI.',
        'Saya terbiasa merancang REST API yang terstandar, menerapkan autentikasi JWT dan RBAC bertingkat, serta menyusun dokumentasi teknis seperti System Requirement Specification (SRS), pemodelan ERD, dan laporan riset. Saat ini terbuka untuk peluang di bidang backend maupun fullstack development.',
      ],
      highlights: [
        'Lulusan Teknik Informatika Politeknik Negeri Malang (IPK 3,80 / 4,00)',
        'Spesialis backend & database: Go, CodeIgniter 4, Laravel, FastAPI, PostgreSQL/PostGIS, SQL Server, RabbitMQ',
        'Tersertifikasi CompTIA DataSys+ ce & BNSP Pemrograman Perangkat Lunak (TOEIC 865)',
        'Berpengalaman menyusun dokumen SRS, ERD, sprint Agile, dan kolaborasi riset terapan',
      ],
      education: [
        {
          school: 'Politeknik Negeri Malang',
          degree: 'D-IV / Sarjana Terapan Teknik Informatika',
          period: 'Agu 2021 — Jul 2025',
          detail: 'IPK 3,80 / 4,00 • Malang, Jawa Timur',
        },
        {
          school: 'SMKN 6 Malang',
          degree: 'Sekolah Menengah Kejuruan — Rekayasa Perangkat Lunak',
          period: 'Jul 2018 — Jun 2021',
          detail: 'Rekayasa Perangkat Lunak (RPL) • Malang, Jawa Timur',
        },
      ],
      credentials: [
        {
          title: 'Studi Independen Bersertifikat — Metrodata Academy',
          period: 'Feb 2024 — Jun 2024',
          detail: 'Data Engineer with Database SQL Approach (T-SQL, Oracle SQL, CompTIA DataSys+)',
        },
        {
          title: 'Sertifikasi & Bahasa Asing',
          period: '2023 — 2025',
          detail: 'BNSP Pemrograman Perangkat Lunak (2025) • TOEIC 865 (2025) • CompTIA DataSys+ ce (2023) • Dicoding Python, SQL & Data Science (2023)',
        },
        {
          title: 'Workshop Riset Informatika (WRI) — Polinema',
          period: 'Sep 2021 — Des 2021',
          detail: 'Anggota Kelas Web Development (HTML, CSS, PHP, JavaScript, Laravel)',
        },
      ],
    },
    skills: {
      title: 'Keahlian Teknis',
      subtitle: 'Bahasa pemrograman, framework, basis data, dan konsep rekayasa perangkat lunak yang saya kuasai.',
      categories: [
        { name: 'Bahasa Pemrograman', items: sharedSkillCategories.languages },
        { name: 'Framework & Library', items: sharedSkillCategories.frameworks },
        { name: 'Basis Data & Data Spasial', items: sharedSkillCategories.databases },
        { name: 'Arsitektur & Konsep Rekayasa', items: sharedSkillCategories.concepts },
      ],
    },
    tools: {
      title: 'Tools & Platform',
      subtitle: 'Perangkat pengembangan, message broker, layanan cloud, GIS engine, dan platform otomasi yang digunakan dalam pengembangan.',
      categories: [
        { name: 'Tools Pengembang & DevOps', items: sharedToolCategories.devTools },
        { name: 'Platform & Integrasi', items: sharedToolCategories.platforms },
      ],
    },
    projects: {
      title: 'Proyek Pilihan',
      subtitle: 'Kumpulan proyek produksi, riset terapan, dan rekayasa sistem dari portofolio serta GitHub saya.',
      items: [
        {
          title: 'Payslip Mailer',
          role: 'Fullstack Developer',
          period: 'Okt 2026 — Nov 2026',
          description:
            'Aplikasi HR serverless berbasis Next.js 16, TypeScript, Neon Postgres, Drizzle ORM, dan Gmail API untuk distribusi slip gaji secara aman dan terlacak. Dilengkapi autentikasi berbasis peran, Gmail OAuth 2.0 per pengguna dengan enkripsi token AES-256-GCM, atomic status locking, impor CSV/Excel, dan 161 unit test otomatis.',
          tags: ['Next.js 16', 'TypeScript', 'Neon Postgres', 'Drizzle ORM', 'Gmail API', 'Auth.js'],
          liveUrl: 'https://email-payslip.vercel.app/',
          repoUrl: 'https://github.com/MikoFahreza/payslip-mailer',
          repoLabel: 'GitHub',
          image: '/images/projects/payslip-mailer.svg',
          imageAlt: 'Placeholder pratinjau aplikasi Payslip Mailer',
          isPlaceholder: true,
        },
        {
          title: 'Hiliriset AuditChain Gateway',
          role: 'Lead Fullstack Developer',
          period: 'Mar 2026 — Nov 2026',
          description:
            'Middleware audit enterprise berbasis Go yang diujicobakan pada SIMRS RSUD Kanjuruhan. Menangkap perubahan basis data lewat CDC, memverifikasi integritas dengan hashing SHA3-256 & Merkle Tree batching, menambatkan bukti ke Hyperledger Fabric, serta mencakup Go recovery agent dan dashboard React.',
          tags: ['Go', 'Hyperledger Fabric', 'CDC', 'SHA3-256', 'PostgreSQL', 'React'],
          liveUrl: 'https://auditchain.id',
          repoUrl: 'https://github.com/MikoFahreza/auditchain-simrs-dummy',
          repoLabel: 'Repo Simulasi SIMRS',
          image: '/images/projects/auditchain-gateway.svg',
          imageAlt: 'Placeholder arsitektur AuditChain Gateway',
          isPlaceholder: true,
        },
        {
          title: 'Hiliriset Satu Peta Jawa Timur',
          role: 'Backend Developer & System Analyst',
          period: 'Okt 2025 — Mar 2026',
          description:
            'Proyek kolaborasi pipeline otomasi data spasial bersama PT. Link Apisindo dan Kominfo Jawa Timur. Menggabungkan stored procedure PostGIS untuk pembersihan data, publikasi layer ke GeoServer REST API, pembuatan metadata AI menggunakan n8n + RAG, dan katalogisasi GeoNetwork lewat microservice Python FastAPI.',
          tags: ['Python FastAPI', 'PostgreSQL/PostGIS', 'GeoServer', 'GeoNetwork', 'n8n RAG', 'SRS'],
          liveUrl: 'https://satupeta.jatimprov.go.id/',
          repoUrl: '',
          image: '/images/projects/satupeta-jatim.svg',
          imageAlt: 'Placeholder pipeline geospasial Satu Peta',
          isPlaceholder: true,
        },
        {
          title: 'iCLOP — Auto-Grader PostgreSQL',
          role: 'Fullstack Developer (Skripsi)',
          period: 'Jan 2025 — Jun 2025',
          description:
            'Tugas akhir berjudul "PostgreSQL Database Learning Automation: Focus on Function and Stored Procedure". Platform pembelajaran interaktif berbasis Laravel & MySQL yang menilai jawaban function dan stored procedure mahasiswa secara otomatis di dalam sandbox PostgreSQL terisolasi menggunakan ekstensi pgTAP.',
          tags: ['Laravel', 'PostgreSQL', 'pgTAP', 'MySQL', 'PHP', 'Sandbox Testing'],
          liveUrl: '',
          repoUrl: 'https://github.com/MikoFahreza/iCLOP-PostgreSQL-Function-StoredProcedure',
          repoLabel: 'GitHub',
          image: '/images/projects/iclop-postgresql.svg',
          imageAlt: 'Placeholder pratinjau iCLOP PostgreSQL',
          isPlaceholder: true,
        },
        {
          // TODO: Sesuaikan deskripsi, tech stack, serta liveUrl/repoUrl Laundry Qyalin sesuai detail proyek aslinya
          title: 'Laundry Qyalin',
          role: 'Fullstack Developer',
          period: 'Proyek Klien',
          description:
            'Platform manajemen layanan dan pesanan laundry berbasis web untuk Laundry Qyalin. Dirancang untuk mempermudah pelacakan status cucian pelanggan, pengelolaan paket layanan, pencatatan transaksi, dan laporan operasional harian.',
          tags: ['Web App', 'Order Tracking', 'Database', 'REST API'],
          liveUrl: '',
          repoUrl: '',
          image: '/images/projects/laundry-qyalin.svg',
          imageAlt: 'Placeholder pratinjau aplikasi Laundry Qyalin',
          isPlaceholder: true,
        },
        {
          title: 'Employee Overtime & Salary DB',
          role: 'Data Engineer (Proyek Akhir)',
          period: 'Feb 2024 — Jun 2024',
          description:
            'Proyek akhir jalur Data Engineer di Metrodata Academy berbasis SQL Server. Merancang skema relasional ternormalisasi, stored procedure T-SQL, trigger, dan constraint integritas untuk mengotomasi perhitungan lembur dan penggajian karyawan.',
          tags: ['SQL Server', 'T-SQL', 'Stored Procedures', 'Database Design'],
          liveUrl: '',
          repoUrl: 'https://github.com/MikoFahreza/Final-Project-DE-Metrodata_Employee-Overtime-Salary-Management',
          repoLabel: 'GitHub',
          image: '/images/projects/overtime-salary-sql.svg',
          imageAlt: 'Placeholder pratinjau basis data lembur & gaji',
          isPlaceholder: true,
        },
      ],
    },
    experience: {
      title: 'Pengalaman Kerja & Magang',
      subtitle: 'Pengalaman di riset terapan, sistem audit internal instansi pemerintah/BUMN, dan sistem ERP/BPM — dilengkapi slot dokumentasi foto.',
      galleryTitle: 'Dokumentasi Kegiatan',
      items: [
        {
          role: 'Fullstack Developer & Asisten Riset',
          company: 'Laboratorium Informatika Terapan — Politeknik Negeri Malang',
          location: 'Malang, Jawa Timur',
          period: 'Okt 2025 — Nov 2026',
          type: 'Riset & Pengembangan',
          description:
            'Berkolaborasi dengan mitra industri dan pemerintah pada dua proyek unggulan: SatuPeta (Pemprov Jawa Timur) dan AuditChain Gateway (uji coba sistem informasi rumah sakit).',
          highlights: [
            'Memimpin pengembangan fullstack AuditChain Gateway berbasis Go yang mendeteksi perubahan database lewat CDC dan menambatkan bukti anti-manipulasi ke Hyperledger Fabric.',
            'Berkontribusi pada pipeline otomasi data spasial SatuPeta meliputi pembersihan data, publikasi layer, dan pembuatan metadata.',
            'Mengembangkan stored procedure & function PostgreSQL/PostGIS serta REST API multi-tenant dengan penyimpanan off-chain PostgreSQL.',
            'Menyusun dokumen SRS, perencanaan teknis, dan laporan penelitian untuk mendukung proses pengembangan dan riset.',
          ],
          gallery: [
            {
              src: '/images/experiences/lab-ai/lab-ai-1.jpeg',
              caption: 'Diskusi riset & koordinasi bersama pembimbing di Lab Informatika Terapan',
              isPlaceholder: false,
            },
            {
              src: '/images/experiences/lab-ai/lab-ai-2.jpeg',
              caption: 'Foto bersama tim riset & dosen pembimbing di depan Lab AI Polinema',
              isPlaceholder: false,
            },
            {
              src: '/images/experiences/lab-ai/lab-ai-3.jpeg',
              caption: 'Tim peneliti Lab AI Polinema bersama mitra kolaborasi',
              isPlaceholder: false,
            },
            {
              src: '/images/experiences/lab-ai/lab-ai-4.jpeg',
              caption: 'Sesi pengembangan & pengujian integrasi sistem Satu Peta',
              isPlaceholder: false,
            },
            {
              src: '/images/experiences/lab-ai/lab-ai-5.jpeg',
              caption: 'Presentasi teknis QGIS & alur kerja geospasial Satu Peta',
              isPlaceholder: false,
            },
          ],
        },
        {
          role: 'Backend Developer (MSIB Batch 7)',
          company: 'Social Economic Accelerator Lab — PT. Sekawan Media',
          location: 'Malang, Jawa Timur',
          period: 'Sep 2024 — Des 2024',
          type: 'Magang (MSIB)',
          description:
            'Ditempatkan di PT. Sekawan Media untuk mengkustomisasi Audithink, platform audit internal bagi klien pemerintah (BNPT SIMAWAS) dan BUMN (PT ANTAM SMART), dibangun dengan CodeIgniter 4, SQL Server, MySQL, RabbitMQ, dan Firebase Cloud Messaging (FCM).',
          highlights: [
            'Membangun dan menstandardisasi RESTful API untuk klien web & mobile menggunakan arsitektur HMVC dan Repository–Service guna mempercepat integrasi frontend dalam sprint Agile.',
            'Mengimplementasikan autentikasi JWT refresh-token, RBAC bertingkat, dan sinkronisasi data SDM eksternal (pegawai, jabatan, auditee) dengan provisioning akun otomatis.',
            'Mengembangkan modul audit end-to-end — Risk Maturity, Audit Universe, PKAT, KKA, Notisi, hingga LHA — lengkap dengan alur persetujuan bertingkat dan audit-trail log.',
            'Membangun notifikasi FCM real-time, pengingat tenggat otomatis, dan ekspor laporan Excel/Word dengan integritas transaksi serta soft delete di SQL Server dan MySQL.',
          ],
          gallery: [
            {
              src: '/images/experiences/sekawan-msib-1.svg',
              caption: 'PT. Sekawan Media — Pengembangan Backend & API Audithink',
              isPlaceholder: true,
            },
            {
              src: '/images/experiences/sekawan-msib-2.svg',
              caption: 'MSIB Batch 7 — Aktivitas Sprint Review Mingguan',
              isPlaceholder: true,
            },
          ],
        },
        {
          role: 'Business Process Engineer',
          company: 'PT. Retgoo Sentris Informa',
          location: 'Malang, Jawa Timur',
          period: 'Jan 2020 — Jun 2020',
          type: 'Magang',
          description:
            'Berkontribusi pada pengembangan layanan aplikasi terintegrasi Business Process Management (BPM) dan Enterprise Resource Planning (ERP).',
          highlights: [
            'Mengembangkan modul sistem manajemen aplikasi yang mengintegrasikan alur kerja BPM dan ERP untuk efisiensi operasional.',
            'Mengelola basis data PostgreSQL untuk menjaga kelancaran proses aplikasi.',
            'Berkoordinasi dengan mentor terkait fitur, bug, dan kendala aplikasi dengan target penurunan bug sebesar 50% dalam tiga bulan pertama.',
          ],
          gallery: [
            {
              src: '/images/experiences/retgoo-1.svg',
              caption: 'PT. Retgoo Sentris Informa — Pengembangan Aplikasi ERP & BPM',
              isPlaceholder: true,
            },
            {
              src: '/images/experiences/retgoo-2.svg',
              caption: 'Pengelolaan PostgreSQL & Sesi Mentoring',
              isPlaceholder: true,
            },
          ],
        },
      ],
    },
    cv: {
      title: 'Curriculum Vitae',
      subtitle: 'Slot CV Bahasa Indonesia telah disiapkan. Saat ini CV Bahasa Inggris sudah disematkan dan siap dilihat atau diunduh.',
      badge: 'CV Bahasa Indonesia • Slot Siap Pakai',
      isAvailable: false,
      pdfUrl: '/cv/cv-id.pdf',
      downloadName: 'CV_Miko_Yusrizal_Fahreza_ID.pdf',
      fallbackPdfUrl: '/cv/cv-en.pdf',
      fallbackDownloadName: 'CV_Miko_Yusrizal_Fahreza_EN.pdf',
      downloadBtn: 'Unduh CV (ID)',
      openTabBtn: 'Buka di Tab Baru',
      pdfTabLabel: 'Pratinjau PDF',
      summaryTabLabel: 'Ringkasan CV',
      unavailableTitle: 'CV Bahasa Indonesia Belum Disematkan',
      unavailableDesc:
        'Sesuai konfigurasi saat ini, file PDF yang disematkan baru versi Bahasa Inggris. Untuk mengaktifkan CV versi Bahasa Indonesia, simpan file ke public/cv/cv-id.pdf lalu ubah isAvailable: true pada src/data/content.js.',
      fallbackBtn: 'Lihat / Unduh CV Bahasa Inggris (EN)',
      iframeTitle: 'Miko Yusrizal Fahreza — Curriculum Vitae',
      summarySections: {
        profileHeading: 'Ringkasan Profil',
        profileText:
          'Lulusan Teknik Informatika dan Backend Developer yang berpengalaman membangun sistem berpusat pada basis data dan audit, mulai dari platform audit internal untuk instansi pemerintah & BUMN (CodeIgniter 4, SQL Server, RabbitMQ), middleware audit blockchain berbasis Go & Hyperledger Fabric, hingga pipeline otomasi data geospasial dengan PostgreSQL/PostGIS dan Python FastAPI.',
        educationHeading: 'Pendidikan',
        experienceHeading: 'Pengalaman Kerja',
        certificationsHeading: 'Organisasi, Sertifikasi & Bahasa',
        softSkillsLabel: 'Soft Skills',
        softSkills: 'Manajemen Waktu & Prioritas, Kerja Tim, Kepemimpinan, Berpikir Kritis & Pemecahan Masalah',
      },
    },
    contact: {
      title: 'Hubungi Saya',
      subtitle: 'Terbuka untuk peluang kerja backend, database, maupun fullstack developer — mari berkolaborasi membangun sistem yang andal!',
      ...sharedContact,
      location: 'Malang, Jawa Timur, Indonesia',
      formFields: {
        namePlaceholder: 'Nama Anda',
        emailPlaceholder: 'email@anda.com',
        messagePlaceholder: 'Ceritakan tentang posisi, proyek, atau ide kolaborasi Anda...',
        submitText: 'Kirim Pesan',
      },
    },
    socials: sharedSocials,
    footer: {
      text: 'Meow, terima kasih sudah berkunjung! 🐾',
      copyright: '© 2026 Miko Yusrizal Fahreza. Dibangun dengan React, Vite & Tailwind CSS.',
    },
  },
}

export function getContent(lang = 'en') {
  return translations[lang] || translations.en
}

export default translations.en
