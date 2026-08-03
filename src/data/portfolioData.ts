export interface Project {
  id: string;
  title: string;
  category: 'Full Stack' | 'Mobile' | 'SaaS' | 'Marketing' | 'Enterprise';
  shortDesc: string;
  fullDesc: string;
  image: string;
  stack: string[];
  metrics?: string;
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
  caseStudy: {
    challenge: string;
    solution: string;
    results: string[];
  };
}

export interface SkillCategory {
  title: string;
  description: string;
  skills: { name: string; icon?: string; level: number; highlight?: boolean }[];
}

export interface Service {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  icon: string;
  features: string[];
  badge?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  rating: number;
  quote: string;
  projectType: string;
}

export interface Article {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: 'Software Engineering' | 'Product Management' | 'AI' | 'Marketing' | 'Branding' | 'Startup Growth';
  date: string;
  readTime: string;
  author: string;
  image: string;
}

export const PERSONAL_INFO = {
  name: 'Emmanuel Obinezu',
  roleTitle: 'Senior Software Engineer & Digital Marketing Strategist',
  yearsOfExperience: '10+',
  email: 'emmadochi@gmail.com',
  whatsapp: '+234 904 298 8676',
  location: 'Global Remote / Lagos / San Francisco',
  calendlyUrl: 'https://calendly.com',
  socials: {
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
    twitter: 'https://x.com',
    whatsapp: 'https://wa.me/2349042988676',
    email: 'mailto:emmadochi@gmail.com',
  },
  whatsappLinks: {
    bookCall: 'https://wa.me/2349042988676?text=' + encodeURIComponent('Hi Emmanuel, I would like to book a strategy call with you regarding my project.'),
    letsBuild: 'https://wa.me/2349042988676?text=' + encodeURIComponent('Hi Emmanuel, I saw your portfolio and I would like to discuss building a project together.'),
  },
  heroRoles: [
    'Full Stack Developer',
    'Mobile App Developer',
    'Product Manager',
    'Digital Marketer',
    'UI/UX Designer',
    'Brand Strategist',
  ],
  displayBadges: [
    'Software Engineer',
    'Digital Marketing Strategist',
    'Product Builder',
    'Creative Problem Solver',
  ],
};

export const STATS = [
  { label: 'Years Experience', value: 10, suffix: '+' },
  { label: 'Projects Delivered', value: 100, suffix: '+' },
  { label: 'Happy Clients', value: 50, suffix: '+' },
  { label: 'Brands Worked With', value: 20, suffix: '+' },
  { label: 'Revenue Influenced', value: 10, prefix: '$', suffix: 'M+' },
];

export const SKILLS_DATA: SkillCategory[] = [
  {
    title: 'Software Engineering',
    description: 'Building high-performance, resilient, and architecturally sound web and mobile systems.',
    skills: [
      { name: 'Laravel', level: 95, highlight: true },
      { name: 'PHP', level: 92 },
      { name: 'Node.js', level: 94, highlight: true },
      { name: 'Express', level: 90 },
      { name: 'Flutter', level: 91, highlight: true },
      { name: 'React', level: 96, highlight: true },
      { name: 'Next.js', level: 95, highlight: true },
      { name: 'Tailwind CSS', level: 98, highlight: true },
      { name: 'JavaScript', level: 96 },
      { name: 'TypeScript', level: 94, highlight: true },
      { name: 'HTML5', level: 99 },
      { name: 'CSS3', level: 98 },
      { name: 'MySQL', level: 90 },
      { name: 'Firebase', level: 91 },
      { name: 'REST APIs', level: 97 },
      { name: 'LiveKit', level: 88, highlight: true },
      { name: 'WebSockets', level: 89 },
      { name: 'Git', level: 95 },
      { name: 'Docker', level: 88 },
    ],
  },
  {
    title: 'Digital Marketing',
    description: 'Data-driven growth strategies that convert cold traffic into high-LTV customers.',
    skills: [
      { name: 'Meta Ads', level: 95, highlight: true },
      { name: 'Google Ads', level: 94, highlight: true },
      { name: 'SEO', level: 96, highlight: true },
      { name: 'Email Marketing', level: 90 },
      { name: 'Content Strategy', level: 92 },
      { name: 'Social Media Marketing', level: 89 },
      { name: 'Brand Positioning', level: 94, highlight: true },
      { name: 'Conversion Optimization', level: 97, highlight: true },
      { name: 'Marketing Funnels', level: 95, highlight: true },
      { name: 'Lead Generation', level: 96 },
      { name: 'Analytics & Attribution', level: 93, highlight: true },
    ],
  },
  {
    title: 'Product Management',
    description: 'Bridging engineering rigor with market demand to launch winning digital products.',
    skills: [
      { name: 'Product Strategy', level: 94, highlight: true },
      { name: 'Agile Frameworks', level: 95 },
      { name: 'Scrum Leadership', level: 92 },
      { name: 'UX Research', level: 90 },
      { name: 'Wireframing & Prototyping', level: 93, highlight: true },
      { name: 'User Journey Mapping', level: 91 },
      { name: 'MVP Planning & Execution', level: 96, highlight: true },
    ],
  },
];

