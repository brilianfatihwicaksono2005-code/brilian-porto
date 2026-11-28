export type Project = {
  title: string;
  role: string;
  category: string;
  year: string;
  description: string;
  stack: string[];
  features: string[];
  figma?: string;
  demo?: string;
  repo?: string;
};

export const projects: Project[] = [
  {
    title: "Enterprise Java Swing Online Shop",
    role: "Software Engineer",
    category: "Desktop / POS",
    year: "2024",
    description:
      "Architected an enterprise-level Point-of-Sale (POS) system ensuring zero data loss during operations by implementing strict ACID principles and DAO patterns.",
    stack: ["Java", "MySQL", "JDBC", "HikariCP"],
    features: [
      "ACID transactions for checkout integrity",
      "DAO pattern for persistence isolation",
      "Singleton pattern for shared resources",
      "Audit trail logging for admin activity",
    ],
  },
  {
    title: "Smartfarm Broiler IoT & Web Dashboard",
    role: "UI/UX Designer & Frontend Developer",
    category: "IoT / Dashboard",
    year: "2025",
    description:
      "Developed a low-latency, real-time monitoring platform for multi-coop temperature and ammonia data visualization to optimize farming operations.",
    stack: ["Next.js", "REST API", "IoT"],
    features: [
      "Multi-kandang switcher",
      "Real-time temperature monitoring",
      "Real-time ammonia monitoring",
    ],
    demo: "https://smartbroiler.duckdns.org",
    figma:
      "https://www.figma.com/design/OkBDomOaNYC26j3JVTUFjG/smartfarm-broiler?node-id=0-1&p=f&t=2tVi4CzGsRnrDcB5-0",
  },
  {
    title: "Borneo Alat Berat Mobile App",
    role: "Frontend Developer Mobile",
    category: "Mobile",
    year: "2025",
    description:
      "Built a cross-platform heavy equipment management application focusing on scalable architecture and efficient state management.",
    stack: ["Flutter", "Dart"],
    features: [
      "Responsive UI",
      "State management",
      "Scalable architecture",
    ],
  },
  {
    title: "Sistem Penjadwalan Pendadaran DTEDI",
    role: "UI/UX Designer",
    category: "UI/UX",
    year: "2024",
    description:
      "Designed an interactive academic scheduling prototype with a strong emphasis on user flow mapping, usability, and intuitive navigation.",
    stack: ["Figma", "UI/UX"],
    features: [
      "User flow mapping",
      "Intuitive navigation",
      "Usability focused",
    ],
    figma:
      "https://www.figma.com/design/fPvprATrKl8NbCSGvSxeUY/SISTEM-PENJADWALAN-PENDADARAN-UGM?node-id=0-1&p=f&t=2tVi4CzGsRnrDcB5-0",
  },
  {
    title: "Aplikasi Android Online Shop",
    role: "Android Developer",
    category: "Android",
    year: "2024",
    description:
      "Developed a native Android e-commerce application featuring seamless product catalog browsing and structured lifecycle management.",
    stack: ["Java", "Android"],
    features: [
      "Product catalog",
      "Basic transaction flow",
      "Lifecycle management",
    ],
  },
  {
    title: "B’OLSHOP – Platform E-commerce",
    role: "Frontend Developer",
    category: "Web / E-commerce",
    year: "2025",
    description:
      "Built a full-featured fashion e-commerce platform with product catalog, authentication, shopping cart, checkout, and a role-based admin dashboard.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Zustand"],
    features: [
      "Product catalog with search and category filters",
      "Authentication with customer & admin roles",
      "Shopping cart and checkout flow",
      "Admin CRUD and inventory dashboard",
    ],
    demo: "https://bolshop.vercel.app/",
    repo: "https://github.com/brilianfatihwicaksono2005-code/BOLSHOP",
  },
];
