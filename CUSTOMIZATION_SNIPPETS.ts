// ==================================================
// PORTFOLIO CUSTOMIZATION SNIPPETS
// Copy & paste ke app/page.tsx sesuai kebutuhan
// ==================================================

// ============ 1. CUSTOMIZE CONTACT INFO ============
// GANTI BAGIAN INI (cari di app/page.tsx around line 400-420):

const contactInfo = [
  {
    icon: FaEnvelope,
    label: "Email",
    value: "fadi@example.com",              // ← UBAH EMAIL INI
    link: "mailto:fadi@example.com",
  },
  {
    icon: FaLinkedin,
    label: "LinkedIn",
    value: "/in/alyuliansyah",              // ← UBAH PROFILE INI
    link: "https://linkedin.com/in/alyuliansyah",
  },
  {
    icon: FaGithub,
    label: "GitHub",
    value: "@alyuliansyah",                 // ← UBAH USERNAME INI
    link: "https://github.com/alyuliansyah",
  },
];


// ============ 2. TAMBAH PROJECT BARU ============
// Template untuk menambah project ke projects array:

{
  title: "Project Title Baru",
  description:
    "Deskripsi project yang menarik dan detail tentang apa yang dibuat.",
  tech: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
  image: "https://images.unsplash.com/photo-XXXXX?w=500&h=300&fit=crop",
  icon: FaCode,  // Pilih icon dari react-icons
  stats: {
    users: "10K+",
    rating: "4.9",
    downloads: "50K+",
  },
}


// ============ 3. UBAH TECH STACK ICONS ============
// Update techStack array dengan tech yang Anda gunakan:

const techStack = [
  { icon: SiNextdotjs, label: "Next.js", color: "#000000" },
  { icon: SiReact, label: "React", color: "#61DAFB" },
  { icon: SiTypescript, label: "TypeScript", color: "#3178C6" },
  { icon: SiTailwindcss, label: "Tailwind", color: "#06B6D4" },
  { icon: SiFirebase, label: "Firebase", color: "#FFCA28" },
  { icon: SiMongodb, label: "MongoDB", color: "#13AA52" },
  // Tambah lebih banyak sesuai kebutuhan
];


// ============ 4. UBAH SKILLS SECTION ============
// Update skills array dengan skill Anda:

const skills = [
  {
    category: "Frontend",
    icon: FaReact,
    color: "from-blue-400 to-cyan-400",
    items: [
      "React & React Hooks",
      "Next.js 16+",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "CSS/HTML5",
    ],
  },
  {
    category: "Backend & Database",
    icon: FaNode,
    color: "from-green-400 to-emerald-400",
    items: ["Node.js", "Express.js", "MongoDB", "PostgreSQL", "Firebase"],
  },
  {
    category: "Tools & Others",
    icon: FaCode,
    color: "from-purple-400 to-pink-400",
    items: ["Git & GitHub", "VS Code", "Docker", "Testing", "CI/CD"],
  },
];


// ============ 5. CUSTOM PROJECT IMAGE URLS ============
// Gunakan free stock photos dari:
// - Unsplash: https://unsplash.com
// - Pexels: https://pexels.com
// - Pixabay: https://pixabay.com

// Contoh format URL:
// https://images.unsplash.com/photo-[ID]?w=500&h=300&fit=crop

const projectImages = {
  ecommerce: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&h=300&fit=crop",
  taskapp: "https://images.unsplash.com/photo-1611925591563-430f63602796?w=500&h=300&fit=crop",
  portfolio: "https://images.unsplash.com/photo-1460925895917-aaf4b51a3841?w=500&h=300&fit=crop",
  dashboard: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&h=300&fit=crop",
  analytics: "https://images.unsplash.com/photo-1551510604-5649405c8be2?w=500&h=300&fit=crop",
  design: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=500&h=300&fit=crop",
};


// ============ 6. IMPORT ICONS TAMBAHAN ============
// Jika ingin tambah icons baru, import di bagian atas app/page.tsx:

// Dari Font Awesome
import {
  FaXxx,      // Gunakan FaXxx untuk Font Awesome icons
  FaGithub,
  FaLinkedin,
  // ... dst
} from "react-icons/fa";

// Dari Simple Icons
import {
  SiXxx,      // Gunakan SiXxx untuk Simple Icons
  SiNextdotjs,
  SiReact,
  // ... dst
} from "react-icons/si";

// Dari Material Design
import { MdXxx } from "react-icons/md";

// Dari Bootstrap
import { BiXxx } from "react-icons/bi";


// ============ 7. MENGUBAH WARNA TEMA ============
// Jika ingin ubah dari kuning ke warna lain:

// DARI: Yellow (existing)
// className="from-yellow-400 to-yellow-500 bg-clip-text text-transparent"

// KE: Blue
// className="from-blue-400 to-blue-500 bg-clip-text text-transparent"

