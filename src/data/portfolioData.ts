import {
  ExpertiseCategory,
  ExperienceItem,
  ProjectItem,
  SkillCategory,
  AchievementItem,
  ContactInfo,
  CertificationItem,
  AppLinkItem
} from '../types';

export const BLOG_URL = "http://niralshakya.com.np/blog";

export const APP_LINKS: AppLinkItem[] = [
  {
    id: "app-1",
    name: "Nursery Kids",
    url: "/app/nursury",
    description: "An interactive, distraction-free web app designed for nursery children to master early literacy and numeracy.",
    badge: "Early Learning"
  },
  {
    id: "app-2",
    name: "DSA Quest",
    url: "/app/dsa-quest",
    description: "An interactive, game-based learning platform that makes Data Structures and Algorithms easy and fun to understand through visual demonstrations, coding challenges, quizzes, and game.",
    badge: "Learn Programming"
  }
];

export const HERO_DATA = {
  name: "Niral Shakya",
  title: "Senior PHP / Fullstack Developer",
  subtitle: "Building scalable enterprise applications, RESTful APIs and high-performance backend systems in PHP for over 10 years across Japanese enterprise and US freelance clients.",
  statusText: "Available for Senior Developer",
  experienceYears: "10+",
  location: "Butwal, Nepal",
  socialLinks: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/niralshakya", icon: "Linkedin" },
    { label: "GitHub", url: "https://github.com/developerniral", icon: "Github" },
    { label: "Portfolio", url: "http://niralshakya.com.np", icon: "Globe" },
    { label: "Email", url: "mailto:shakya.niral@gmail.com", icon: "Mail", isEmail: true }
  ]
};


export const ABOUT_DATA = {
  summary: "Senior PHP Developer with 10+ years of experience designing and developing enterprise applications, scalable RESTful APIs, and backend systems for Japanese clients at Miracle Interface, alongside delivering custom WordPress and web applications for US clients as freelancer",
  specializations: [
    "Core PHP",
    "Laravel",
    "REST APIs",       
    "MySQL & PostgreSQL",
    "System Architecture",
    "Database Design",
    "Performance Optimization",
  ],
  sdlcNote: "Experienced throughout the Software Development Life Cycle, from requirements gathering to deployment and maintenance.",
  highlights: [
    {
      title: "Enterprise Systems Architecture",
      desc: "Designed scalable, modular backend structures adhering to SOLID principles & Repository patterns."
    },
    {
      title: "Professional Developer",
      desc: "Technical collaboration with project manager, engineering teams in Nepal and Japan"
    },
    {
      title: "Freelance Developer",
      desc: "Direct collaborate with US business clients.",
    },
    {
      title: "Payment Integration",
      desc: "Expertise in complex payment pipelines (Stripe, GMO, Kuroneko)"
    },
  ]
};

