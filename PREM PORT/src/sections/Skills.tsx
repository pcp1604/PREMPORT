import { motion } from 'motion/react';
import { Section } from '@/src/components/layout/Section';
import { portfolioData } from '@/src/data/portfolio';
import { Badge } from '@/src/components/ui/badge';
import { Code2, Settings, Target, Megaphone, Network } from 'lucide-react';

export function Skills() {
  const categories = [
    {
      title: "Product Management",
      icon: <Target className="w-6 h-6 text-[#0ea5e9]" />,
      skills: portfolioData.skills.productManagement
    },
    {
      title: "Technical",
      icon: <Code2 className="w-6 h-6 text-[#22c55e]" />,
      skills: portfolioData.skills.technical
    },
    {
      title: "Marketing",
      icon: <Megaphone className="w-6 h-6 text-[#6366f1]" />,
      skills: portfolioData.skills.marketing
    },
    {
      title: "Tools & Platforms",
      icon: <Settings className="w-6 h-6 text-[#38bdf8]" />,
      skills: portfolioData.skills.tools
    }
  ];

  return (
    <Section id="skills" title="Skills & Expertise" subtitle="A blend of product strategy, technical acumen, and data-driven decision making.">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
        {/* Decorative Neural Lines */}
        <div className="absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#6366f1]/30 to-transparent hidden lg:block" />
        <div className="absolute top-0 bottom-0 left-1/2 w-px bg-gradient-to-b from-transparent via-[#0ea5e9]/30 to-transparent hidden lg:block" />

        {categories.map((category, index) => (
          <motion.div
            key={category.title}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="group relative"
          >
            {/* Connection Node */}
            <div className="absolute -top-2 -left-2 w-4 h-4 rounded-full bg-[#020617] border-2 border-[#0ea5e9] z-20 hidden lg:block shadow-[0_0_10px_#0ea5e9]" />
            
            <div className="h-full p-8 rounded-3xl bg-[#020617]/60 backdrop-blur-md border border-[#6366f1]/20 hover:border-[#0ea5e9]/50 transition-all duration-300 relative overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.5)] hover:shadow-[0_0_25px_rgba(14,165,233,0.15)]">
              <div className="absolute inset-0 bg-gradient-to-br from-[#0ea5e9]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative z-10">
                <div className="p-4 bg-[#0ea5e9]/10 rounded-2xl inline-flex mb-6 border border-[#0ea5e9]/20 group-hover:scale-110 transition-transform duration-300">
                  {category.icon}
                </div>
                
                <h3 className="text-xl font-bold text-white mb-6 tracking-tight flex items-center gap-2">
                  <Network className="w-4 h-4 text-[#6366f1]" />
                  {category.title}
                </h3>
                
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <Badge 
                      key={skill} 
                      variant="secondary" 
                      className="px-3 py-1.5 text-xs font-mono bg-[#6366f1]/10 text-gray-300 hover:text-[#0ea5e9] hover:bg-[#0ea5e9]/20 transition-colors border border-[#6366f1]/30 hover:border-[#0ea5e9]/50"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
