import { portfolioData } from '@/src/data/portfolio';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#020617] py-12 relative z-10">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2 text-gray-400">
          <span className="text-xl font-bold tracking-tighter text-white">
            Prem<span className="text-[#0ea5e9]">.</span>
          </span>
          <span className="text-sm ml-4">
            © {currentYear} {portfolioData.hero.name}. All rights reserved.
          </span>
        </div>
        
        <div className="flex items-center gap-6 text-sm text-gray-500">
          <a href={portfolioData.hero.links.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-[#0ea5e9] transition-colors">
            LinkedIn
          </a>
          <a href={portfolioData.hero.links.github} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
            GitHub
          </a>
          <a href={portfolioData.hero.links.email} className="hover:text-[#0ea5e9] transition-colors">
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
