"use client";

import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function GridSections() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.1 },
    },
  } as const;

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
  } as const;

  const services = [
    { num: "01", name: "Business Websites", desc: "Modern and professional websites for your brand." },
    { num: "02", name: "Landing Pages", desc: "High-converting landing pages that generate leads." },
    { num: "03", name: "AI Dashboards", desc: "Smart dashboards with AI insights and analytics." },
    { num: "04", name: "Portfolio Websites", desc: "Creative and responsive portfolio websites to showcase work." },
    { num: "05", name: "Website Redesign", desc: "Redesigning websites to make them modern and fast." },
    { num: "06", name: "Next.js Development", desc: "Fast, scalable, and SEO-friendly web applications." },
  ];

  const techStack = [
    {
      name: "Next.js",
      icon: (
        <svg className="w-5 h-5 dark:invert" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 0c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm4.186 16.59l-4.733-6.103v5.679h-1.229v-8.167h1.096l4.636 5.965v-5.965h1.23v8.167h-1.001z"/>
        </svg>
      ),
    },
    {
      name: "React",
      icon: (
        <svg className="w-5 h-5 text-sky-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <circle cx="12" cy="12" r="2"/>
          <path d="M12 7a26.24 26.24 0 0110 5 26.24 26.24 0 01-10 5A26.24 26.24 0 012 12a26.24 26.24 0 0110-5zm0-5a26.24 26.24 0 015 10 26.24 26.24 0 01-5 10 26.24 26.24 0 01-5-10 26.24 26.24 0 015-10z"/>
        </svg>
      ),
    },
    {
      name: "Tailwind CSS",
      icon: (
        <svg className="w-5 h-5 text-teal-400" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6.001 12z"/>
        </svg>
      ),
    },
    {
      name: "TypeScript",
      icon: (
        <svg className="w-5 h-5 text-blue-500 rounded" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M11.996 0A12.006 12.006 0 000 12a12.006 12.006 0 0012 12 12.006 12.006 0 0012-12A12.006 12.006 0 0012 0zm5.666 18.174c-.208.361-.486.671-.832.928-.348.257-.75.451-1.206.583-.456.13-1.026.195-1.71.195-.78 0-1.424-.112-1.932-.338a4.426 4.426 0 01-1.442-.958c-.394-.413-.676-.906-.845-1.478l1.642-.958c.118.369.317.671.597.907.28.236.634.354 1.062.354.341 0 .618-.08.829-.24a.8.8 0 00.317-.655c0-.18-.048-.328-.146-.442a1.36 1.36 0 00-.471-.322c-.218-.098-.567-.225-1.047-.38a5.215 5.215 0 01-1.892-.916c-.452-.379-.679-.906-.679-1.581 0-.466.115-.873.344-1.221a2.8 2.8 0 01.998-.916c.435-.24.99-.36 1.664-.36.727 0 1.328.118 1.8.354.472.236.837.558 1.096.966a3.57 3.57 0 01.536 1.319l-1.597.664c-.11-.295-.27-.521-.48-.679a1.08 1.08 0 00-.638-.236c-.318 0-.573.082-.764.246-.192.164-.288.373-.288.627 0 .188.056.344.168.468.113.123.31.242.593.355.282.112.716.25 1.301.413a4.7 4.7 0 011.832.845c.42.361.63.856.63 1.485 0 .548-.137 1.012-.412 1.392zm-7.608-.135a5.53 5.53 0 01-1.879.33c-.792 0-1.442-.116-1.949-.347a3.58 3.58 0 01-1.353-.948 4.25 4.25 0 01-.818-1.393h3.51v-1.394h-3.64c.036-.502.165-.945.388-1.327.222-.382.529-.684.92-.906.39-.222.868-.333 1.433-.333.673 0 1.25.132 1.733.398l-.488 1.403c-.347-.199-.733-.298-1.157-.298-.444 0-.796.113-1.056.338a1.3 1.3 0 00-.458.827h3.693l-.407 1.583H5.166a2.22 2.22 0 00.569.932c.28.28.665.42 1.156.42.457 0 .864-.108 1.218-.323l.345 1.378z"/>
        </svg>
      ),
    },
    {
      name: "PostgreSQL",
      icon: (
        <svg className="w-5 h-5 text-indigo-400" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M12.015 0a12.015 12.015 0 100 24.03 12.015 12.015 0 000-24.03zm0 2.203c4.135 0 7.644 2.68 8.91 6.425a8.775 8.775 0 00-6.195-2.023c-1.82 0-3.328.647-4.498 1.835-1.17-1.188-2.678-1.835-4.498-1.835a8.775 8.775 0 00-6.195 2.023 9.615 9.615 0 018.91-6.425zm0 19.624a7.42 7.42 0 01-5.183-2.091 1.636 1.636 0 01.352-1.393c.319-.387.822-.613 1.332-.613h7.002c.51 0 1.013.226 1.332.613a1.636 1.636 0 01.35 1.393 7.42 7.42 0 01-5.185 2.091zm6.657-4.577h-.002c-.886 0-1.742-.397-2.316-1.092-.57-.69-1.377-1.09-2.274-1.09h-4.12c-.897 0-1.704.4-2.274 1.09-.574.695-1.43 1.092-2.316 1.092h-.002a9.6 9.6 0 01-1.347-4.858 9.61 9.61 0 019.593-9.593 9.61 9.61 0 019.593 9.593 9.6 9.6 0 01-1.347 4.858z"/>
        </svg>
      ),
    },
    {
      name: "Prisma",
      icon: (
        <svg className="w-5 h-5 text-indigo-500" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 0L1.76 6.01v11.98L12 24l10.24-6.01V6.01L12 0zm8.4 16.92L12 21.84l-8.4-4.92V7.08L12 2.16l8.4 4.92v9.84z"/>
        </svg>
      ),
    },
    {
      name: "Shadcn UI",
      icon: (
        <svg className="w-5 h-5 dark:invert" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 4L4 12l8 8 8-8-8-8z"/>
        </svg>
      ),
    },
    {
      name: "Vercel",
      icon: (
        <svg className="w-5 h-5 dark:invert" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M24 22.525H0L12 1.475l12 21.05z"/>
        </svg>
      ),
    },
    {
      name: "Git & GitHub",
      icon: (
        <svg className="w-5 h-5 dark:invert" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0012 2z"/>
        </svg>
      ),
    },
  ];

  const processSteps = [
    { num: "01", name: "Discovery", desc: "Understanding your goals and requirements." },
    { num: "02", name: "Design", desc: "Planning, wireframing and designing UI/UX." },
    { num: "03", name: "Develop", desc: "Building fast, responsive and scalable websites." },
    { num: "04", name: "Deploy", desc: "Testing, deploying and making it live." },
  ];

  return (
    <section id="services" className="py-24 px-6 md:px-12 max-w-7xl mx-auto border-t border-[#e8e4dc]/60 dark:border-[#23201c]/60 bg-[#faf8f5] dark:bg-[#090807]">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-0 lg:divide-x lg:divide-[#e8e4dc] lg:dark:divide-[#23201c]"
      >
        {/* Column 1: Services I Offer */}
        <div className="lg:pr-10 text-left">
          <div className="mb-10">
            <span className="text-[10px] tracking-[0.3em] font-extrabold text-gold uppercase block mb-2">
              SERVICES I OFFER
            </span>
            <h2 className="font-serif text-3xl font-bold text-[#111111] dark:text-[#faf8f5]">
              What I Do
            </h2>
          </div>

          <div className="flex flex-col gap-8 mb-10">
            {services.map((service, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="flex items-start gap-4 group"
              >
                <span className="flex-shrink-0 w-8 h-8 rounded-full border border-[#e8e4dc] dark:border-[#23201c] group-hover:border-gold group-hover:bg-gold/5 flex items-center justify-center text-xs font-bold text-gold transition-all duration-300">
                  {service.num}
                </span>
                <div>
                  <h3 className="text-sm font-sans font-bold text-[#111111] dark:text-white mb-1 group-hover:text-gold transition-colors">
                    {service.name}
                  </h3>
                  <p className="text-xs md:text-[13px] text-[#666666] dark:text-[#b0a89f] leading-relaxed">
                    {service.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div variants={itemVariants}>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-[#e8e4dc] dark:border-[#23201c] hover:border-gold dark:hover:border-gold hover:bg-[#111111] dark:hover:bg-gold text-[#555555] dark:text-[#b0a89f] hover:text-white dark:hover:text-[#111111] text-[10px] font-bold uppercase tracking-widest transition-all duration-300 group"
            >
              View All Services
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1.5 transition-transform" />
            </a>
          </motion.div>
        </div>

        {/* Column 2: Tech Stack */}
        <div className="lg:px-10 text-left">
          <div className="mb-10">
            <span className="text-[10px] tracking-[0.3em] font-extrabold text-gold uppercase block mb-2">
              TECH STACK
            </span>
            <h2 className="font-serif text-3xl font-bold text-[#111111] dark:text-[#faf8f5]">
              My Arsenal
            </h2>
          </div>

          <div className="grid grid-cols-3 gap-y-8 gap-x-4 mb-10">
            {techStack.map((tech, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -4 }}
                className="flex flex-col items-center justify-center p-4 rounded-2xl border border-[#e8e4dc] dark:border-[#23201c] bg-[#fcfbfa] dark:bg-[#13110f] hover:border-gold dark:hover:border-gold hover:shadow-md transition-all duration-300 text-center"
              >
                <div className="w-9 h-9 rounded-xl border border-[#e8e4dc]/50 dark:border-[#23201c]/50 bg-cream-dark/10 dark:bg-dark-card/20 flex items-center justify-center text-[#555555] dark:text-[#b0a89f] mb-3 group-hover:text-gold transition-colors">
                  {tech.icon}
                </div>
                <span className="text-[10px] font-sans font-bold tracking-wide text-[#555555] dark:text-[#b0a89f]">
                  {tech.name}
                </span>
              </motion.div>
            ))}
          </div>

          <motion.div variants={itemVariants}>
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-[#e8e4dc] dark:border-[#23201c] hover:border-gold dark:hover:border-gold hover:bg-[#111111] dark:hover:bg-gold text-[#555555] dark:text-[#b0a89f] hover:text-white dark:hover:text-[#111111] text-[10px] font-bold uppercase tracking-widest transition-all duration-300 group"
            >
              View My Stack
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1.5 transition-transform" />
            </a>
          </motion.div>
        </div>

        {/* Column 3: My Process */}
        <div className="lg:pl-10 text-left">
          <div className="mb-10">
            <span className="text-[10px] tracking-[0.3em] font-extrabold text-gold uppercase block mb-2">
              MY PROCESS
            </span>
            <h2 className="font-serif text-3xl font-bold text-[#111111] dark:text-[#faf8f5]">
              How I Work
            </h2>
          </div>

          <div className="flex flex-col gap-8 mb-10">
            {processSteps.map((step, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="flex items-start gap-4 group"
              >
                <span className="flex-shrink-0 w-8 h-8 rounded-full border border-[#e8e4dc] dark:border-[#23201c] group-hover:border-gold group-hover:bg-gold/5 flex items-center justify-center text-xs font-bold text-gold transition-all duration-300">
                  {step.num}
                </span>
                <div>
                  <h3 className="text-sm font-sans font-bold text-[#111111] dark:text-white mb-1 group-hover:text-gold transition-colors">
                    {step.name}
                  </h3>
                  <p className="text-xs md:text-[13px] text-[#666666] dark:text-[#b0a89f] leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div variants={itemVariants}>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-[#e8e4dc] dark:border-[#23201c] hover:border-gold dark:hover:border-gold hover:bg-[#111111] dark:hover:bg-gold text-[#555555] dark:text-[#b0a89f] hover:text-white dark:hover:text-[#111111] text-[10px] font-bold uppercase tracking-widest transition-all duration-300 group"
            >
              My Process
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1.5 transition-transform" />
            </a>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