export const CORE_EXPERTISE: ExpertiseCategory[] = [
  {
    title: "Backend Development",
    iconName: "Server",
    description: "Robust, high-throughput server architecture and payment gateway integration.",
    skills: ["Core PHP", "Laravel", "REST API", "Authentication", "Payment Integration"]
  },
  {
    title: "Database",
    iconName: "Database",
    description: "High-performance data layer design, index tuning, and query optimization.",
    skills: ["MySQL", "PostgreSQL", "Schema Design", "Query Optimization"]
  },
  {
    title: "Architecture",
    iconName: "Cpu",
    description: "Maintainable enterprise codebases structured for longevity and scalability.",
    skills: ["SOLID", "Design Patterns", "MVC", "Repository Pattern", "Microservices"]
  },
  {
    title: "Cloud & Services",
    iconName: "Cloud",
    description: "Cloud-native backend deployments and real-time event distribution.",
    skills: ["Google Cloud Platform", "Firebase", "FCM", "Cloud Functions"]
  },
  {
    title: "Frontend & Frameworks",
    iconName: "Layout",
    description: "Full-stack web application development and administrative portals.",
    skills: ["Angular", "JavaScript", "React", "Bootstrap"]
  }
];

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    role: "Senior Programmer",
    company: "Miracle Interface Pvt. Ltd.",
    period: "2014 — Present",
    location: "Nepal",
    highlights: [
      "Developed and customized multiple Japanese eCommerce platforms using PHP, Laravel, Yii, EC-CUBE implementing complex business logic including loyalty points, custom coupons, customer/agent/vendor management, commission calculation, periodic subscriptions, product/stock management, and Japanese payment gateway integrations.",
      "Designed and implemented scalable RESTful APIs supporting Angular web applications and companion Flutter mobile applications, including Firebase Cloud Messaging (FCM) for event-driven push notifications.",
      "Developed real-time Angular dashboards using Firebase Cloud Firestore and RxJS Observables to monitor IoT alerts and device status, implementing nested collections, dynamic queries, real-time subscriptions, and interactive data visualization.",
      "Designed modular backend architectures using Laravel and Yii, applying MVC, SOLID principles, service-layer patterns, and reusable components to improve maintainability and scalability",
      "Integrated Stripe, Firebase, FCM, Japanese payment gateways (GMO, Kuroneko) and other third party API.",
      "Optimized MySQL and PostgreSQL databases through query tuning, indexing, and applying transaction",
      "Participated in system design, database schema planning, and application architecture discussions.",
      "Mentored intern developers through code reviews, debugging assistance, resolving technical challenges and supporting feature implementation.",      
    ],
    techStack: ["PHP", "Laravel", "Yii", "MySQL", "PostgreSQL", "REST APIs", "Firebase", "Angular", "React", "Docker"]
  },
  {
    role: "Freelance Developer",
    company: "Independent Freelance",
    period: "2024 - Present",
    location: "Local Project and Remote US Clients",
    highlights: [
      "Designed and developed custom WordPress themes and booking plugins, also integrated various plugins like multilanguage",
      "Provided end-to-end server migrations, database tuning, and ongoing technical maintenance.",
      "Maintained direct client communication, scoping technical requirements, and delivering projects on schedule."
    ],
    techStack: ["PHP", "WordPress", "React", "MySQL", "JavaScript", "HTML5/CSS3", "REST APIs"]
  }
];
export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: "butwal-cricket",
    title: "Butwal Cricket Platform",
    tags: ["Laravel", "MySQL", "Community", "Sports"],
    category: "Community",
    imageUrl: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=1200&q=80",
    description: "Community cricket platform featuring tournaments, teams, players, fixtures, events, and news management.",
    longDescription: "A dedicated regional sports platform empowering cricket leagues, local teams, and fans with live tournament scorecards, player statistics, match schedules, and media publishing.",
    keyFeatures: [
      "Tournament lifecycle & group/knockout match fixture",
      "Player stats calculation engine (batting averages, bowling economy, strike rates)",
      "News, event announcements, and gallery management"
    ],
    architectureDetails: "Clean Laravel application leveraging Eloquent ORM relationships with full page caching and media management for high fan engagement during major tournaments.",
    
  },
  {
    id: "us-wordpress-platform",
    title: "Custom WordPress",
    tags: ["WordPress", "PHP"],
    category: "CMS",
    imageUrl: "/assets/projects/wordpress-main.jpg",
    description: "Developed custom WordPress websites and business applications for US-based clients, extending WordPress beyond standard themes and plugins to implement business-specific functionality.",
    subProjects: [
      {
        id: "us-sub-1",
        name: "Uranz Hair Studio & Spa",
        imageUrl: "/assets/projects/uranz.png",
        description: "Custom WordPress theme as per business vibe and custom plugin to handle booking service.",
        tags: ["WordPress","PHP"]
      },
      
    ],
    longDescription: "",
    keyFeatures: [
      "Custom PHP plugin development for automated client workflows and data processing",
      "Tailored WooCommerce checkout & payment gateway hooks (Stripe, PayPal, Authorize.Net)",
      "Page speed optimization achieving 90+ Google Core Web Vitals performance scores",
      "Custom REST API integrations connecting WordPress with third-party CRM platforms"
    ],
    architectureDetails: "Architected following official WordPress PHP coding standards. Uses object-oriented plugin architecture, custom REST API endpoints (/wp-json/v2/), transient caching for complex queries, and secure AJAX handlers.",
    
  }
];


