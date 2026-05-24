// Portfolio Configuration File
// Copy content ini ke dalam app/page.tsx untuk replace projects & skills array

export const PORTFOLIO_CONFIG = {
  // Informasi personal
  personal: {
    name: "Fadi Alyuliansyah",
    title: "Frontend Developer",
    initials: "FA",
    description:
      "Building beautiful, responsive, and performant web experiences",
    tagline:
      "Frontend Developer | Creating beautiful UIs with modern web technologies",
  },

  // Contact information
  contact: {
    email: "fadi@example.com", // UBAH DENGAN EMAIL ANDA
    linkedin: "https://linkedin.com/in/yourprofile", // UBAH
    github: "https://github.com/yourprofile", // UBAH
  },

  // Projects showcase
  projects: [
    {
      title: "E-Commerce Platform",
      description:
        "Built a modern e-commerce platform with Next.js, featuring responsive design and smooth user experience.",
      tech: ["Next.js", "React", "Tailwind CSS", "TypeScript"],
      link: "#",
      image: "/projects/ecommerce.jpg", // Optional
    },
    {
      title: "Task Management App",
      description:
        "A collaborative task management application with real-time updates and beautiful UI.",
      tech: ["React", "Firebase", "Material-UI", "JavaScript"],
      link: "#",
      image: "/projects/taskapp.jpg", // Optional
    },
    {
      title: "Portfolio Website",
      description:
        "Personal portfolio showcasing various projects with modern design and smooth animations.",
      tech: ["Next.js", "Tailwind CSS", "React", "TypeScript"],
      link: "#",
      image: "/projects/portfolio.jpg", // Optional
    },
    // Tambahkan project baru di sini:
    // {
    //   title: "Project Title",
    //   description: "Project description...",
    //   tech: ["Tech1", "Tech2", "Tech3"],
    //   link: "https://project-link.com",
    // },
  ],

  // Skills by category
  skills: [
    {
      category: "Frontend",
      items: [
        "React",
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "HTML/CSS",
        "JavaScript",
        "Vue.js",
        "Redux",
      ],
    },
    {
      category: "Tools",
      items: [
        "Git",
        "VS Code",
        "Figma",
        "Webpack",
        "ESLint",
        "Prettier",
        "Docker",
        "NPM/Yarn",
      ],
    },
    {
      category: "Other",
      items: [
        "RESTful API",
        "Responsive Design",
        "Performance Optimization",
        "Component Architecture",
        "Testing (Jest, Vitest)",
        "SEO Optimization",
      ],
    },
    // Tambahkan skill category baru:
    // {
    //   category: "Backend",
    //   items: ["Node.js", "Express", "MongoDB", "PostgreSQL"],
    // },
  ],

  // Navigation items
  navigation: ["Home", "About", "Projects", "Skills", "Contact"],

  // Theme colors
  colors: {
    primary: "#FACC15", // Yellow
    secondary: "#000000", // Black
    accent: "#FFFFFF", // White
    gray: "#1F2937",
  },
};