export const PROJECTS: Project[] = [
  {
    id: 'ansaca-org',
    title: 'ANSACA — Official Association Portal & Directory',
    category: 'Enterprise',
    shortDesc: 'Official web platform for Anambra State Association, featuring member directories, news updates, and event management.',
    fullDesc: 'Designed and developed a comprehensive digital ecosystem for ANSACA to unify community members worldwide, manage membership registrations, and streamline official announcements.',
    image: 'https://images.unsplash.com/photo-1541888946425-d0fbb186a5b3?w=600&auto=format&fit=crop&q=80',
    stack: ['Laravel', 'PHP', 'MySQL', 'Tailwind CSS', 'JavaScript'],
    metrics: 'Unifying 10,000+ active association members',
    liveUrl: 'http://ansaca.org/',
    featured: true,
    caseStudy: {
      challenge: 'Association needed a centralized, secure web hub to replace fragmented communication channels across global chapters.',
      solution: 'Architected a modular web portal with member directory search, automated event registrations, and instant admin broadcast announcements.',
      results: [
        'Streamlined global member registration by 100%',
        'Reduced administrative overhead by 45%',
        'Achieved sub-1 second page load time globally',
      ],
    },
  },
  {
    id: 'asotech-construction',
    title: 'AsoTech Construction — Civil Engineering Corporate Platform',
    category: 'Full Stack',
    shortDesc: 'Corporate portal for civil engineering enterprise showcasing heavy infrastructure projects, machinery catalog, and RFQ inquiries.',
    fullDesc: 'Built a high-performance corporate platform for AsoTech Construction, communicating technical capability, safety compliance, project portfolio, and client project consultation booking.',
    image: '/images/asotech.png',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Express'],
    metrics: 'Processed over $15M in project proposal inquiries',
    liveUrl: 'https://asotechconstruction.com/',
    featured: true,
    caseStudy: {
      challenge: 'Client required a high-trust digital presentation to bid on multi-million dollar government and private infrastructure tenders.',
      solution: 'Engineered an Apple-grade minimalist corporate site highlighting project blueprints, safety certifications, and an instant Request for Quote (RFQ) engine.',
      results: [
        'Increased corporate tender inquiries by 180%',
        'Achieved 98+ Core Web Vitals performance score',
        'Accelerated client consultation booking by 3x',
      ],
    },
  },
  {
    id: 'ruproperty-ltd',
    title: 'R&U Property Limited — Luxury Real Estate & Development',
    category: 'Full Stack',
    shortDesc: 'High-converting real estate portal with dynamic property search, agent lead funnels, and instant WhatsApp inquiry routing.',
    fullDesc: 'A full-scale real estate platform empowering buyers and renters to discover residential and commercial properties with interactive filters and instant agent communication.',
    image: '/images/ru.png',
    stack: ['Laravel', 'React', 'MySQL', 'Tailwind CSS', 'Meta Ads Pixel'],
    metrics: '+240% increase in verified property inquiries',
    liveUrl: 'https://rupropertyltd.com/',
    featured: true,
    caseStudy: {
      challenge: 'Agency suffered high mobile bounce rates due to slow property image loads and complex search filters.',
      solution: 'Rebuilt frontend using cached REST endpoints and optimized image delivery pipelines with automated WhatsApp lead notifications.',
      results: [
        'Page load time reduced from 4.5s to 0.8s',
        'Mobile conversion rate increased by 240%',
        'Generated over 2,500 qualified buyer leads in first quarter',
      ],
    },
  },
  {
    id: 'la-vie-lifechangerstouch',
    title: 'La-Vie Conference — Video Meetings & Live Streaming',
    category: 'Mobile',
    shortDesc: 'Cross-platform mobile app & web platform for low-latency video meetings, vMix/OBS ingest, and live WebRTC streaming.',
    fullDesc: 'La Vie is an all-in-one video conferencing and live broadcast ecosystem available as both a Flutter mobile app and web platform, powering sub-second latency meetings with LiveKit, WebSockets, and Python microservices.',
    image: '/images/Lavia.png',
    stack: ['Flutter', 'Firebase', 'Tailwind CSS', 'HTML5', 'WebSockets', 'Docker', 'LiveKit', 'Python'],
    metrics: 'Empowering 5,000+ active users with sub-second video latency',
    liveUrl: 'https://la-vie.lifechangerstouch.org/',
    featured: true,
    caseStudy: {
      challenge: 'Required a seamless multi-platform (iOS, Android & Web) video streaming solution with sub-second latency for live broadcasting and studio ingest.',
      solution: 'Built a cross-platform mobile application in Flutter alongside a web dashboard, powered by LiveKit SFU infrastructure, Python backend services, and Docker containerization.',
      results: [
        'Seamless cross-platform video experience on iOS, Android, and Web',
        'Sub-150ms video glass-to-glass latency globally',
        '99.9% session uptime during live multi-hour broadcasts',
      ],
    },
  },
  {
    id: 'toan-kogi-transport',
    title: 'TOAN Kogi — Transport Owners Association State Portal',
    category: 'Enterprise',
    shortDesc: 'Official digital portal for TOAN Kogi State—modernizing transport through secure, verified digital member registration and systems.',
    fullDesc: 'Architected the official state portal for the Tricycle Owners Association of Nigeria (TOAN) Kogi State chapter. The platform digitizes member registration, tax compliance resources, and transport verification across the state.',
    image: '/images/toan.png',
    stack: ['Laravel', 'PHP', 'MySQL', 'Tailwind CSS', 'Docker'],
    metrics: 'Digitizing state-wide transport & member verification',
    liveUrl: 'https://toankogi.org/',
    featured: false,
    caseStudy: {
      challenge: 'Transport association needed a centralized, secure digital system to verify operators, handle registration, and educate members on tax compliance.',
      solution: 'Architected a secure enterprise web portal detailing member resources, registration workflows, tax verification, and instant admin verification.',
      results: [
        'Streamlined state-wide member digital registration',
        'Enhanced transport operator verification & compliance transparency',
        'Reduced administrative processing overhead significantly',
      ],
    },
  },
  {
    id: 'buckcrest-havens',
    title: 'Buckcrest Havens Ltd — Luxury Property & Investment Hub',
    category: 'Full Stack',
    shortDesc: 'Premier real estate investment and property management web platform with investor dashboards and booking funnels.',
    fullDesc: 'Designed to showcase high-yield residential developments and luxury short-stay havens, complete with booking inquiry calendars and investor ROI breakdowns.',
    image: '/images/Buckcresthavens.png',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Node.js', 'PostgreSQL'],
    metrics: '$5M+ in luxury real estate assets showcased',
    liveUrl: 'https://buckcresthavensltd.org/',
    featured: true,
    caseStudy: {
      challenge: 'Real estate investment firm needed to convert high-net-worth visitors into private consultation calls.',
      solution: 'Crafted a luxury minimalist interface with interactive yield calculators and instant Calendly meeting booking.',
      results: [
        'Increased private investor consultation calls by 210%',
        'Achieved 99 Lighthouse performance score on mobile',
        'Streamlined client onboarding workflow',
      ],
    },
  },
  {
    id: 'apirlam-hospital',
    title: 'Apirlam Hospital — Healthcare Suite & Patient Portal',
    category: 'Full Stack',
    shortDesc: 'Modern healthcare portal for doctor consultation booking, medical department directory, and emergency medical services.',
    fullDesc: 'Apirlam Hospital web app streamlines patient appointment scheduling, medical service discovery, emergency helpline routing, and doctor availability tracking.',
    image: '/images/Apirlam.png',
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Vercel Edge'],
    metrics: 'Serving hundreds of outpatient appointment bookings',
    liveUrl: 'https://apirlam-hospital.vercel.app/',
    featured: true,
    caseStudy: {
      challenge: 'Hospital patients faced phone congestion and long waiting room queues for routine doctor consultations.',
      solution: 'Built a sleek patient portal allowing 24/7 online appointment scheduling and medical department discovery.',
      results: [
        'Reduced front-desk phone queue volume by 50%',
        'Zero appointment scheduling collisions achieved',
        'Deployed on Vercel Edge for instant loading worldwide',
      ],
    },
  },
  {
    id: 'estate-pro',
    title: 'Estate Pro — Advanced Estate Management SaaS Platform',
    category: 'SaaS',
    shortDesc: 'Comprehensive SaaS platform for multi-estate property management, tenant onboarding, automated invoicing, and maintenance ticket tracking.',
    fullDesc: 'Estate Pro is an enterprise SaaS platform engineered for property management companies and estate managers to centralize tenant management, automated lease renewals, digital invoice generation, and maintenance ticketing across multiple residential & commercial estates.',
    image: '/images/EstatePro.png',
    stack: ['PHP', 'Laravel', 'MySQL', 'Tailwind CSS', 'JavaScript'],
    metrics: 'Automating multi-estate management & billing',
    liveUrl: 'https://estatepro.gulfmexicooffshorerig.com/pages/authentication/layouts/corporate/sign-in.php',
    featured: true,
    caseStudy: {
      challenge: 'Estate management enterprises struggled with manual lease tracking, fragmented tenant communication, and delayed invoice payments across multiple properties.',
      solution: 'Developed an all-in-one Super Admin SaaS platform featuring automated billing engines, tenant portals, maintenance ticket tracking, and multi-estate occupancy analytics.',
      results: [
        'Automated 90%+ of routine rent invoice & payment reminders',
        'Centralized tenant maintenance ticket response times by 65%',
        'Seamless multi-tenant governance across residential & commercial estates',
      ],
    },
  },
  {
    id: 'naw-property-flow',
    title: 'NAW PropertyFlow — Real Estate Sales & Installment Automation SaaS',
    category: 'SaaS',
    shortDesc: 'Automating real estate sales, installment payment tracking, and buyer lead funnels for real estate developers.',
    fullDesc: 'NAW PropertyFlow is a specialized SaaS platform built for real estate developers to automate property sales pipelines, track buyer installment schedules, send automated payment receipts, and manage sales agent lead funnels without losing leads.',
    image: '/images/Nawproflow.png',
    stack: ['Laravel', 'PHP', 'React', 'MySQL', 'Tailwind CSS'],
    metrics: 'Streamlining property sales & installment tracking',
    liveUrl: 'https://nawproflow.gulfmexicooffshorerig.com/',
    featured: true,
    caseStudy: {
      challenge: 'Real estate developers faced high lead leakage and manual friction tracking multi-stage property installment payments from buyers.',
      solution: 'Architected a comprehensive SaaS solution automating lead management from initial inquiry to final property installment completion with automated SMS/Email receipts.',
      results: [
        'Eliminated buyer installment tracking errors by 100%',
        'Accelerated sales agent lead conversion cycles by 2.5x',
        'Automated real-time payment reconciliation & payment schedules',
      ],
    },
  },
  {
    id: 'school-management-software',
    title: 'EduCore — Advanced School & Academic Management SaaS',
    category: 'SaaS',
    shortDesc: 'Comprehensive ERP & portal for schools featuring CBT exam engines, fee collection, attendance tracking, and academic report cards.',
    fullDesc: 'EduCore is a full-featured School Management SaaS platform designed to automate K-12 and tertiary institution operations—including Computer-Based Testing (CBT), question banks, automated fee invoicing, timetable generation, and student report card publishing.',
    image: '/images/SMS.png',
    stack: ['Laravel', 'PHP', 'MySQL', 'Tailwind CSS', 'JavaScript'],
    metrics: 'Automating academic administration & fee processing',
    liveUrl: 'https://schoolmanagement.gulfmexicooffshorerig.com/',
    featured: true,
    caseStudy: {
      challenge: 'Educational institutions struggled with fragmented student grading, manual fee tracking, and inefficient paper-based examination processing.',
      solution: 'Engineered an administrative backbone with integrated CBT exam management, financial health analytics, automated timetable builders, and discipline tracking.',
      results: [
        'Automated 100% of student fee invoicing & collection tracking',
        'Reduced report card compilation time from weeks to minutes',
        'Streamlined CBT online examination & instant grading workflow',
      ],
    },
  },
];

