export type Project = {
  title: string;
  role: string;
  category: string;
  year: string;
  semester?: string;
  description: string;
  overview?: string;
  stack: string[];
  features: string[];
  highlights?: string[];
  architecture?: string[];
  videoSrc?: string;
  poster?: string;
  figma?: string;
  demo?: string;
  repo?: string;
};

export const projects: Project[] = [
  {
    title: "Smartfarm Broiler IoT & Web Dashboard (PMLD)",
    role: "Software Developer & UI/UX Designer",
    category: "IoT / Dashboard",
    year: "2026",
    semester: "Semester 5",
    description:
      "Built a Next.js real-time monitoring dashboard with REST API IoT data ingestion, multi-coop switcher for temperature and ammonia telemetry, and field hardware-software integration.",
    overview:
      "Smartfarm Broiler is a real-time monitoring dashboard for multi-coop broiler farms. It consolidates temperature and ammonia readings from IoT sensors through custom REST API ingestion endpoints into a responsive interface validated directly with field hardware.",
    stack: ["Next.js", "REST API", "IoT", "UI/UX", "Tailwind CSS"],
    features: [
      "Real-time Next.js monitoring dashboard",
      "REST API endpoints & IoT data ingestion architecture",
      "Multi-coop switcher for temperature & ammonia metrics",
      "Live field hardware-software integration testing",
    ],
    highlights: [
      "Low-latency polling pipeline keeps multi-coop readings synchronized with field sensors.",
      "Threshold-aware status indicators alert farmers to unsafe temperature or ammonia levels.",
      "UI/UX designed specifically for quick legibility by poultry farm operators.",
      "End-to-end integration tested directly on live broiler farm hardware.",
    ],
    architecture: [
      "Next.js App Router frontend with typed sensor telemetry contracts.",
      "REST API ingestion layer normalizing IoT payloads per coop.",
      "Global coop switcher driving synchronized temperature and ammonia views.",
      "Figma design system translated directly into production components.",
    ],
    videoSrc: "/videos/smartfarm-broiler.mp4",
    poster: "/assets/smartfarm_broiler.png",
    demo: "https://smartbroiler.duckdns.org",
    figma:
      "https://www.figma.com/design/OkBDomOaNYC26j3JVTUFjG/smartfarm-broiler?node-id=0-1&p=f&t=2tVi4CzGsRnrDcB5-0",
  },
  {
    title: "SHADOW CLASH: ARENA OF FATE (Unreal Engine 5)",
    role: "Game Artist (Arena Environment)",
    category: "Game Art / UE5",
    year: "2026",
    semester: "Semester 5",
    description:
      "Composed the 3D arena environment in Unreal Engine 5 for an offline 1v1 local PvP melee fighting game using Fab assets with balanced spatial flow and readability.",
    overview:
      "SHADOW CLASH: ARENA OF FATE is a local offline 1v1 melee fighting game playable via keyboard or gamepad. Responsible for assembling and composing the combat arena level in Unreal Engine 5 using curated Fab assets to preserve clear sightlines and combat flow.",
    stack: ["Unreal Engine 5", "Fab", "Level Composition", "3D Environment"],
    features: [
      "1v1 local PvP melee arena environment",
      "Curated Fab modular asset integration",
      "Combat sightline & spatial framing composition",
      "Smooth visual flow during fast camera movement",
    ],
    highlights: [
      "Curated and arranged arena props from Fab into a cohesive Unreal Engine 5 level map.",
      "Balanced lighting contrast and foreground framing so fighter silhouettes remain readable.",
      "Optimized environment layout for uninterrupted offline local multiplayer gameplay.",
    ],
    architecture: [
      "Modular Unreal Engine 5 level composition workflow.",
      "Fab 3D asset sourcing, placement, and scale calibration.",
      "Camera-aware arena bounds supporting local keyboard & gamepad combat.",
    ],
  },
  {
    title: "Borneo Alat Berat Mobile App",
    role: "Front-End Mobile Developer",
    category: "Mobile / Flutter",
    year: "2025",
    semester: "Semester 4",
    description:
      "Built a cross-platform heavy equipment management application in Flutter with responsive layouts and predictable state management for industrial workflows.",
    overview:
      "A cross-platform mobile application for heavy equipment rental and fleet operations. Focused on responsive Flutter UI, clean state management, and reliable navigation across diverse mobile screen sizes.",
    stack: ["Flutter", "Dart", "State Management", "Responsive UI"],
    features: [
      "Cross-platform Flutter mobile interface",
      "Structured state management across views",
      "Responsive layout adaptation across devices",
    ],
    highlights: [
      "Reusable Flutter widget library shared across heavy equipment catalog and rental flows.",
      "Consistent state synchronization across detail sheets and filtering views.",
      "Contributed within an industrial-scale software development cycle.",
    ],
    architecture: [
      "Flutter widget tree separating presentation from business state.",
      "Modular screen flows tailored for Android & iOS viewports.",
      "Scalable component hierarchy for fleet and booking data.",
    ],
    videoSrc: "/videos/borneo-alat-berat-profile.mp4",
  },
  {
    title: "Enterprise Java Swing Online Shop",
    role: "Software Engineer",
    category: "Desktop / POS",
    year: "2025",
    semester: "Semester 4",
    description:
      "Engineered an enterprise desktop Point-of-Sale & store management app using Java Swing and MySQL with DAO/Singleton patterns, ACID transactions, HikariCP pooling, and audit trail.",
    overview:
      "An enterprise-grade desktop Point-of-Sale and store management platform built with Java Swing and MySQL. Designed around strict data integrity so every checkout executes atomically without partial state corruption.",
    stack: ["Java", "Java Swing", "MySQL", "JDBC", "HikariCP"],
    features: [
      "ACID transactions for checkout integrity",
      "DAO & Singleton architectural patterns",
      "HikariCP database connection pooling",
      "Admin activity audit trail logging",
    ],
    highlights: [
      "Checkout operations wrapped in atomic ACID transactions with automatic rollback.",
      "DAO layer decouples MySQL persistence cleanly from Java Swing UI components.",
      "HikariCP connection pool eliminates connection bottlenecks under repeated queries.",
      "Audit trail tracks administrative edits and inventory updates for full traceability.",
    ],
    architecture: [
      "Layered desktop architecture: Swing UI → Service → DAO → MySQL.",
      "Singleton database pool manager backed by HikariCP.",
      "Relational schema enforcing foreign-key and transactional constraints.",
    ],
    poster: "/assets/java_swing.png",
  },
  {
    title: "Thesis Defense (Pendadaran) Scheduling System – DTEDI",
    role: "UI/UX Designer",
    category: "UI/UX / Figma",
    year: "2024",
    semester: "Semester 3",
    description:
      "Designed an interactive academic thesis defense scheduling prototype in Figma, mapping clear user flows and visual hierarchy for students and lecturers.",
    overview:
      "An interactive Figma prototype streamlining academic thesis defense (pendadaran) scheduling at DTEDI UGM. Maps examiner availability, room allocation, and student registration into an intuitive, conflict-aware workflow.",
    stack: ["Figma", "UI/UX", "User Flow Mapping", "Prototyping"],
    features: [
      "End-to-end user flow mapping",
      "Clear information hierarchy for students & lecturers",
      "Interactive high-fidelity Figma prototype",
    ],
    highlights: [
      "Mapped distinct scheduling journeys for students, examiners, and coordinators.",
      "Eliminated navigation ambiguity through consistent component tokens and status states.",
      "Validated usability and visual clarity across academic scheduling scenarios.",
    ],
    architecture: [
      "Figma interactive component library and linked screen flows.",
      "Role-aware scheduling views minimizing manual coordination conflicts.",
    ],
    videoSrc: "/videos/sistem-penjadwalan-profile.mp4",
    poster: "/assets/UIUX_SISTEM_PENJADWALAN.png",
    figma:
      "https://www.figma.com/design/fPvprATrKl8NbCSGvSxeUY/SISTEM-PENJADWALAN-PENDADARAN-UGM?node-id=0-1&p=f&t=2tVi4CzGsRnrDcB5-0",
  },
  {
    title: "Android Online Shop App",
    role: "Mobile Developer",
    category: "Android / Java",
    year: "2024",
    semester: "Semester 2",
    description:
      "Developed a native Android e-commerce application in Java implementing product catalog layouts, basic transaction flows, and Android Application Lifecycle principles.",
    overview:
      "A native Android storefront developed in Java focusing on clean Activity lifecycle management, product catalog browsing, and core mobile transaction flows.",
    stack: ["Java", "Android", "Lifecycle Management"],
    features: [
      "Native Java Android product catalog",
      "Core mobile transaction flow",
      "Structured Android Application Lifecycle handling",
    ],
    highlights: [
      "Built responsive native XML product catalog and detail screens in Java.",
      "Implemented predictable Activity & state transitions following Android lifecycle rules.",
    ],
    architecture: [
      "Java native Android Activity-driven architecture.",
      "Adapter pattern for efficient catalog scrolling.",
    ],
  },
  {
    title: "B’OLSHOP – E-Commerce Platform",
    role: "Fullstack Developer",
    category: "Web / E-commerce",
    year: "2024",
    semester: "Semester 2",
    description:
      "Developed a full-stack online storefront using HTML, CSS, and native PHP featuring product catalog management, shopping cart, CRUD operations, and responsive UI.",
    overview:
      "A full-stack e-commerce web platform initially crafted with HTML, CSS, and native PHP to power product catalog management, shopping cart workflows, and full CRUD administration, alongside a modern Next.js storefront iteration.",
    stack: ["HTML5", "CSS3", "Native PHP", "MySQL", "Next.js"],
    features: [
      "Product catalog & category management",
      "Shopping cart & checkout workflow",
      "Full CRUD data operations & responsive UI",
    ],
    highlights: [
      "Implemented server-rendered catalog, cart state, and admin CRUD endpoints in native PHP.",
      "Designed responsive storefront templates adaptable across mobile and desktop viewports.",
    ],
    architecture: [
      "Full-stack PHP & relational database CRUD pipeline.",
      "Responsive CSS storefront layout with modular cart and catalog views.",
    ],
    demo: "https://bolshop.vercel.app/",
    repo: "https://github.com/brilianfatihwicaksono2005-code/BOLSHOP",
  },
];
