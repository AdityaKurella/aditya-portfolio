"use client";

import { useState, useEffect } from "react";
import { Sun, Moon, Menu, X, ArrowRight } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const fiverrUrl = "https://www.fiverr.com/shivaaditya227?public_mode=true";

  useEffect(() => {
    const theme = localStorage.getItem("theme");
    if (theme === "dark" || (!theme && window.matchMedia("(prefers-color-scheme: dark)").matches)) {
      setIsDark(true);
      document.documentElement.classList.add("dark");
    } else {
      setIsDark(false);
      document.documentElement.classList.remove("dark");
    }

    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleDarkMode = () => {
    if (isDark) {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
      setIsDark(false);
    } else {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
      setIsDark(true);
    }
  };

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Projects", href: "#projects" },
    { name: "Services", href: "#services" },
    { name: "Testimonials", href: "#testimonials" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#faf8f5]/90 dark:bg-[#090807]/90 backdrop-blur-md border-b border-[#e8e4dc] dark:border-[#23201c] py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Logo */}
        <a href="#home" className="flex items-center gap-2.5 group">
          <span className="font-serif font-bold text-xl px-2.5 py-0.5 rounded border border-gold/40 text-gold bg-gold/5 group-hover:bg-gold/10 transition-colors">
            AK
          </span>
          <span className="font-sans font-bold text-xs tracking-[0.25em] text-[#111111] dark:text-[#faf8f5] group-hover:text-gold transition-colors">
            ADITYA KURELLA
          </span>
        </a>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="relative text-xs tracking-widest font-semibold uppercase text-[#555555] dark:text-[#b0a89f] hover:text-[#111111] dark:hover:text-white transition-colors py-1 group"
            >
              {link.name}
              <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-gold group-hover:w-full transition-all duration-300"></span>
            </a>
          ))}
        </div>

        {/* Action Panel (Dark Mode Toggle + Fiverr CTA) */}
        <div className="hidden md:flex items-center gap-5">
          {/* Dark Mode Toggle */}
          <button
            onClick={toggleDarkMode}
            className="p-2.5 rounded-full border border-[#e8e4dc] dark:border-[#23201c] text-[#555555] dark:text-[#b0a89f] hover:text-[#111111] dark:hover:text-white hover:bg-[#f3ede2] dark:hover:bg-[#13110f] transition-all duration-300"
            aria-label="Toggle dark mode"
          >
            {isDark ? <Sun className="w-4 h-4 text-gold" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* Fiverr CTA Button */}
          <a
            href={fiverrUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#111111] dark:bg-gold hover:bg-gold dark:hover:bg-[#faf8f5] text-white dark:text-[#111111] hover:text-white dark:hover:text-[#111111] text-xs font-bold uppercase tracking-widest rounded-full transition-all duration-300 group"
          >
            Hire Me on Fiverr
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1.5 transition-transform" />
          </a>
        </div>

        {/* Mobile Controls (Menu Toggle + Dark Mode) */}
        <div className="flex md:hidden items-center gap-3">
          <button
            onClick={toggleDarkMode}
            className="p-2 rounded-full border border-[#e8e4dc] dark:border-[#23201c] text-[#555555] dark:text-[#b0a89f]"
            aria-label="Toggle dark mode"
          >
            {isDark ? <Sun className="w-4 h-4 text-gold" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 rounded-full border border-[#e8e4dc] dark:border-[#23201c] text-[#111111] dark:text-white"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      {isOpen && (
        <div className="md:hidden fixed inset-0 top-[73px] bg-[#faf8f5] dark:bg-[#090807] z-40 flex flex-col px-8 py-12 border-t border-[#e8e4dc] dark:border-[#23201c] animate-fade-in">
          <div className="flex flex-col gap-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-lg font-serif font-medium text-[#111111] dark:text-[#faf8f5] hover:text-gold transition-colors border-b border-[#e8e4dc]/40 dark:border-[#23201c]/40 pb-3"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="mt-auto">
            <a
              href={fiverrUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-center gap-3 w-full py-4 bg-[#111111] dark:bg-gold text-white dark:text-[#111111] font-bold uppercase tracking-widest text-xs rounded-full transition-all duration-300"
            >
              Hire Me on Fiverr
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
