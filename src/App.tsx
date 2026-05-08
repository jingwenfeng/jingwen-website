import { useEffect, useMemo, useState } from 'react';
import { SiteShell } from './components/layout/SiteShell';
import { HomePage } from './routes/HomePage';
import { AboutPage } from './routes/AboutPage';
import { ProjectsPage } from './routes/ProjectsPage';
import { ProjectDetailPage } from './routes/ProjectDetailPage';
import { CreativePage } from './routes/CreativePage';
import { ArtworkPage } from './routes/ArtworkPage';
import { DrawingsPage } from './routes/DrawingsPage';
import { AIArtPage } from './routes/AIArtPage';
import { MusicPage } from './routes/MusicPage';
import { PersonalPage } from './routes/PersonalPage';
import { SupportPage } from './routes/SupportPage';
import { UpdatesPage } from './routes/UpdatesPage';
import { ContactPage } from './routes/ContactPage';
import { NotFoundPage } from './routes/NotFoundPage';
import { usePreferredLanguage } from './hooks/usePreferredLanguage';

const legacyRoutes: Record<string, string> = {
  '/index.html': '/',
  '/academic.html': '/projects',
  '/art-portfolio.html': '/artwork',
  '/drawings.html': '/drawings',
  '/ai-art.html': '/ai-art',
  '/music.html': '/music',
  '/puppy.html': '/personal',
  '/payment.html': '/support',
};

function normalizePath(pathname: string) {
  const withoutTrailingSlash = pathname.length > 1 ? pathname.replace(/\/$/, '') : pathname;
  return legacyRoutes[withoutTrailingSlash] || withoutTrailingSlash || '/';
}

export default function App() {
  const languageState = usePreferredLanguage();
  const [path, setPath] = useState(() => normalizePath(window.location.pathname));

  useEffect(() => {
    const onPop = () => setPath(normalizePath(window.location.pathname));
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const navigate = (to: string) => {
    const normalized = normalizePath(to);
    window.history.pushState({}, '', normalized);
    setPath(normalized);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const language = languageState.language;
  const route = useMemo(() => {
    if (path === '/') return <HomePage language={language} navigate={navigate} />;
    if (path === '/about') return <AboutPage language={language} />;
    if (path === '/projects' || path === '/research') return <ProjectsPage language={language} navigate={navigate} />;
    if (path.startsWith('/projects/') || path.startsWith('/research/')) {
      return <ProjectDetailPage slug={path.split('/').pop() || ''} language={language} navigate={navigate} />;
    }
    if (path === '/creative') return <CreativePage language={language} navigate={navigate} />;
    if (path === '/artwork') return <ArtworkPage language={language} navigate={navigate} />;
    if (path === '/drawings') return <DrawingsPage language={language} />;
    if (path === '/ai-art') return <AIArtPage language={language} />;
    if (path === '/music') return <MusicPage language={language} />;
    if (path === '/personal' || path === '/puppy') return <PersonalPage language={language} />;
    if (path === '/support' || path === '/payment') return <SupportPage language={language} />;
    if (path === '/updates') return <UpdatesPage language={language} />;
    if (path === '/contact') return <ContactPage language={language} />;
    return <NotFoundPage language={language} navigate={navigate} />;
  }, [language, path]);

  return (
    <SiteShell {...languageState} navigate={navigate}>
      {route}
    </SiteShell>
  );
}
