import { useState } from 'react';
import { useLenis } from './hooks/useLenis';
import { AmbientBackdrop } from './components/AmbientBackdrop';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { LetsConnectModal } from './components/LetsConnectModal';
import { CursorProvider } from './context/CursorContext';
import { CustomCursor } from './components/CustomCursor';

// Sections
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { Projects } from './sections/Projects';
import { Skills } from './sections/Skills';
import { Experience } from './sections/Experience';
import { Achievements } from './sections/Achievements';
import { CurrentlyBuilding } from './sections/CurrentlyBuilding';
import { Contact } from './sections/Contact';

export function App() {
  // Initialize Lenis smooth inertia scrolling
  useLenis();

  // State for Let's Connect interaction modal
  const [isConnectOpen, setIsConnectOpen] = useState(false);

  const handleOpenConnect = () => {
    setIsConnectOpen(true);
  };

  const handleCloseConnect = () => {
    setIsConnectOpen(false);
  };

  return (
    <CursorProvider>
      <div className="relative min-h-screen w-full max-w-[100vw] overflow-x-hidden bg-[#090A0F] text-zinc-100 selection:bg-emerald-500/25 selection:text-emerald-300">
        {/* Minimal Custom Glowing Orb Cursor with Navigation Morphing */}
        <CustomCursor />

        {/* Subtle Ambient Atmosphere & 3D Interactive Curve */}
        <AmbientBackdrop />

        {/* Global Navigation */}
        <Navbar />

      {/* Main Content Sections */}
      <main className="relative z-10">
        <Hero onOpenConnect={handleOpenConnect} />
        <About />
        <Projects />
        <Skills />
        <Experience />
        <Achievements />
        <CurrentlyBuilding />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />

      {/* Let's Connect Interactive Dialog Modal */}
      <LetsConnectModal isOpen={isConnectOpen} onClose={handleCloseConnect} />
    </div>
  </CursorProvider>
);
}

export default App;
