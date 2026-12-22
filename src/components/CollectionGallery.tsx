import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { COLLECTION_IMAGES, type CollectionImage } from '../data/brand';

const HELIX_SUBSET = COLLECTION_IMAGES.slice(0, 10);

export function CollectionGallery() {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [helixOffset, setHelixOffset] = useState(0);
  const [manualOffset, setManualOffset] = useState(0);
  const [revealedIds, setRevealedIds] = useState<Set<number>>(new Set());

  const sectionRef = useRef<HTMLElement | null>(null);
  const helixWrapRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<Map<number, HTMLButtonElement>>(new Map());
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const touchStartX = useRef<number | null>(null);

  // Scroll-linked helix rotation (respects prefers-reduced-motion)
  useEffect(() => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    if (reduced) {
      setRevealedIds(new Set(COLLECTION_IMAGES.map((i) => i.id)));
      return;
    }

    let raf = 0;
    const updateHelix = () => {
      raf = 0;
      const el = helixWrapRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const total = Math.max(1, rect.height + vh);
      const progress = Math.max(0, Math.min(1, (vh - rect.top) / total));
      setHelixOffset(progress * 260);
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(updateHelix);
    };
    updateHelix();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  // Staggered reveal observer for editorial archive cards
  useEffect(() => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    if (reduced) return;

    const io = new IntersectionObserver(
      (entries) => {
        setRevealedIds((prev) => {
          let changed = false;
          const next = new Set(prev);
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = Number((entry.target as HTMLElement).dataset.galleryId);
              if (id && !next.has(id)) {
                next.add(id);
                changed = true;
              }
              io.unobserve(entry.target);
            }
          });
          return changed ? next : prev;
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
    );

    itemRefs.current.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const openLightbox = useCallback((idx: number) => {
    setLightboxIdx(idx);
  }, []);

  const closeLightbox = useCallback(() => {
    setLightboxIdx(null);
  }, []);

  const stepLightbox = useCallback((dir: 1 | -1) => {
    setLightboxIdx((prev) => {
      if (prev === null) return null;
      return (prev + dir + COLLECTION_IMAGES.length) % COLLECTION_IMAGES.length;
    });
  }, []);

  useEffect(() => {
    if (lightboxIdx === null) return;
    closeBtnRef.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      else if (e.key === 'ArrowRight') stepLightbox(1);
      else if (e.key === 'ArrowLeft') stepLightbox(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx, closeLightbox, stepLightbox]);

  const activeImage: CollectionImage | null =
    lightboxIdx !== null ? COLLECTION_IMAGES[lightboxIdx] : null;

  const totalAngle = helixOffset + manualOffset;

  return (
    <section
      id="collections"
      ref={sectionRef}
      className="relative border-t border-[rgba(243,237,226,0.1)] bg-[#09090b] py-24 sm:py-32"
      aria-labelledby="collections-heading"
    >
      <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[rgba(243,237,226,0.12)] pb-10 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="m-0 text-[11px] font-medium uppercase tracking-[0.22em] text-[#d8c39a]">
              In-Store Archive
            </p>
            <h2
              id="collections-heading"
              className="mt-3 font-display text-[clamp(2.4rem,4.5vw,3.8rem)] font-normal leading-[1.02] tracking-[-0.015em] text-[#f3ede2]"
            >
              The Collection
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#a69e90]">
              Curated menswear photographs from FORM &amp; FIT in Tiruppur. Select any look to
              view it full screen.
            </p>
          </div>
          <p className="m-0 text-[12px] tracking-[0.14em] text-[#a69e90] tabular-nums">
            {String(COLLECTION_IMAGES.length).padStart(2, '0')} photographs
          </p>
        </div>

        {/* Distinctive Scroll-Driven 3D Helix Sequence */}
        <div ref={helixWrapRef} className="relative mt-16 overflow-hidden border border-[rgba(243,237,226,0.08)] bg-[#0d0d10] py-14 sm:py-20">
          <div className="mb-6 flex items-center justify-between px-6 sm:px-10">
            <div>
              <p className="m-0 text-[10px] font-medium uppercase tracking-[0.22em] text-[#d8c39a]">
                Helix Sequence
              </p>
              <p className="mt-1 text-[13px] text-[#a69e90]">
                Scroll or step through the curved archive ribbon.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setManualOffset((o) => o - 36)}
                aria-label="Rotate collection helix left"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[rgba(243,237,226,0.2)] text-[#f3ede2] transition-colors hover:border-[#d8c39a] hover:text-[#d8c39a]"
              >
                <ChevronLeft size={16} strokeWidth={1.6} />
              </button>
              <button
                type="button"
                onClick={() => setManualOffset((o) => o + 36)}
                aria-label="Rotate collection helix right"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[rgba(243,237,226,0.2)] text-[#f3ede2] transition-colors hover:border-[#d8c39a] hover:text-[#d8c39a]"
              >
                <ChevronRight size={16} strokeWidth={1.6} />
              </button>
            </div>
          </div>

          <div className="helix-stage relative mx-auto h-[320px] w-full sm:h-[380px]">
            <div
              className="helix-ring relative h-full w-full"
              style={{
                transform: `rotateY(${-totalAngle}deg)`,
                transition: 'transform 0.45s cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            >
              {HELIX_SUBSET.map((img, i) => {
                const angle = (i / HELIX_SUBSET.length) * 360;
                const yShift = Math.sin((i / HELIX_SUBSET.length) * Math.PI * 2) * 34;
                const radius = 'clamp(220px, 34vw, 440px)';
                return (
                  <button
                    key={img.id}
                    type="button"
                    onClick={() => openLightbox(i)}
                    className="helix-card group h-[210px] w-[158px] cursor-pointer overflow-hidden border border-[rgba(216,195,154,0.22)] bg-[#141417] p-0 hover:border-[#d8c39a] sm:h-[246px] sm:w-[186px]"
                    style={{
                      transform: `translate(-50%, -50%) rotateY(${angle}deg) translateZ(${radius}) translateY(${yShift.toFixed(1)}px)`,
                    }}
                    aria-label={`Open ${img.alt}`}
                  >
                    <img
                      src={img.src}
                      alt={img.alt}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Full 18-Image Editorial Archive Grid with Curtain Reveals */}
        <div className="mt-16 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-16">
          {COLLECTION_IMAGES.map((item, idx) => {
            const isRevealed = revealedIds.has(item.id);
            const aspectClass =
              item.aspect === 'square'
                ? 'aspect-square'
                : item.aspect === 'tall'
                ? 'aspect-[3/4]'
                : 'aspect-[4/5]';
            const staggerMs = (idx % 3) * 90;

            return (
              <button
                key={item.id}
                ref={(el) => {
                  if (el) itemRefs.current.set(item.id, el);
                  else itemRefs.current.delete(item.id);
                }}
                data-gallery-id={item.id}
                type="button"
                onClick={() => openLightbox(idx)}
                className="group flex cursor-pointer flex-col border-0 bg-transparent p-0 text-left"
                aria-label={`View ${item.alt}`}
              >
                <div
                  className={`reveal-curtain relative w-full overflow-hidden border border-[rgba(243,237,226,0.09)] bg-[#141417] ${aspectClass} ${
                    isRevealed ? 'is-visible' : ''
                  }`}
                  style={{ transitionDelay: `${staggerMs}ms` }}
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </div>
                <div className="mt-3 flex items-baseline justify-between border-b border-[rgba(243,237,226,0.09)] pb-2">
                  <span className="text-[12px] font-medium tracking-[0.04em] text-[#f3ede2] transition-colors group-hover:text-[#d8c39a]">
                    {item.label}
                  </span>
                  <span className="text-[11px] tracking-[0.14em] text-[#a69e90] tabular-nums">
                    {String(item.id).padStart(2, '0')}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Accessible Full-Screen Image Lightbox */}
      {activeImage && lightboxIdx !== null && (
        <div
          className="fixed inset-0 z-[130] flex flex-col items-center justify-center bg-black/92 p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={activeImage.alt}
          onClick={(e) => {
            if (e.target === e.currentTarget) closeLightbox();
          }}
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null) return;
            const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
            const dx = endX - touchStartX.current;
            if (Math.abs(dx) > 40) stepLightbox(dx < 0 ? 1 : -1);
            touchStartX.current = null;
          }}
        >
          <div className="mb-4 flex w-full max-w-[1040px] items-center justify-between">
            <p className="m-0 text-[12px] uppercase tracking-[0.18em] text-[#d8c39a] tabular-nums">
              {String(lightboxIdx + 1).padStart(2, '0')} /{' '}
              {String(COLLECTION_IMAGES.length).padStart(2, '0')} · {activeImage.label}
            </p>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={closeLightbox}
              aria-label="Close image viewer"
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[rgba(243,237,226,0.28)] text-[#f3ede2] transition-colors hover:border-[#d8c39a] hover:text-[#d8c39a]"
            >
              <X size={18} strokeWidth={1.6} />
            </button>
          </div>

          <div className="relative flex w-full max-w-[1040px] flex-1 items-center justify-center gap-3 sm:gap-6">
            <button
              type="button"
              onClick={() => stepLightbox(-1)}
              aria-label="Previous image"
              className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[rgba(243,237,226,0.25)] bg-[#0f0f11] text-[#f3ede2] transition-colors hover:border-[#d8c39a] hover:text-[#d8c39a]"
            >
              <ChevronLeft size={20} strokeWidth={1.5} />
            </button>

            <div className="flex max-h-[76vh] flex-1 items-center justify-center overflow-hidden border border-[rgba(243,237,226,0.12)] bg-[#0f0f11]">
              <img
                src={activeImage.src}
                alt={activeImage.alt}
                referrerPolicy="no-referrer"
                className="max-h-[76vh] w-auto max-w-full object-contain"
              />
            </div>

            <button
              type="button"
              onClick={() => stepLightbox(1)}
              aria-label="Next image"
              className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[rgba(243,237,226,0.25)] bg-[#0f0f11] text-[#f3ede2] transition-colors hover:border-[#d8c39a] hover:text-[#d8c39a]"
            >
              <ChevronRight size={20} strokeWidth={1.5} />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
