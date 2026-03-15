import { motion } from 'motion/react';
import { Button } from '@/src/components/ui/button';
import { portfolioData } from '@/src/data/portfolio';
import { ArrowRight, Download, Linkedin, Mail, Terminal } from 'lucide-react';
import { PDFDownloadLink } from '@react-pdf/renderer';
import { ResumePDF } from '@/src/components/ResumePDF';
import { useEffect, useState } from 'react';

export function Hero() {
  const { hero } = portfolioData;
  const [isClient, setIsClient] = useState(false);
  const [text, setText] = useState('');
  const fullText = "> Initializing AI Portfolio...\n> Loading Projects...\n> AI Engineer | Product Builder";

  useEffect(() => {
    setIsClient(true);
    let i = 0;
    const timer = setInterval(() => {
      setText(fullText.slice(0, i));
      i++;
      if (i > fullText.length) clearInterval(timer);
    }, 50);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="home" className="relative pt-40 pb-24 md:pt-52 md:pb-32 overflow-hidden min-h-screen flex items-center">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#0ea5e9]/10 rounded-full blur-[120px] opacity-50 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0ea5e9]/10 border border-[#0ea5e9]/30 text-[#0ea5e9] text-sm font-medium mb-8 shadow-[0_0_15px_rgba(14,165,233,0.3)]"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#0ea5e9] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#38bdf8]"></span>
            </span>
            System Online: Available for new opportunities
          </motion.div>

          <div className="mb-6 font-mono text-sm md:text-base text-[#22c55e] h-[80px] whitespace-pre-line flex items-start">
            <Terminal size={16} className="mr-2 mt-1 shrink-0" />
            <span>{text}<span className="animate-pulse">_</span></span>
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter text-white mb-6 leading-[1.1] drop-shadow-[0_0_15px_rgba(255,255,255,0.1)]">
            {hero.name}
          </h1>
          
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-medium text-transparent bg-clip-text bg-gradient-to-r from-[#0ea5e9] to-[#6366f1] mb-8 max-w-3xl">
            {hero.headline}
          </h2>
          
          <p className="text-lg md:text-xl text-gray-400 mb-12 max-w-2xl leading-relaxed border-l-2 border-[#6366f1]/50 pl-4 bg-gradient-to-r from-[#6366f1]/5 to-transparent py-2">
            {hero.intro}
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <Button size="lg" className="gap-2 group bg-[#0ea5e9] hover:bg-[#38bdf8] text-[#020617] shadow-[0_0_20px_rgba(14,165,233,0.4)] transition-all" asChild>
              <a href={hero.links.linkedin} target="_blank" rel="noopener noreferrer">
                <Linkedin size={18} />
                Connect Protocol
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </Button>
            
            {isClient ? (
              <PDFDownloadLink 
                document={<ResumePDF />} 
                fileName="Prem_Patil_Resume.pdf"
                className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-[#6366f1]/30 bg-[#6366f1]/10 hover:bg-[#6366f1]/20 hover:shadow-[0_0_15px_rgba(99,102,241,0.3)] text-white h-11 px-8 gap-2 backdrop-blur-sm"
              >
                {({ loading }) => (
                  <>
                    <Download size={18} />
                    {loading ? 'Compiling Data...' : 'Download Resume'}
                  </>
                )}
              </PDFDownloadLink>
            ) : (
              <Button size="lg" variant="outline" className="gap-2 border-[#6366f1]/30 bg-[#6366f1]/10 text-white" disabled>
                <Download size={18} />
                Initializing...
              </Button>
            )}

            <Button size="lg" variant="ghost" className="gap-2 hover:bg-white/5 hover:text-[#0ea5e9] transition-colors" asChild>
              <a href={hero.links.email}>
                <Mail size={18} />
                Initialize Contact
              </a>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
