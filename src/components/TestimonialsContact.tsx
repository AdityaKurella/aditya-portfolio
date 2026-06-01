"use client";

import Image from "next/image";
import { ArrowUpRight, Mail } from "lucide-react";
import { motion } from "framer-motion";

export default function TestimonialsContact() {
  const containerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
  } as const;

  const fiverrUrl = "https://www.fiverr.com/shivaaditya227?public_mode=true";
  const whatsappUrl = "https://wa.me/918374591885";
  const emailUrl = "mailto:shivaaditya227@gmail.com";

  return (
    <section
      id="testimonials"
      className="py-16 px-6 md:px-12 max-w-7xl mx-auto bg-[#faf8f5] dark:bg-[#090807]"
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 rounded-[2.5rem] border border-[#e8e4dc] dark:border-[#23201c] bg-[#fcfbfa]/60 dark:bg-[#13110f]/40 p-8 md:p-12 overflow-hidden shadow-sm"
      >
        {/* Left Side: Testimonials */}
        <div className="lg:col-span-5 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#e8e4dc] dark:border-[#23201c] pb-8 lg:pb-0 lg:pr-12 text-left">
          <div>
            <span className="text-[10px] tracking-[0.3em] font-extrabold text-gold uppercase block mb-6">
              WHAT CLIENTS SAY
            </span>

            {/* Quote Icon */}
            <span className="font-serif text-8xl leading-none text-gold/30 -mt-6 block select-none">
              “
            </span>

            {/* Testimonial Quote */}
            <p className="font-serif text-xl sm:text-2xl text-[#111111] dark:text-[#faf8f5] italic leading-relaxed -mt-6 mb-8 font-light">
              Aditya is an amazing developer! He delivered a modern, responsive website that exceeded my expectations. Highly recommended! ⭐
            </p>
          </div>

          {/* Client Details & Pagination */}
          <div className="flex flex-col gap-6 mt-auto">
            <div className="flex items-center gap-4">
              <div className="w-11 h-11 rounded-full border border-gold/40 text-gold bg-gold/10 flex items-center justify-center font-bold text-sm tracking-wide shadow-sm">
                RS
              </div>
              <div className="flex flex-col text-left">
                <span className="font-sans font-bold text-sm text-[#111111] dark:text-white">
                  Rohit Sharma
                </span>
                <span className="text-xs text-[#666666] dark:text-[#b0a89f] font-medium">
                  Founder, Foodie House
                </span>
              </div>
            </div>

            {/* Testimonial dot navigation */}
            <div className="flex items-center gap-2">
              <span className="w-6 h-1.5 rounded-full bg-gold"></span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#e8e4dc] dark:bg-[#23201c] hover:bg-gold transition-colors cursor-pointer"></span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#e8e4dc] dark:bg-[#23201c] hover:bg-gold transition-colors cursor-pointer"></span>
            </div>
          </div>
        </div>

        {/* Right Side: Contact CTA & Workspace */}
        <div id="contact" className="lg:col-span-7 flex flex-col md:flex-row justify-between lg:pl-12 gap-8 md:gap-4 items-center text-left">
          {/* CTA & Buttons */}
          <div className="flex-1 flex flex-col justify-center max-w-md">
            <h2 className="font-serif text-3.5xl sm:text-4xl font-bold tracking-tight text-[#111111] dark:text-[#faf8f5] leading-tight mb-3">
              Have a project in mind?
            </h2>
            <p className="font-serif text-2xl font-light text-gold mb-4">
              Let’s build something amazing together.
            </p>
            <p className="text-xs md:text-[13px] text-[#666666] dark:text-[#b0a89f] leading-relaxed mb-8 font-medium">
              I'm available for freelance projects and full-time opportunities.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col gap-3 items-stretch">
              {/* Fiverr button */}
              <a
                href={fiverrUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-4 bg-[#111111] dark:bg-[#faf8f5] hover:bg-gold dark:hover:bg-gold text-[#faf8f5] dark:text-[#111111] hover:text-white dark:hover:text-white text-xs font-bold uppercase tracking-widest rounded-full transition-all duration-300 shadow-md group"
              >
                Hire Me on Fiverr
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>

              <div className="grid grid-cols-2 gap-3">
                {/* WhatsApp button */}
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3.5 bg-transparent border border-[#e8e4dc] dark:border-[#23201c] hover:border-gold dark:hover:border-gold hover:bg-[#faf8f5] dark:hover:bg-dark-card text-[#111111] dark:text-white text-xs font-bold uppercase tracking-wider rounded-full transition-all duration-300"
                >
                  WhatsApp
                </a>

                {/* Email button */}
                <a
                  href={emailUrl}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3.5 bg-transparent border border-[#e8e4dc] dark:border-[#23201c] hover:border-gold dark:hover:border-gold hover:bg-[#faf8f5] dark:hover:bg-dark-card text-[#111111] dark:text-white text-xs font-bold uppercase tracking-wider rounded-full transition-all duration-300"
                >
                  <Mail className="w-3.5 h-3.5 text-[#555555] dark:text-[#b0a89f]" />
                  Email Me
                </a>
              </div>
            </div>
          </div>

          {/* Workspace mockup image */}
          <div className="relative w-full max-w-[200px] aspect-[5/3] md:aspect-[3/4] lg:aspect-[5/3] rounded-3xl border border-[#e8e4dc]/70 dark:border-[#23201c]/70 overflow-hidden shadow-md flex-shrink-0 bg-cream-dark/20 dark:bg-dark-card/20 self-center">
            <Image
              src="/images/workspace.jpg"
              alt="Workspace Mockup"
              fill
              sizes="(max-width: 768px) 100vw, 200px"
              className="object-cover"
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
}
