import {STUDIO} from '../data/studio';

const STUDIO_PILLARS = [
  {
    numeral: 'I',
    meta: 'Inspection',
    title: 'Daylight LED Inspection',
    description:
      'Every Civic, Corolla, and Fortuner is mapped under calibrated colour-match lighting to isolate wash swirls, hard-water etching, and micro-haze before polishing begins.',
  },
  {
    numeral: 'II',
    meta: 'Chemistry',
    title: 'Swirl-Safe Studio Chemistry',
    description:
      'Strict two-bucket grit-guard hand washing, pH-neutral snow foams, and non-greasy interior dressings engineered to protect clearcoats and leather in Islamabad weather.',
  },
  {
    numeral: 'III',
    meta: '24/7 Access',
    title: '24-Hour Flexible Drop-Off',
    description:
      'Skip daytime rush hour along Islamabad Expressway. Drop off your vehicle late evening or early morning and collect a spotless, cured finish on your schedule.',
  },
] as const;

export function AtelierStandard() {
  return (
    <section
      id="studio"
      aria-labelledby="studio-heading"
      className="scroll-mt-14 lg:scroll-mt-0 border-b hairline-gold bg-[#14161B]/45"
    >
      <div className="mx-auto max-w-[1368px] px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-28 xl:px-14">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Asymmetric Column (35% / 4 cols) */}
          <div className="lg:col-span-4 lg:pr-6">
            <p className="font-mono text-[11px] tracking-[0.16em] uppercase text-[#C8A86B]">
              03 · {STUDIO.identity}
            </p>
            <h2
              id="studio-heading"
              className="mt-3.5 font-serif text-[clamp(2.2rem,3.6vw,3.35rem)] font-normal leading-[1.05] tracking-[-0.02em] text-[#F5F2EB]"
            >
              Built on Patience, Not Assembly-Line Washes.
            </h2>
            <p className="mt-5 max-w-[38ch] text-[14px] sm:text-[15px] leading-[1.65] text-[#9CA3AF]">
              Roadside pressure washes strip wax and leave spiderweb haze across
              dark clearcoats. Our women-owned studio treats every panel, trim
              line, and cabin stitch inside an enclosed, dust-controlled bay.
            </p>
          </div>

          {/* Right Asymmetric Editorial Ledger (65% / 8 cols — no 3-col feature grid) */}
          <ol className="lg:col-span-8 lg:border-l lg:hairline-gold lg:pl-12 xl:pl-14 divide-y divide-hairline-gold">
            {STUDIO_PILLARS.map((pillar) => (
              <li
                key={pillar.numeral}
                className="py-8 first:pt-0 last:pb-0 grid grid-cols-1 gap-3 sm:grid-cols-12 sm:gap-6 items-baseline"
              >
                <div className="sm:col-span-3 flex items-baseline gap-3">
                  <span className="font-serif text-[32px] leading-none text-[#C8A86B]">
                    {pillar.numeral}.
                  </span>
                  <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#9CA3AF]">
                    {pillar.meta}
                  </span>
                </div>
                <div className="sm:col-span-9">
                  <h3 className="font-serif text-[25px] sm:text-[28px] font-normal leading-snug text-[#F5F2EB]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 max-w-[56ch] text-[14px] sm:text-[15px] leading-[1.65] text-[#9CA3AF]">
                    {pillar.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
