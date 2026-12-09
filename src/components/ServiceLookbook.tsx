import {useState} from 'react';
import {ArrowRight, Check} from 'lucide-react';
import {
  buildWhatsAppUrl,
  DETAILING_SERVICES,
  VEHICLE_CLASSES,
  type DetailingService,
  type VehicleClassId,
} from '../data/studio';

interface ServicePlateProps {
  service: DetailingService;
  selectedVehicleLabel: string;
  selectedVehicleExamples: string;
}

function ServicePlate({
  service,
  selectedVehicleLabel,
  selectedVehicleExamples,
}: ServicePlateProps) {
  const [imgFailed, setImgFailed] = useState(false);

  const bookingUrl = buildWhatsAppUrl(
    `Assalam-o-Alaikum Royal Shine Detailing Studio, I would like a quote for ${service.title} for my ${selectedVehicleLabel} (${selectedVehicleExamples}).`
  );

  return (
    <article className="py-10 first:pt-0 last:pb-0 lg:py-14 lg:first:pt-0">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-baseline sm:justify-between">
        <div className="flex items-baseline gap-4 sm:gap-6">
          <span className="font-serif text-[44px] sm:text-[54px] leading-none text-[#C8A86B] tabular-nums shrink-0">
            {service.index}
          </span>
          <div>
            <h3 className="font-serif text-[28px] sm:text-[34px] font-normal leading-[1.12] tracking-[-0.01em] text-[#F5F2EB]">
              {service.title}
            </h3>
            <p className="mt-2.5 max-w-[58ch] text-[14px] sm:text-[15px] leading-[1.6] text-[#9CA3AF]">
              {service.summary}
            </p>
          </div>
        </div>
      </div>

      {/* Studio Photography Plate */}
      <figure className="mt-6">
        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[2px] border hairline-gold bg-[#14161B]">
          {imgFailed ? (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#14161B] via-[#0B0C0F] to-[#1A1610] p-6 text-center">
              <p className="font-serif text-xl text-[#C8A86B]">
                {service.imageCaption}
              </p>
            </div>
          ) : (
            <img
              src={service.image}
              alt={service.imageAlt}
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="h-full w-full object-cover transition-transform duration-500 ease-out hover:scale-[1.015]"
            />
          )}
        </div>
        <figcaption className="mt-2.5 flex items-center justify-between font-mono text-[11px] tracking-[0.08em] text-[#9CA3AF]">
          <span>{service.imageCaption}</span>
          <span className="text-[#C8A86B]/85 tabular-nums">
            {service.steps.length} Studio Steps
          </span>
        </figcaption>
      </figure>

      {/* 4 Concise Included Steps */}
      <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 border-t hairline-gold pt-5">
        {service.steps.map((step) => (
          <li
            key={step}
            className="flex items-start gap-2.5 text-[13px] sm:text-[14px] leading-[1.5] text-[#F5F2EB]/85"
          >
            <Check
              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C8A86B]"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <span>{step}</span>
          </li>
        ))}
      </ul>

      {/* Direct Contextual WhatsApp Booking CTA */}
      <div className="mt-7">
        <a
          href={bookingUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex min-h-[44px] items-center justify-center gap-2.5 rounded-[2px] border hairline-gold bg-[#14161B] px-5 py-2.5 text-[13px] font-medium tracking-[0.03em] text-[#F5F2EB] hover:border-[#C8A86B] hover:bg-[#C8A86B] hover:text-[#0B0C0F] transition-colors duration-200 max-w-full"
        >
          <span className="truncate">
            Book {service.shortTitle} for {selectedVehicleLabel}
          </span>
          <ArrowRight
            className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
            strokeWidth={1.75}
          />
        </a>
      </div>
    </article>
  );
}

export function ServiceLookbook() {
  const [selectedClassId, setSelectedClassId] =
    useState<VehicleClassId>('sedan');

  const selectedVehicle =
    VEHICLE_CLASSES.find((v) => v.id === selectedClassId) ?? VEHICLE_CLASSES[1];

  const classQuoteUrl = buildWhatsAppUrl(
    `Assalam-o-Alaikum Royal Shine Detailing Studio, I would like a detailing quote for my ${selectedVehicle.label} (${selectedVehicle.examples}).`
  );

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="scroll-mt-14 lg:scroll-mt-0 border-b hairline-gold"
    >
      <div className="mx-auto max-w-[1368px] px-5 py-14 sm:px-8 sm:py-16 lg:px-10 lg:py-24 xl:px-14">
        <div className="flex flex-col gap-12 lg:flex-row lg:items-start lg:gap-14 xl:gap-16">
          {/* Left Pinned Column (35% width, sticky on desktop scroll) */}
          <div className="w-full lg:w-[35%] lg:sticky lg:top-12 lg:self-start">
            <p className="font-mono text-[11px] tracking-[0.16em] uppercase text-[#C8A86B]">
              02 · Detailing Lookbook
            </p>
            <h2
              id="services-heading"
              className="mt-3 font-serif text-[clamp(2.25rem,3.6vw,3.35rem)] font-normal leading-[1.04] tracking-[-0.02em] text-[#F5F2EB]"
            >
              Crafted for Pakistani Roads
            </h2>
            <p className="mt-4 max-w-[38ch] text-[14px] sm:text-[15px] leading-[1.6] text-[#9CA3AF]">
              Select your vehicle class to tailor WhatsApp quotes for Islamabad
              dust, summer UV heat, and swirl-free clearcoat restoration.
            </p>

            {/* Vertical Vehicle Class Switcher */}
            <div
              role="radiogroup"
              aria-label="Select Pakistani vehicle class"
              className="mt-8 border-t hairline-gold divide-y divide-hairline-gold"
            >
              {VEHICLE_CLASSES.map((vehicle) => {
                const isSelected = vehicle.id === selectedClassId;
                return (
                  <button
                    key={vehicle.id}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => setSelectedClassId(vehicle.id)}
                    className={`w-full text-left px-4 py-4 transition-colors duration-200 flex items-center justify-between gap-4 cursor-pointer ${
                      isSelected
                        ? 'bg-[#14161B] text-[#F5F2EB]'
                        : 'bg-transparent text-[#9CA3AF] hover:bg-[#14161B]/60 hover:text-[#F5F2EB]'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`text-[14px] font-medium tracking-[0.02em] ${
                            isSelected ? 'text-[#C8A86B]' : 'text-[#F5F2EB]'
                          }`}
                        >
                          {vehicle.label}
                        </span>
                        <span
                          aria-hidden="true"
                          className="text-[#C8A86B]/45"
                        >
                          —
                        </span>
                        <span className="truncate text-[13px] text-[#9CA3AF]">
                          {vehicle.examples}
                        </span>
                      </div>
                    </div>
                    <span
                      aria-hidden="true"
                      className={`h-2 w-2 shrink-0 rounded-full border transition-colors duration-200 ${
                        isSelected
                          ? 'border-[#C8A86B] bg-[#C8A86B]'
                          : 'border-[#C8A86B]/40 bg-transparent'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Dynamic Quote on WhatsApp Booking Prompt */}
            <div className="mt-6 border hairline-gold rounded-[2px] bg-[#14161B] p-5">
              <div className="flex items-baseline justify-between gap-3">
                <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#9CA3AF]">
                  Selected Class
                </span>
                <span className="font-mono text-[11px] text-[#C8A86B]">
                  {selectedVehicle.turnaround}
                </span>
              </div>
              <p className="mt-2 font-serif text-[24px] leading-tight text-[#F5F2EB]">
                {selectedVehicle.label}{' '}
                <span className="text-[#9CA3AF] text-[18px]">
                  ({selectedVehicle.examples})
                </span>
              </p>
              <p className="mt-1.5 text-[13px] text-[#9CA3AF]">
                Tailored studio estimate for your exact paint &amp; cabin condition.
              </p>
              <a
                href={classQuoteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[2px] bg-[#C8A86B] px-5 py-2.5 text-[13px] font-semibold tracking-[0.04em] text-[#0B0C0F] hover:bg-[#DFC690] transition-colors duration-200 whitespace-nowrap"
              >
                <span>Quote on WhatsApp · {selectedVehicle.shortLabel}</span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
              </a>
            </div>
          </div>

          {/* Right Scrolling Column (65% width) */}
          <div className="w-full lg:w-[65%] lg:border-l lg:hairline-gold lg:pl-12 xl:pl-14 divide-y divide-hairline-gold">
            {DETAILING_SERVICES.map((service) => (
              <ServicePlate
                key={service.index}
                service={service}
                selectedVehicleLabel={selectedVehicle.label}
                selectedVehicleExamples={selectedVehicle.examples}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
