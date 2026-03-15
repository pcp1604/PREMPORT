/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { Experience } from './sections/Experience';
import { Projects } from './sections/Projects';
import { CaseStudies } from './sections/CaseStudies';
import { Skills } from './sections/Skills';
import { Education } from './sections/Education';
import { Contact } from './sections/Contact';
import { DoodleBackground } from './components/DoodleBackground';
import { CustomCursor } from './components/CustomCursor';

export default function App() {
  return (
    <div className="min-h-screen bg-[#020617] text-white selection:bg-[#0ea5e9]/30 font-sans relative cursor-none">
      <CustomCursor />
      <DoodleBackground />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <CaseStudies />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

