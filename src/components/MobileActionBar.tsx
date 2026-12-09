import {useEffect, useState} from 'react';
import {MessageCircle, Phone} from 'lucide-react';
import {buildWhatsAppUrl, STUDIO} from '../data/studio';

export function MobileActionBar() {
  const [heroCtaVisible, setHeroCtaVisible] = useState(true);
  const [footerCtaVisible, setFooterCtaVisible] = useState(false);

  useEffect(() => {
    const heroCta = document.getElementById('hero-cta-row');
    const footerCta = document.getElementById('footer-direct-booking');

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.target.id === 'hero-cta-row') {
            setHeroCtaVisible(entry.isIntersecting);
          } else if (entry.target.id === 'footer-direct-booking') {
            setFooterCtaVisible(entry.isIntersecting);
          }
        }
      },
      {threshold: 0.05}
    );

    if (heroCta) observer.observe(heroCta);
    if (footerCta) observer.observe(footerCta);

    return () => observer.disconnect();
  }, []);

  const isVisible = !heroCtaVisible && !footerCtaVisible;

  const mobileWhatsAppUrl = buildWhatsAppUrl(
    'Assalam-o-Alaikum Royal Shine Detailing Studio, I would like to book a car detailing slot in Jinnah Garden, Islamabad.'
  );

  return (
    <div
      role="region"
      aria-label="Quick contact actions"
      aria-hidden={!isVisible}
      className={`lg:hidden fixed inset-x-0 bottom-0 z-50 border-t hairline-gold bg-[#0B0C0F]/96 backdrop-blur-sm transition-transform duration-200 ease-out ${
        isVisible
          ? 'translate-y-0 pointer-events-auto'
          : 'translate-y-full pointer-events-none'
      }`}
    >
      <div className="grid h-14 grid-cols-2 gap-2.5 px-3 py-1.5">
        <a
          href={STUDIO.phoneHref}
          tabIndex={isVisible ? 0 : -1}
          className="flex h-full items-center justify-center gap-2 rounded-[2px] border hairline-gold bg-[#0B0C0F] text-[13px] font-medium tracking-[0.04em] text-[#F5F2EB] active:bg-[#14161B] whitespace-nowrap"
        >
          <Phone className="h-3.5 w-3.5 text-[#C8A86B]" strokeWidth={1.75} />
          <span>Call Now</span>
        </a>

        <a
          href={mobileWhatsAppUrl}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={isVisible ? 0 : -1}
          className="flex h-full items-center justify-center gap-2 rounded-[2px] bg-[#C8A86B] text-[13px] font-semibold tracking-[0.04em] text-[#0B0C0F] active:bg-[#DFC690] whitespace-nowrap"
        >
          <MessageCircle className="h-3.5 w-3.5" strokeWidth={2} />
          <span>WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
