import {useState} from 'react';
import {AdvancedMarker, APIProvider, Map} from '@vis.gl/react-google-maps';
import {ArrowUpRight, Check, Copy, MapPin} from 'lucide-react';
import {buildWhatsAppUrl, STUDIO} from '../data/studio';

const MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as
  | string
  | undefined;

export function StudioMapFooter() {
  const [copied, setCopied] = useState(false);
  const [showStudioCard, setShowStudioCard] = useState(false);

  const footerWhatsAppUrl = buildWhatsAppUrl(
    'Assalam-o-Alaikum Royal Shine Detailing Studio, I would like to schedule a visit at your Jinnah Garden, Islamabad studio.'
  );

  const handleCopyPlusCode = async () => {
    const textToCopy = STUDIO.plusCode;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(textToCopy);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = textToCopy;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <section id="location" aria-labelledby="visit-heading" className="scroll-mt-14 lg:scroll-mt-0">
      {/* Section Header Strip */}
      <div className="mx-auto max-w-[1368px] px-5 pt-14 pb-7 sm:px-8 lg:px-10 lg:pt-20 lg:pb-9 xl:px-14">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-[11px] tracking-[0.16em] uppercase text-[#C8A86B]">
              05 · Studio Location
            </p>
            <h2
              id="visit-heading"
              className="mt-2.5 font-serif text-[clamp(2.15rem,3.6vw,3.35rem)] font-normal leading-[1.06] tracking-[-0.02em] text-[#F5F2EB]"
            >
              Visit Jinnah Garden, Islamabad
            </h2>
          </div>

          <p className="font-mono text-[12px] tabular-nums tracking-[0.08em] text-[#9CA3AF]">
            33.5737° N · 73.1797° E
          </p>
        </div>
      </div>

      {/* Panoramic Dark-Styled Google Map */}
      <div className="border-y hairline-gold bg-[#14161B]">
        <div className="relative h-[340px] sm:h-[410px] lg:h-[460px] w-full">
          {MAPS_API_KEY ? (
            <APIProvider apiKey={MAPS_API_KEY} language="en" region="PK">
              <Map
                defaultCenter={STUDIO.coordinates}
                defaultZoom={16}
                mapId="DEMO_MAP_ID"
                colorScheme="DARK"
                internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
                gestureHandling="cooperative"
                mapTypeControl={false}
                streetViewControl={false}
                fullscreenControl={false}
                zoomControl={true}
                style={{width: '100%', height: '100%'}}
              >
                <AdvancedMarker
                  position={STUDIO.coordinates}
                  title={`${STUDIO.name} — ${STUDIO.address}`}
                  onClick={() => setShowStudioCard((prev) => !prev)}
                >
                  <div className="flex flex-col items-center">
                    <div className="flex h-11 w-11 items-center justify-center rounded-[2px] border border-[#C8A86B] bg-[#0B0C0F] outline outline-1 outline-[#0B0C0F]">
                      <span className="font-serif text-[18px] leading-none tracking-[0.06em] text-[#C8A86B]">
                        {STUDIO.monogram}
                      </span>
                    </div>
                    <div className="h-3.5 w-px bg-[#C8A86B]" />
                    <div className="h-2 w-2 rounded-full bg-[#C8A86B]" />
                  </div>
                </AdvancedMarker>
              </Map>
            </APIProvider>
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center bg-[#14161B] px-6 text-center">
              <MapPin className="h-7 w-7 text-[#C8A86B]" strokeWidth={1.5} />
              <p className="mt-3 font-serif text-2xl text-[#F5F2EB]">
                {STUDIO.name}
              </p>
              <p className="mt-1.5 text-sm text-[#9CA3AF]">{STUDIO.address}</p>
              <a
                href={STUDIO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex min-h-[44px] items-center gap-1.5 rounded-[2px] border hairline-gold px-5 py-2.5 text-xs font-medium text-[#C8A86B] hover:bg-[#C8A86B] hover:text-[#0B0C0F] transition-colors"
              >
                <span>Open in Google Maps</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          )}

          {/* Subtle Architectural Studio Location Overlay Card */}
          {showStudioCard && (
            <div className="pointer-events-auto absolute bottom-4 left-4 sm:bottom-6 sm:left-6 z-10 max-w-[290px] rounded-[2px] border hairline-gold bg-[#0B0C0F]/94 backdrop-blur-sm p-4">
              <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#C8A86B]">
                {STUDIO.plusCodeShort}
              </p>
              <p className="mt-1.5 font-serif text-[20px] leading-tight text-[#F5F2EB]">
                {STUDIO.name}
              </p>
              <p className="mt-1 text-[12px] leading-[1.45] text-[#9CA3AF]">
                {STUDIO.streetLine}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* 3-Column Architectural Footer Directory */}
      <footer className="bg-[#0B0C0F] pb-16 lg:pb-0">
        <div className="mx-auto max-w-[1368px] lg:px-10 xl:px-14">
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-hairline-gold lg:border-x hairline-gold">
            {/* Column 1: Visit */}
            <div className="px-5 py-8 sm:px-8 md:px-7 lg:py-11">
              <p className="font-mono text-[11px] tracking-[0.16em] uppercase text-[#C8A86B]">
                Visit
              </p>
              <address className="mt-3.5 not-italic text-[15px] leading-[1.6] text-[#F5F2EB]">
                {STUDIO.address}
              </address>
              <a
                href={STUDIO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex min-h-[40px] items-center gap-1.5 text-[13px] font-medium text-[#C8A86B] hover:text-[#DFC690] transition-colors duration-200 whitespace-nowrap"
              >
                <span>Open in Google Maps</span>
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
              </a>
            </div>

            {/* Column 2: Hours & Plus Code */}
            <div className="px-5 py-8 sm:px-8 md:px-7 lg:py-11">
              <p className="font-mono text-[11px] tracking-[0.16em] uppercase text-[#C8A86B]">
                Hours &amp; Plus Code
              </p>
              <p className="mt-3.5 font-mono text-[14px] tabular-nums tracking-[0.04em] leading-[1.6] text-[#F5F2EB]">
                {STUDIO.hoursFull}
              </p>
              <div className="mt-5">
                <button
                  type="button"
                  onClick={handleCopyPlusCode}
                  aria-label="Copy Google Plus Code H5FH+FV Islamabad, Pakistan"
                  className="inline-flex min-h-[44px] items-center gap-3 rounded-[2px] border hairline-gold bg-[#14161B] px-4 py-2 font-mono text-[12px] tracking-[0.06em] text-[#F5F2EB] hover:border-[#C8A86B] transition-colors duration-200 cursor-pointer whitespace-nowrap"
                >
                  <span>{STUDIO.plusCodeShort}</span>
                  <span aria-hidden="true" className="h-3.5 w-px bg-[#C8A86B]/30" />
                  <span className="inline-flex items-center gap-1.5 text-[#C8A86B]">
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5" strokeWidth={2} />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" strokeWidth={1.75} />
                        <span>Copy Code</span>
                      </>
                    )}
                  </span>
                </button>
              </div>
            </div>

            {/* Column 3: Direct Booking */}
            <div
              id="footer-direct-booking"
              className="px-5 py-8 sm:px-8 md:px-7 lg:py-11"
            >
              <p className="font-mono text-[11px] tracking-[0.16em] uppercase text-[#C8A86B]">
                Direct Booking
              </p>
              <a
                href={STUDIO.phoneHref}
                className="mt-3.5 block font-mono text-[17px] tabular-nums tracking-[0.04em] text-[#F5F2EB] hover:text-[#C8A86B] transition-colors duration-200"
              >
                {STUDIO.phoneDisplay}
              </a>
              <div className="mt-5">
                <a
                  href={footerWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-[2px] bg-[#C8A86B] px-6 py-2.5 text-[13px] font-semibold tracking-[0.04em] text-[#0B0C0F] hover:bg-[#DFC690] transition-colors duration-200 whitespace-nowrap"
                >
                  WhatsApp Now
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Quiet Colophon Bar */}
        <div className="border-t hairline-gold">
          <div className="mx-auto flex max-w-[1368px] flex-col gap-2 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10 xl:px-14 text-[12px] text-[#9CA3AF]">
            <span>© {new Date().getFullYear()} {STUDIO.name}</span>
            <span>{STUDIO.identity}</span>
          </div>
        </div>
      </footer>
    </section>
  );
}
