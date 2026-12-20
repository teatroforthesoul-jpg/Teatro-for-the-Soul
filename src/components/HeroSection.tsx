import { ArrowRight } from 'lucide-react';
import {
  IMAGES,
  type InterestOptionValue,
  type RepertoireCategory,
  type SiteContent,
} from '../data/content';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  content: SiteContent['hero'];
  onBookClick: (interest?: InterestOptionValue) => void;
  onExploreRepertoire: (category?: RepertoireCategory) => void;
}

export function HeroSection({
  content,
  onBookClick,
  onExploreRepertoire,
}: HeroSectionProps) {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-[#0B1120] pt-16 text-[#FAF9F6]"
    >
      {/* Background Stage Visual with Curtain Vignette & Spotlight */}
      <div className="absolute inset-0">
        <SafeImage
          src={IMAGES.heroStage}
          alt={content.imageAlt}
          fallbackTitle="Teatro for the Soul Inc."
          loading="eager"
          className="h-full w-full object-cover object-center opacity-60"
          containerClassName="h-full w-full"
        />
        <div aria-hidden="true" className="curtain-vignette absolute inset-0" />
        <div aria-hidden="true" className="stage-spotlight absolute inset-0" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pb-24 pt-20 sm:px-6 sm:pt-28 lg:px-8 lg:pb-36 lg:pt-36">
        <div className="max-w-3xl">
          <div className="mb-4 flex items-center gap-3">
            <span aria-hidden="true" className="h-[1px] w-8 bg-[#D4AF37]" />
            <p className="text-xs font-medium tracking-widest text-[#D4AF37] uppercase">
              {content.kicker}
            </p>
          </div>

          <h1
            className="font-serif font-semibold tracking-tight text-[#FAF9F6]"
            style={{
              fontSize: 'clamp(2.35rem, 4.6vw, 4rem)',
              lineHeight: 1.12,
              textWrap: 'balance',
            }}
          >
            {content.headline}
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#FAF9F6]/90 sm:text-lg">
            {content.subtitle}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onBookClick()}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#991B1B] px-6 py-3 text-sm font-semibold text-[#FFFFFF] whitespace-nowrap shrink-0 border border-[#D4AF37]/40 transition-colors duration-150 hover:bg-[#7F1D1D] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
            >
              <span>{content.primaryCta}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => onExploreRepertoire('all')}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#D4AF37]/50 bg-[#0B1120]/65 px-5 py-3 text-sm font-medium text-[#D4AF37] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#D4AF37] hover:text-[#0B1120] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF9F6]"
            >
              <span>{content.secondaryCta}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
