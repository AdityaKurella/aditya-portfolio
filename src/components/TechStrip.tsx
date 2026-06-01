"use client";

import { motion } from "framer-motion";

export default function TechStrip() {
  const techs = [
    { name: "Next.js" },
    { name: "React" },
    { name: "Tailwind CSS" },
    { name: "TypeScript" },
    { name: "PostgreSQL" },
    { name: "Prisma" },
    { name: "Shadcn UI" },
    { name: "Vercel" },
    { name: "Git & GitHub" },
  ];

  return (
    <div className="w-full bg-[#faf8f5] dark:bg-[#090807] border-y border-[#e8e4dc]/70 dark:border-[#23201c]/70 py-6 px-6 md:px-12">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 md:gap-8">
        {/* Strip Header */}
        <span className="text-[10px] tracking-[0.25em] font-extrabold text-gold uppercase whitespace-nowrap">
          TRUSTED TECHNOLOGIES
        </span>

        {/* Horizontal flex of tech names with gold bullet points */}
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
          {techs.map((tech, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="flex items-center gap-2 group cursor-default"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-gold/50 group-hover:bg-gold transition-colors"></span>
              <span className="text-xs tracking-wider font-semibold text-[#555555] dark:text-[#b0a89f] group-hover:text-[#111111] dark:group-hover:text-white transition-colors">
                {tech.name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
