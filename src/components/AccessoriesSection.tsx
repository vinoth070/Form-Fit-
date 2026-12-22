import { useEffect, useRef, useState } from 'react';
import { ACCESSORIES_INSPIRATION } from '../data/brand';

export function AccessoriesSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    if (reduced) {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section
      id="accessories"
      ref={sectionRef}
      className="border-t border-[rgba(243,237,226,0.1)] bg-[#0d0d10] py-24 sm:py-32"
      aria-labelledby="accessories-heading"
    >
      <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14">
        <div className="flex flex-col justify-between gap-6 border-b border-[rgba(243,237,226,0.12)] pb-10 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="m-0 text-[11px] font-medium uppercase tracking-[0.22em] text-[#d8c39a]">
              Style Details
            </p>
            <h2
              id="accessories-heading"
              className="mt-3 font-display text-[clamp(2.2rem,4vw,3.4rem)] font-normal leading-[1.05] tracking-[-0.015em] text-[#f3ede2]"
            >
              Accessories inspiration
            </h2>
            <p className="mt-4 text-[14px] leading-relaxed text-[#a69e90]">
              Illustrative styling examples; availability may vary in store.
            </p>
          </div>
          <p className="m-0 text-[12px] tracking-[0.12em] text-[#a69e90]">
            Belts · Wallets · Caps · Sunglasses · Perfumes
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {ACCESSORIES_INSPIRATION.map((item, idx) => (
            <article
              key={item.id}
              className={`reveal-fade flex flex-col ${visible ? 'is-visible' : ''} ${
                idx === 4 ? 'sm:col-span-2 lg:col-span-1' : ''
              }`}
              style={{ transitionDelay: `${idx * 80}ms` }}
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden border border-[rgba(243,237,226,0.1)] bg-[#141417]">
                <img
                  src={item.image}
                  alt={`Illustrative menswear ${item.title.toLowerCase()} styling example`}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.04]"
                />
              </div>
              <div className="mt-4 border-b border-[rgba(243,237,226,0.1)] pb-4">
                <p className="m-0 text-[10px] font-medium uppercase tracking-[0.18em] text-[#d8c39a]">
                  {item.category}
                </p>
                <h3 className="mt-1.5 font-display text-[26px] font-normal leading-tight text-[#f3ede2]">
                  {item.title}
                </h3>
                <p className="mt-2 text-[13px] leading-relaxed text-[#a69e90]">{item.note}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