export const TECHNICAL_SKILLS: SkillCategory[] = [
  {
    category: "Backend & API Engineering",
    iconName: "Server",
    description: "Robust, high-throughput server architecture, RESTful API endpoints, and payment gateway integrations.",
    skills: ["Core PHP (7.x / 8.x)", "Laravel Framework", "Yii Framework", "RESTful APIs", "Payment Gateways (Stripe, GMO, Kuroneko)", "Authentication & Security"],
    detailedSkills: [
      {
        name: "Core PHP (7.x / 8.x)",
        level: "Expert / Master",
        years: "10+ Years",
        isPrimary: true,
        description: "Deep expertise in modern Object-Oriented PHP 8.x, strict type hinting, custom plugin development, and optimized backend processing.",
        projects: ["Enterprise eCommerce Platform", "US Custom WordPress Engine", "Vehicle Reservation System"],
        highlights: [
          "10+ years writing high-volume production PHP logic",
          "Custom WordPress plugin development and AJAX checkout endpoints",
          "Decoupled Service-Repository backend architecture"
        ]
      },
      {
        name: "Laravel Framework",
        level: "Expert",
        years: "8+ Years",
        isPrimary: true,
        description: "Enterprise Laravel development utilizing Eloquent ORM, Service-Repository pattern and RESTful API endpoints.",
        projects: ["Enterprise eCommerce Platform", "IoT Monitoring Platform", "Butwal Cricket Platform"],
        highlights: [
          "Built modular multi-tenant backend engines",
          "Redis queue workers for high-concurrency order processing",
          "Custom middleware & OAuth / JWT authentication"
        ]
      },
      {
        name: "Yii Framework",
        level: "Advanced",
        years: "6+ Years",
        isPrimary: false,
        description: "High-performance Yii 1.x / 2.x enterprise web application development with Active Record optimization and role-based access control.",
        projects: ["Resource Management System", "Enterprise eCommerce Platform"],
        highlights: [
          "Optimized relational query builders for large datasets",
          "Role-Based Access Control (RBAC) implementations"
        ]
      },
      {
        name: "RESTful API Architecture",
        level: "Expert",
        years: "10+ Years",
        isPrimary: true,
        description: "Designing, documenting, and implementing secure JSON REST APIs powering web applications and mobile apps.",
        projects: ["Enterprise eCommerce Platform", "IoT Monitoring Platform", "Vehicle Reservation System"],
        highlights: [
          "Standardized request/response formats & error handling",
          "API rate limiting, CORS configuration, and Swagger/OpenAPI docs",
          "FCM push notification integration"
        ]
      },
      {
        name: "Payment Gateway Integration",
        level: "Expert",
        years: "8+ Years",
        isPrimary: true,
        description: "Integrating Japanese enterprise payment gateways (GMO Payment Gateway, Kuroneko Payment) alongside Stripe API.",
        projects: ["Enterprise eCommerce Platform", "US WooCommerce Storefronts"],
        highlights: [
          "Credit card tokenization & 2-phase settlement workflows",
          "Webhook event processing & automated failed-payment retry logic",
          "PCI-DSS compliant transaction security"
        ]
      }
    ]
  },
  {
    category: "Database & Caching",
    iconName: "Database",
    description: "High-performance data layer design, index tuning, transaction safety",
    skills: ["MySQL", "PostgreSQL", "Firestore", "Database Design", "Query Optimization"],
    detailedSkills: [
      {
        name: "MySQL",
        level: "Expert",
        years: "10+ Years",
        isPrimary: true,
        description: "Relational schema architecture, composite index design, EXPLAIN plan execution analysis, and ACID transaction safety.",
        projects: ["Enterprise eCommerce Platform", "Vehicle Reservation System"],
        highlights: [
          "Optimized slow queries reducing execution latency dramatically",
          "Designed multi-tenant normalized relational schemas",
          "Stored procedures, triggers, and foreign key constraints"
        ]
      },
      {
        name: "PostgreSQL",
        level: "Advanced",
        years: "6+ Years",
        isPrimary: true,
        description: "Advanced relational database features, JSONB columns, complex CTE queries, and time-series data indexing.",
        projects: ["Resource Management System", "IoT Monitoring Platform"],
        highlights: [
          "Optimized analytical reporting queries for workforce metrics",
          "Time-series sensor telemetry data logging"
        ]
      },
      {
        name: "Redis Cache",
        level: "Proficient",
        years: "5+ Years",
        isPrimary: false,
        description: "In-memory key-value caching, session storage, rate limiting counters, and queue buffering.",
        projects: ["Enterprise eCommerce Platform", "IoT Monitoring Platform"],
        highlights: [
          "Sub-millisecond query cache retrieval for frequent catalog requests",
          "Queue driver for background mailers and push notifications"
        ]
      },
      {
        name: "Firestore",
        level: "Proficient",
        years: "4+ Years",
        isPrimary: false,
        description: "NoSQL document store design with real-time listeners for instant synchronization across clients.",
        projects: ["IoT Monitoring Platform", "Butwal Cricket Platform"],
        highlights: [
          "Live telemetry state updates and score feed streaming"
        ]
      }
    ]
  },
  {
    category: "Frameworks & Frontend",
    iconName: "Layers",
    description: "Full-stack web application development, API integration, interactive dashboards, and responsive UIs.",
    skills: ["Laravel", "WordPress", "Angular", "React", "JavaScript (ES6+)", "Node.js", "Bootstrap"],
    detailedSkills: [
      {
        name: "WordPress",
        level: "Expert",
        years: "8+ Years",
        isPrimary: true,
        description: "Bespoke PHP theme & plugin development without bloated page builders, custom post types, hooks/filters, WPML multilanguage support.",
        projects: ["US Client Custom WordPress Engine", "WooCommerce Booking Storefront"],
        highlights: [
          "Custom PHP plugin development for specialized business logic",
          "Speed optimization and security hardening"
        ]
      },
      {
        name: "Angular",
        level: "Advanced",
        years: "5+ Years",
        isPrimary: false,
        description: "Building responsive single-page administrative dashboards with TypeScript, RxJS observables, and components.",
        projects: ["Resource Management System", "IoT Monitoring Platform"],
        highlights: [
          "Enterprise reporting dashboards with charts & data table exports",
          "Role-based routing guards & reactive form validation"
        ]
      },
      {
        name: "React & TypeScript",
        level: "Proficient",
        years: "4+ Years",
        isPrimary: false,
        description: "Modern component-based UI development with React Hooks, Tailwind CSS, TypeScript interfaces, and Vite.",
        projects: ["Personal Portfolio", "Interactive Dashboards"],
        highlights: [
          "Clean component modularity and responsive layout design"
        ]
      },
      {
        name: "Node.js",
        level: "Proficient",
        years: "4+ Years",
        isPrimary: false,
        description: "Server-side JavaScript runtime for lightweight microservices, build tools, and asynchronous task execution.",
        projects: ["API Gateways & Build Tooling"],
        highlights: [
          "npm package automation and express micro-routes"
        ]
      }
    ]
  },
  {
    category: "Architecture & System Design",
    iconName: "Cpu",
    description: "Maintainable enterprise codebases structured for longevity, clean architecture, and decoupled design patterns.",
    skills: ["SOLID Principles", "Repository Pattern", "Service-Repository Architecture", "Design Patterns", "MVC Architecture"],
    detailedSkills: [
      {
        name: "Service-Repository Pattern",
        level: "Expert",
        years: "8+ Years",
        isPrimary: true,
        description: "Decoupling business rules from controllers and persistence layers to ensure high testability and maintainability.",
        projects: ["Enterprise eCommerce Platform", "Vehicle Reservation System"],
        highlights: [
          "Strict separation of concerns across enterprise modules",
          "Interchangeable data sources via repository interfaces"
        ]
      },
      {
        name: "SOLID Principles",
        level: "Expert",
        years: "10+ Years",
        isPrimary: true,
        description: "Applying Single Responsibility, Open/Closed, Liskov Substitution, Interface Segregation, and Dependency Inversion across backend codebases.",
        projects: ["All Enterprise Projects"],
        highlights: [
          "Modular architecture engineered for long-term scalability"
        ]
      }
    ]
  },
  {
    category: "Cloud & Real-Time Services",
    iconName: "Cloud",
    description: "Cloud infrastructure, Firebase real-time persistence, and push notification distribution.",
    skills: ["Google Cloud Platform (GCP)", "Firebase", "FCM Push Notifications", "Cloud Functions"],
    detailedSkills: [
      {
        name: "Firebase & FCM",
        level: "Advanced",
        years: "5+ Years",
        isPrimary: true,
        description: "Firebase Authentication, Firestore Realtime listeners, Cloud Messaging (FCM) for mobile/web push notifications.",
        projects: ["IoT Monitoring Platform", "Butwal Cricket Platform"],
        highlights: [
          "Real-time sensor telemetry streaming and live match updates",
          "FCM payload formatting for iOS & Android app alerts"
        ]
      },
      {
        name: "Google Cloud Platform",
        level: "Proficient",
        years: "4+ Years",
        isPrimary: false,
        description: "Deploying and managing cloud resources, Cloud Run, Cloud Storage buckets, and IAM permissions.",
        projects: ["Cloud Hosted Applications"],
        highlights: [
          "Containerized web application deployment and monitoring"
        ]
      }
    ]
  },
  {
    category: "DevOps & Developer Tools",
    iconName: "Wrench",
    description: "Version control, dependency managers, containerization, API documentation, and testing tools.",
    skills: ["Git", "Composer", "npm", "Docker", "Postman", "Swagger / OpenAPI", "Linux / Bash"],
    detailedSkills: [
      {
        name: "Git & Version Control",
        level: "Expert",
        years: "10+ Years",
        isPrimary: true,
        description: "Git branching workflows (GitFlow, feature branches), pull request reviews, and release tagging.",
        projects: ["All Enterprise & Freelance Projects"],
        highlights: [
          "Collaboration with remote engineering teams in Japan & Nepal"
        ]
      },
      {
        name: "Docker & Containerization",
        level: "Proficient",
        years: "4+ Years",
        isPrimary: false,
        description: "Dockerizing PHP, Nginx, MySQL, and Redis microservices for uniform development and production deployments.",
        projects: ["Enterprise Application Environments"],
        highlights: [
          "Dockerfile and docker-compose configurations"
        ]
      },
      {
        name: "Postman & OpenAPI / Swagger",
        level: "Expert",
        years: "8+ Years",
        isPrimary: true,
        description: "Interactive API testing, automated collection runners, environment variables, and Swagger specification writing.",
        projects: ["RESTful API Projects"],
        highlights: [
          "Clear API contracts for mobile & frontend developer handoffs"
        ]
      }
    ]
  }
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    label: "10+ Years",
    subtext: "Professional Software Engineering Experience",
    iconName: "Award",
    //highlight: true
  },
  {
    label: "20+ Global Projects",
    subtext: "Enterprise Systems, CRM, WordPress & eCommerce Delivered",
    iconName: "Briefcase"
  },
  // {
  //   label: "REST API & Plugin Specialist",
  //   subtext: "High-Performance Endpoint Architecture & Integrations",
  //   iconName: "Zap"
  // },
  {
    label: "Backend Architecture",
    subtext: "SOLID Principles, Repository Pattern & Design Patterns",
    iconName: "Cpu"
  },
  {
    label: "Performance Optimization",
    subtext: "SQL Query Tuning, Caching",
    iconName: "TrendingUp"
  },
  {
    label: "Professional Developer (Full time)",
    subtext: "Application development for Japanese Enterprises",
    iconName: "Globe"
  },
  {
    label: "Freelance Developer (in Free time)",
    subtext: "Develop local projects and client projects",
    iconName: "Globe"
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
    {
    id: "cs50x",
    title: "CS50x: Introduction to Computer Science I",
    issuer: "Harvard University",
    issueDate: "Graduated with Honors",
    badgeText: "EDX",
    description: "An immersive online course that introduces fundamental concepts and problem-solving techniques in computer science.",
    imageUrl: "/assets/certificates/cs50.png",
    credentialUrl: "https://verify.edx.org/cert/dc446c31fdc04263806f9a9782d982ef",
    skills: [ "C programming","DSA","Database","Cryptography","web development","MySQL", ]
  },
  {
    id: "web1",
    title: "Web Basic HTML, CSS, Javascript",
    issuer: "The Hong Kong University of Science and Technology",
    issueDate: "Senior Certified",
    badgeText: "coursera",
    description: " It covers the fundamentals of web development, web design principles and aims to equip learners with the foundational knowledge and skills necessary to build basic websites and understand the core concepts of web development",
    imageUrl: "/assets/certificates/web-basic.png",
    credentialUrl: "https://www.coursera.org/account/accomplishments/verify/GEP2JT4LEXVU",
    skills: ["HTML","CSS","Javascript"]
  },
  {
    id: "web2",
    title: "Frontend Web UI Frameworks and Tools",
    issuer: "The Hong Kong University of Science and Technology",
    issueDate: "Senior Certified",
    badgeText: "coursera",
    description: "A course on frontend web UI frameworks and tools, covering topics like Bootstrap, Angular Material, and Sass for building modern, responsive interfaces.",
    imageUrl: "/assets/certificates/web-ui.png",
    credentialUrl: "https://www.coursera.org/account/accomplishments/verify/ANCH5626Q542",
    skills: ["bootstrap","Material design","Responsiveness"]
  },
  {
    id: "java1",
    title: "Java Programming: Solving Problems with Software",
    issuer: "Duke University",
    issueDate: "Specialist Accredited",
    badgeText: "coursera",
    description: "A course focusing on problem-solving techniques and practical application of Java programming for software development.",
    imageUrl: "/assets/certificates/duke-java.png",
    credentialUrl: "https://www.coursera.org/account/accomplishments/verify/MD7H7MRY8JNY",
    skills: ["Java"]
  },
  {
    id: "english",
    title: "Basic English",
    issuer: "fondi Inc.",
    issueDate: "Specialist Accredited",
    badgeText: "fondi Inc",
    description: "Earned the Basic English Certificate from fondi Inc. upon completing the foundational immersion and community onboarding program. This certificate validates my ability to navigate real-time English conversations in a global virtual environment, communicate effectively with international users from over 100 countries, and collaborate within a multicultural community.",
    imageUrl: "/assets/certificates/english-fondi.png",
    credentialUrl: "https://credsverse.com/credentials/7d3c4eae-9703-44db-879f-6d7ac49c845c",
    skills: ["English","communication"]
  },
];


