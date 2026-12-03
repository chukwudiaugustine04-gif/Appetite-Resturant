import { useState } from 'react';
import { HeroPanelModal, ActivePanel } from './components/HeroPanelModal';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';

export default function App() {
  const [activePanel, setActivePanel] = useState<ActivePanel>(null);

  return (
    <div className="min-h-[100svh] bg-[#3B0810] text-[#FFFDF8]">
      <Navbar activePanel={activePanel} onOpenPanel={setActivePanel} />

      <main>
        <HeroSection onOpenPanel={setActivePanel} />
      </main>

      <HeroPanelModal
        panel={activePanel}
        onClose={() => setActivePanel(null)}
      />
    </div>
  );
}
