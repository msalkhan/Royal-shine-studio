import {ArrowUpRight} from 'lucide-react';
import {buildWhatsAppUrl, STUDIO} from '../data/studio';
import {BeforeAfterSlider} from './BeforeAfterSlider';

const CREDENTIALS = [
  {
    value: '5.0 ★',
    detail: 'Verified Google Rating (5 Reviews)',
    mono: false,
  },
  {
    value: '24/7',
    detail: 'Open 24 Hours · Flexible Drop-Off',
    mono: true,
  },
  {
    value: 'Women-Owned',
    detail: 'Trusted, Detail-Obsessed Studio',
    mono: false,
  },
  {
    value: 'Islamabad',
    detail: 'Street 62, Block A, Jinnah Garden',
    mono: false,
  },
] as const;

export function HeroSection() {
  const heroWhatsAppUrl = buildWhatsAppUrl(
    'Assalam-o-Alaikum Royal Shine Detailing Studio, I would like to book a car detailing slot in Jinnah Garden, Islamabad.'
  );

  return (
    <section id="hero" className="scroll-mt-12 lg:scroll-mt-0">
      {/* Upper Monumental Editorial Band */}
      <div className="mx-auto max-w-[1368px] px-4 pt-5 pb-7 sm:px-8 sm:pt-10 sm:pb-10 lg:px-10 lg:pt-12 lg:pb-12 xl:px-14">
        <div className="grid grid-cols-1 items-end gap-3.5 sm:gap-6 lg:grid-cols-12 lg:gap-10">
          {/* Monumental Serif H1 */}
          <div className="lg:col-span-7">
            <h1 className="font-serif font-normal text-[clamp(2.9rem,9.5vw,6.75rem)] leading-[0.94] tracking-[-0.025em] text-[#F5F2EB]">
              Royal Shine<span className="text-[#C8A86B]">.</span>
            </h1>
          </div>

          {/* Right Studio Statement + Two Crisp CTAs */}
          <div className="lg:col-span-5 lg:pb-2">
            <p className="max-w-[44ch] text-[14px] sm:text-[16px] leading-[1.55] sm:leading-[1.6] text-[#9CA3AF]">
              Precision car detailing, paint correction, and 24-hour studio care
              in Jinnah Garden, Islamabad.
            </p>

            <div
              id="hero-cta-row"
              className="mt-4 sm:mt-6 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center sm:gap-3"
            >
              <a
                href={heroWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center rounded-[2px] bg-[#C8A86B] px-3 sm:px-6 py-2.5 text-[12px] sm:text-[13px] font-semibold tracking-[0.03em] sm:tracking-[0.04em] text-[#0B0C0F] hover:bg-[#DFC690] transition-colors duration-200 whitespace-nowrap shrink-0"
              >
                Book on WhatsApp
              </a>

              <a
                href={STUDIO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-1.5 rounded-[2px] border hairline-gold bg-transparent px-3 sm:px-5 py-2.5 text-[12px] sm:text-[13px] font-medium tracking-[0.03em] sm:tracking-[0.04em] text-[#F5F2EB] hover:border-[#C8A86B] hover:text-[#C8A86B] transition-colors duration-200 whitespace-nowrap shrink-0"
              >
                <span>Get Directions</span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
              </a>
            </div>
          </div>
        </div>

        {/* Lower Widescreen Visual Anchor: Interactive Before/After Gloss Reveal */}
        <div className="mt-5 sm:mt-8 lg:mt-10">
          <BeforeAfterSlider />
        </div>
      </div>

      {/* Architectural Credentials Ledger (Pure Hairline Grid, Zero Cards) */}
      <div className="border-y hairline-gold bg-[#0B0C0F]">
        <div className="mx-auto max-w-[1368px] lg:px-10 xl:px-14">
          <dl className="grid grid-cols-2 lg:grid-cols-4 divide-hairline-gold border-x-0 lg:border-x hairline-gold">
            {CREDENTIALS.map((item, idx) => (
              <div
                key={item.value}
                className={`px-5 py-6 sm:px-6 sm:py-7 lg:py-8 ${
                  idx % 2 === 1 ? 'border-l hairline-gold' : ''
                } ${idx >= 2 ? 'border-t lg:border-t-0 lg:border-l hairline-gold' : ''}`}
              >
                <dt
                  className={`${
                    item.mono
                      ? 'font-mono text-[22px] sm:text-[26px] tracking-[0.02em]'
                      : 'font-serif text-[26px] sm:text-[30px] tracking-[-0.01em]'
                  } font-normal leading-none text-[#C8A86B] tabular-nums`}
                >
                  {item.value}
                </dt>
                <dd className="mt-2.5 text-[12px] sm:text-[13px] leading-[1.45] text-[#9CA3AF]">
                  {item.detail}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