// KE: Purple
// className="from-purple-400 to-purple-500 bg-clip-text text-transparent"

// KE: Green
// className="from-green-400 to-green-500 bg-clip-text text-transparent"

// KE: Pink
// className="from-pink-400 to-pink-500 bg-clip-text text-transparent"

// Jangan lupa ubah di SEMUA tempat yang menggunakan yellow!


// ============ 8. ACHIEVEMENT STATS ============
// Update stats di About section:

const achievements = [
  { number: "50+", label: "Projects" },        // ← Ubah jumlah
  { number: "100+", label: "Clients" },        // ← Ubah jumlah
  { number: "3+", label: "Years Exp" },        // ← Ubah jumlah
];


// ============ 9. ABOUT SECTION TEXT ============
// Ganti text About dengan info Anda:

const aboutText = `
👨‍💻 Saya adalah Frontend Developer yang passionate dalam menciptakan
web experiences yang beautiful dan user-friendly. Dengan pengalaman
lebih dari 3+ tahun di industri...

🚀 Expertise saya mencakup React, Next.js, TypeScript, dan Tailwind CSS...

💡 Ketika tidak sedang coding, saya enjoy exploring...
`;


// ============ 10. HERO SECTION CUSTOMIZATION ============
// Update hero text:

// GANTI:
<h1>Hi, I'm <span>Fadi Alyuliansyah</span></h1>

// MENJADI:
<h1>Hi, I'm <span>Your Name Here</span></h1>

// GANTI:
<p>Frontend Developer & Full Stack Enthusiast</p>

// MENJADI:
<p>Your Title & Specialization</p>


// ============ 11. DOWNLOAD CV BUTTON ============
// Update link CV download:

// GANTI:
<a href="#" className="...">Download CV</a>

// MENJADI:
<a href="/cv.pdf" download className="...">Download CV</a>

// Pastikan file cv.pdf ada di public/ folder!


// ============ 12. SOCIAL MEDIA LINKS ============
// Update di footer section:

{[FaGithub, FaLinkedin, FaEnvelope].map((Icon, idx) => (
  <motion.a
    key={idx}
    href={
      idx === 0 ? "https://github.com/yourprofile"      // GitHub
        : idx === 1 ? "https://linkedin.com/in/profile"  // LinkedIn
        : "mailto:your.email@example.com"                 // Email
    }
    // ... rest of component
  >
    <Icon size={20} />
  </motion.a>
))}


// ============ 13. CUSTOM GRADIENT COLORS ============
// Color hex values untuk digunakan di URLs:

const techColors = {
  "Next.js": "#000000",      // Black
  "React": "#61DAFB",        // Light Blue
  "TypeScript": "#3178C6",   // Blue
  "Tailwind": "#06B6D4",     // Cyan
  "Firebase": "#FFCA28",     // Yellow
  "MongoDB": "#13AA52",      // Green
  "Node.js": "#68A063",      // Green
  "Python": "#3776AB",       // Blue
  "Vue": "#4FC08D",          // Green
  "Svelte": "#FF3E00",       // Red
};


// ============ 14. ADD TOOLTIP/HOVER TEXT ============
// Tambah title attribute untuk tooltip:

<motion.div
  title="Hover over me for tooltip"
  className="..."
>


// ============ 15. DEPLOY CHECKLIST ============
// Sebelum deploy ke Vercel:

/*
✅ Update email address
✅ Update LinkedIn & GitHub links
✅ Customize project images
✅ Update skills section
✅ Change hero text ke info Anda
✅ Add CV file to public/cv.pdf
✅ Test semua links
✅ Test responsiveness (F12 → Device Toolbar)
✅ Test di mobile device
✅ Run build: npm run build
✅ Push ke GitHub
✅ Deploy di Vercel
*/


// ============ QUICK ICON REFERENCE ============

// SOCIAL ICONS (Font Awesome)
FaGithub        - GitHub
FaLinkedin      - LinkedIn
FaEnvelope      - Email / Contact
FaTwitter       - Twitter
FaInstagram     - Instagram

// TECH ICONS (Simple Icons - SiXxx)
SiReact         - React
SiNextdotjs     - Next.js
SiTypescript    - TypeScript
SiTailwindcss   - Tailwind CSS
SiFirebase      - Firebase
SiMongodb       - MongoDB
SiPostgresql    - PostgreSQL
SiNodedotjs     - Node.js
SiJavascript    - JavaScript
SiPython        - Python

// ACTION ICONS
FaArrowRight    - Arrow right
FaDownload      - Download
FaExternalLink  - External link
FaStar          - Star/Rating
FaCode          - Code
FaBriefcase     - Work/Projects
FaUser          - User/Profile

// SKILL/CATEGORY ICONS
FaReact         - React/Frontend
FaNode          - Node/Backend
FaCode          - Code/Programming
FaChartLine     - Analytics/Stats
FaLaptopCode    - Development/Coding
