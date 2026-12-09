import {NAV_SECTIONS, STUDIO} from '../data/studio';

interface NavigationRailProps {
  activeSection: string;
  onSelectSection: (sectionId: string) => void;
}

export function NavigationRail({
  activeSection,
  onSelectSection,
}: NavigationRailProps) {
  return (
    <>
      {/* Desktop Fixed Left Architectural Rail (72px) */}
      <aside
        aria-label="Primary studio navigation"
        className="hidden lg:flex fixed inset-y-0 left-0 z-40 w-[72px] flex-col items-center justify-between border-r hairline-gold bg-[#0B0C0F]/95 backdrop-blur-sm py-6"
      >
        <a
          href="#hero"
          onClick={(event) => {
            event.preventDefault();
            onSelectSection('hero');
          }}
          aria-label="Royal Shine Detailing Studio home"
          className="font-serif text-[26px] leading-none tracking-[0.06em] text-[#C8A86B] hover:text-[#DFC690] transition-colors duration-200"
        >
          {STUDIO.monogram}
        </a>

        <nav className="flex flex-col items-center gap-5" aria-label="Page sections">
          {NAV_SECTIONS.map((section) => {
            const isActive = activeSection === section.id;
            return (
              <a
                key={section.id}
                href={`#${section.id}`}
                onClick={(event) => {
                  event.preventDefault();
                  onSelectSection(section.id);
                }}
                aria-current={isActive ? 'location' : undefined}
                title={`${section.index} — ${section.label}`}
                className="group relative flex flex-col items-center gap-1.5 py-1 px-2 transition-colors duration-200"
              >
                <span
                  className={`font-mono text-[11px] tabular-nums tracking-[0.14em] transition-colors duration-200 ${
                    isActive
                      ? 'text-[#C8A86B]'
                      : 'text-[#9CA3AF]/65 group-hover:text-[#F5F2EB]'
                  }`}
                >
                  {section.index}
                </span>
                <span
                  className={`block h-px transition-all duration-200 ${
                    isActive
                      ? 'w-5 bg-[#C8A86B]'
                      : 'w-2 bg-[#C8A86B]/25 group-hover:w-3.5 group-hover:bg-[#C8A86B]/70'
                  }`}
                />
                <span className="pointer-events-none absolute left-[62px] top-1/2 -translate-y-1/2 whitespace-nowrap border hairline-gold bg-[#14161B] px-2.5 py-1 text-[11px] tracking-[0.12em] uppercase text-[#F5F2EB] opacity-0 transition-opacity duration-150 group-hover:opacity-100 rounded-[2px]">
                  {section.label}
                </span>
              </a>
            );
          })}
        </nav>

        {/* Invisible balancer matching top monogram height so 01–05 remain vertically centered */}
        <div aria-hidden="true" className="h-[26px]" />
      </aside>

      {/* Mobile Slim Top Header Bar (48px) */}
      <header className="lg:hidden sticky top-0 z-40 h-12 w-full border-b hairline-gold bg-[#0B0C0F]/95 backdrop-blur-sm">
        <div className="flex h-full items-center justify-between px-4">
          <a
            href="#hero"
            onClick={(event) => {
              event.preventDefault();
              onSelectSection('hero');
            }}
            className="font-serif text-[19px] tracking-[0.14em] uppercase text-[#F5F2EB] whitespace-nowrap shrink-0"
          >
            Royal Shine
          </a>
          <a
            href="#location"
            onClick={(event) => {
              event.preventDefault();
              onSelectSection('location');
            }}
            className="inline-flex items-center gap-2 font-mono text-[11px] tabular-nums tracking-[0.12em] text-[#C8A86B] whitespace-nowrap shrink-0"
          >
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-[#C8A86B]"
            />
            <span>24/7</span>
          </a>
        </div>
      </header>

      {/* Desktop Top Hairline Utility Strip (Right of Rail) */}
      <header className="hidden lg:block w-full border-b hairline-gold bg-[#0B0C0F]">
        <div className="mx-auto flex h-12 max-w-[1368px] items-center justify-between px-10 xl:px-14">
          <p className="font-mono text-[11px] tracking-[0.16em] uppercase text-[#9CA3AF] whitespace-nowrap">
            <span>{STUDIO.shortLocation}</span>
            <span aria-hidden="true" className="mx-3 text-[#C8A86B]/55">
              ·
            </span>
            <span className="text-[#F5F2EB]/90">{STUDIO.hours}</span>
          </p>

          <a
            href={STUDIO.phoneHref}
            className="font-mono text-[12px] tabular-nums tracking-[0.08em] text-[#F5F2EB] hover:text-[#C8A86B] transition-colors duration-200 whitespace-nowrap"
          >
            Call {STUDIO.phoneDisplay}
          </a>
        </div>
      </header>
    </>
  );
}
