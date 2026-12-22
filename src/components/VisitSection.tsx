import { MapPin, Phone, Star } from 'lucide-react';
import { BRAND, DAYS_OF_WEEK } from '../data/brand';

function WhatsAppIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.04 2C6.51 2 2.02 6.49 2.02 12.02c0 1.77.46 3.5 1.34 5.02L2 22l5.12-1.34a9.97 9.97 0 0 0 4.92 1.26h.01c5.52 0 10.01-4.49 10.01-10.01S17.57 2 12.04 2zm5.83 14.12c-.25.7-1.44 1.34-1.99 1.42-.51.08-1.15.11-1.85-.11-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.28-5.06-4.48-.15-.2-1.21-1.61-1.21-3.07 0-1.46.77-2.18 1.04-2.48.27-.3.6-.37.8-.37.2 0 .4 0 .57.01.18.01.43-.07.67.51.25.6.84 2.05.91 2.2.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.32.39-.45.52-.15.15-.31.31-.13.61.18.3.78 1.29 1.67 2.09 1.15 1.02 2.11 1.34 2.41 1.49.3.15.47.12.65-.07.18-.2.75-.87.95-1.17.2-.3.4-.25.67-.15.27.1 1.74.82 2.04.97.3.15.5.22.57.35.08.13.08.73-.17 1.42z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.5" cy="6.5" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function VisitSection() {
  return (
    <section
      id="visit"
      className="border-t border-[rgba(243,237,226,0.1)] bg-[#0d0d10] py-24 sm:py-32"
      aria-labelledby="visit-heading"
    >
      <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          {/* Left column: Store Identity, Address, Rating & Action Buttons */}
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

            {/* Supplied Google rating */}
            <div className="mt-6 flex items-center gap-2.5 text-[14px] text-[#f3ede2]">
              <Star size={16} className="fill-[#d8c39a] text-[#d8c39a]" aria-hidden="true" />
              <span className="font-medium tabular-nums">{BRAND.rating}</span>
              <span className="text-[#a69e90]" aria-hidden="true">
                ·
              </span>
              <span className="text-[#a69e90] tabular-nums">
                {BRAND.reviewCount} Google reviews
              </span>
            </div>

            <div className="mt-8 space-y-4 border-t border-[rgba(243,237,226,0.12)] pt-7">
              <div>
                <p className="m-0 text-[10px] font-medium uppercase tracking-[0.18em] text-[#d8c39a]">
                  Address
                </p>
                <p className="mt-2 max-w-[52ch] text-[15px] leading-relaxed text-[#f3ede2]">
                  {BRAND.address}
                </p>
                <p className="mt-1.5 text-[13px] text-[#a69e90]">{BRAND.secondaryLocation}</p>
              </div>

              <div>
                <p className="m-0 text-[10px] font-medium uppercase tracking-[0.18em] text-[#d8c39a]">
                  Phone &amp; WhatsApp
                </p>
                <p className="mt-1.5 text-[15px] text-[#f3ede2] tabular-nums">
                  {BRAND.phoneDisplay}
                </p>
              </div>
            </div>

            {/* High-contrast icon-led contact & social buttons */}
            <div className="mt-9 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <a
                href={BRAND.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp inline-flex min-h-[50px] items-center justify-center gap-2.5 px-5 text-[13px] font-medium tracking-[0.03em] transition-colors"
              >
                <WhatsAppIcon />
                <span>Chat on WhatsApp</span>
              </a>

              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-instagram inline-flex min-h-[50px] items-center justify-center gap-2.5 px-5 text-[13px] font-medium tracking-[0.03em] transition-all"
              >
                <InstagramIcon />
                <span>Follow on Instagram</span>
              </a>

              <a
                href={BRAND.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-champagne inline-flex min-h-[50px] items-center justify-center gap-2.5 px-5 text-[13px] font-medium tracking-[0.03em] transition-colors"
              >
                <MapPin size={17} strokeWidth={1.8} aria-hidden="true" />
                <span>Get Directions</span>
              </a>

              <a
                href={BRAND.phoneHref}
                className="btn-outline-luxury inline-flex min-h-[50px] items-center justify-center gap-2.5 px-5 text-[13px] font-medium tracking-[0.03em] transition-colors"
              >
                <Phone size={16} strokeWidth={1.7} aria-hidden="true" />
                <span>Call the Store</span>
              </a>
            </div>
          </div>

          {/* Right column: Compact Opening Hours */}
          <div className="border border-[rgba(243,237,226,0.12)] bg-[#111114] p-7 sm:p-10">
            <p className="m-0 text-[10px] font-medium uppercase tracking-[0.22em] text-[#d8c39a]">
              Opening Hours
            </p>
            <h3 className="mt-2 font-display text-[30px] font-normal leading-tight text-[#f3ede2]">
              Open Every Day
            </h3>

            <dl className="mt-7 divide-y divide-[rgba(243,237,226,0.1)]">
              {DAYS_OF_WEEK.map((day) => (
                <div key={day} className="flex items-center justify-between py-3.5 text-[14px]">
                  <dt className="text-[rgba(243,237,226,0.82)]">{day}</dt>
                  <dd className="m-0 text-[#f3ede2] tabular-nums">{BRAND.hoursLabel}</dd>
                </div>
              ))}
            </dl>

            <p className="mt-6 text-[12px] leading-relaxed text-[#a69e90]">{BRAND.hoursNote}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
