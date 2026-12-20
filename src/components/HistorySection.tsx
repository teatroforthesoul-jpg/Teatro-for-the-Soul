import type { SiteContent } from '../data/content';

interface HistorySectionProps {
  content: SiteContent['history'];
}

export function HistorySection({ content }: HistorySectionProps) {
  return (
    <section id="historia" className="bg-[#FAF9F6] py-20 lg:py-28">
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
        </div>

        <div className="mt-10 border-t border-[#D4AF37]/40 pt-10 lg:grid lg:grid-cols-12 lg:gap-12">
          {/* Editorial Reading Column */}
          <div className="lg:col-span-7">
            <div className="max-w-prose space-y-6 text-base leading-[1.8] text-[#0F172A]/85">
              {content.paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className={
                    index === 0
                      ? 'first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-serif first-letter:text-5xl first-letter:font-semibold first-letter:leading-none first-letter:text-[#991B1B]'
                      : ''
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          {/* Right Margin Theatrical Tour Program */}
          <aside className="mt-12 lg:col-span-5 lg:mt-0">
            <div className="rounded-lg border border-[#D4AF37]/40 bg-[#0F172A] p-6 text-[#FAF9F6] sm:p-8">
              <h3 className="border-b border-white/15 pb-4 font-serif text-xl font-semibold text-[#D4AF37]">
                {content.timelineHeading}
              </h3>
              <ol className="mt-6 divide-y divide-white/10">
                {content.timeline.map((item) => (
                  <li key={item.year} className="py-5 first:pt-0 last:pb-0">
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="font-serif text-lg font-semibold text-[#D4AF37] tabular-nums">
                        {item.year}
                      </span>
                      <span className="text-xs font-medium tracking-wide text-[#FAF9F6]/65">
                        {item.place}
                      </span>
                    </div>
                    <h4 className="mt-1.5 font-serif text-base font-semibold text-[#FAF9F6]">
                      {item.title}
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#FAF9F6]/80">
                      {item.detail}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
