import { OFFICIAL_INFO, type SiteContent } from '../data/content';

interface FooterProps {
  footerContent: SiteContent['footer'];
  navLinks: SiteContent['nav']['links'];
  orgName: string;
  onNavigate: (sectionId: string) => void;
}

export function Footer({
  footerContent,
  navLinks,
  orgName,
  onNavigate,
}: FooterProps) {
  const links = [
    { id: 'inicio', label: navLinks.inicio },
    { id: 'historia', label: navLinks.historia },
    { id: 'liderazgo', label: navLinks.liderazgo },
    { id: 'tipos', label: navLinks.tipos },
    { id: 'repertorio', label: navLinks.repertorio },
    { id: 'contacto', label: navLinks.contacto },
  ];

  return (
    <footer className="border-t-2 border-[#991B1B] bg-[#0B1120] text-[#FAF9F6]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="mb-4 inline-flex h-20 w-44 items-center justify-center overflow-hidden rounded-md bg-[#FFFFFF] px-3">
              <img
                src="/assets/aistudio/IMG_1145_f06455b5.jpeg"
                alt={orgName}
                className="h-40 w-40 max-w-none object-contain mix-blend-multiply"
              />
            </div>
            <p className="font-serif text-xl font-semibold text-[#FAF9F6]">
              {orgName}
            </p>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[#FAF9F6]/75">
              {footerContent.tagline}
            </p>
            <p className="mt-4 text-xs font-medium tracking-wide text-[#D4AF37] tabular-nums">
              501(c)(3) Nonprofit Organization · EIN: {OFFICIAL_INFO.ein}
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold tracking-widest text-[#D4AF37] uppercase">
              {footerContent.navigationHeading}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {links.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link.id);
                    }}
                    className="text-[#FAF9F6]/80 transition-colors hover:text-[#D4AF37]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold tracking-widest text-[#D4AF37] uppercase">
              {footerContent.contactHeading}
            </h3>
            <div className="mt-4 space-y-2.5 text-sm text-[#FAF9F6]/80">
              <p className="tabular-nums">
                {OFFICIAL_INFO.phones.map((phone, idx) => (
                  <span key={phone}>
                    {idx > 0 && ' | '}
                    <a
                      href={`tel:${phone.replace(/-/g, '')}`}
                      className="hover:text-[#D4AF37]"
                    >
                      {phone}
                    </a>
                  </span>
                ))}
              </p>
              <ul className="space-y-1">
                {OFFICIAL_INFO.emails.map((email) => (
                  <li key={email}>
                    <a
                      href={`mailto:${email}`}
                      className="break-all hover:text-[#D4AF37]"
                    >
                      {email}
                    </a>
                  </li>
                ))}
              </ul>
              <p className="pt-1">
                <a
                  href={`https://${OFFICIAL_INFO.website}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#D4AF37] hover:underline"
                >
                  {OFFICIAL_INFO.website}
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-xs text-[#FAF9F6]/60 tabular-nums">
          <p>{footerContent.legal}</p>
        </div>
      </div>
    </footer>
  );
}
