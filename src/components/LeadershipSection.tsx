import type { SiteContent } from '../data/content';
import { SafeImage } from './SafeImage';

interface LeadershipSectionProps {
  content: SiteContent['leadership'];
}

export function LeadershipSection({ content }: LeadershipSectionProps) {
  return (
    <section
      id="liderazgo"
      className="border-y border-slate-200 bg-[#FFFFFF] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="h-[1px] w-8 bg-[#991B1B]" />
            <p className="text-xs font-semibold tracking-widest text-[#991B1B] uppercase">
              {content.kicker}
            </p>
          </div>
          <h2
            className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#0F172A] sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            {content.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#0F172A]/75">
            {content.subtitle}
          </p>
        </div>

        {/* Two Strictly Identical Parallel Spotlight Columns */}
        <div className="mt-12 grid grid-cols-1 items-stretch gap-8 md:grid-cols-2 lg:gap-12">
          {content.founders.map((founder) => (
            <article
              key={founder.id}
              className="flex flex-col overflow-hidden rounded-lg border border-[#D4AF37]/40 bg-[#FAF9F6]"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#0B1120]">
                <SafeImage
                  src={founder.image}
                  alt={founder.imageAlt}
                  fallbackTitle={founder.name}
                  className="h-full w-full object-cover object-top"
                  containerClassName="h-full w-full"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0B1120] via-[#0B1120]/60 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 px-6 pb-5 sm:px-8">
                  <p className="text-xs font-medium tracking-widest text-[#D4AF37] uppercase">
                    {founder.origin}
                  </p>
                  <h3 className="mt-1 font-serif text-2xl font-semibold text-[#FAF9F6] sm:text-3xl">
                    {founder.name}
                  </h3>
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                <div>
                  <p className="border-b border-[#D4AF37]/35 pb-3 text-sm font-semibold text-[#991B1B]">
                    {founder.role}
                  </p>

                  <p className="mt-5 text-[15px] leading-[1.75] text-[#0F172A]/85">
                    {founder.bio}
                  </p>
                </div>

                <ul className="mt-6 space-y-2 border-t border-slate-200 pt-5 text-xs leading-relaxed text-[#0F172A]/75">
                  {founder.credentials.map((credential, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span
                        aria-hidden="true"
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#991B1B]"
                      />
                      <span>{credential}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
