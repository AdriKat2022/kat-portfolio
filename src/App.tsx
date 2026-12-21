import { Helmet } from 'react-helmet-async';
import { useTranslation } from 'react-i18next';
import { Navbar } from '@/components/layout/Navbar';
import { Hero } from '@/components/layout/Hero';
import { Seeking } from '@/components/layout/Seeking';
import { PortfolioGrid } from '@/components/layout/PortfolioGrid';
import { About } from '@/components/layout/About';
import { Contact } from '@/components/layout/Contact';
import { useMediaQuery } from '@/hooks/useMediaQuery';

function App() {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language;
  const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');

  return (
    <div className={`cosmic-shell min-h-screen overflow-x-hidden bg-(--bg) text-(--text) ${prefersReducedMotion ? 'no-animations' : ''}`}>
      <Helmet>
        <title>{t('meta.title')}</title>
        <meta name="description" content={t('hero.job-subtitle')} />
        <html lang={currentLang} />
      </Helmet>
      <Navbar />
      <main>
        <Hero />
        <Seeking />
        <PortfolioGrid />
        <About />
        <Contact />
      </main>
    </div>
  );
}

export default App;
