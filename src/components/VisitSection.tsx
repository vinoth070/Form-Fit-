import { ExternalLink, MapPin, Star, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { BRAND, DAYS_OF_WEEK } from '../data/brand';

export function VisitSection() {
  const [selectedDay, setSelectedDay] = useState<string>('Monday');
  const [exteriorOpen, setExteriorOpen] = useState(false);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!exteriorOpen) return;
    closeBtnRef.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setExteriorOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [exteriorOpen]);

  return (
    <section
      id="visit"
      className="border-t border-[rgba(243,237,226,0.1)] bg-[#0d0d10] py-24 sm:py-32"
      aria-labelledby="visit-heading"
    >
      <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14">
        <div className="mb-12 flex flex-col justify-between gap-6 border-b border-[rgba(243,237,226,0.12)] pb-8 md:flex-row md:items-end">
          <div>
            <p className="m-0 text-[11px] font-medium uppercase tracking-[0.22em] text-[#d8c39a]">
              Store Location
            </p>
            <h2
              id="visit-heading"
              className="mt-3 font-display text-[clamp(2.4rem,4.4vw,3.7rem)] font-normal leading-[1.03] tracking-[-0.015em] text-[#f3ede2]"
            >
              Visit {BRAND.name}
            </h2>
          </div>

          <div className="flex items-center gap-2.5 text-[14px] text-[#f3ede2]">
            <Star size={16} className="fill-[#d8c39a] text-[#d8c39a]" aria-hidden="true" />
            <span className="font-medium tabular-nums">{BRAND.rating}</span>
            <span className="text-[#a69e90]" aria-hidden="true">
              ·
            </span>
            <span className="text-[#a69e90] tabular-nums">
              {BRAND.reviewCount} Google reviews
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
          {/* Uploaded real store exterior photograph with click-to-enlarge */}
          <div className="flex flex-col">
            <button
              type="button"
              onClick={() => setExteriorOpen(true)}
              aria-label="Enlarge FORM & FIT store exterior photograph"
              className="group relative flex-1 cursor-pointer overflow-hidden border border-[rgba(216,195,154,0.24)] bg-[#141417] p-0 text-left"
            >
              <div className="relative h-full min-h-[380px] w-full aspect-[4/5] lg:aspect-auto">
                <img
                  src={BRAND.storeExteriorUrl}
                  alt="FORM & FIT — MEN'S WEAR store exterior on Dharapuram Main Road, Tiruppur"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent p-5">
                  <p className="m-0 text-[11px] font-medium uppercase tracking-[0.16em] text-[#d8c39a]">
                    Store Exterior · Click to Enlarge
                  </p>
                  <p className="mt-1 text-[13px] text-[#f3ede2]">
                    {BRAND.name} — {BRAND.secondaryLocation}
                  </p>
                </div>
              </div>
            </button>
          </div>

          {/* Complete Address, Maps Link & Interactive Opening Hours Panel */}
          <div className="flex flex-col justify-between gap-8 border border-[rgba(243,237,226,0.12)] bg-[#111114] p-7 sm:p-10">
            <div className="space-y-6">
              <div>
                <p className="m-0 text-[10px] font-medium uppercase tracking-[0.2em] text-[#d8c39a]">
                  Full Address
                </p>
                <p className="mt-2.5 text-[16px] leading-relaxed text-[#f3ede2]">{BRAND.address}</p>
                <p className="mt-2 text-[13px] text-[#a69e90]">{BRAND.secondaryLocation}</p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={BRAND.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-champagne inline-flex min-h-[48px] items-center justify-center gap-2.5 px-6 text-[13px] font-semibold tracking-[0.04em] transition-colors"
                >
                  <MapPin size={17} strokeWidth={1.8} aria-hidden="true" />
                  <span>Get Directions</span>
                  <ExternalLink size={14} strokeWidth={1.7} aria-hidden="true" />
                </a>

                <a
                  href={BRAND.phoneHref}
                  className="btn-outline-luxury inline-flex min-h-[48px] items-center justify-center gap-2 px-5 text-[13px] font-medium tabular-nums transition-colors"
                >
                  <span>{BRAND.phoneDisplay}</span>
                </a>
              </div>
            </div>

            {/* Interactive Standard Opening Hours Panel */}
            <div className="border-t border-[rgba(243,237,226,0.12)] pt-7">
              <div className="flex items-baseline justify-between gap-4">
                <div>
                  <p className="m-0 text-[10px] font-medium uppercase tracking-[0.2em] text-[#d8c39a]">
                    Standard Opening Hours
                  </p>
                  <p className="mt-1 text-[13px] text-[#a69e90]">
                    Select a day to inspect hours.
                  </p>
                </div>
                <span className="text-[12px] font-medium text-[#f3ede2] tabular-nums">
                  {selectedDay}: {BRAND.hoursLabel}
                </span>
              </div>

              <div
                className="mt-5 grid grid-cols-1 divide-y divide-[rgba(243,237,226,0.08)] border border-[rgba(243,237,226,0.1)]"
                role="tablist"
                aria-label="Store opening hours by day"
              >
                {DAYS_OF_WEEK.map((day) => {
                  const isActive = day === selectedDay;
                  return (
                    <button
                      key={day}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedDay(day)}
                      className={`flex w-full cursor-pointer items-center justify-between px-4 py-3 text-[13px] transition-colors ${
                        isActive
                          ? 'bg-[rgba(216,195,154,0.12)] text-[#f3ede2]'
                          : 'bg-transparent text-[#a69e90] hover:bg-[rgba(243,237,226,0.04)] hover:text-[#f3ede2]'
                      }`}
                    >
                      <span className={isActive ? 'font-medium text-[#d8c39a]' : ''}>{day}</span>
                      <span className="tabular-nums">{BRAND.hoursLabel}</span>
                    </button>
                  );
                })}
              </div>

              <p className="mt-4 text-[12px] leading-relaxed text-[#a69e90]">
                {BRAND.hoursNote} Standard schedule listed; please call ahead on holidays to
                confirm availability.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Store Exterior Full-Screen Lightbox */}
      {exteriorOpen && (
        <div
          className="fixed inset-0 z-[140] flex flex-col items-center justify-center bg-black/92 p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label="FORM & FIT store exterior full view"
          onClick={(e) => {
            if (e.target === e.currentTarget) setExteriorOpen(false);
          }}
        >
          <div className="mb-4 flex w-full max-w-[920px] items-center justify-between gap-4">
            <p className="m-0 text-[12px] uppercase tracking-[0.18em] text-[#d8c39a]">
              {BRAND.name} — Store Exterior, Tiruppur
            </p>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={() => setExteriorOpen(false)}
              aria-label="Close exterior photograph viewer"
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[rgba(243,237,226,0.28)] text-[#f3ede2] transition-colors hover:border-[#d8c39a] hover:text-[#d8c39a]"
            >
              <X size={18} strokeWidth={1.6} />
            </button>
          </div>
          <div className="flex max-h-[80vh] w-full max-w-[920px] items-center justify-center overflow-hidden border border-[rgba(243,237,226,0.14)] bg-[#0f0f11]">
            <img
              src={BRAND.storeExteriorUrl}
              alt="FORM & FIT — MEN'S WEAR store exterior on Dharapuram Main Road, Tiruppur"
              referrerPolicy="no-referrer"
              className="max-h-[80vh] w-auto max-w-full object-contain"
            />
          </div>
        </div>
      )}
    </section>
  );
}
