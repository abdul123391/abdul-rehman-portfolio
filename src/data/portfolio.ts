export type ProjectFilterCategory =
  | 'All'
  | 'Power Systems'
  | 'Embedded Systems'
  | 'AI & Machine Learning'
  | 'Electronics'
  | 'E-Commerce'

export interface PortfolioProject {
  id: string
  index: string
  title: string
  categoryLabel: string
  filterCategories: Exclude<ProjectFilterCategory, 'All'>[]
  shortDescription: string
  fullDescription: string
  tools: string[]
  areas?: string[]
  components?: string[]
  models?: string[]
  status?: string
  url?: string
}

export interface SkillGroup {
  id: string
  index: string
  title: string
  exposureNote: string
  items: {
    name: string
    level: 'Hands-On' | 'Academic' | 'Familiar'
  }[]
}

export interface ExperienceItem {
  id: string
  organization: string
  role: string
  location: string | null
  period: string | null
  description: string
  /** Optional URL or path (e.g. '/docs/utech-certificate.pdf') to display a live certificate button. */
  certificateUrl: string | null
  certificateLabel: string
}

export interface DigitalInitiative {
  id: string
  name: string
  category: string
  status?: string
  description: string
  areas: string[]
  url: string | null
}

export interface ContactLinkItem {
  id: string
  label: string
  value: string | null
  href: string | null
  external?: boolean
  configHint: string
}

/**
 * ============================================================================
 *  CENTRAL PORTFOLIO DATA — ABDUL REHMAN
 *  Edit any field below (especially optional null values such as email,
 *  university name, LinkedIn, GitHub, GPA, certificates, and resume path).
 * ============================================================================
 */
