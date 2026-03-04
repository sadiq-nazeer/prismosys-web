/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Navbar, Hero, Services, Process, Footer, PhilosophyModal } from './components/Prismosys';

export default function App() {
  const [isPhilosophyOpen, setIsPhilosophyOpen] = useState(false);

  return (
    <main className="min-h-screen font-sans selection:bg-prism-1 selection:text-white">
      <Navbar />
      <Hero onPhilosophyClick={() => setIsPhilosophyOpen(true)} />
      <Services />
      <Process />
      <Footer />
      
      <PhilosophyModal 
        isOpen={isPhilosophyOpen} 
        onClose={() => setIsPhilosophyOpen(false)} 
      />
    </main>
  );
}