export const SERVICES: Service[] = [
  {
    id: 'full-stack-web',
    title: 'Full Stack Web Development',
    shortDesc: 'High-performance, scalable web apps built with Next.js, React, Laravel, and Node.js.',
    fullDesc: 'End-to-end development of robust, secure, and lightning-fast web applications optimized for both performance and search engines.',
    icon: 'Code2',
    features: ['Next.js & React Architecture', 'Laravel & Node.js Backends', 'Database Optimization & Security', '95+ Lighthouse Speed Score'],
    badge: 'Popular',
  },
  {
    id: 'mobile-app-dev',
    title: 'Mobile App Development',
    shortDesc: 'Cross-platform iOS and Android apps with native performance using Flutter.',
    fullDesc: 'Beautiful, sleek mobile applications built with single-codebase efficiency in Flutter, integrated with cloud backends and push services.',
    icon: 'Smartphone',
    features: ['iOS & Android Apps in Flutter', 'Offline Sync & Real-time State', 'Smooth 60fps Animations', 'App Store & Play Store Publishing'],
  },
  {
    id: 'saas-development',
    title: 'SaaS Development',
    shortDesc: 'Turn-key SaaS product development from MVP scoping to enterprise scaling.',
    fullDesc: 'Complete SaaS engineering including subscription billing, multi-tenancy, authentication, role permissions, and usage analytics.',
    icon: 'Layers',
    features: ['Multi-Tenant Architecture', 'Stripe Billing & Subscriptions', 'User Onboarding & Dashboard', 'Automated CI/CD Pipelines'],
    badge: 'High Value',
  },
  {
    id: 'ui-ux-design',
    title: 'UI/UX & Product Design',
    shortDesc: 'Apple-level minimalist interfaces and seamless, intuitive user experiences.',
    fullDesc: 'Human-centered user research, high-fidelity wireframes, interactive prototypes, and scalable design systems built in Figma.',
    icon: 'Palette',
    features: ['User Journey Mapping', 'Figma Interactive Prototypes', 'Design Systems & UI Kits', 'Conversion-Focused UX Layouts'],
  },
  {
    id: 'api-development',
    title: 'API & Microservices Engineering',
    shortDesc: 'Clean, RESTful & WebSocket APIs designed for scale, speed, and developer delight.',
    fullDesc: 'Architecting modular microservices, WebSockets for live data stream sync, LiveKit video infrastructure, and secure OAuth endpoints.',
    icon: 'Cpu',
    features: ['RESTful & GraphQL Architectures', 'WebSocket & LiveKit Integration', 'Rate Limiting & Security', 'Swagger/OpenAPI Documentation'],
  },
  {
    id: 'ai-integration',
    title: 'AI & Automation Integration',
    shortDesc: 'Supercharging products with LLMs, OpenAI APIs, vector databases, and smart automation.',
    fullDesc: 'Embedding AI capabilities such as smart content generation, automated customer support agents, and custom vector search engines.',
    icon: 'Sparkles',
    features: ['OpenAI / Claude API Workflows', 'Vector DB & RAG Implementation', 'Custom AI Chatbots & Agents', 'Process Automation Scripting'],
    badge: 'Trending',
  },
  {
    id: 'digital-marketing',
    title: 'Digital Marketing & Growth',
    shortDesc: 'Data-backed advertising strategies to drive qualified leads and predictable revenue.',
    fullDesc: 'Full funnel paid advertising management across Meta Ads and Google Ads with aggressive ROAS optimization and creative testing.',
    icon: 'TrendingUp',
    features: ['Meta Ads (Facebook & Instagram)', 'Google Search & Shopping Ads', 'High-Converting Ad Creatives', 'ROAS & CPA Optimization'],
    badge: 'Growth Engine',
  },
  {
    id: 'seo-optimization',
    title: 'Technical & Organic SEO',
    shortDesc: 'Dominating search engine results pages to drive organic high-intent business traffic.',
    fullDesc: 'Comprehensive technical site audits, keyword strategy, schema markup implementation, speed optimization, and content velocity.',
    icon: 'Search',
    features: ['Technical SEO Audits', 'Core Web Vitals Optimization', 'Keyword Strategy & Content Plan', 'Schema & Rich Snippets'],
  },
  {
    id: 'brand-strategy',
    title: 'Brand Positioning & Identity',
    shortDesc: 'Crafting authoritative brand stories that stand out in crowded marketplaces.',
    fullDesc: 'Defining your unique value proposition, brand messaging matrix, visual style guidelines, and high-converting landing page narrative.',
    icon: 'Target',
    features: ['Brand Positioning Matrix', 'Value Proposition Design', 'Copywriting & Narrative Flow', 'Competitive Advantage Framing'],
  },
  {
    id: 'product-management',
    title: 'Product Strategy & Management',
    shortDesc: 'Translating business visions into actionable product roadmaps and successful MVPs.',
    fullDesc: 'Agile sprint leadership, backlog prioritization, feature scoping, and user feedback loops to ensure market-product fit.',
    icon: 'Compass',
    features: ['MVP Scoping & Feature Selection', 'Agile & Scrum Process Setup', 'User Feedback Loops & Metrics', 'Product Roadmap Execution'],
  },
  {
    id: 'growth-funnels',
    title: 'Conversion Rate Optimization (CRO)',
    shortDesc: 'Optimizing every touchpoint in your sales funnel to turn visitors into paying clients.',
    fullDesc: 'A/B testing, heatmaps analysis, friction removal, and copy tweaks that unlock hidden revenue from your existing website traffic.',
    icon: 'Zap',
    features: ['Sales Funnel Architecture', 'A/B Split Testing & Heatmaps', 'Checkout & Form Optimization', 'Lead Magnet & Email Capture'],
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Discovery & Audit',
    subtitle: 'Deep Dive',
    description: 'We analyze your target market, business goals, current tech stack, and marketing bottlenecks to outline a clear success blueprint.',
    icon: 'SearchCheck',
  },
  {
    step: '02',
    title: 'Strategy & Roadmap',
    subtitle: 'Blueprinting',
    description: 'Developing a customized technical architecture and high-converting growth strategy with explicit milestones and deliverables.',
    icon: 'Compass',
  },
  {
    step: '03',
    title: 'Design & Prototyping',
    subtitle: 'Visual Crafting',
    description: 'Creating high-fidelity Figma designs, interactive prototypes, and human-centered user flows polished to modern Apple/Linear standards.',
    icon: 'Figma',
  },
  {
    step: '04',
    title: 'Agile Engineering',
    subtitle: 'Code Construction',
    description: 'Writing clean, scalable, and fully tested code using Next.js, React, Node.js, or Flutter with continuous deployment integrations.',
    icon: 'Code',
  },
  {
    step: '05',
    title: 'Testing & QA',
    subtitle: 'Precision Tuning',
    description: 'Rigorous cross-device testing, speed optimization, security audits, and analytics tracking setup to ensure zero post-launch flaws.',
    icon: 'ShieldCheck',
  },
  {
    step: '06',
    title: 'Launch & Scale',
    subtitle: 'Growth Acceleration',
    description: 'Deploying your digital product live while activating targeted paid media campaigns and CRO funnels to drive revenue from Day 1.',
    icon: 'Rocket',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Engr. O. Asogwa',
    role: 'Managing Director',
    company: 'AsoTech Construction Company',
    avatar: 'https://ui-avatars.com/api/?name=Asotech+Construction&background=0284c7&color=ffffff&bold=true',
    rating: 5,
    quote: 'Emmanuel engineered our corporate platform to showcase heavy civil infrastructure projects and client consultations. His technical precision and speed of delivery were outstanding.',
    projectType: 'AsoTech Construction',
  },
  {
    id: '2',
    name: 'Dr. A. Apirlam',
    role: 'Medical Director',
    company: 'Apirlam Healthcare Suite',
    avatar: 'https://ui-avatars.com/api/?name=Apirlam+Healthcare&background=0d9488&color=ffffff&bold=true',
    rating: 5,
    quote: 'The patient portal and online doctor appointment system transformed our hospital operations in Abuja. Front-desk phone queue volume dropped by 50% immediately.',
    projectType: 'Apirlam Healthcare',
  },
  {
    id: '3',
    name: 'Managing Partner',
    role: 'Chief Executive Officer',
    company: 'R&U Property Limited',
    avatar: 'https://ui-avatars.com/api/?name=RU+Property&background=8b5cf6&color=ffffff&bold=true',
    rating: 5,
    quote: 'Property inquiry leads increased by 240% after Emmanuel rebuilt the R&U Property portal with instant WhatsApp routing and sub-second page performance.',
    projectType: 'R&U Property Limited',
  },
  {
    id: '4',
    name: 'Operations Director',
    role: 'Head of Media & Streaming',
    company: 'La-Vie Conference Platform',
    avatar: 'https://ui-avatars.com/api/?name=LaVie+Conference&background=3b82f6&color=ffffff&bold=true',
    rating: 5,
    quote: 'Sub-150ms video streaming latency across Flutter mobile apps and Web with studio vMix/OBS ingest. Emmanuel built an incredible WebRTC live broadcasting ecosystem.',
    projectType: 'La-Vie Conference',
  },
  {
    id: '5',
    name: 'Executive Secretary',
    role: 'State Operations Lead',
    company: 'TOAN Kogi State',
    avatar: 'https://ui-avatars.com/api/?name=TOAN+Kogi&background=10b981&color=ffffff&bold=true',
    rating: 5,
    quote: 'Digitizing the entire Tricycle Owners Association of Nigeria (TOAN) Kogi State portal modernized our operator verification, tax compliance resources, and member management.',
    projectType: 'TOAN Kogi State',
  },
  {
    id: '6',
    name: 'Principal Director',
    role: 'Real Estate Investment Director',
    company: 'Buckcrest Havens Ltd',
    avatar: 'https://ui-avatars.com/api/?name=Buckcrest+Havens&background=f59e0b&color=ffffff&bold=true',
    rating: 5,
    quote: 'The luxury minimalist design and yield calculators for Buckcrest Havens positioned our residential developments to high-net-worth buyers and doubled private consultation bookings.',
    projectType: 'Buckcrest Havens Ltd',
  },
  {
    id: '7',
    name: 'Property Portfolio Lead',
    role: 'Senior Estate Manager',
    company: 'Estate Pro SaaS',
    avatar: 'https://ui-avatars.com/api/?name=Estate+Pro&background=6366f1&color=ffffff&bold=true',
    rating: 5,
    quote: 'Estate Pro automated 90%+ of our routine rent invoicing, tenant lease tracking, and maintenance tickets across multiple residential & commercial estates seamlessly.',
    projectType: 'Estate Pro SaaS',
  },
  {
    id: '8',
    name: 'Sales Operations Partner',
    role: 'Managing Partner',
    company: 'NAW PropertyFlow',
    avatar: 'https://ui-avatars.com/api/?name=NAW+PropertyFlow&background=ec4899&color=ffffff&bold=true',
    rating: 5,
    quote: 'NAW PropertyFlow automated property sales pipelines and buyer installment schedules, eliminating lead leakage and accelerating lead conversions by 2.5x.',
    projectType: 'NAW PropertyFlow',
  },
  {
    id: '9',
    name: 'Dr. Principal',
    role: 'Head of Academic Administration',
    company: 'EduCore School SaaS',
    avatar: 'https://ui-avatars.com/api/?name=School+Management&background=4f46e5&color=ffffff&bold=true',
    rating: 5,
    quote: 'The School Management System transformed our academic administration. The CBT exam module and fee collection tracking reduced our report card processing time from weeks to minutes.',
    projectType: 'School Management SaaS',
  },
];