export const CONTACT_DATA: ContactInfo = {
  email: "shakya.niral@gmail.com",
  phone: "+977 980-0000000",
  linkedIn: "https://linkedin.com/in/niral-shakya",
  portfolio: "https://niralshakya.com.np",
  location: "Butwal, Nepal"
};

export const CODE_SAMPLE_DEFAULT = {
  title: "Laravel Service Repository Pattern & Clean Architecture",
  description: "A clean, maintainable backend implementation decoupling business logic from request handling with strict type safety and transaction safety.",
  code: `<?php

namespace App\\Repositories\\Eloquent;

use App\\Models\\Order;
use App\\Repositories\\Contracts\\OrderRepositoryInterface;
use Illuminate\\Support\\Collection;
use Illuminate\\Support\\Facades\\DB;

class OrderRepository implements OrderRepositoryInterface
{
    /**
     * Create an enterprise order with transactional integrity.
     */
    public function createWithItems(array $orderData, array $items): Order
    {
        return DB::transaction(function () use ($orderData, $items) {
            $order = Order::create([
                'user_id'         => $orderData['user_id'],
                'order_number'    => 'ORD-' . strtoupper(uniqid()),
                'total_amount'    => $orderData['total_amount'],
                'currency'        => $orderData['currency'] ?? 'JPY',
                'status'          => 'pending',
                'payment_gateway' => $orderData['gateway']
            ]);

            foreach ($items as $item) {
                $order->items()->create([
                    'product_id' => $item['product_id'],
                    'quantity'   => $item['quantity'],
                    'unit_price' => $item['unit_price']
                ]);
            }

            return $order->load('items');
        });
    }

    /**
     * Retrieve aggregated monthly metrics for enterprise analytics dashboard.
     */
    public function getMonthlyMetrics(int $year): Collection
    {
        return DB::table('orders')
            ->selectRaw('MONTH(created_at) as month, COUNT(*) as total_orders, SUM(total_amount) as total_revenue')
            ->whereYear('created_at', $year)
            ->where('status', 'settled')
            ->groupBy('month')
            ->orderBy('month')
            ->get();
    }
}`
};
