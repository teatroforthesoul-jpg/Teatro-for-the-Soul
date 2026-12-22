import { useEffect, useState } from 'react';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { HistorySection } from './components/HistorySection';
import { LeadershipSection } from './components/LeadershipSection';
import { Navbar } from './components/Navbar';
import { RepertoireSection } from './components/RepertoireSection';
import { TheaterTypesSection } from './components/TheaterTypesSection';
import {
  CONTENT,
  type InterestOptionValue,
  type Language,
  type RepertoireCategory,
} from './data/content';

export default function App() {
  const [lang, setLang] = useState<Language>('es');
  const [activeCategory, setActiveCategory] = useState<RepertoireCategory>('all');
  const [selectedInterest, setSelectedInterest] = useState<InterestOptionValue | ''>('');

  const t = CONTENT[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = t.meta.title;
  }, [lang, t.meta.title]);

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleBookWithInterest = (interest?: InterestOptionValue) => {
    if (interest) {
      setSelectedInterest(interest);
    }
    scrollToSection('contacto');
  };

  const handleExploreRepertoire = (category: RepertoireCategory = 'all') => {
    setActiveCategory(category);
    scrollToSection('repertorio');
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#0F172A]">
      <Navbar
        lang={lang}
        onChangeLang={setLang}
        content={t.nav}
        onNavigate={scrollToSection}
        onBookClick={() => handleBookWithInterest()}
      />

      <main>
        <HeroSection
          content={t.hero}
          onBookClick={handleBookWithInterest}
          onExploreRepertoire={handleExploreRepertoire}
        />

        <RepertoireSection
          content={t.repertoire}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          onBookPlay={handleBookWithInterest}
        />

        <TheaterTypesSection
          content={t.types}
          onBookPillar={handleBookWithInterest}
        />

        <HistorySection content={t.history} />

        <LeadershipSection content={t.leadership} />

        <ContactSection
          content={t.contact}
          selectedInterest={selectedInterest}
          onInterestChange={setSelectedInterest}
        />
      </main>

      <Footer
        footerContent={t.footer}
        navLinks={t.nav.links}
        orgName={t.nav.brand}
        onNavigate={scrollToSection}
      />
    </div>
  );
}
