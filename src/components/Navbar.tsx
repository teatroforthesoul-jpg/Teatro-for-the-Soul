import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { Language, SiteContent } from '../data/content';

interface NavbarProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  content: SiteContent['nav'];
  onNavigate: (sectionId: string) => void;
  onBookClick: () => void;
}

export function Navbar({
  lang,
  onChangeLang,
  content,
  onNavigate,
  onBookClick,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'inicio', label: content.links.inicio },
    { id: 'repertorio', label: content.links.repertorio },
    { id: 'tipos', label: content.links.tipos },
    { id: 'historia', label: content.links.historia },
    { id: 'liderazgo', label: content.links.liderazgo },
    { id: 'contacto', label: content.links.contacto },
  ];

  const handleLinkClick = (id: string) => {
    setMobileMenuOpen(false);
    onNavigate(id);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b-2 border-[#991B1B] bg-[#FFFFFF]">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Official Brand Wordmark Logo */}
        <a
          href="#inicio"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('inicio');
          }}
          aria-label={content.brand}
          className="flex h-12 w-36 shrink-0 items-center justify-center overflow-hidden rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF37]"
        >
          <img
            src="/assets/aistudio/IMG_1145_f06455b5.jpeg"
            alt={content.brand}
            className="h-36 w-36 max-w-none object-contain mix-blend-multiply"
          />
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label={lang === 'es' ? 'Navegación principal' : 'Primary navigation'}
          className="hidden lg:flex items-center gap-6"
        >
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(item.id);
              }}
              className="relative py-1 text-sm font-medium text-[#0F172A]/80 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#991B1B] after:absolute after:inset-x-0 after:bottom-0 after:h-[1.5px] after:origin-left after:scale-x-0 after:bg-[#D4AF37] after:transition-transform after:duration-200 hover:after:scale-x-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF37]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Language selector & Primary CTA */}
        <div className="flex items-center gap-3 shrink-0">
          <div
            role="group"
            aria-label={lang === 'es' ? 'Selector de idioma' : 'Language selector'}
            className="flex items-center rounded-md border border-slate-200 bg-[#FAF9F6] p-0.5"
          >
            <button
              type="button"
              onClick={() => onChangeLang('es')}
              aria-pressed={lang === 'es'}
              className={`min-h-[32px] px-2.5 py-1 text-xs font-semibold tracking-wide rounded transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] ${
                lang === 'es'
                  ? 'bg-[#0F172A] text-[#FAF9F6]'
                  : 'text-[#0F172A]/70 hover:text-[#0F172A]'
              }`}
            >
              ES
            </button>
            <button
              type="button"
              onClick={() => onChangeLang('en')}
              aria-pressed={lang === 'en'}
              className={`min-h-[32px] px-2.5 py-1 text-xs font-semibold tracking-wide rounded transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] ${
                lang === 'en'
                  ? 'bg-[#0F172A] text-[#FAF9F6]'
                  : 'text-[#0F172A]/70 hover:text-[#0F172A]'
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onBookClick();
            }}
            className="hidden sm:inline-flex min-h-[40px] items-center justify-center rounded-md bg-[#991B1B] px-4 py-2 text-xs font-semibold tracking-wide text-[#FFFFFF] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#7F1D1D] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
          >
            {content.cta}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? content.menuCloseLabel : content.menuOpenLabel}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-slate-200 text-[#0F172A] transition-colors hover:bg-slate-100 lg:hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Panel */}
      {mobileMenuOpen && (
        <div className="border-t border-slate-200 bg-[#FFFFFF] px-4 py-4 lg:hidden">
          <nav className="flex flex-col space-y-1">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                className="flex min-h-[44px] items-center rounded-md px-3 text-sm font-medium text-[#0F172A] transition-colors hover:bg-[#FAF9F6] hover:text-[#991B1B]"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-2">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onBookClick();
                }}
                className="flex min-h-[44px] w-full items-center justify-center rounded-md bg-[#991B1B] px-4 py-2.5 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#7F1D1D] cursor-pointer"
              >
                {content.cta}
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
