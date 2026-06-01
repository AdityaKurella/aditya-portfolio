"use client";

import Image from "next/image";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export interface ProjectProp {
  title: string;
  description: string;
  tech: string[];
  image: string;
  demoUrl: string;
  githubUrl: string;
  caseStudyUrl: string;
}

const defaultProjects: ProjectProp[] = [
  {
    title: "Luxury Restaurant Showcase",
    description: "A responsive restaurant website with elegant UI, online menu, gallery, and reservation system.",
    tech: ["Next.js", "Tailwind CSS", "Framer Motion"],
    image: "/images/restaurant-showcase.png",
    demoUrl: "https://luxury-restaurant-showcase.vercel.app",
    githubUrl: "https://github.com/AdityaKurella/",
    caseStudyUrl: "#projects",
  },
  {
    title: "AI Business Dashboard",
    description: "AI-powered business dashboard to manage customers, invoices, revenue, and analytics.",
    tech: ["Next.js", "React", "Tailwind CSS", "Shadcn UI"],
    image: "/images/ai-business-dashboard.png",
    demoUrl: "https://ai-business-assistant-liard.vercel.app",
    githubUrl: "https://github.com/AdityaKurella/",
    caseStudyUrl: "#projects",
  },
  {
    title: "AI Resume Analyzer",
    description: "AI resume analyzer that checks ATS score and gives smart suggestions to improve resumes.",
    tech: ["Next.js", "Gemini API", "Tailwind CSS"],
    image: "/images/ai-resume-analyzer.png",
    demoUrl: "https://ai-resume-analyzer-lemon-theta.vercel.app",
    githubUrl: "https://github.com/AdityaKurella/",
    caseStudyUrl: "#projects",
  },
];

interface ProjectsComponentProps {
  projects?: ProjectProp[];
}

export default function Projects({ projects = defaultProjects }: ProjectsComponentProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.1 },
    },
  } as const;

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  } as const;

  return (
    <section id="projects" className="py-24 px-6 md:px-12 max-w-7xl mx-auto bg-[#faf8f5] dark:bg-[#090807]">
      {/* Section Header */}
      <div className="flex flex-row items-end justify-between mb-12 border-b border-[#e8e4dc]/60 dark:border-[#23201c]/60 pb-6">
        <div className="text-left">
          <span className="text-[10px] tracking-[0.3em] font-extrabold text-gold uppercase block mb-2">
            FEATURED PROJECTS
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#111111] dark:text-[#faf8f5]">
            Things I've Built
          </h2>
        </div>
        
        <a
          href="https://github.com/AdityaKurella/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#555555] dark:text-[#b0a89f] hover:text-gold dark:hover:text-gold transition-colors group mb-1.5"
        >
          View all projects
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
        </a>
      </div>

      {/* Grid of Clickable Cards */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10"
      >
        {projects.map((project, index) => (
          <motion.div
            key={index}
            variants={cardVariants}
            whileHover={{ y: -8 }}
            className="group block relative rounded-3xl border border-[#e8e4dc] dark:border-[#23201c] bg-[#fcfbfa] dark:bg-[#13110f] hover:border-gold dark:hover:border-gold transition-all duration-300 overflow-hidden shadow-sm hover:shadow-xl cursor-pointer"
          >
            {/* Click of the card area opens Live Demo */}
            <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="block p-5">
              {/* Image Container with zoom hover animation */}
              <div className="relative w-full aspect-[222/105] rounded-2xl border border-[#e8e4dc]/70 dark:border-[#23201c]/70 overflow-hidden bg-cream-dark/30 dark:bg-dark-card/30 mb-5">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                />
              </div>

              {/* Title & Description */}
              <div className="text-left">
                <h3 className="text-[17px] font-sans font-bold text-[#111111] dark:text-white leading-tight mb-2 group-hover:text-gold transition-colors">
                  {project.title}
                </h3>
                <p className="text-xs md:text-[13px] text-[#666666] dark:text-[#b0a89f] leading-relaxed mb-4 h-[3.75rem] overflow-hidden line-clamp-3">
                  {project.description}
                </p>
              </div>

              {/* Tech Badges */}
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tech.map((badge) => (
                  <span
                    key={badge}
                    className="text-[10px] font-sans font-semibold tracking-wider text-gold border border-gold/30 bg-gold/5 px-2.5 py-0.5 rounded-full"
                  >
                    {badge}
                  </span>
                ))}
              </div>
            </a>

            {/* Bottom Actions Row - Split clickable anchors */}
            <div className="flex items-center justify-between border-t border-[#e8e4dc]/60 dark:border-[#23201c]/60 px-5 py-4 text-xs font-bold uppercase tracking-wider bg-cream-dark/[0.1] dark:bg-black/[0.15]">
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#111111] dark:text-white hover:text-gold dark:hover:text-gold transition-colors"
              >
                Live Demo
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>

              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#555555] dark:text-[#b0a89f] hover:text-gold dark:hover:text-gold transition-colors group/link"
              >
                GitHub
                <ArrowRight className="w-3.5 h-3.5 group-hover/link:translate-x-0.5 transition-transform" />
              </a>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