export const PORTFOLIO_DATA = {
  personal: {
    fullName: 'Abdul Rehman',
    shortMark: 'ABDUL REHMAN',
    roleTitle: 'Electrical Engineering Student | E-Commerce Website Developer | Technology & AI Enthusiast',
    location: 'Pakistan',
    careerObjective: 'Industrial Engineer',
    summary: [
      'I am an Electrical Engineering student with practical experience in electrical systems, simulation, embedded systems, AI-based projects and e-commerce website development.',
      'My interests include industrial engineering, power systems, automation, intelligent hardware, artificial intelligence and digital business solutions.',
      'I enjoy turning engineering concepts into practical solutions, developing functional prototypes and building digital platforms that solve real-world problems.',
      'I have hands-on experience with engineering software, microcontrollers, circuit design, Shopify store development and e-commerce operations.',
    ],
  },

  hero: {
    eyebrow: 'ELECTRICAL ENGINEERING • TECHNOLOGY • INNOVATION',
    name: 'ABDUL REHMAN',
    subtitle: 'Electrical Engineering Student & Technology Developer',
    supportingText: 'Building intelligent systems, engineering solutions and digital experiences.',
  },

  about: {
    heading: 'About Me',
    lead: 'An Electrical Engineering student focused on industrial engineering, intelligent systems, and practical digital products.',
    paragraphs: [
      'I am Abdul Rehman, an Electrical Engineering student with a strong interest in industrial engineering, intelligent systems and technology-driven innovation.',
      'My academic and practical work covers electrical power systems, circuit design, embedded systems, artificial intelligence and instrumentation.',
      'Alongside engineering, I have developed practical experience in e-commerce website development, Shopify store management and digital business solutions.',
      'I am currently focused on developing real-world engineering skills, building intelligent prototypes and exploring opportunities in industrial engineering and technology.',
    ],
    highlights: [
      { label: 'Discipline', value: 'Electrical & Computer Eng.' },
      { label: 'Standing', value: '7th Semester · Batch 233' },
      { label: 'Direction', value: 'Industrial Engineering' },
      { label: 'Location', value: 'Pakistan' },
    ],
  },

  education: {
    degree: 'BS Electrical Engineering',
    department: 'Department of Electrical and Computer Engineering',
    currentStatus: '7th Semester',
    batch: '233',
    // Editable optional fields — leave `null` until you want them displayed
    institution: 'Capital University of Science and Technology (CUST)' as string | null,
    expectedGraduation: null as string | null,
    gpa: null as string | null,
    awards: [] as string[],
    areasOfStudy: [
      'Electrical Power Systems',
      'Artificial Intelligence',
      'Instrumentation and Measurements',
      'Digital Electronics',
      'ASIC Design',
      'Embedded Systems',
      'Electrical Circuit Design',
      'Control and Automation',
    ],
  },

  featuredProject: {
    id: 'vitaguard-ai',
    name: 'VitaGuard AI',
    category: 'Final Year Project | AI | Embedded Systems | Healthcare Technology',
    title: 'AI-Assisted Wearable Healthcare Band for Elderly People',
    status: 'In Development',
    description:
      'VitaGuard AI is a wearable healthcare band designed to support elderly people through health monitoring and fall detection. The project addresses the challenge of elderly individuals experiencing falls or sudden health changes while alone, aiming to provide a compact, affordable wearable prototype capable of monitoring relevant health indicators and detecting potential falls.',
    disclaimer:
      'Prototype in active academic development. No clinical validation or medical certification is claimed.',
    hardware: [
      { name: 'ESP32', role: 'Microcontroller & wireless core' },
      { name: 'MAX30102', role: 'Optical HR & SpO2 sensor' },
      { name: 'BMI270', role: '6-axis IMU motion sensor' },
    ],
    focusAreas: [
      'Embedded systems integration',
      'Sensor interfacing',
      'System design',
      'Prototype development',
      'AI-assisted monitoring concept',
    ],
    completedOrActive: [
      'Problem definition and wearable architecture concept',
      'Hardware component selection (ESP32, MAX30102, BMI270)',
      'Embedded interfacing and sensor integration planning',
      'System-level design for compact wearable form factor',
    ],
    plannedFeatures: [
      'Heart rate monitoring pipeline',
      'SpO2 monitoring pipeline',
      'Motion sensing and fall detection logic',
      'Real-time on-device sensor data processing',
      'Emergency alert concept workflow',
      'AI-assisted monitoring model integration',
    ],
    /** Optional path to an uploaded prototype photo in /public/projects/ */
    imageUrl: null as string | null,
  },

  projectFilters: [
    'All',
    'Power Systems',
    'Embedded Systems',
    'AI & Machine Learning',
    'Electronics',
    'E-Commerce',
  ] as ProjectFilterCategory[],

  projects: [
    {
      id: 'ieee-33-bus',
      index: '01',
      title: 'IEEE 33-Bus Power Distribution System',
      categoryLabel: 'Power Systems | ETAP | Renewable Energy',
      filterCategories: ['Power Systems'],
      shortDescription:
        'An expanded distribution network modelling project based on the IEEE 33-bus system, exploring feeder modelling, transformer integration and solar PV integration.',
      fullDescription:
        'An expanded distribution network modelling project based on the IEEE 33-bus system built in ETAP. The study examines power distribution topology, feeder configuration, transformer integration, solar PV integration and load flow analysis across the network.',
      tools: ['ETAP'],
      areas: [
        'Distribution network modelling',
        'Feeder design',
        'Transformer integration',
        'Solar PV integration',
        'Load flow analysis',
      ],
    },
    {
      id: 'ieee-14-bus',
      index: '02',
      title: 'IEEE 14-Bus Power System',
      categoryLabel: 'Power Systems | Simulation',
      filterCategories: ['Power Systems'],
      shortDescription:
        'Power system modelling and analysis of the standard IEEE 14-bus transmission network using industry-relevant simulation software.',
      fullDescription:
        'A transmission network modelling and load flow simulation study of the IEEE 14-bus benchmark system conducted across PowerWorld, MATLAB and ETAP.',
      tools: ['PowerWorld', 'MATLAB', 'ETAP'],
      areas: [
        'Bus modelling',
        'Transmission network',
        'Load flow analysis',
        'Power system simulation',
      ],
    },
    {
      id: 'stm32-rc-car',
      index: '03',
      title: 'STM32 RC Car',
      categoryLabel: 'Embedded Systems | Microcontrollers',
      filterCategories: ['Embedded Systems'],
      shortDescription:
        'A microcontroller-based RC car project involving embedded programming, motor control and hardware integration.',
      fullDescription:
        'Hands-on embedded hardware project built around an STM32 microcontroller, combining firmware written in Embedded C with motor driver control and chassis hardware integration.',
      tools: ['STM32', 'Embedded C', 'Motor Control'],
      areas: ['Microcontroller programming', 'Motor control', 'Hardware integration'],
    },
    {
      id: 'ecg-signal-processing',
      index: '04',
      title: 'ECG Signal Processing',
      categoryLabel: 'Biomedical Engineering | MATLAB',
      filterCategories: ['AI & Machine Learning', 'Embedded Systems'],
      shortDescription:
        'An ECG signal processing project involving biomedical waveform visualization and analysis using MATLAB.',
      fullDescription:
        'Academic biomedical signal processing work focused on loading, visualizing and analysing electrocardiogram (ECG) waveforms using MATLAB tooling.',
      tools: ['MATLAB'],
      areas: ['Signal visualization', 'Waveform analysis', 'Biomedical engineering fundamentals'],
    },
    {
      id: 'class-ab-amplifier',
      index: '05',
      title: 'Class-AB Audio Amplifier',
      categoryLabel: 'Analog Electronics | Circuit Design',
      filterCategories: ['Electronics'],
      shortDescription:
        'An analog audio amplifier circuit built with a dual ±12V supply and complementary transistor output stage.',
      fullDescription:
        'Analog circuit design project implementing a Class-AB audio amplifier combining an NE5532 operational amplifier input stage with complementary TIP41 and TIP42C output transistors powered from a dual ±12V supply.',
      tools: ['Analog Circuit Design'],
      components: ['NE5532', 'TIP41', 'TIP42C', '±12V dual supply'],
      areas: ['Amplifier staging', 'Complementary output design', 'Dual-supply biasing'],
    },
    {
      id: 'smps-power-supply',
      index: '06',
      title: 'SMPS Power Supply',
      categoryLabel: 'Power Electronics',
      filterCategories: ['Electronics', 'Power Systems'],
      shortDescription:
        'A switched-mode power supply project exploring power conversion and circuit design using VIPer22ADIP.',
      fullDescription:
        'Power electronics project focused on switched-mode power conversion fundamentals and practical power supply circuit design built around the VIPer22ADIP integrated controller.',
      tools: ['Power Electronics'],
      components: ['VIPer22ADIP'],
      areas: ['Power conversion', 'SMPS circuit design', 'Offline regulation fundamentals'],
    },
    {
      id: 'traffic-light-controller',
      index: '07',
      title: 'Traffic Light Controller',
      categoryLabel: 'Digital Electronics',
      filterCategories: ['Electronics'],
      shortDescription:
        'A sequential digital traffic light control circuit constructed with a 555 timer and CD4017 decade counter.',
      fullDescription:
        'Classic sequential digital logic circuit implementing timed traffic light states using an astable 555 timer oscillator driving a CD4017 decade counter IC.',
      tools: ['Digital Logic Design'],
      components: ['555 Timer', 'CD4017 Decade Counter'],
      areas: ['Clock generation', 'Sequential state stepping', 'Digital control circuits'],
    },
    {
      id: 'ai-classification-ml',
      index: '08',
      title: 'AI Classification & Machine Learning',
      categoryLabel: 'Artificial Intelligence | Python',
      filterCategories: ['AI & Machine Learning'],
      shortDescription:
        'Academic machine learning implementation and structured comparison of classification algorithms and ensemble techniques.',
      fullDescription:
        'Python-based academic coursework comparing foundational supervised classification models alongside bagging, boosting and stacking ensemble learning approaches inside Google Colab and Jupyter Notebook.',
      tools: ['Python', 'Google Colab', 'Jupyter Notebook'],
      models: [
        'Softmax',
        'Gaussian Naive Bayes',
        'KNN',
        'Decision Tree / CART',
        'SVM',
        'Majority Voting',
        'AdaBoost',
        'Gradient Boosting',
        'XGBoost',
        'Stacking',
      ],
      areas: ['Supervised classification', 'Model comparison', 'Ensemble learning'],
    },
    {
      id: 'asic-digital-design',
      index: '09',
      title: 'ASIC & Digital System Design',
      categoryLabel: 'Digital Design | Verilog',
      filterCategories: ['Electronics', 'Embedded Systems'],
      shortDescription:
        'Digital system design coursework covering Verilog HDL, CMOS logic, combinational/sequential blocks and finite state machines.',
      fullDescription:
        'Foundational digital IC and hardware description coursework spanning combinational simplification, CMOS transistor logic, sequential design, finite state machines and arithmetic circuits in Verilog.',
      tools: ['Verilog'],
      areas: [
        'CMOS logic',
        'Combinational circuits',
        'Sequential circuits',
        'Karnaugh maps',
        'Finite state machines',
        'Ripple carry adders',
      ],
    },
    {
      id: 'alqalb-storefront',
      index: '10',
      title: 'AlQalb — Shopify Storefront',
      categoryLabel: 'E-Commerce | Shopify | Brand Identity',
      filterCategories: ['E-Commerce'],
      shortDescription:
        'Full Shopify storefront development, theme customization, product operations and brand identity for Pakistani Islamic streetwear brand AlQalb.',
      fullDescription:
        'End-to-end e-commerce platform and brand development for AlQalb, focused on premium oversized Islamic streetwear with minimalist, cinematic product presentation and mobile-first storefront performance.',
      tools: ['Shopify', 'Theme Customization', 'Operations'],
      areas: [
        'Shopify store development',
        'Product listings & variants',
        'Collection management',
        'Mobile & speed optimization',
        'Marketing creative direction',
      ],
      status: 'Live',
      url: 'https://alqalbpk.com',
    },
  ] as PortfolioProject[],

  skillGroups: [
    {
      id: 'power-software',
      index: '01',
      title: 'Power Systems & Engineering Software',
      exposureNote: 'Simulation & modelling',
      items: [
        { name: 'ETAP', level: 'Hands-On' },
        { name: 'PowerWorld', level: 'Academic' },
        { name: 'MATLAB', level: 'Hands-On' },
        { name: 'Simulink', level: 'Academic' },
      ],
    },
    {
      id: 'programming-ai',
      index: '02',
      title: 'Programming & AI',
      exposureNote: 'Python & coursework ML',
      items: [
        { name: 'Python', level: 'Hands-On' },
        { name: 'Machine Learning', level: 'Academic' },
        { name: 'Artificial Intelligence', level: 'Academic' },
        { name: 'Google Colab', level: 'Hands-On' },
        { name: 'Jupyter Notebook', level: 'Hands-On' },
        { name: 'Data Analysis', level: 'Academic' },
      ],
    },
    {
      id: 'embedded-electronics',
      index: '03',
      title: 'Embedded Systems & Electronics',
      exposureNote: 'Hardware & prototyping',
      items: [
        { name: 'ESP32', level: 'Hands-On' },
        { name: 'STM32', level: 'Hands-On' },
        { name: 'Arduino', level: 'Hands-On' },
        { name: 'Embedded C', level: 'Hands-On' },
        { name: 'Sensor Integration', level: 'Hands-On' },
        { name: 'Circuit Design', level: 'Hands-On' },
        { name: 'Analog Electronics', level: 'Academic' },
        { name: 'Digital Electronics', level: 'Academic' },
      ],
    },
    {
      id: 'digital-design',
      index: '04',
      title: 'Digital Design',
      exposureNote: 'RTL & logic fundamentals',
      items: [
        { name: 'Verilog', level: 'Academic' },
        { name: 'ASIC Fundamentals', level: 'Academic' },
        { name: 'CMOS Logic', level: 'Academic' },
        { name: 'FSM Design', level: 'Academic' },
      ],
    },
    {
      id: 'engineering-areas',
      index: '05',
      title: 'Engineering Areas',
      exposureNote: 'Core academic focus',
      items: [
        { name: 'Instrumentation and Measurements', level: 'Academic' },
        { name: 'Power Systems', level: 'Academic' },
        { name: 'Renewable Energy Integration', level: 'Academic' },
        { name: 'Industrial Automation Fundamentals', level: 'Academic' },
      ],
    },
    {
      id: 'ecommerce-digital',
      index: '06',
      title: 'E-Commerce & Digital Development',
      exposureNote: 'Live store operations',
      items: [
        { name: 'Shopify', level: 'Hands-On' },
        { name: 'E-Commerce Website Development', level: 'Hands-On' },
        { name: 'Store Management', level: 'Hands-On' },
        { name: 'Product Listings', level: 'Hands-On' },
        { name: 'Theme Customization', level: 'Hands-On' },
        { name: 'Collection Management', level: 'Hands-On' },
        { name: 'E-Commerce Operations', level: 'Hands-On' },
        { name: 'Website Performance Optimization', level: 'Hands-On' },
        { name: 'AI-Assisted Website Development', level: 'Hands-On' },
      ],
    },
  ] as SkillGroup[],

  experience: [
    {
      id: 'utech-innovative',
      organization: 'Utech Innovative',
      role: 'Engineering Intern',
      location: null,
      period: null,
      description:
        'Completed an engineering internship involving practical industry exposure and professional learning.',
      certificateUrl: null,
      certificateLabel: 'Certificate path editable in src/data/portfolio.ts',
    },
    {
      id: 'al-khidmat-foundation',
      organization: 'Al Khidmat Foundation',
      role: 'Summer Intern',
      location: 'Islamabad, Pakistan',
      period: 'July–August 2026',
      description:
        'Completed a hybrid internship involving onsite and remote participation, organizational orientation and documentation activities.',
      certificateUrl: null,
      certificateLabel: 'Certificate path editable in src/data/portfolio.ts',
    },
  ] as ExperienceItem[],

  ecommerce: {
    role: 'E-Commerce Website Developer & Store Operations Support',
    brandName: 'AlQalb',
    website: 'https://alqalbpk.com',
    description:
      'AlQalb is my own Pakistani Islamic streetwear brand, developed with a focus on premium oversized clothing and modern brand identity.',
    brandStyle: 'Premium Islamic streetwear, modern minimalism and cinematic product presentation.',
    workItems: [
      'Shopify store development',
      'Theme customization',
      'Product page creation',
      'Product listings and variants',
      'Collection management',
      'Store design',
      'Mobile optimization',
      'Website performance improvements',
      'Brand identity',
      'E-commerce operations',
      'Marketing creative development',
    ],
  },

  initiatives: [
    {
      id: 'smart-serve-labs',
      name: 'Smart Serve Labs',
      category: 'Website Development | Digital Solutions',
      description:
        'A digital solutions initiative focused on restaurant websites, online menus, QR-based menus and business web presence.',
      areas: [
        'Restaurant websites',
        'QR menus',
        'Business websites',
        'Digital presence',
        'Website design',
      ],
      url: 'https://smart-serve-labs.lovable.app',
    },
    {
      id: 'schoolpilot-ai',
      name: 'SchoolPilot AI',
      category: 'AI | Educational Technology',
      status: 'Concept Development',
      description:
        'An AI-assisted school management software concept designed to simplify administrative tasks such as attendance and fee management.',
      areas: [
        'Attendance management',
        'Fee management',
        'School administration',
        'AI-assisted workflows',
      ],
      url: null,
    },
    {
      id: 'ai-advertising',
      name: 'AI-Powered Advertising',
      category: 'AI Content | Digital Marketing',
      description:
        'Exploring AI-assisted commercial video creation, product advertising and cinematic promotional content for businesses.',
      areas: [
        'Commercial video concepts',
        'Product advertising',
        'Cinematic promotional content',
      ],
      url: null,
    },
  ] as DigitalInitiative[],

  careerDirection: {
    heading: 'Career Direction',
    mainTitle: 'Industrial Engineering',
    mainAccent: '& Technology',
    description:
      'My goal is to build a career in industrial engineering and technology-driven systems, combining electrical engineering knowledge with automation, simulation, intelligent systems and practical problem-solving.',
    interests: [
      'Industrial Engineering',
      'Electrical Engineering',
      'Power Systems',
      'Industrial Automation',
      'Embedded Systems',
      'AI and Intelligent Systems',
      'Engineering Design',
      'Technology Development',
    ],
  },

  contact: {
    heading: "Let's Build Something",
    headingAccent: 'Together',
    supportingText:
      "I'm open to engineering internships, industrial opportunities, technical collaborations, e-commerce projects and technology-based solutions.",
    // Add your real URLs/paths here — buttons only render when non-null.
    email: 'a.rehman14ao@gmail.com' as string | null,
    linkedinUrl: 'https://www.linkedin.com/in/abdul-rehman-620b06253' as string | null,
    githubUrl: 'https://github.com/abdul123391' as string | null,
    portfolioUrl: 'https://abdul-rehman-eng-portfolio.ai.studio/' as string | null,
    resumePdfPath: null as string | null,  // e.g. '/resume/Abdul-Rehman-CV.pdf'
  },
}

