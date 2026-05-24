"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "./components/navbar";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaReact,
  FaCode,
  FaUser,
  FaArrowRight,
  FaLaptopCode,
  FaChartLine,
  FaStar,
  FaDownload,
  FaQuoteLeft,
  FaPalette,
  FaMobileAlt,
  FaEye,
  FaTimes,
  FaPaintBrush,
  FaBriefcase,
  FaHandshake,
  FaUserTie,
  FaClock,
  FaFire,
  FaDatabase,
  FaCss3Alt,
  FaFileCode,
} from "react-icons/fa";
import { MdEmail } from "react-icons/md";

// Grid Background Component
function GridBackground() {
  return (
    <svg
      className="absolute inset-0 w-full h-full opacity-5"
      viewBox="0 0 1200 800"
      preserveAspectRatio="none"
    >
      <defs>
        <pattern id="grid" x="0" y="0" width="100" height="50" patternUnits="userSpaceOnUse">
          <line x1="0" y1="0" x2="100" y2="0" stroke="#FACC15" strokeWidth="1" />
          <line x1="0" y1="50" x2="100" y2="50" stroke="#FACC15" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="1200" height="800" fill="url(#grid)" />
    </svg>
  );
}

// Header Background Image Component
function HeaderBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-black via-black/95 to-black/90 z-0" />
      <div className="absolute top-0 left-0 w-full h-full opacity-20">
        <svg className="absolute w-full h-full" viewBox="0 0 1000 1000" preserveAspectRatio="none">
          <defs>
            <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FACC15" />
              <stop offset="100%" stopColor="#000000" />
            </linearGradient>
          </defs>
          <circle cx="20%" cy="30%" r="300" fill="url(#grad)" opacity="0.15" />
          <circle cx="80%" cy="70%" r="400" fill="url(#grad)" opacity="0.1" />
          <path d="M0,0 L1000,0 L1000,1000 L0,1000 Z" fill="none" stroke="#FACC15" strokeWidth="0.5" opacity="0.2" />
        </svg>
      </div>
    </div>
  );
}

