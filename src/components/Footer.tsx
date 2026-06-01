
import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = {
    linkedin: "https://www.linkedin.com/in/aditya-kurella/",
    github: "https://github.com/AdityaKurella/",
    fiverr: "https://www.fiverr.com/shivaaditya227?public_mode=true",
    email: "mailto:shivaaditya227@gmail.com",
    phone: "tel:+918374591885",
  };

  return (
    <footer className="w-full bg-[#faf8f5] dark:bg-[#090807] border-t border-[#e8e4dc]/70 dark:border-[#23201c]/70 pt-16 pb-8 px-6 md:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 items-start mb-12">
        {/* Branding (col-span-5) */}
        <div className="md:col-span-5 flex flex-col items-start gap-4 text-left">
          <div className="flex items-center gap-2.5">
            <span className="font-serif font-bold text-lg px-2 py-0.5 rounded border border-gold/40 text-gold bg-gold/5">
              AK
            </span>
            <span className="font-sans font-bold text-xs tracking-[0.25em] text-[#111111] dark:text-[#faf8f5]">
              ADITYA KURELLA
            </span>
          </div>
          <p className="text-xs md:text-sm text-[#666666] dark:text-[#b0a89f] leading-relaxed max-w-sm">
            Building modern websites and web applications that help businesses grow.
          </p>
        </div>

        {/* Quick Links (col-span-3) */}
        <div className="md:col-span-3 flex flex-col items-start gap-4 text-left">
          <h4 className="text-[10px] tracking-[0.25em] font-extrabold text-gold uppercase">
            QUICK LINKS
          </h4>
          <div className="flex flex-wrap md:flex-col gap-x-6 gap-y-2 text-xs font-semibold text-[#555555] dark:text-[#b0a89f]">
            <a href="#home" className="hover:text-gold transition-colors">Home</a>
            <a href="#about" className="hover:text-gold transition-colors">About</a>
            <a href="#projects" className="hover:text-gold transition-colors">Projects</a>
            <a href="#services" className="hover:text-gold transition-colors">Services</a>
            <a href={socialLinks.fiverr} target="_blank" rel="noopener noreferrer" className="hover:text-gold transition-colors text-gold">Hire Me on Fiverr</a>
          </div>
        </div>

        {/* Let's Connect (col-span-4) */}
        <div className="md:col-span-4 flex flex-col items-start gap-4 text-left">
          <h4 className="text-[10px] tracking-[0.25em] font-extrabold text-gold uppercase">
            LET'S CONNECT
          </h4>
          <div className="flex flex-col gap-3.5 text-xs text-[#555555] dark:text-[#b0a89f] font-semibold w-full">
            {/* Email */}
            <a
              href={socialLinks.email}
              className="flex items-center gap-2.5 hover:text-gold transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-gold" />
              shivaaditya227@gmail.com
            </a>

            {/* Phone */}
            <a
              href={socialLinks.phone}
              className="flex items-center gap-2.5 hover:text-gold transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-gold" />
              +91 83745 91885
            </a>

            {/* Location */}
            <div className="flex items-center gap-2.5 text-[#555555] dark:text-[#b0a89f]">
              <MapPin className="w-3.5 h-3.5 text-gold" />
              Tadepalligudem, Andhra Pradesh, India
            </div>
          </div>

          {/* Social icons */}
          <div className="flex items-center gap-4 mt-4">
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
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="max-w-7xl mx-auto h-[1px] bg-[#e8e4dc] dark:bg-[#23201c] mb-6"></div>

      {/* Copyright rows */}
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between text-[11px] font-semibold text-[#666666] dark:text-[#b0a89f] gap-4">
        <span>
          &copy; {currentYear} Aditya Kurella. All rights reserved.
        </span>
        <span className="flex items-center gap-1">
          Made with <span className="text-red-500 animate-pulse">❤️</span> {"using Next.js & Tailwind CSS"}
        </span>
      </div>
    </footer>
  );
}
