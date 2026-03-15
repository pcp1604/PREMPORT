import { motion } from 'motion/react';
import { Section } from '@/src/components/layout/Section';
import { Button } from '@/src/components/ui/button';
import { portfolioData } from '@/src/data/portfolio';
import { Github, Linkedin, MessageCircle, Send, Mail } from 'lucide-react';

export function Contact() {
  const { hero } = portfolioData;

  return (
    <Section id="contact" className="py-32 md:py-48 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#6366f1]/10 rounded-full blur-[100px] opacity-50 pointer-events-none translate-y-1/2" />
      
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="bg-[#020617]/40 backdrop-blur-xl border border-[#0ea5e9]/20 p-12 rounded-3xl shadow-[0_0_30px_rgba(14,165,233,0.1)] relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-[#0ea5e9]/5 to-transparent pointer-events-none" />
          
          <div className="relative z-10">
            <h2 className="text-5xl md:text-7xl font-bold tracking-tighter text-white mb-8 leading-tight">
              Let's build impactful <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0ea5e9] to-[#6366f1] drop-shadow-[0_0_10px_rgba(14,165,233,0.5)]">
                systems together.
              </span>
            </h2>
            
            <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto font-mono text-sm">
              {'>'} System ready for new connections. Awaiting input...
            </p>

            <form className="max-w-md mx-auto mb-12 space-y-4 text-left">
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-mono text-[#0ea5e9]">Name_</label>
                <input 
                  type="text" 
                  id="name" 
                  className="w-full bg-[#020617]/50 border border-[#6366f1]/30 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-[#0ea5e9] focus:ring-1 focus:ring-[#0ea5e9] transition-all shadow-[0_0_0_rgba(14,165,233,0)] focus:shadow-[0_0_15px_rgba(14,165,233,0.3)]"
                  placeholder="Enter your designation"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-mono text-[#0ea5e9]">Email_</label>
                <input 
                  type="email" 
                  id="email" 
                  className="w-full bg-[#020617]/50 border border-[#6366f1]/30 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-[#0ea5e9] focus:ring-1 focus:ring-[#0ea5e9] transition-all shadow-[0_0_0_rgba(14,165,233,0)] focus:shadow-[0_0_15px_rgba(14,165,233,0.3)]"
                  placeholder="Establish secure channel"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-mono text-[#0ea5e9]">Message_</label>
                <textarea 
                  id="message" 
                  rows={4}
                  className="w-full bg-[#020617]/50 border border-[#6366f1]/30 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-[#0ea5e9] focus:ring-1 focus:ring-[#0ea5e9] transition-all shadow-[0_0_0_rgba(14,165,233,0)] focus:shadow-[0_0_15px_rgba(14,165,233,0.3)] resize-none"
                  placeholder="Transmit data..."
                />
              </div>
              <Button className="w-full h-12 text-lg rounded-lg group shadow-[0_0_20px_rgba(14,165,233,0.3)] bg-[#0ea5e9] hover:bg-[#38bdf8] text-[#020617] transition-all">
                Execute Transmission
                <Send className="ml-2 h-4 w-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
              </Button>
            </form>

            <div className="flex items-center justify-center gap-4 pt-8 border-t border-[#6366f1]/20">
              <a
                href={hero.links.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-[#020617] border border-[#6366f1]/30 text-gray-400 hover:text-[#22c55e] hover:bg-[#22c55e]/10 hover:border-[#22c55e]/50 hover:shadow-[0_0_15px_rgba(34,197,94,0.3)] transition-all duration-300"
                title="WhatsApp"
              >
                <MessageCircle className="w-5 h-5" />
              </a>
                <a
                  href={hero.links.email}
                  className="p-4 rounded-full bg-[#020617] border border-[#6366f1]/30 text-gray-400 hover:text-[#0ea5e9] hover:bg-[#0ea5e9]/10 hover:border-[#0ea5e9]/50 hover:shadow-[0_0_15px_rgba(14,165,233,0.3)] transition-all duration-300"
                >
                  <Mail className="w-6 h-6" />
                </a>
                <a
                  href={hero.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-full bg-[#020617] border border-[#6366f1]/30 text-gray-400 hover:text-[#0ea5e9] hover:bg-[#0ea5e9]/10 hover:border-[#0ea5e9]/50 hover:shadow-[0_0_15px_rgba(14,165,233,0.3)] transition-all duration-300"
                >
                  <Linkedin className="w-6 h-6" />
                </a>
                <a
                  href={hero.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-full bg-[#020617] border border-[#6366f1]/30 text-gray-400 hover:text-[#0ea5e9] hover:bg-[#0ea5e9]/10 hover:border-[#0ea5e9]/50 hover:shadow-[0_0_15px_rgba(14,165,233,0.3)] transition-all duration-300"
                >
                  <Github className="w-6 h-6" />
                </a>
              </div>
          </div>
        </motion.div>
      </div>
    </Section>
  );
}
