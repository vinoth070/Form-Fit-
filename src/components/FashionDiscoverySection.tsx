import { Expand } from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  COLLECTION_IMAGES,
  DISCOVERY_CATEGORIES,
  type DiscoveryCategory,
} from '../data/brand';
import { ImageLightbox, type LightboxItem } from './ImageLightbox';
import { ProgressiveImage } from './ProgressiveImage';

interface FashionDiscoverySectionProps {
  activeCategory: DiscoveryCategory;
  onCategoryChange: (cat: DiscoveryCategory) => void;
}

const TRENDING_IDS = [13, 11, 15, 10];

export function FashionDiscoverySection({
  activeCategory,
  onCategoryChange,
}: FashionDiscoverySectionProps) {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [trendingLightboxIdx, setTrendingLightboxIdx] = useState<number | null>(null);

  const filtered = useMemo(() => {
    if (activeCategory === 'All') return COLLECTION_IMAGES;
    return COLLECTION_IMAGES.filter((item) =>
      item.categories.includes(activeCategory as Exclude<DiscoveryCategory, 'All'>)
    );
  }, [activeCategory]);

  const trendingItems = useMemo(
    () =>
      TRENDING_IDS.map((id) => COLLECTION_IMAGES.find((item) => item.id === id)).filter(
        (x): x is (typeof COLLECTION_IMAGES)[number] => Boolean(x)
      ),
    []
  );

  const discoveryLightboxItems: LightboxItem[] = useMemo(
    () =>
      filtered.map((item) => ({
        id: item.id,
        src: item.src,
        alt: item.alt,
        label: item.label,
        note: item.fabricNote,
      })),
    [filtered]
  );

  const trendingLightboxItems: LightboxItem[] = useMemo(
    () =>
      trendingItems.map((item) => ({
        id: item.id,
        src: item.src,
        alt: item.alt,
        label: item.label,
        note: item.fabricNote,
      })),
    [trendingItems]
  );

  return (
    <section
      id="discover"
      className="border-t border-[rgba(243,237,226,0.1)] bg-[#09090b] py-24 sm:py-32"
      aria-labelledby="discover-heading"
    >
      <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14">
        {/* Trending Styles Spotlight */}
        <div className="mb-20">
          <div className="flex flex-col justify-between gap-4 border-b border-[rgba(243,237,226,0.12)] pb-8 md:flex-row md:items-end">
            <div>
              <p className="m-0 text-[11px] font-medium uppercase tracking-[0.22em] text-[#d8c39a]">
                In Focus
              </p>
              <h2 className="mt-3 font-display text-[clamp(2.2rem,4vw,3.4rem)] font-normal leading-[1.04] tracking-[-0.015em] text-[#f3ede2]">
                Trending Styles
              </h2>
            </div>
            <p className="m-0 max-w-md text-[14px] leading-relaxed text-[#a69e90]">
              Highlighted silhouettes from our uploaded Tiruppur photography. Showcase only — ask
              in store for current availability.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {trendingItems.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setTrendingLightboxIdx(idx)}
                className="group flex cursor-pointer flex-col border-0 bg-transparent p-0 text-left"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden border border-[rgba(216,195,154,0.2)] bg-[#141417]">
                  <ProgressiveImage
                    src={item.src}
                    alt={item.alt}
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border border-[rgba(243,237,226,0.28)] bg-black/65 text-[#f3ede2] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  >
                    <Expand size={14} strokeWidth={1.6} />
                  </span>
                </div>
                <div className="mt-3 flex items-baseline justify-between gap-2 border-b border-[rgba(243,237,226,0.1)] pb-2.5">
                  <span className="text-[13px] font-medium text-[#f3ede2] transition-colors group-hover:text-[#d8c39a]">
                    {item.label}
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.16em] text-[#d8c39a] tabular-nums">
                    0{idx + 1}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Interactive Fashion Discovery Hub */}
        <div className="border-t border-[rgba(243,237,226,0.12)] pt-16">
          <div className="flex flex-col justify-between gap-6 pb-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="m-0 text-[11px] font-medium uppercase tracking-[0.22em] text-[#d8c39a]">
                Fashion Discovery
              </p>
              <h2
                id="discover-heading"
                className="mt-3 font-display text-[clamp(2.2rem,4vw,3.4rem)] font-normal leading-[1.04] tracking-[-0.015em] text-[#f3ede2]"
              >
                Explore by Style
              </h2>
              <p className="mt-3 text-[14px] leading-relaxed text-[#a69e90]">
                Switch categories to browse our verified store photographs. Select any look to
                open the zoomable full-screen viewer.
              </p>
            </div>

            <p className="m-0 text-[12px] tracking-[0.14em] text-[#a69e90] tabular-nums">
              Showing {String(filtered.length).padStart(2, '0')} looks
            </p>
          </div>

          {/* Category Navigation Tabs */}
          <div
            role="tablist"
            aria-label="Filter clothing gallery by category"
            className="flex flex-wrap gap-2 border-b border-[rgba(243,237,226,0.12)] pb-6"
          >
            {DISCOVERY_CATEGORIES.map((category) => {
              const active = category === activeCategory;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    onCategoryChange(category);
                    setLightboxIdx(null);
                  }}
                  className={`cursor-pointer border px-4 py-2.5 text-[12px] font-medium tracking-[0.06em] transition-all duration-300 ${
                    active
                      ? 'border-[#d8c39a] bg-[#d8c39a] text-[#0b0b0c]'
                      : 'border-[rgba(243,237,226,0.18)] bg-transparent text-[#d4cec3] hover:border-[#d8c39a] hover:text-[#d8c39a]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Animated Filtered Grid */}
          <div
            key={activeCategory}
            className="ff-category-panel mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {filtered.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIdx(idx)}
                className="group flex cursor-pointer flex-col border-0 bg-transparent p-0 text-left"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden border border-[rgba(243,237,226,0.1)] bg-[#141417]">
                  <ProgressiveImage
                    src={item.src}
                    alt={item.alt}
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(216,195,154,0.45)] bg-black/70 text-[#d8c39a] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  >
                    <Expand size={15} strokeWidth={1.6} />
                  </span>
                </div>
                <div className="mt-3.5 border-b border-[rgba(243,237,226,0.09)] pb-3">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="m-0 font-display text-[22px] font-normal text-[#f3ede2] transition-colors group-hover:text-[#d8c39a]">
                      {item.label}
                    </h3>
                    <span className="text-[11px] tracking-[0.14em] text-[#a69e90] tabular-nums">
                      {String(item.id).padStart(2, '0')}
                    </span>
                  </div>
                  <p className="mt-1.5 text-[12px] leading-relaxed text-[#a69e90]">
                    {item.fabricNote}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      <ImageLightbox
        items={discoveryLightboxItems}
        index={lightboxIdx}
        onChangeIndex={setLightboxIdx}
        onClose={() => setLightboxIdx(null)}
        kickerPrefix={activeCategory}
      />

      <ImageLightbox
        items={trendingLightboxItems}
        index={trendingLightboxIdx}
        onChangeIndex={setTrendingLightboxIdx}
        onClose={() => setTrendingLightboxIdx(null)}
        kickerPrefix="Trending Styles"
      />
    </section>
  );
}
