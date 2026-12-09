import {useCallback, useEffect, useRef, useState} from 'react';
import {AtelierStandard} from './components/AtelierStandard';
import {HeroSection} from './components/HeroSection';
import {MobileActionBar} from './components/MobileActionBar';
import {NavigationRail} from './components/NavigationRail';
import {ReviewsMonument} from './components/ReviewsMonument';
import {ServiceLookbook} from './components/ServiceLookbook';
import {StudioMapFooter} from './components/StudioMapFooter';
import {NAV_SECTIONS} from './data/studio';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState<boolean>(false);
  const manualScrollLockRef = useRef<number>(0);

  // Sync canonical link with active origin/path in SPA context
  useEffect(() => {
    const canonicalUrl = window.location.origin + window.location.pathname;
    const canonicalLink = document.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]'
    );
    if (canonicalLink) {
      canonicalLink.href = canonicalUrl;
    }
  }, []);

  // Listen for Google Maps Platform Demo Key runtime quota exhaustion
  useEffect(() => {
    const handleQuotaExceeded = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () => {
      window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    };
  }, []);

  // rAF-throttled scroll-spy anchored at 35% viewport height + bottom-of-page fallback
  useEffect(() => {
    let rafId: number | null = null;

    const evaluateActiveSection = () => {
      rafId = null;

      if (performance.now() < manualScrollLockRef.current) {
        return;
      }

      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40;

      if (atBottom) {
        setActiveSection('location');
        return;
      }

      const triggerLine = window.innerHeight * 0.35;
      let currentId: string = NAV_SECTIONS[0].id;

      for (const section of NAV_SECTIONS) {
        const element = document.getElementById(section.id);
        if (!element) continue;
        if (element.getBoundingClientRect().top <= triggerLine) {
          currentId = section.id;
        }
      }

      setActiveSection(currentId);
    };

    const scheduleEvaluation = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(evaluateActiveSection);
    };

    const releaseManualLock = () => {
      manualScrollLockRef.current = 0;
    };

    evaluateActiveSection();

    window.addEventListener('scroll', scheduleEvaluation, {passive: true});
    window.addEventListener('resize', scheduleEvaluation, {passive: true});
    window.addEventListener('wheel', releaseManualLock, {passive: true});
    window.addEventListener('touchstart', releaseManualLock, {passive: true});

    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener('scroll', scheduleEvaluation);
      window.removeEventListener('resize', scheduleEvaluation);
      window.removeEventListener('wheel', releaseManualLock);
      window.removeEventListener('touchstart', releaseManualLock);
    };
  }, []);

  const handleSelectSection = useCallback((sectionId: string) => {
    setActiveSection(sectionId);
    manualScrollLockRef.current = performance.now() + 700;

    const target = document.getElementById(sectionId);
    if (!target) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    target.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'start',
    });

    if (window.history && window.history.replaceState) {
      window.history.replaceState(null, '', `#${sectionId}`);
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#0B0C0F] text-[#F5F2EB]">
      {mapsQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm lg:pl-[72px]">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <div className="lg:pl-[72px]">
        <NavigationRail
          activeSection={activeSection}
          onSelectSection={handleSelectSection}
        />

        <main id="main-content">
          <HeroSection />
          <ServiceLookbook />
          <AtelierStandard />
          <ReviewsMonument />
          <StudioMapFooter />
        </main>
      </div>

      <MobileActionBar />
    </div>
  );
}