export const TECHNOLOGIES_LOGOS = [
  { name: 'React', icon: 'Atom', category: 'Frontend' },
  { name: 'Flutter', icon: 'Smartphone', category: 'Mobile' },
  { name: 'Laravel', icon: 'Server', category: 'Backend' },
  { name: 'Node.js', icon: 'Cpu', category: 'Backend' },
  { name: 'Docker', icon: 'Box', category: 'DevOps' },
  { name: 'GitHub', icon: 'GitBranch', category: 'DevOps' },
  { name: 'Firebase', icon: 'Flame', category: 'Cloud' },
  { name: 'Google Cloud', icon: 'Cloud', category: 'Cloud' },
  { name: 'AWS', icon: 'CloudRain', category: 'Cloud' },
  { name: 'MySQL', icon: 'Database', category: 'Database' },
  { name: 'Tailwind CSS', icon: 'Palette', category: 'Styling' },
  { name: 'Figma', icon: 'Layout', category: 'Design' },
  { name: 'Meta Ads', icon: 'Share2', category: 'Marketing' },
  { name: 'Google Analytics', icon: 'BarChart3', category: 'Analytics' },
];

export const ARTICLES: Article[] = [
  {
    id: '1',
    title: 'Building 99+ Lighthouse Score Web Applications in Next.js 15',
    excerpt: 'Key strategies for image optimization, server component boundaries, dynamic script loading, and reducing bundle sizes in modern React.',
    content: `Building ultra-fast web applications is not just an engineering flex—it directly impacts conversion rates and Google search rankings. 

In this article, we break down the exact performance framework used to achieve 99+ Lighthouse scores consistently across enterprise Next.js applications:

1. **Server Components First**: Keeping heavy JavaScript off the client bundle by leveraging React Server Components for non-interactive content.
2. **Font & Image Optimization**: Utilizing next/font with zero layout shift and next/image for AVIF/WebP responsive delivery.
3. **Dynamic Imports**: Code-splitting heavy interactive modals, canvas backgrounds, and chart libraries until requested by user interaction.
4. **Edge Caching**: Deploying custom cache-control headers and Redis edge KV stores for sub-50ms TTFB (Time to First Byte).`,
    category: 'Software Engineering',
    date: 'July 24, 2026',
    readTime: '6 min read',
    author: 'Emmanuel Obinezu',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&auto=format&fit=crop&q=80',
  },
  {
    id: '2',
    title: 'The Dual-Engine Advantage: Why Top Engineers Must Master Digital Marketing',
    excerpt: 'Why building a great digital product is only half the battle, and how engineering-driven marketing unlocks exponential business growth.',
    content: `Most startups fail not because their code was bad, but because nobody knew their product existed. 

When software engineers understand marketing funnels, customer acquisition costs (CAC), and ad attribution pixels:
- Features are designed specifically around conversion mechanics.
- A/B tests can be executed natively in hours rather than weeks.
- Tracking instrumentation is architected correctly at the code level, eliminating ad attribution blind spots.

Combining full-stack software development with structured paid media execution turns standard websites into predictable revenue engines.`,
    category: 'Startup Growth',
    date: 'June 18, 2026',
    readTime: '8 min read',
    author: 'Emmanuel Obinezu',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&auto=format&fit=crop&q=80',
  },
  {
    id: '3',
    title: 'Scaling Real-Time WebRTC Video Streaming with LiveKit and WebSockets',
    excerpt: 'Architectural blueprints for handling hundreds of interactive video streams with sub-150ms glass-to-glass latency globally.',
    content: `Real-time interactive video requires precise SFU (Selective Forwarding Unit) configuration and adaptive packet management.

Key takeaways from building OmniStream:
- Why mesh networks fall apart after 4 participants and how SFUs solve bandwidth limits.
- Harnessing WebSockets for instant signaling while utilizing WebRTC for peer video media transport.
- Implementing automatic video resolution downgrades during cellular data drops to maintain crystal-clear audio continuity.`,
    category: 'Software Engineering',
    date: 'May 12, 2026',
    readTime: '10 min read',
    author: 'Emmanuel Obinezu',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80',
  },
  {
    id: '4',
    title: 'Meta Ads in 2026: Algorithmic Creative Testing & Conversion API Setup',
    excerpt: 'How to structure high-ROAS ad accounts, build dynamic video hook variations, and implement server-side CAPI for zero data loss.',
    content: `With iOS privacy shifts and AI-driven ad delivery, creative diversification and server-side tracking are non-negotiable for paid ads success.

In this deep dive:
- Setting up Meta Conversion API (CAPI) using Node.js webhooks to capture 100% of purchase events.
- The 3-second hook framework that cut client CPA by 45%.
- How to scale winning ad sets without triggering Meta algorithm learning resets.`,
    category: 'Marketing',
    date: 'April 29, 2026',
    readTime: '7 min read',
    author: 'Emmanuel Obinezu',
    image: 'https://images.unsplash.com/photo-1533750349088-cd871a92f312?w=600&auto=format&fit=crop&q=80',
  },
  {
    id: '5',
    title: 'SaaS MVP Scoping: From Zero to First 100 Paying Users in 60 Days',
    excerpt: 'A practical framework for stripping non-essential features, building focused core value, and launching products that people pay for.',
    content: `Building too many features before validating market demand is the #1 killer of new SaaS products.

How to launch fast:
1. Identify the **Single Core Pain Point** and build only what solves it.
2. Integrate Stripe billing on Day 1. If users won't enter a credit card, you don't have a product.
3. Leverage pre-built design systems and auth providers to save 200+ engineering hours.
4. Launch directly to a warm waitlist or run targeted micro-ad campaigns to test messaging.`,
    category: 'Product Management',
    date: 'March 15, 2026',
    readTime: '5 min read',
    author: 'Emmanuel Obinezu',
    image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=600&auto=format&fit=crop&q=80',
  },
  {
    id: '6',
    title: 'Integrating Custom AI Workflows & LLM Agents into Web Applications',
    excerpt: 'Practical implementation patterns for embedding OpenAI, Claude, and vector search engines into existing product workflows.',
    content: `AI is no longer just a chatbot widget—it is becoming the core logic layer for intelligent business applications.

We explore:
- Retrieval-Augmented Generation (RAG) architecture using Pinecone / PostgreSQL pgvector.
- Streamlining streaming responses with Server-Sent Events (SSE) for fluid UI rendering.
- Managing API cost budgets and failovers when integrating third-party AI LLMs.`,
    category: 'AI',
    date: 'February 10, 2026',
    readTime: '9 min read',
    author: 'Emmanuel Obinezu',
    image: 'https://images.unsplash.com/photo-1677442136019-21780efad99a?w=600&auto=format&fit=crop&q=80',
  },
];
