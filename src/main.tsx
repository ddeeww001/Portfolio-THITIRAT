import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './shared/styles/fonts.css';
import './shared/styles/App.css';
import './shared/styles/variables.css';
import './app/styles/navbar.css';
import './app/styles/home.css';
import './features/profile/profile.css';
import './features/projects/experience.css';
import App from './app/App.tsx'
import { LanguageProvider } from './shared/i18n/LanguageProvider.tsx';
import { initSecurityGuards } from './shared/lib/security.ts';
import { ENV_CONFIG } from './config/env.ts';

// Initialize Client Security & Console Warnings
initSecurityGuards({ selfXssWarning: ENV_CONFIG.enableSelfXssWarning });

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* EN / TH switch for the whole page (toggle in the navbar) */}
    <LanguageProvider>
      <App />
    </LanguageProvider>
  </StrictMode>,
)
