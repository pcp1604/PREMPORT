import { motion } from 'motion/react';
import { Section } from '@/src/components/layout/Section';
import { portfolioData } from '@/src/data/portfolio';
import { GraduationCap } from 'lucide-react';

export function Education() {
  const { education } = portfolioData;

  return (
    <Section id="education" title="Education" subtitle="Academic foundation in Artificial Intelligence and Data Science.">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.6 }}
        className="max-w-3xl mx-auto"
      >
        <div className="relative p-8 md:p-12 rounded-3xl bg-[#020617]/60 backdrop-blur-md border border-white/5 hover:border-[#0ea5e9]/50 transition-all duration-500 overflow-hidden group shadow-2xl">
          <div className="absolute inset-0 bg-gradient-to-br from-[#0ea5e9]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
          
          <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center gap-8">
            <div className="p-6 bg-[#0ea5e9]/10 rounded-full shrink-0">
              <GraduationCap className="w-12 h-12 text-[#0ea5e9]" />
            </div>
            
            <div className="flex-1">
              <h3 className="text-3xl font-bold text-white mb-2 tracking-tight">
                {education.degree}
              </h3>
              <p className="text-xl text-[#0ea5e9] font-medium mb-4">
                {education.major}
              </p>
              
              <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-6 text-gray-400">
                <span className="font-medium text-gray-300">{education.university}</span>
                <span className="hidden md:inline">•</span>
                <span>{education.graduation}</span>
                <span className="hidden md:inline">•</span>
                <span className="font-mono text-[#0ea5e9]">CGPA: {education.cgpa}</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </Section>
  );
}
