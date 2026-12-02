import '../shared/styles/variables.css';
import '../shared/styles/trionn-components.css';
import '../shared/styles/App.css';
import '../shared/styles/glass.css';
import './styles/navbar.css';
import './styles/home.css';

import { Navbar } from './layout/Navbar';
import { Footer } from './layout/Footer';
import { HeroSection } from './sections/HeroSection';
import { SkyBackdrop } from '../shared/components/SkyBackdrop';
import { StudioStatementSection } from '../features/studio/StudioStatementSection';
import { ServicesSection } from '../features/studio/ServicesSection';
// Project section = magazine issue (full spreads, no modal). The older card list
// (features/projects/showExperience + ProjectCard + ProjectModal) is kept but not used here.
import MagazineIssue from '../features/projects/magazine/MagazineIssue';
import { Profile } from '../features/profile/Personal';
import { profileDatabase } from '../features/profile/profileData';
import Certificate from '../features/certificates/certificate';

/** Page composition only — each section lives in its own feature folder. No loading screen: the page shows immediately. */
function App() {
  return (
    <div className="app-container">
      <SkyBackdrop />
      <Navbar />

      <main>
        <HeroSection />
        <StudioStatementSection />
        <ServicesSection />

        <section id="experience" className="section experience-section">
          <MagazineIssue />
        </section>

        <section id="profile" className="section profile-section">
          <Profile data={profileDatabase} />
        </section>

        <Certificate />
      </main>

      <Footer />
    </div>
  );
}

export default App;
