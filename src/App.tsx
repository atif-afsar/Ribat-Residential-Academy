import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { scrollToTarget, usePauseOffscreenLoops, useSmoothScroll } from './lib/hooks';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { SchoolingSection } from './components/SchoolingSection';
import { GatewaySection } from './components/GatewaySection';
import { TrustedSection } from './components/TrustedSection';
import { StatementSection } from './components/StatementSection';
import { VisionSection } from './components/VisionSection';
import { CommunitySection } from './components/CommunitySection';
import { FeaturesSection } from './components/FeaturesSection';
import { RhythmSection } from './components/RhythmSection';
import { CampusZoomSection } from './components/CampusZoomSection';
import { ProgramsSection } from './components/ProgramsSection';
import { BandSection } from './components/BandSection';
import { AdmissionsSection } from './components/AdmissionsSection';
import { Footer } from './components/Footer';
import { ResultsSection } from './components/ResultsSection';
import { FacultySection } from './components/FacultySection';
import { ContactDock } from './components/ContactDock';
import { FaqSection } from './components/FaqSection';
import { VERSES, VerseBand } from './components/KnowledgeVerses';

export function App() {
  useSmoothScroll();
  usePauseOffscreenLoops();
  const [programId, setProgramId] = useState('2-year');

  const selectProgram = (id: string) => {
    setProgramId(id);
    scrollToTarget('#admissions');
  };

  return (
    <MotionConfig reducedMotion="user">
      <Navbar />
      <main>
        <Hero />
        <SchoolingSection />
        <GatewaySection />
        <TrustedSection />
        <VerseBand verse={VERSES.yarfaillah} />
        <ResultsSection />
        <StatementSection />
        <VisionSection />
        <VerseBand verse={VERSES.halYastawi} tone="dark" />
        <FacultySection />
        <CommunitySection />
        <FeaturesSection />
        <RhythmSection />
        <VerseBand verse={VERSES.yakhshaAllah} />
        <CampusZoomSection />
        <ProgramsSection onSelect={selectProgram} />
        <BandSection />
        <VerseBand verse={VERSES.zidniIlma} tone="dark" />
        <AdmissionsSection selectedProgramId={programId} />
        <FaqSection />
      </main>
      <Footer />
      <ContactDock />
    </MotionConfig>
  );
}

export default App;
