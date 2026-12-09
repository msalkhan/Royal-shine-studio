import {Star} from 'lucide-react';
import {STUDIO, VERIFIED_REVIEWS} from '../data/studio';

function FiveStars({size = 14}: {size?: number}) {
  return (
    <span
      className="inline-flex items-center gap-1 text-[#C8A86B]"
      aria-label="5 out of 5 stars"
    >
      {Array.from({length: 5}).map((_, i) => (
        <Star
          key={i}
          width={size}
          height={size}
          className="fill-[#C8A86B] text-[#C8A86B]"
          strokeWidth={1.5}
          aria-hidden="true"
        />
      ))}
    </span>
  );
}

export function ReviewsMonument() {
  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="scroll-mt-14 lg:scroll-mt-0 border-b hairline-gold"
    >
      <div className="mx-auto max-w-[1368px] px-5 py-14 sm:px-8 sm:py-16 lg:px-10 lg:py-24 xl:px-14">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column (~30% / 4 cols): Oversized 5.0 Monument */}
          <div className="lg:col-span-4 lg:pr-8">
            <p className="font-mono text-[11px] tracking-[0.16em] uppercase text-[#C8A86B]">
              04 · Client Verdict
            </p>
            <h2 id="reviews-heading" className="sr-only">
              Verified Google Reviews for Royal Shine Detailing Studio
            </h2>

            <div className="mt-5 flex items-baseline gap-4 lg:block">
              <p className="font-serif text-[clamp(4.75rem,9vw,7.25rem)] font-normal leading-[0.88] tracking-[-0.03em] text-[#C8A86B] tabular-nums">
                {STUDIO.rating}
              </p>
              <div className="lg:mt-5">
                <FiveStars size={16} />
                <p className="mt-2.5 text-[13px] leading-[1.5] text-[#9CA3AF]">
                  Based on {STUDIO.reviewCount} Verified Google Reviews
                </p>
              </div>
            </div>
          </div>

          {/* Right Column (~70% / 8 cols): Clean Unboxed Editorial Quotes */}
          <div className="lg:col-span-8 lg:border-l lg:hairline-gold lg:pl-12 xl:pl-14 divide-y divide-hairline-gold">
            {VERIFIED_REVIEWS.map((review) =>
              review.compact ? (
                <div
                  key={review.id}
                  className="py-6 last:pb-0 flex flex-wrap items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-[14px] font-medium text-[#F5F2EB]">
                      {review.author}
                    </span>
                    <span aria-hidden="true" className="text-[#C8A86B]/45">
                      ·
                    </span>
                    <span className="font-serif italic text-[19px] text-[#F5F2EB]/90">
                      &ldquo;{review.text}&rdquo;
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <FiveStars size={12} />
                    <span className="font-mono text-[11px] tracking-[0.1em] uppercase text-[#9CA3AF]">
                      Verified Google Review
                    </span>
                  </div>
                </div>
              ) : (
                <figure key={review.id} className="py-8 first:pt-0">
                  <blockquote className="font-serif text-[23px] sm:text-[28px] font-normal leading-[1.35] tracking-[-0.005em] text-[#F5F2EB]">
                    &ldquo;{review.text}&rdquo;
                  </blockquote>
                  <figcaption className="mt-5 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="text-[14px] font-medium text-[#F5F2EB]">
                        {review.author}
                      </span>
                      <span aria-hidden="true" className="text-[#C8A86B]/45">
                        ·
                      </span>
                      <span className="font-mono text-[11px] tracking-[0.1em] uppercase text-[#9CA3AF]">
                        Verified Google Review
                      </span>
                    </div>
                    <FiveStars size={13} />
                  </figcaption>
                </figure>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
