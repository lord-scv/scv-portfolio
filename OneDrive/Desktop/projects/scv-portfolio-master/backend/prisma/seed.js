const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database with Sai Chaitanya Vukkalkar\'s data...');

  // ──────────────── SKILLS ────────────────
  await prisma.skill.deleteMany();
  await prisma.skill.createMany({
    data: [
      // Languages
      { name: 'Python',      category: 'language',  proficiency: 5, sortOrder: 1 },
      { name: 'Java',        category: 'language',  proficiency: 4, sortOrder: 2 },
      { name: 'SQL / MySQL', category: 'language',  proficiency: 4, sortOrder: 3 },
      { name: 'HTML/CSS/JS', category: 'language',  proficiency: 3, sortOrder: 4 },
      { name: 'Embedded C',  category: 'language',  proficiency: 3, sortOrder: 5 },
      // Frameworks & AI
      { name: 'Django',          category: 'framework', proficiency: 4, sortOrder: 1 },
      { name: 'Machine Learning', category: 'framework', proficiency: 3, sortOrder: 2 },
      { name: 'Scikit-learn',    category: 'framework', proficiency: 3, sortOrder: 3 },
      { name: 'NLP',             category: 'framework', proficiency: 3, sortOrder: 4 },
      { name: 'Node.js',         category: 'framework', proficiency: 3, sortOrder: 5 },
      { name: 'WebSockets',      category: 'framework', proficiency: 3, sortOrder: 6 },
      // Tools
      { name: 'Git & GitHub', category: 'tool', proficiency: 4, sortOrder: 1 },
      { name: 'Arduino',      category: 'tool', proficiency: 3, sortOrder: 2 },
      { name: 'Anaconda',     category: 'tool', proficiency: 3, sortOrder: 3 },
      { name: 'NumPy',        category: 'tool', proficiency: 3, sortOrder: 4 },
      { name: 'Matplotlib',   category: 'tool', proficiency: 3, sortOrder: 5 },
      // Cloud
      { name: 'Vercel',    category: 'cloud', proficiency: 4, sortOrder: 1 },
      { name: 'REST APIs', category: 'cloud', proficiency: 4, sortOrder: 2 },
    ],
  });
  console.log('✅ Skills seeded');

  // ──────────────── PROJECTS ────────────────
  await prisma.project.deleteMany();
  await prisma.project.createMany({
    data: [
      {
        title: 'MuseAI — AI Music Generation Platform',
        description: 'End-to-end AI-powered music generation platform with full PRD, system architecture, and UI/UX design. Integrated ML models for audio synthesis and music style transfer; built Django REST backend and deployed to cloud. Owned the full product lifecycle: ideation → PRD → technical design → UI → deployment.',
        thumbnail: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=800&q=80',
        techStack: ['Python', 'Django', 'AI/ML', 'Audio Processing', 'Full-Stack'],
        githubUrl: 'https://github.com/lord-scv',
        liveUrl: null,
        featured: true,
        sortOrder: 1,
      },
      {
        title: 'GeoSlide — AI Landslide Prediction',
        description: 'Django web application using trained ML models to predict landslide-prone conditions from environmental sensor data. Integrated model inference into server layer with reproducible Anaconda environments; deployed to Vercel with zero downtime.',
        thumbnail: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
        techStack: ['Python', 'Django', 'Machine Learning', 'Anaconda', 'Vercel'],
        githubUrl: 'https://github.com/lord-scv',
        liveUrl: 'https://geoslide-ai.vercel.app',
        featured: true,
        sortOrder: 2,
      },
      {
        title: 'AskMate — Conversational AI Chatbot',
        description: 'Full-stack AI chatbot handling real user queries intelligently — built end-to-end from UI/UX through backend logic to cloud deployment. Demonstrates production-grade NLP integration and real-world deployment engineering.',
        thumbnail: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=800&q=80',
        techStack: ['Python', 'NLP', 'Web Development', 'Vercel'],
        githubUrl: 'https://github.com/lord-scv',
        liveUrl: 'https://askmate-green.vercel.app',
        featured: true,
        sortOrder: 3,
      },
      {
        title: 'Nexus — Real-Time Communication Platform',
        description: 'Live communication platform with WebSocket-based bidirectional messaging, channels, and real-time user presence detection. Architected for concurrent sessions and message persistence; demonstrates systems-level thinking in web development.',
        thumbnail: 'https://images.unsplash.com/photo-1577563908411-5077b6dc7624?w=800&q=80',
        techStack: ['Node.js', 'WebSockets', 'Full-Stack', 'Real-Time Messaging'],
        githubUrl: 'https://github.com/lord-scv',
        liveUrl: null,
        featured: false,
        sortOrder: 4,
      },
      {
        title: 'Pulse — Social Media Platform',
        description: 'Full-featured social media platform with user profiles, posts, follows, dynamic feeds, and notifications. Implemented content discovery algorithms, relational data modeling, and responsive UI with real-time content loading.',
        thumbnail: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=800&q=80',
        techStack: ['Python', 'Django', 'MySQL', 'Full-Stack'],
        githubUrl: 'https://github.com/lord-scv',
        liveUrl: null,
        featured: false,
        sortOrder: 5,
      },
      {
        title: 'ShopCore — E-Commerce Store',
        description: 'Complete e-commerce platform with product listings, cart, checkout, order management, and admin dashboard. Full database schema covering inventory, orders, and users with secure authentication and search/filter features.',
        thumbnail: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80',
        techStack: ['Python', 'Django', 'MySQL', 'HTML/CSS/JS'],
        githubUrl: 'https://github.com/lord-scv',
        liveUrl: null,
        featured: false,
        sortOrder: 6,
      },
      {
        title: 'Taskflow — Project Management Tool',
        description: 'SaaS-style project management app with Kanban boards, task assignments, drag-and-drop, and role-based access control. Built REST API with real-time status updates designed for multi-user team collaboration workflows.',
        thumbnail: 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=800&q=80',
        techStack: ['Python', 'Django', 'REST API', 'JavaScript'],
        githubUrl: 'https://github.com/lord-scv',
        liveUrl: null,
        featured: false,
        sortOrder: 7,
      },
      {
        title: 'LinguaSwift — Language Translation Tool',
        description: 'Multi-language translation web tool powered by NLP APIs with a clean, fast UI optimized for accuracy across language pairs.',
        thumbnail: 'https://images.unsplash.com/photo-1546953304-5d96f43c2e94?w=800&q=80',
        techStack: ['Python', 'NLP', 'Translation APIs', 'Web'],
        githubUrl: 'https://github.com/lord-scv',
        liveUrl: null,
        featured: false,
        sortOrder: 8,
      },
      {
        title: 'Harmony in Devotion — Arduino IoT Installation',
        description: 'Arduino-powered interactive installation with sensors, LEDs, and audio output. Programmed firmware in Embedded C and built custom circuits end-to-end. Hardware and software engineering combined.',
        thumbnail: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80',
        techStack: ['Arduino', 'IoT', 'Embedded C', 'Circuit Design'],
        githubUrl: 'https://github.com/lord-scv',
        liveUrl: null,
        featured: false,
        sortOrder: 9,
      },
    ],
  });
  console.log('✅ Projects seeded');

  // ──────────────── EXPERIENCE ────────────────
  await prisma.experience.deleteMany();
  await prisma.experience.createMany({
    data: [
      {
        company: 'CMR College of Engineering & Technology',
        role: 'B.Tech – Computer Science',
        startDate: new Date('2022-08-01'),
        endDate: null,
        description: [
          'Studying Computer Science with a focus on AI, Machine Learning, and full-stack web development in Hyderabad, Telangana.',
          'Built 12+ real-world projects spanning AI platforms, full-stack web apps, IoT installations, and ML models.',
          'Deployed live applications to Vercel — GeoSlide (AI landslide prediction) and AskMate (AI chatbot).',
          'Developed expertise in Python, Django, Java, SQL, and embedded systems (Arduino, Embedded C).',
          'Completed certifications in AI Fundamentals, Machine Learning Basics, DBMS, and Java Programming.',
        ],
        companyUrl: 'https://cmrcet.ac.in',
        sortOrder: 1,
      },
      {
        company: 'Independent Projects',
        role: 'Software Developer · AI & Web',
        startDate: new Date('2023-01-01'),
        endDate: null,
        description: [
          'Engineered MuseAI — an end-to-end AI music generation platform covering the full product lifecycle: ideation → PRD → technical design → UI → deployment.',
          'Built Nexus, a real-time WebSocket communication platform with channels and user presence detection.',
          'Developed Pulse (social media), ShopCore (e-commerce), and Taskflow (project management) — full-stack Django/MySQL applications.',
          'Created AI & NLP tools: LinguaSwift (translation) and AskBot (FAQ chatbot with intent classification).',
          'Designed and built Arduino IoT hardware installations with custom firmware in Embedded C.',
        ],
        companyUrl: 'https://github.com/lord-scv',
        sortOrder: 2,
      },
    ],
  });
  console.log('✅ Experience seeded');

  // ──────────────── ADMIN ────────────────
  const adminEmail    = process.env.ADMIN_EMAIL    || 'admin@portfolio.com';
  const adminPassword = process.env.ADMIN_PASSWORD || 'ChangeMe123!';
  const passwordHash  = await bcrypt.hash(adminPassword, 12);

  await prisma.admin.upsert({
    where:  { email: adminEmail },
    update: { passwordHash },
    create: { email: adminEmail, passwordHash },
  });
  console.log('✅ Admin seeded');

  console.log('🎉 Database seeded with Sai Chaitanya Vukkalkar\'s real portfolio data!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
