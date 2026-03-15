import { motion } from 'motion/react';
import { Section } from '@/src/components/layout/Section';
import { portfolioData } from '@/src/data/portfolio';
import { BrainCircuit, Database, Network, Cpu } from 'lucide-react';

export function About() {
  const { hero } = portfolioData;

  return (
    <Section id="about" className="relative overflow-hidden">
      <div className="flex flex-col lg:flex-row items-center gap-16">
        
        {/* Text Content */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="flex-1 space-y-8"
        >
          <div>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-4">
              System Architecture
            </h2>
            <div className="h-1 w-20 bg-gradient-to-r from-[#0ea5e9] to-[#6366f1] rounded-full" />
          </div>
          
          <div className="space-y-6 text-lg text-gray-400 leading-relaxed">
            <p className="border-l-2 border-[#0ea5e9]/50 pl-4 bg-gradient-to-r from-[#0ea5e9]/5 to-transparent py-2">
              {hero.intro}
            </p>
            <p>
              My core processing unit is optimized for bridging the gap between complex AI algorithms and intuitive user experiences. I thrive in environments where data-driven insights meet creative problem-solving.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-4">
            {[
              { label: "AI Integration", icon: BrainCircuit, color: "text-[#0ea5e9]" },
              { label: "Data Analysis", icon: Database, color: "text-[#22c55e]" },
              { label: "Product Strategy", icon: Network, color: "text-[#6366f1]" },
              { label: "System Architecture", icon: Cpu, color: "text-[#38bdf8]" }
            ].map((item, idx) => (
              <div key={idx} className="flex items-center gap-3 p-4 rounded-xl bg-[#020617]/40 border border-white/5 backdrop-blur-sm hover:border-[#0ea5e9]/30 transition-colors group">
                <item.icon className={`w-6 h-6 ${item.color} group-hover:scale-110 transition-transform`} />
                <span className="text-sm font-medium text-gray-300 group-hover:text-white transition-colors">{item.label}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* AI Graphic / Data Visualization */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="flex-1 relative w-full aspect-square max-w-md mx-auto lg:max-w-none"
        >
          {/* Glowing background orb */}
          <div className="absolute inset-0 bg-gradient-to-tr from-[#6366f1]/20 to-[#0ea5e9]/20 rounded-full blur-[80px] animate-pulse" />
          
          {/* Central Core */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-[#020617] rounded-full border border-[#0ea5e9]/50 shadow-[0_0_30px_rgba(14,165,233,0.3)] flex items-center justify-center z-20">
            <BrainCircuit className="w-12 h-12 text-[#0ea5e9] animate-pulse" />
          </div>

          {/* Orbiting Nodes */}
          {[...Array(3)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute top-1/2 left-1/2 w-full h-full -translate-x-1/2 -translate-y-1/2 border border-white/5 rounded-full"
              style={{
                width: `${(i + 1) * 30}%`,
                height: `${(i + 1) * 30}%`,
              }}
              animate={{ rotate: i % 2 === 0 ? 360 : -360 }}
              transition={{
                duration: 20 + i * 10,
                repeat: Infinity,
                ease: "linear",
              }}
            >
              {/* Node on the orbit */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-[#020617] border border-[#6366f1] rounded-full shadow-[0_0_10px_rgba(99,102,241,0.5)]" />
              {i === 2 && (
                 <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-3 h-3 bg-[#020617] border border-[#22c55e] rounded-full shadow-[0_0_10px_rgba(34,197,94,0.5)]" />
              )}
            </motion.div>
          ))}

          {/* Connecting Lines (Static representation) */}
          <svg className="absolute inset-0 w-full h-full z-10 opacity-20" viewBox="0 0 100 100">
            <line x1="50" y1="50" x2="20" y2="20" stroke="#0ea5e9" strokeWidth="0.5" />
            <line x1="50" y1="50" x2="80" y2="20" stroke="#6366f1" strokeWidth="0.5" />
            <line x1="50" y1="50" x2="20" y2="80" stroke="#22c55e" strokeWidth="0.5" />
            <line x1="50" y1="50" x2="80" y2="80" stroke="#38bdf8" strokeWidth="0.5" />
          </svg>
        </motion.div>

      </div>
    </Section>
  );
}
