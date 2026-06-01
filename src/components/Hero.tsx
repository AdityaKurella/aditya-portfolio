"use client";

import Image from "next/image";
import { ArrowRight, ArrowUpRight, Mail } from "lucide-react";
import { motion } from "framer-motion";

export default function Hero() {
  const socialLinks = {
    linkedin: "https://www.linkedin.com/in/aditya-kurella/",
    github: "https://github.com/AdityaKurella/",
    fiverr: "https://www.fiverr.com/shivaaditya227?public_mode=true",
    email: "mailto:shivaaditya227@gmail.com",
    whatsapp: "https://wa.me/918374591885",
  };

  return (
    <section
      id="home"
      className="relative min-h-screen pt-28 md:pt-36 pb-12 px-6 md:px-12 max-w-7xl mx-auto flex flex-col justify-center bg-[#faf8f5] dark:bg-[#090807] overflow-hidden"
    >
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left Side Copy */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="lg:col-span-6 flex flex-col justify-center sm:text-left text-left"
        >
          <span className="text-[10px] tracking-[0.3em] font-extrabold text-gold uppercase mb-3">
            HELLO, I'M
          </span>
          <h1 className="font-serif text-5xl sm:text-6xl md:text-7.5xl font-bold tracking-tight text-[#111111] dark:text-[#faf8f5] leading-[1.02] mb-6">
            Aditya Kurella<span className="text-gold">.</span>
          </h1>

          <p className="font-serif text-2xl sm:text-3.5xl text-[#222222] dark:text-[#e8e4dc] leading-relaxed font-light mb-6">
            I build modern websites, landing pages, and AI-powered web applications that help businesses grow online.
          </p>

          <p className="text-sm md:text-base text-[#666666] dark:text-[#b0a89f] leading-relaxed max-w-xl mb-9 font-medium">
            I create fast, responsive, and user-friendly digital experiences using Next.js, React, Tailwind CSS, and modern web technologies.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-12">
            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-[#111111] dark:bg-[#faf8f5] hover:bg-gold dark:hover:bg-gold text-[#faf8f5] dark:text-[#111111] hover:text-white dark:hover:text-white text-xs font-bold uppercase tracking-widest rounded-full transition-all duration-300 shadow-md hover:shadow-lg group"
            >
              View My Work
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
            </a>

            <a
              href={socialLinks.fiverr}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-transparent border border-[#e8e4dc] dark:border-[#23201c] hover:border-gold dark:hover:border-gold hover:bg-[#fcfbfa]/50 dark:hover:bg-[#13110f]/50 text-[#111111] dark:text-white text-xs font-bold uppercase tracking-widest rounded-full transition-all duration-300 group"
            >
              Hire Me
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform text-[#555555] dark:text-gray-400 group-hover:text-[#111111] dark:group-hover:text-white" />
            </a>
          </div>

          {/* Find me on */}
          <div className="flex flex-col gap-3">
            <span className="text-[10px] tracking-[0.25em] font-extrabold text-gold uppercase">
              FIND ME ON
            </span>
            <div className="flex items-center gap-4">
              {/* LinkedIn */}
              <a
                href={socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-[#e8e4dc] dark:border-[#23201c] flex items-center justify-center text-[#555555] dark:text-[#b0a89f] hover:text-[#111111] dark:hover:text-white hover:border-[#111111] dark:hover:border-white transition-all duration-300"
                aria-label="LinkedIn"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
              </a>

              {/* GitHub */}
              <a
                href={socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-[#e8e4dc] dark:border-[#23201c] flex items-center justify-center text-[#555555] dark:text-[#b0a89f] hover:text-[#111111] dark:hover:text-white hover:border-[#111111] dark:hover:border-white transition-all duration-300"
                aria-label="GitHub"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
              </a>

              {/* Fiverr */}
              <a
                href={socialLinks.fiverr}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-[#e8e4dc] dark:border-[#23201c] flex items-center justify-center text-[#555555] dark:text-[#b0a89f] hover:text-[#111111] dark:hover:text-white hover:border-[#111111] dark:hover:border-white transition-all duration-300"
                aria-label="Fiverr"
              >
                <svg className="w-4.5 h-4.5 fill-current" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
                  <path d="M428.7 114.7H312.3v34.1h29.5c11.9 0 17 8.5 17 22.2v92h-58.4v-92c0-13.8 5.1-22.2 17-22.2h29.5v-34.1H230.5v34.1h29.5c11.9 0 17 8.5 17 22.2v177.3c0 13.8-5.1 22.2-17 22.2H230.5v34.1h144.3c35.6 0 53.9-20.4 53.9-61.4v-112.5h29.5v-34.1h-29.5V171c0-37.5-11.9-56.3-42.5-56.3zm-308.2 0c-44.2 0-80 35.8-80 80v193c0 44.2 35.8 80 80 80h193c44.2 0 80-35.8 80-80v-193c0-44.2-35.8-80-80-80h-193zm162.8 245.5H233v-34.1h29.5c11.9 0 17-8.5 17-22.2V197.8h-48v92c0 13.8 5.1 22.2 17 22.2h29.5v34.1h-96v-34.1h29.5c11.9 0 17-8.5 17-22.2V197.8H210v-34.1h112.5v34.1h-29.5c-11.9 0-17 8.5-17 22.2v105.7c0 13.8 5.1 22.2 17 22.2h29.5v34.1z"/>
                </svg>
              </a>

              {/* Email */}
              <a
                href={socialLinks.email}
                className="w-10 h-10 rounded-full border border-[#e8e4dc] dark:border-[#23201c] flex items-center justify-center text-[#555555] dark:text-[#b0a89f] hover:text-[#111111] dark:hover:text-white hover:border-[#111111] dark:hover:border-white transition-all duration-300"
                aria-label="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Right Side Dominant Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
          className="lg:col-span-6 relative flex justify-center items-center h-full min-h-[400px] lg:min-h-[580px]"
        >
          {/* Premium Founder Frame Wrapper */}
          <div className="relative w-full max-w-[520px] p-3 rounded-[2.5rem] border border-[#e8e4dc]/50 dark:border-[#23201c]/50 bg-[#fcfbfa]/60 dark:bg-dark-card/30 shadow-2xl transition-all duration-500 hover:shadow-gold/10 hover:border-gold/30">
            {/* Main Portrait Card Container */}
            <div className="relative w-full aspect-square rounded-[2rem] border border-[#e8e4dc]/80 dark:border-[#23201c]/80 overflow-hidden group bg-cream-dark/30 dark:bg-dark-card/30">
              <Image
                src="/images/aditya-portrait.png"
                alt="Aditya Kurella"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
              />
              {/* Soft Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-60 pointer-events-none"></div>

              {/* Floating Translucent Status Badge */}
              <div className="absolute bottom-6 right-6 px-5 py-3 rounded-2xl glass-panel bg-black/60 dark:bg-black/70 border border-white/10 flex items-center gap-3.5 shadow-2xl backdrop-blur-md animate-bounce-slow">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                </span>
                <div className="flex flex-col text-left">
                  <span className="text-[10px] font-sans font-bold uppercase tracking-widest text-[#b0a89f]">
                    Available for freelance projects
                  </span>
                  <span className="text-[11px] font-sans font-semibold text-white">
                    Open to work
                  </span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