// Self Introduction Modal
function IntroModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
        >
          <motion.div
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 20 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-lg w-full bg-gradient-to-br from-gray-900 to-black border border-yellow-400/30 rounded-2xl p-8 shadow-2xl"
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-gray-400 hover:text-yellow-400 transition-colors"
            >
              <FaTimes size={20} />
            </button>
            <div className="text-center mb-6">
              <div className="w-20 h-20 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                <FaUser size={36} className="text-black" />
              </div>
              <h3 className="text-2xl font-bold text-white">Fadi Alyuliansyah</h3>
              <p className="text-yellow-400">Frontend Developer & Creative Technologist</p>
            </div>
            <div className="space-y-4 text-gray-300">
              <p>👋 Halo! Saya Fadi, seorang Frontend Developer dengan passion dalam menciptakan pengalaman web yang indah dan interaktif.</p>
              <p>🚀 Dengan pengalaman 3+ tahun di industri teknologi, saya telah membantu berbagai klien mewujudkan ide-ide mereka menjadi produk digital yang luar biasa.</p>
              <p>💡 Saya percaya bahwa kombinasi antara desain yang menarik dan performa teknis yang handal adalah kunci dari sebuah website yang sukses.</p>
              <p>🌟 Ketika tidak sedang coding, saya suka berbagi pengetahuan dengan komunitas developer dan mengeksplorasi teknologi baru.</p>
            </div>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={onClose}
              className="mt-6 w-full py-3 bg-gradient-to-r from-yellow-400 to-yellow-500 text-black font-bold rounded-lg"
            >
              Terima kasih sudah mengenal saya!
            </motion.button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function Home() {
  const [activeNav, setActiveNav] = useState("home");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isIntroModalOpen, setIsIntroModalOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const height = document.documentElement.scrollHeight - window.innerHeight;
      const scrolled = (window.scrollY / height) * 100;
      setScrollProgress(scrolled);
      setIsScrolled(window.scrollY > 100);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const services = [
    {
      title: "Event & Socmed Design",
      description: "Menghadirkan visual kreatif dan konten media sosial yang memikat & memperkuat identitas brand serta engagement audiens.",
      image: "/des.png",
      icon: FaPalette,
    },
    {
      title: "Responsive Web Design",
      description: "Website yang tampil sempurna di semua perangkat, dari mobile hingga desktop dengan performa optimal.",
      image: "/nusatani.jpg",
      icon: FaMobileAlt,
    },
    {
      title: "Editing Video & Motion Graphics",
      description: "Merangkai potongan video menjadi cerita yang kuat, dipadukan motion graphics untuk menyampaikan pesan secara visual.",
      image: "/edit.png",
      icon: FaEye,
    },
  ];

  const projects = [
    {
      title: "E-Commerce Platform",
      description: "Platform e-commerce modern dengan fitur payment gateway, product catalog, dan order management yang responsif.",
      tech: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
      image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&h=300&fit=crop",
      icon: FaLaptopCode,
      stats: { users: "10K+", rating: "4.9", downloads: "50K+" },
    },
    {
      title: "Task Management App",
      description: "Aplikasi manajemen tugas kolaboratif dengan real-time updates, team workspace, dan beautiful dashboard.",
      tech: ["React", "Firebase", "Material-UI", "JavaScript"],
      image: "/task.png",
      icon: FaChartLine,
      stats: { users: "5K+", rating: "4.8", downloads: "25K+" },
    },
    {
      title: "Portfolio Website",
      description: "Portfolio pribadi dengan design modern, smooth animations, dan showcase portfolio projects yang impressive.",
      tech: ["Next.js", "Tailwind CSS", "React", "Framer Motion"],
      image: "/portofolio.png",
      icon: FaCode,
      stats: { users: "2K+", rating: "5.0", downloads: "10K+" },
    },
  ];

  const testimonials = [
    {
      name: "Andi Wijaya",
      role: "CEO, TechInno",
      feedback: "Fadi adalah developer yang sangat profesional dan kreatif. Hasil kerjanya selalu melampaui ekspektasi kami!",
      avatar: "https://randomuser.me/api/portraits/men/32.jpg",
      rating: 5,
    },
    {
      name: "Sarah Maharani",
      role: "Product Manager, StartupID",
      feedback: "Bekerja dengan Fadi sangat menyenangkan. Dia sangat responsif dan selalu memberikan solusi terbaik untuk setiap tantangan.",
      avatar: "https://randomuser.me/api/portraits/women/68.jpg",
      rating: 5,
    },
    {
      name: "Budi Santoso",
      role: "Founder, DigitalCreative",
      feedback: "Kualitas kode Fadi sangat bersih dan maintainable. Kami sangat merekomendasikan jasanya untuk proyek apapun!",
      avatar: "https://randomuser.me/api/portraits/men/75.jpg",
      rating: 5,
    },
  ];

  // Semua ikon freelance menggunakan Fa (tidak ada Si)
  const freelancePlatforms = [
    { icon: FaBriefcase, name: "Fiverr", color: "#1DBF73" },
    { icon: FaHandshake, name: "Upwork", color: "#6FDA44" },
    { icon: FaUserTie, name: "Freelancer", color: "#29B2FE" },
    { icon: FaClock, name: "PeoplePerHour", color: "#FF6600" },
    { icon: FaPaintBrush, name: "99designs", color: "#F26522" },
  ];

  // Tech stack tanpa Si, semua pakai Fa
  const techStack = [
    { icon: FaCode, label: "Next.js", color: "#ffffff" },
    { icon: FaReact, label: "React", color: "#61DAFB" },
    { icon: FaFileCode, label: "TypeScript", color: "#3178C6" },
    { icon: FaCss3Alt, label: "Tailwind", color: "#06B6D4" },
    { icon: FaFire, label: "Firebase", color: "#FFCA28" },
    { icon: FaDatabase, label: "MongoDB", color: "#13AA52" },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };

  return (
    <div className="bg-black text-white min-h-screen overflow-x-hidden">
      <Navbar />
      {/* Progress Bar */}
      <motion.div className="fixed top-0 left-0 h-1 bg-gradient-to-r from-yellow-400 to-yellow-500 z-50" style={{ width: `${scrollProgress}%` }} />

      <IntroModal isOpen={isIntroModalOpen} onClose={() => setIsIntroModalOpen(false)} />

      
      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-40 md:pt-24 pb-20">
        <HeaderBackground />
        <GridBackground />
        <motion.div className="absolute top-32 -right-40 w-80 h-80 bg-yellow-400/10 rounded-full blur-3xl md:w-96 md:h-96" animate={{ x: [0, 60, 0], y: [0, 40, 0] }} transition={{ duration: 15, repeat: Infinity }} />

        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 py-8 md:py-16 w-full">
          <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center justify-items-center md:justify-items-start">
            {/* Kiri */}
            <motion.div initial="hidden" animate="visible" variants={containerVariants} className="flex flex-col justify-center w-full max-w-lg">
              
              <motion.div variants={itemVariants}>
                <h2 className="text-3xl md:text-4xl font-semibold my-10 mb-2 text-gray-200">Frontend Developer &</h2>
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6">
                  <span className="bg-gradient-to-r from-yellow-400 via-yellow-300 to-yellow-500 bg-clip-text text-transparent">Creative Technologist</span>
                </h1>
              </motion.div>
              <motion.div variants={itemVariants} className="mb-8">
                <p className="text-gray-300 text-lg">
                  I specialize in <span className="text-yellow-400 font-semibold">UI/UX Design</span>,{" "}
                  <span className="text-yellow-400 font-semibold">Responsive Web Design</span>, and{" "}
                  <span className="text-yellow-400 font-semibold">Visual Development</span>.
                </p>
              </motion.div>
              <motion.div variants={itemVariants} className="flex gap-4 flex-wrap mb-10">
                <motion.a href="#" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="px-6 py-3 bg-gradient-to-r from-yellow-400 to-yellow-500 text-black font-bold rounded-lg transition-all flex items-center gap-2 group shadow-lg shadow-yellow-400/60 hover:shadow-xl hover:shadow-yellow-400/80">
                  <FaDownload /> <span>Download CV</span>
                </motion.a>
                <motion.button onClick={() => setIsIntroModalOpen(true)} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="px-6 py-3 border-2 border-yellow-400 text-yellow-400 font-bold rounded-lg transition-all flex items-center gap-2 hover:bg-yellow-400/10 shadow-lg shadow-yellow-400/40">
                  <FaUser /> <span>Self Introduction</span>
                </motion.button>
              </motion.div>
              <motion.div variants={itemVariants} className="mb-8 bg-yellow-400/10 border border-yellow-400/30 rounded-xl p-4 backdrop-blur-sm">
                <div className="flex items-start gap-3 mb-2">
                  <FaQuoteLeft className="text-yellow-400 text-sm" />
                  <span className="text-xs font-semibold text-yellow-400 uppercase">Client Feedback</span>
                </div>
                <p className="text-gray-200 text-sm leading-relaxed">"Fadi was extremely professional, talented, creative, proactive, patient and honest. The results exceeded our expectations!"</p>
              </motion.div>
              <motion.div variants={itemVariants} className="flex gap-8 flex-wrap mb-8">
                <div><p className="text-3xl md:text-4xl font-bold text-yellow-400 mb-1">3+</p><p className="text-gray-400 text-xs uppercase tracking-wider">Years Experience</p></div>
                <div><p className="text-3xl md:text-4xl font-bold text-yellow-400 mb-1">100+</p><p className="text-gray-400 text-xs uppercase tracking-wider">Projects Completed</p></div>
                <div><p className="text-3xl md:text-4xl font-bold text-yellow-400 mb-1">50+</p><p className="text-gray-400 text-xs uppercase tracking-wider">Happy Clients</p></div>
              </motion.div>
              <motion.div variants={itemVariants} className="flex gap-4 flex-wrap items-center">
                {freelancePlatforms.map((platform, idx) => (
                  <motion.div key={idx} whileHover={{ scale: 1.1, y: -2 }} className="flex items-center gap-1 px-3 py-1 bg-gray-800/50 rounded-full border border-yellow-400/20">
                    <platform.icon size={14} color={platform.color} />
                    <span className="text-xs text-gray-300">{platform.name}</span>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            {/* Kanan - Foto */}
            <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.2 }} className="relative flex justify-center items-center w-full">
              <div className="relative my-10w-80 h-80 md:w-96 md:h-96 lg:w-[30rem] lg:h-[30rem]"> {/* ukuran diperbesar */}
                <div>
                  <img src="/fadi.svg" alt="Profile" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/0 to-transparent" />
                </div>
              </div>
          </motion.div>
          
          </div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }} className="flex justify-center mt-20">
            <motion.div animate={{ y: [0, 10, 0] }} transition={{ duration: 2, repeat: Infinity }} className="text-center">
              <p className="text-gray-500 text-sm mb-3">Scroll to explore</p>
              <div className="w-6 h-10 border-2 border-yellow-400/30 rounded-full mx-auto flex justify-center">
                <motion.div className="w-1 h-2 bg-yellow-400 rounded-full mt-2" />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-32 px-6 bg-gradient-to-b from-black to-gray-900/50 relative">
        <div className="max-w-7xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }} className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4">My <span className="bg-gradient-to-r from-yellow-400 to-yellow-500 bg-clip-text text-transparent">Services</span></h2>
            <div className="w-24 h-1 bg-gradient-to-r from-yellow-400 to-yellow-500 mx-auto rounded-full" />
            <p className="text-gray-300 mt-6 max-w-2xl mx-auto">Layanan profesional yang saya tawarkan untuk membantu mewujudkan proyek digital Anda</p>
          </motion.div>
          <motion.div className="grid md:grid-cols-3 gap-8" variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            {services.map((service, idx) => (
              <motion.div key={idx} variants={itemVariants} whileHover={{ scale: 1.05, y: -10 }} className="group bg-gradient-to-br from-gray-900/50 to-black border border-yellow-400/20 rounded-xl overflow-hidden hover:border-yellow-400/50 transition-all">
                <div className="relative h-48 overflow-hidden">
                  <motion.img src={service.image} alt={service.title} className="w-full h-full object-cover" whileHover={{ scale: 1.1 }} transition={{ duration: 0.3 }} />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all" />
                  <div className="absolute top-4 right-4 p-3 bg-yellow-400/20 border border-yellow-400/50 rounded-lg backdrop-blur-sm">
                    <service.icon size={24} className="text-yellow-400" />
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-3 text-yellow-400">{service.title}</h3>
                  <p className="text-gray-300 leading-relaxed">{service.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Works Section */}
      <section id="works" className="py-32 px-6 bg-gradient-to-b from-gray-900/50 to-black relative">
        <div className="max-w-7xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }} className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4">Featured <span className="bg-gradient-to-r from-yellow-400 to-yellow-500 bg-clip-text text-transparent">Works</span></h2>
            <div className="w-24 h-1 bg-gradient-to-r from-yellow-400 to-yellow-500 mx-auto rounded-full" />
            <p className="text-gray-300 mt-6 max-w-2xl mx-auto">Beberapa proyek unggulan yang telah saya kerjakan bersama tim dan klien</p>
          </motion.div>
          <motion.div className="grid md:grid-cols-3 gap-8" variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            {projects.map((project, idx) => (
              <motion.div key={idx} variants={itemVariants} whileHover={{ scale: 1.05, y: -10 }} className="group bg-gradient-to-br from-gray-900/50 to-black border border-yellow-400/20 rounded-xl overflow-hidden hover:border-yellow-400/50 transition-all">
                <div className="relative h-48 overflow-hidden">
                  <motion.img src={project.image} alt={project.title} className="w-full h-full object-cover" whileHover={{ scale: 1.1 }} transition={{ duration: 0.3 }} />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all" />
                  <div className="absolute top-4 right-4 p-3 bg-yellow-400/20 border border-yellow-400/50 rounded-lg backdrop-blur-sm">
                    <project.icon size={24} className="text-yellow-400" />
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-3 text-yellow-400">{project.title}</h3>
                  <p className="text-gray-300 mb-6 text-sm leading-relaxed">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((tech, i) => (
                      <span key={i} className="px-3 py-1 bg-yellow-400/20 text-yellow-300 text-xs font-semibold rounded-full border border-yellow-400/30">{tech}</span>
                    ))}
                  </div>
                  <div className="grid grid-cols-3 gap-4 mb-6 p-4 bg-yellow-400/5 border border-yellow-400/10 rounded-lg">
                    <div className="text-center"><p className="text-yellow-400 font-bold">{project.stats.users}</p><p className="text-gray-400 text-xs">Users</p></div>
                    <div className="text-center border-l border-r border-yellow-400/20"><p className="text-yellow-400 font-bold flex items-center justify-center gap-1"><FaStar size={12} /> {project.stats.rating}</p><p className="text-gray-400 text-xs">Rating</p></div>
                    <div className="text-center"><p className="text-yellow-400 font-bold">{project.stats.downloads}</p><p className="text-gray-400 text-xs">Downloads</p></div>
                  </div>
                  <motion.a href="#" whileHover={{ x: 5 }} className="inline-flex items-center gap-2 text-yellow-400 font-semibold hover:text-yellow-300 transition-colors">View Project <FaArrowRight /></motion.a>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-32 px-6 bg-gradient-to-b from-black to-gray-900/50 relative">
        <div className="max-w-7xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }} className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4">Client <span className="bg-gradient-to-r from-yellow-400 to-yellow-500 bg-clip-text text-transparent">Testimonials</span></h2>
            <div className="w-24 h-1 bg-gradient-to-r from-yellow-400 to-yellow-500 mx-auto rounded-full" />
            <p className="text-gray-300 mt-6 max-w-2xl mx-auto">Apa kata klien tentang kolaborasi dengan saya</p>
          </motion.div>
          <motion.div className="grid md:grid-cols-3 gap-8" variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            {testimonials.map((testimonial, idx) => (
              <motion.div key={idx} variants={itemVariants} whileHover={{ scale: 1.05 }} className="bg-gradient-to-br from-gray-900/50 to-black border border-yellow-400/20 rounded-xl p-6 hover:border-yellow-400/50 transition-all">
                <div className="flex items-center gap-4 mb-4">
                  <img src={testimonial.avatar} alt={testimonial.name} className="w-12 h-12 rounded-full border-2 border-yellow-400" />
                  <div><h4 className="text-white font-bold">{testimonial.name}</h4><p className="text-yellow-400 text-sm">{testimonial.role}</p></div>
                </div>
                <div className="flex mb-3">{[...Array(testimonial.rating)].map((_, i) => <FaStar key={i} className="text-yellow-400 text-sm" />)}</div>
                <p className="text-gray-300 leading-relaxed">"{testimonial.feedback}"</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Tech Stack Section */}
      <section className="py-20 px-6 relative">
        <div className="max-w-7xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }} className="text-center mb-16">
            <h3 className="text-4xl font-bold mb-4">Tech Stack I Love</h3>
            <p className="text-gray-300 text-lg">Tools dan technologies yang saya gunakan</p>
          </motion.div>
          <motion.div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6" variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            {techStack.map((tech, idx) => (
              <motion.div key={idx} variants={itemVariants} whileHover={{ scale: 1.15, rotate: 5 }} className="flex flex-col items-center justify-center p-6 bg-gray-900/50 border border-yellow-400/20 rounded-xl hover:border-yellow-400/50 transition-all cursor-pointer">
                <tech.icon size={40} color={tech.color} className="mb-3" />
                <p className="text-sm font-semibold text-gray-300">{tech.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 px-6 bg-gradient-to-b from-gray-900/50 to-black relative">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }}>
            <h2 className="text-5xl font-bold mb-4">Get In <span className="bg-gradient-to-r from-yellow-400 to-yellow-500 bg-clip-text text-transparent">Touch</span></h2>
            <div className="w-24 h-1 bg-gradient-to-r from-yellow-400 to-yellow-500 mx-auto rounded-full mb-8" />
            <p className="text-xl text-gray-300 mb-16">Punya project menarik atau ingin berkolaborasi? Hubungi saya sekarang juga!</p>
          </motion.div>
          <motion.div className="grid md:grid-cols-3 gap-8 mb-12" variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            {[
              { icon: FaEnvelope, label: "Email", value: "fadi@alyuliansyah.dev", link: "mailto:fadi@alyuliansyah.dev" },
              { icon: FaLinkedin, label: "LinkedIn", value: "/in/fadialyuliansyah", link: "https://linkedin.com" },
              { icon: FaGithub, label: "GitHub", value: "@fadialyuliansyah", link: "https://github.com" },
            ].map((contact, idx) => (
              <motion.a key={idx} href={contact.link} target="_blank" rel="noopener noreferrer" variants={itemVariants} whileHover={{ scale: 1.05, y: -5 }} className="p-6 bg-gray-900/50 border border-yellow-400/20 rounded-xl hover:border-yellow-400/50 transition-all group">
                <motion.div className="mb-4 inline-flex p-4 bg-yellow-400/10 border border-yellow-400/30 rounded-lg group-hover:bg-yellow-400/20 transition-all"><contact.icon size={32} className="text-yellow-400" /></motion.div>
                <p className="text-gray-400 text-sm mb-2">{contact.label}</p>
                <p className="text-white font-semibold">{contact.value}</p>
              </motion.a>
            ))}
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3 }} viewport={{ once: true }} className="flex gap-6 justify-center flex-wrap">
            {[
              { icon: FaGithub, link: "https://github.com" },
              { icon: FaLinkedin, link: "https://linkedin.com" },
              { icon: FaEnvelope, link: "mailto:fadi@alyuliansyah.dev" },
            ].map((social, idx) => (
              <motion.a key={idx} href={social.link} target="_blank" rel="noopener noreferrer" whileHover={{ scale: 1.2, rotate: 10 }} whileTap={{ scale: 0.9 }} className="p-4 bg-yellow-400/10 border border-yellow-400/30 rounded-full text-yellow-400 hover:bg-yellow-400/20 transition-all">
                <social.icon size={24} />
              </motion.a>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-yellow-400/20 py-8 px-6 bg-black/50">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div><h3 className="text-yellow-400 font-bold mb-4">Fadi Alyuliansyah</h3><p className="text-gray-400 text-sm">Frontend Developer passionate about creating beautiful web experiences.</p></div>
            <div><h3 className="text-white font-bold mb-4">Quick Links</h3><ul className="space-y-2 text-gray-400 text-sm"><li><a href="#home" className="hover:text-yellow-400 transition-colors">Home</a></li><li><a href="#services" className="hover:text-yellow-400 transition-colors">Services</a></li><li><a href="#works" className="hover:text-yellow-400 transition-colors">Works</a></li><li><a href="#testimonials" className="hover:text-yellow-400 transition-colors">Testimonials</a></li></ul></div>
            <div><h3 className="text-white font-bold mb-4">Follow Me</h3><div className="flex gap-4">{([FaGithub, FaLinkedin, FaEnvelope] as const).map((Icon, idx) => (<motion.a key={idx} whileHover={{ scale: 1.2 }} className="text-gray-400 hover:text-yellow-400 transition-colors cursor-pointer"><Icon size={20} /></motion.a>))}</div></div>
          </div>
          <div className="border-t border-yellow-400/20 pt-8 text-center text-gray-400">
            <p>© 2026 Fadi Alyuliansyah. All rights reserved. | Built with <span className="text-yellow-400">❤️</span> using Next.js & Framer Motion</p>
          </div>
        </div>
      </footer>
    </div>
  );
}