import { ArrowRight } from 'lucide-react';
import type { InterestOptionValue, SiteContent } from '../data/content';

interface TheaterTypesSectionProps {
  content: SiteContent['types'];
  onBookPillar: (interest: InterestOptionValue) => void;
}

export function TheaterTypesSection({
  content,
  onBookPillar,
}: TheaterTypesSectionProps) {
  return (
    <section
      id="tipos"
      className="relative overflow-hidden bg-[#0B1120] py-20 text-[#FAF9F6] lg:py-28"
    >
      <div aria-hidden="true" className="stage-spotlight absolute inset-0" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="h-[1px] w-8 bg-[#D4AF37]" />
            <p className="text-xs font-semibold tracking-widest text-[#D4AF37] uppercase">
              {content.kicker}
            </p>
          </div>
          <h2
            className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#FAF9F6] sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            {content.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#FAF9F6]/80">
            {content.subtitle}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-3">
          {content.items.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-lg border border-[#D4AF37]/25 border-t-2 border-t-[#991B1B] bg-[#131C33]/95 p-7 sm:p-8"
            >
              <div>
                <div className="flex items-baseline justify-between gap-4 border-b border-white/10 pb-4">
                  <span className="font-serif text-2xl font-semibold text-[#D4AF37] tabular-nums">
                    {item.index}
                  </span>
                  <span className="text-xs font-medium tracking-wide text-[#FAF9F6]/70">
                    {item.subtitle}
                  </span>
                </div>

                <h3 className="mt-6 font-serif text-2xl font-semibold text-[#FAF9F6]">
                  {item.title}
                </h3>

                <p className="mt-4 text-[15px] leading-[1.75] text-[#FAF9F6]/85">
                  {item.description}
                </p>

                <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-5 text-sm text-[#FAF9F6]/80">
                  {item.highlights.map((highlight, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#D4AF37]"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-2">
                <button
                  type="button"
                  onClick={() => onBookPillar(item.interestOption)}
                  className="inline-flex min-h-[44px] w-full items-center justify-between rounded-md border border-[#D4AF37]/50 bg-[#0B1120]/70 px-4 py-2.5 text-sm font-semibold text-[#D4AF37] transition-colors duration-150 hover:bg-[#D4AF37] hover:text-[#0B1120] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF9F6]"
                >
                  <span>{item.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
