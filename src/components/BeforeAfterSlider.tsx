import React, {useCallback, useRef, useState} from 'react';
import {ChevronLeft, ChevronRight} from 'lucide-react';
import {HERO_IMAGE} from '../data/studio';

export function BeforeAfterSlider() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState<number>(50);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [imgFailed, setImgFailed] = useState<boolean>(false);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const raw = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(4, Math.min(96, raw));
    setPosition(clamped);
  }, []);

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    setIsDragging(true);
    updateFromClientX(event.clientX);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updateFromClientX(event.clientX);
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    setIsDragging(false);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      setPosition((prev) => Math.max(4, prev - 5));
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      setPosition((prev) => Math.min(96, prev + 5));
    } else if (event.key === 'Home') {
      event.preventDefault();
      setPosition(4);
    } else if (event.key === 'End') {
      event.preventDefault();
      setPosition(96);
    }
  };

  return (
    <div className="w-full">
      <div
        ref={containerRef}
        role="slider"
        tabIndex={0}
        aria-label="Before and after paint gloss comparison slider on a black Toyota Fortuner"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(position)}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onKeyDown={handleKeyDown}
        className="group relative aspect-[16/10] sm:aspect-[16/9] lg:aspect-[21/9.4] w-full overflow-hidden rounded-[2px] border hairline-gold bg-[#14161B] select-none touch-none cursor-ew-resize"
      >
        {imgFailed ? (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#14161B] via-[#0B0C0F] to-[#1A1711] p-8 text-center">
            <div>
              <p className="font-serif text-2xl text-[#C8A86B]">
                Obsidian Ceramic Mirror Finish
              </p>
              <p className="mt-2 text-xs text-[#9CA3AF]">
                {HERO_IMAGE.caption}
              </p>
            </div>
          </div>
        ) : (
          <>
            {/* AFTER Layer (Full width base — razor-sharp obsidian ceramic gloss) */}
            <img
              src={HERO_IMAGE.src}
              alt={HERO_IMAGE.alt}
              referrerPolicy="no-referrer"
              draggable={false}
              onError={() => setImgFailed(true)}
              className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[50%_54%] contrast-[1.12] saturate-[1.14] brightness-[1.02]"
            />

            {/* BEFORE Layer (Clipped strictly to left of divider — dull dusty oxidation & wash swirl haze) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                clipPath: `inset(0 ${100 - position}% 0 0)`,
              }}
            >
              {/* Same pixel-locked vehicle geometry rendered dull, chalky & desaturated */}
              <img
                src={HERO_IMAGE.src}
                alt=""
                referrerPolicy="no-referrer"
                draggable={false}
                className="h-full w-full object-cover object-[50%_54%] brightness-[1.09] contrast-[0.68] saturate-[0.38] sepia-[0.22] blur-[0.35px]"
              />

              {/* Islamabad fine road-dust film & chalky oxidation veil */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(168, 155, 134, 0.14) 0%, rgba(145, 132, 112, 0.24) 55%, rgba(128, 114, 94, 0.36) 100%)',
                  mixBlendMode: 'screen',
                }}
              />

              {/* Fine concentric micro-swirl & wash marring pattern caught under overhead LEDs */}
              <svg
                className="absolute inset-0 h-full w-full opacity-[0.42] mix-blend-screen"
                viewBox="0 0 1200 600"
                preserveAspectRatio="xMidYMid slice"
              >
                <defs>
                  <radialGradient id="swirlGlow1" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#E5DFD3" stopOpacity="0.6" />
                    <stop offset="70%" stopColor="#C8BFA8" stopOpacity="0.22" />
                    <stop offset="100%" stopColor="#C8BFA8" stopOpacity="0" />
                  </radialGradient>
                </defs>
                {/* Swirl cluster on rear quarter & doors */}
                <g transform="translate(355 305)" fill="none" stroke="url(#swirlGlow1)">
                  <circle r="18" strokeWidth="0.7" strokeDasharray="10 6 4 8" />
                  <circle r="31" strokeWidth="0.65" strokeDasharray="16 8 6 10" />
                  <circle r="46" strokeWidth="0.6" strokeDasharray="22 9 8 12" />
                  <circle r="64" strokeWidth="0.55" strokeDasharray="18 14 10 9" />
                  <circle r="84" strokeWidth="0.5" strokeDasharray="26 16 12 14" />
                  <circle r="106" strokeWidth="0.45" strokeDasharray="30 18 14 16" />
                </g>
                {/* Swirl cluster near front door / fender */}
                <g transform="translate(535 280)" fill="none" stroke="url(#swirlGlow1)">
                  <circle r="14" strokeWidth="0.7" strokeDasharray="9 5 4 7" />
                  <circle r="27" strokeWidth="0.6" strokeDasharray="14 7 6 9" />
                  <circle r="43" strokeWidth="0.55" strokeDasharray="19 10 8 11" />
                  <circle r="61" strokeWidth="0.5" strokeDasharray="24 14 10 12" />
                  <circle r="80" strokeWidth="0.45" strokeDasharray="20 16 12 14" />
                </g>
                {/* Fine dust speckles along lower panels */}
                <g fill="#DDD4C3" opacity="0.35">
                  <circle cx="240" cy="390" r="1.1" />
                  <circle cx="275" cy="410" r="0.9" />
                  <circle cx="318" cy="378" r="1.2" />
                  <circle cx="348" cy="402" r="0.8" />
                  <circle cx="395" cy="392" r="1.0" />
                  <circle cx="430" cy="414" r="1.1" />
                  <circle cx="465" cy="385" r="0.9" />
                  <circle cx="510" cy="406" r="1.2" />
                  <circle cx="552" cy="395" r="0.8" />
                  <circle cx="290" cy="340" r="0.8" />
                  <circle cx="412" cy="336" r="0.9" />
                  <circle cx="488" cy="348" r="1.0" />
                </g>
              </svg>
            </div>
          </>
        )}

        {/* Measured bottom gradient scrim for legible unboxed labels */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0B0C0F]/85 via-[#0B0C0F]/35 to-transparent"
        />

        {/* Before / After unboxed typographic corner labels */}
        <div className="pointer-events-none absolute bottom-3.5 left-4 sm:bottom-5 sm:left-6 flex items-center gap-2 font-mono text-[10px] sm:text-[11px] tracking-[0.14em] uppercase text-[#F5F2EB]/90">
          <span>Before</span>
          <span aria-hidden="true" className="hidden sm:inline text-[#C8A86B]/70">
            ·
          </span>
          <span className="hidden sm:inline text-[#9CA3AF]">
            Dust &amp; Swirl Marks
          </span>
        </div>

        <div className="pointer-events-none absolute bottom-3.5 right-4 sm:bottom-5 sm:right-6 flex items-center gap-2 font-mono text-[10px] sm:text-[11px] tracking-[0.14em] uppercase text-[#F5F2EB]">
          <span className="hidden sm:inline text-[#C8A86B]">
            Ceramic Mirror Gloss
          </span>
          <span aria-hidden="true" className="hidden sm:inline text-[#C8A86B]/70">
            ·
          </span>
          <span>After</span>
        </div>

        {/* Champagne-Gold Vertical Hairline Divider + Circular Drag Handle */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 z-10 w-px bg-[#C8A86B]"
          style={{left: `${position}%`}}
        >
          <div
            className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full border border-[#C8A86B] bg-[#0B0C0F]/92 text-[#C8A86B] transition-transform duration-150 ${
              isDragging ? 'scale-105 bg-[#C8A86B] text-[#0B0C0F]' : 'group-hover:scale-105'
            }`}
          >
            <ChevronLeft className="h-3.5 w-3.5 -mr-0.5" strokeWidth={2} />
            <ChevronRight className="h-3.5 w-3.5 -ml-0.5" strokeWidth={2} />
          </div>
        </div>
      </div>

      {/* Quiet caption strip beneath the widescreen frame */}
      <div className="mt-2.5 sm:mt-3 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-[10.5px] sm:text-[11px] font-mono tracking-[0.06em] sm:tracking-[0.1em] text-[#9CA3AF]">
        <span>Drag slider to inspect clearcoat gloss</span>
        <span className="text-[#F5F2EB]/80">
          {HERO_IMAGE.caption}
        </span>
      </div>
    </div>
  );
}
