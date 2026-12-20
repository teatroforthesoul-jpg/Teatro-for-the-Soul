import { ArrowRight } from 'lucide-react';
import type {
  InterestOptionValue,
  RepertoireCategory,
  SiteContent,
} from '../data/content';
import { SafeImage } from './SafeImage';

interface RepertoireSectionProps {
  content: SiteContent['repertoire'];
  activeCategory: RepertoireCategory;
  onCategoryChange: (category: RepertoireCategory) => void;
  onBookPlay: (interest: InterestOptionValue) => void;
}

export function RepertoireSection({
  content,
  activeCategory,
  onCategoryChange,
  onBookPlay,
}: RepertoireSectionProps) {
  const filteredPlays =
    activeCategory === 'all'
      ? content.plays
      : content.plays.filter((play) => play.categoryKey === activeCategory);

  const filterTabs: { key: RepertoireCategory; label: string }[] = [
    { key: 'all', label: content.filters.all },
    { key: 'educational', label: content.filters.educational },
    { key: 'community', label: content.filters.community },
  ];

  return (
    <section id="repertorio" className="bg-[#FAF9F6] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-[#D4AF37]/40 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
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

          {/* Interactive Playbill Filter Tabs */}
          <div
            role="tablist"
            aria-label={content.title}
            className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-slate-200 bg-[#FFFFFF] p-1 self-start lg:self-auto"
          >
            {filterTabs.map((tab) => {
              const isActive = activeCategory === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onCategoryChange(tab.key)}
                  className={`min-h-[38px] rounded-md px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] ${
                    isActive
                      ? 'bg-[#991B1B] text-[#FFFFFF]'
                      : 'text-[#0F172A]/75 hover:bg-[#FAF9F6] hover:text-[#0F172A]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Dramatic Theater Marquee Playbill Cards */}
        <div className="mt-12 space-y-10">
          {filteredPlays.map((play) => (
            <article
              key={play.id}
              className="overflow-hidden rounded-lg border border-[#D4AF37]/40 bg-[#0F172A] text-[#FAF9F6] lg:grid lg:grid-cols-12 lg:items-center"
            >
              <div className="relative aspect-square w-full overflow-hidden bg-[#0B1120] p-3 sm:p-4 lg:col-span-5">
                <SafeImage
                  src={play.image}
                  alt={play.imageAlt}
                  fallbackTitle={play.title}
                  className="h-full w-full object-contain object-center"
                  containerClassName="h-full w-full"
                />
              </div>

              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7 lg:p-10">
                <div>
                  <p className="text-xs font-semibold tracking-widest text-[#D4AF37] uppercase">
                    {play.categoryLabel}
                  </p>
                  <h3 className="mt-2 font-serif text-2xl font-semibold text-[#FAF9F6] sm:text-3xl">
                    {play.title}
                  </h3>
                  <p className="mt-2 text-sm font-medium italic text-[#FAF9F6]/75">
                    {play.credits}
                  </p>

                  <p className="mt-5 text-[15px] leading-[1.8] text-[#FAF9F6]/88">
                    {play.synopsis}
                  </p>
                </div>

                <div className="mt-8 border-t border-white/12 pt-6">
                  <dl className="grid grid-cols-1 gap-4 text-xs sm:grid-cols-3">
                    <div>
                      <dt className="font-semibold tracking-wide text-[#D4AF37]/85 uppercase">
                        {content.formatLabel}
                      </dt>
                      <dd className="mt-1 font-medium text-[#FAF9F6]">
                        {play.stagingDetails.format}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-semibold tracking-wide text-[#D4AF37]/85 uppercase">
                        {content.languageLabel}
                      </dt>
                      <dd className="mt-1 font-medium text-[#FAF9F6]">
                        {play.stagingDetails.language}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-semibold tracking-wide text-[#D4AF37]/85 uppercase">
                        {content.audienceLabel}
                      </dt>
                      <dd className="mt-1 font-medium text-[#FAF9F6]">
                        {play.stagingDetails.audience}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-6">
                    <button
                      type="button"
                      onClick={() => onBookPlay(play.interestOption)}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#991B1B] px-5 py-2.5 text-sm font-semibold text-[#FFFFFF] border border-[#D4AF37]/40 whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#7F1D1D] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
                    >
                      <span>{content.bookPlayLabel}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
