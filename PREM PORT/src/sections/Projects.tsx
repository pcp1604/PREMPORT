import { motion } from 'motion/react';
import { Section } from '@/src/components/layout/Section';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/src/components/ui/card';
import { Badge } from '@/src/components/ui/badge';
import { portfolioData } from '@/src/data/portfolio';
import { ExternalLink, Github, Cpu } from 'lucide-react';

export function Projects() {
  return (
    <Section id="projects" title="Featured Projects" subtitle="Building AI-powered products and scalable SaaS systems.">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {portfolioData.projects.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7, delay: index * 0.15, ease: "easeOut" }}
            whileHover={{ y: -10, scale: 1.02 }}
            className="group h-full perspective-1000"
          >
            <Card className="h-full flex flex-col bg-[#020617]/40 backdrop-blur-xl transition-all duration-500 border border-[#6366f1]/20 hover:border-[#0ea5e9]/60 overflow-hidden relative shadow-[0_4px_20px_rgba(0,0,0,0.5)] hover:shadow-[0_0_30px_rgba(14,165,233,0.2)]">
              {/* Subtle Gradient Glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#0ea5e9]/10 via-transparent to-[#6366f1]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              {/* Top Tech Line */}
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#0ea5e9] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <CardHeader className="relative z-10 pb-4">
                <div className="flex justify-between items-start mb-4">
                  <div className="p-3 bg-[#0ea5e9]/10 rounded-xl border border-[#0ea5e9]/20 group-hover:bg-[#0ea5e9]/20 transition-colors">
                    <Cpu className="w-6 h-6 text-[#0ea5e9]" />
                  </div>
                  <div className="flex gap-3 text-gray-400">
                    <a href={portfolioData.hero.links.github} target="_blank" rel="noopener noreferrer" className="hover:text-[#0ea5e9] hover:drop-shadow-[0_0_8px_rgba(14,165,233,0.8)] transition-all">
                      <Github size={20} />
                    </a>
                    {project.link && (
                      <a href={project.link} target="_blank" rel="noopener noreferrer" className="hover:text-[#0ea5e9] hover:drop-shadow-[0_0_8px_rgba(14,165,233,0.8)] transition-all">
                        <ExternalLink size={20} />
                      </a>
                    )}
                  </div>
                </div>
                <CardTitle className="text-xl font-bold text-white group-hover:text-[#0ea5e9] transition-colors drop-shadow-md">
                  {project.title}
                </CardTitle>
                <CardDescription className="text-gray-400 mt-2 line-clamp-3">
                  {project.description}
                </CardDescription>
              </CardHeader>
              
              <CardContent className="relative z-10 flex-1 flex flex-col justify-between">
                <ul className="space-y-2 mb-6 text-sm text-gray-300">
                  {project.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-[#22c55e] mt-1 font-mono">{'>'}</span>
                      {feature}
                    </li>
                  ))}
                </ul>
                
                <div className="flex flex-wrap gap-2 mt-auto pt-4 border-t border-[#6366f1]/20">
                  {project.tech.map((tech) => (
                    <Badge key={tech} variant="secondary" className="font-mono text-[10px] uppercase tracking-wider bg-[#6366f1]/10 text-[#0ea5e9] border border-[#6366f1]/30 group-hover:border-[#0ea5e9]/50 transition-colors">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
