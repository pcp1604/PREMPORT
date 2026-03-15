import { motion } from 'motion/react';
import { Section } from '@/src/components/layout/Section';
import { portfolioData } from '@/src/data/portfolio';
import { Activity } from 'lucide-react';

export function Experience() {
  return (
    <Section id="experience" title="Professional Experience" subtitle="A track record of building products and driving growth.">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
        {portfolioData.experience.map((exp, index) => (
          <motion.div
            key={exp.id}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ 
              opacity: [0, 1, 0.2, 1, 0.8, 1], 
              x: [-20, 15, -10, 5, -2, 0],
              y: [10, -5, 5, -2, 0],
              skewX: [15, -10, 5, -2, 0],
            }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: index * 0.15, ease: "easeOut" }}
            className="relative group h-full"
          >
            {/* Floating Container */}
            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{
                duration: 4 + (index % 3),
                repeat: Infinity,
                ease: "easeInOut",
                delay: index * 0.2
              }}
              className="h-full"
            >
              <div className="bg-[#020617]/60 backdrop-blur-xl border border-[#6366f1]/20 rounded-2xl p-6 md:p-8 hover:border-[#0ea5e9]/50 transition-all duration-300 shadow-[0_4px_20px_rgba(0,0,0,0.5)] hover:shadow-[0_0_25px_rgba(14,165,233,0.15)] flex flex-col h-full relative overflow-hidden">
                
                {/* Glitch hover effect overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#0ea5e9]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 mix-blend-overlay pointer-events-none" />
                
                <div className="relative z-10 flex flex-col h-full">
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-4 gap-4">
                    <h3 className="text-xl font-bold text-white leading-tight group-hover:text-[#0ea5e9] transition-colors">{exp.title}</h3>
                    <span className="text-[#0ea5e9] font-mono text-xs md:text-sm font-semibold bg-[#0ea5e9]/10 px-3 py-1.5 rounded-md border border-[#0ea5e9]/30 backdrop-blur-sm whitespace-nowrap flex items-center gap-2">
                      <Activity size={14} className="animate-pulse" />
                      {exp.duration}
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-2 text-gray-400 text-sm mb-6">
                    <span className="font-medium text-gray-300">{exp.company}</span>
                    <span className="text-[#6366f1]">•</span>
                    <span>{exp.location}</span>
                  </div>
                  
                  <ul className="space-y-3 text-gray-400 text-sm leading-relaxed flex-1">
                    {exp.responsibilities.map((resp, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-[#22c55e] mt-1 font-mono">{'>'}</span>
                        <span className="flex-1">{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