export function getActiveContactLinks(): ContactLinkItem[] {
  const { contact } = PORTFOLIO_DATA
  return [
    {
      id: 'email',
      label: 'Email',
      value: contact.email,
      href: contact.email ? `mailto:${contact.email}` : null,
      external: false,
      configHint: 'contact.email',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      value: contact.linkedinUrl ? 'linkedin.com/in/abdul-rehman-620b06253' : null,
      href: contact.linkedinUrl,
      external: true,
      configHint: 'contact.linkedinUrl',
    },
    {
      id: 'github',
      label: 'GitHub',
      value: contact.githubUrl ? 'github.com/abdul123391' : null,
      href: contact.githubUrl,
      external: true,
      configHint: 'contact.githubUrl',
    },
    {
      id: 'portfolio',
      label: 'Previous Portfolio',
      value: contact.portfolioUrl ? 'abdul-rehman-eng-portfolio.ai.studio' : null,
      href: contact.portfolioUrl,
      external: true,
      configHint: 'contact.portfolioUrl',
    },
    {
      id: 'cv',
      label: 'Download CV',
      value: contact.resumePdfPath ? 'PDF Resume' : null,
      href: contact.resumePdfPath,
      external: true,
      configHint: 'contact.resumePdfPath',
    },
  ]
}
