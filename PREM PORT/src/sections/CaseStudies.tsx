import { motion } from 'motion/react';
import { Section } from '@/src/components/layout/Section';
import { portfolioData } from '@/src/data/portfolio';
import { ArrowUpRight, FileText } from 'lucide-react';

export function CaseStudies() {
  // Duplicate the array to create a seamless infinite loop
  // 4 sets ensure it's wide enough for any screen and we can animate by -25%
  const duplicatedCaseStudies = [
    ...portfolioData.caseStudies,
    ...portfolioData.caseStudies,
    ...portfolioData.caseStudies,
    ...portfolioData.caseStudies
  ];

  return (
    <Section id="case-studies" title="Product Case Studies" subtitle="Deep dives into product strategy, teardowns, and AI applications.">
      <div className="relative w-full max-w-[100vw] overflow-hidden -mx-6 px-6 md:-mx-12 md:px-12 mt-8">
        
        {/* Gradient Masks for smooth fade on edges */}
        <div className="absolute top-0 bottom-0 left-0 w-16 md:w-32 bg-gradient-to-r from-[#050505] to-transparent z-10 pointer-events-none" />
        <div className="absolute top-0 bottom-0 right-0 w-16 md:w-32 bg-gradient-to-l from-[#050505] to-transparent z-10 pointer-events-none" />

        <motion.div
          className="flex gap-6 md:gap-8 w-max py-4"
          animate={{ x: ["0%", "-25%"] }}
          transition={{
            repeat: Infinity,
            ease: "linear",
            duration: 25, // Adjust speed here
          }}
        >
          {duplicatedCaseStudies.map((study, index) => (
            <div
              key={`${study.id}-${index}`}
              className="w-[300px] md:w-[380px] flex-shrink-0 group"
            >
              <a
                href={study.link}
                target="_blank"
                rel="noopener noreferrer"
                className="block h-full p-6 rounded-2xl bg-[#020617]/60 backdrop-blur-md border border-white/5 hover:border-[#0ea5e9]/50 hover:bg-[#020617]/80 transition-all duration-300 relative overflow-hidden shadow-lg shadow-black/50"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-[#0ea5e9]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="flex flex-col h-full relative z-10">
                  <div className="flex items-start justify-between gap-4 mb-6">
                    <div className="p-3 rounded-xl bg-white/5 text-gray-400 group-hover:text-[#0ea5e9] group-hover:bg-[#0ea5e9]/10 transition-colors shrink-0">
                      <FileText size={24} />
                    </div>
                    <ArrowUpRight size={20} className="text-gray-500 group-hover:text-[#0ea5e9] group-hover:-translate-y-1 group-hover:translate-x-1 transition-all shrink-0" />
                  </div>
                  <h3 className="text-lg font-semibold text-white group-hover:text-[#0ea5e9] transition-colors mt-auto leading-snug">
                    {study.title}
                  </h3>
                </div>
              </a>
            </div>
          ))}
        </motion.div>
      </div>
    </Section>
  );
}
