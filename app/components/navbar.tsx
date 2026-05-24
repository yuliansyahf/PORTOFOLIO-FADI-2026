"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

export default function Navbar() {
  const [activeNav, setActiveNav] = useState("home");
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Navbar logic if needed
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = ["Home", "Services", "Works", "Testimonials", "Contact"];

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 pt-6 px-6 md:pt-8 md:px-0">
      <div className="flex justify-center">
        <motion.div
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          animate={{
            y: isHovered ? -12 : 0,
            boxShadow: isHovered
              ? "0 25px 50px rgba(250, 204, 21, 0.15)"
              : "0 10px 30px rgba(250, 204, 21, 0.08)"
          }}
          transition={{
            type: "spring",
            stiffness: 300,
            damping: 25,
            mass: 1
          }}
          className="relative flex justify-between items-center px-8 py-4 rounded-full bg-black/30 backdrop-blur-2xl border border-yellow-400/30 hover:border-yellow-400/50 transition-colors duration-300 shadow-xl"
        >
          {/* Elegant background glow */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-r from-yellow-400/5 via-transparent to-yellow-400/5 pointer-events-none" />

          <motion.button
            onClick={() => {
              window.scrollTo({ top: 0, behavior: "smooth" });
              setActiveNav("home");
            }}
            whileHover={{ scale: 1.08 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
            className="relative z-10 cursor-pointer hover:opacity-80 transition-opacity"
          >
            <Image
              src="/logo.svg"
              alt="Fadi Dev Logo"
              width={68}
              height={68}
              className="w-22 h-22 md:w-14 md:h-14"
            />
          </motion.button>

          <div className="hidden md:flex gap-8 ml-16 relative z-10">
            {navItems.map((item) => (
              <motion.a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setActiveNav(item.toLowerCase())}
                className={`text-sm md:text-base font-medium transition-colors relative ${
                  activeNav === item.toLowerCase()
                    ? "text-yellow-300"
                    : "text-gray-300 hover:text-yellow-300"
                }`}
                whileHover={{ y: -3 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
              >
                {item}
                {activeNav === item.toLowerCase() && (
                  <motion.span
                    className="absolute -bottom-2 left-0 h-1 bg-gradient-to-r from-yellow-300 to-yellow-500 rounded-full"
                    layoutId="underline"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    style={{ width: "100%" }}
                  />
                )}
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </nav>
  );
}