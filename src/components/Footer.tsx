import { BRAND } from '../data/brand';

export function Footer() {
  return (
    <footer className="border-t border-[rgba(243,237,226,0.12)] bg-[#080809] py-12">
      <div className="mx-auto flex max-w-[1380px] flex-col items-start justify-between gap-6 px-6 sm:px-10 md:flex-row md:items-center lg:px-14">
        <div className="flex items-center gap-3.5">
          <span className="h-9 w-9 overflow-hidden rounded-full border border-[rgba(216,195,154,0.28)] bg-black">
            <img
              src={BRAND.logoUrl}
              alt={`${BRAND.name} mark`}
              className="h-full w-full scale-[1.07] object-cover object-center"
              referrerPolicy="no-referrer"
            />
          </span>
          <div>
            <p className="m-0 font-display text-[18px] tracking-[0.12em] text-[#f3ede2]">
              {BRAND.name}
            </p>
            <p className="m-0 text-[10px] tracking-[0.2em] text-[#a69e90]">{BRAND.tagline}</p>
          </div>
        </div>

        <nav className="flex flex-wrap items-center gap-6 text-[12px] tracking-[0.06em] text-[#a69e90]">
          <a href="#runway" className="transition-colors hover:text-[#d8c39a]">
            Runway
          </a>
          <a href="#collections" className="transition-colors hover:text-[#d8c39a]">
            Collections
          </a>
          <a href="#accessories" className="transition-colors hover:text-[#d8c39a]">
            Accessories
          </a>
          <a href="#about" className="transition-colors hover:text-[#d8c39a]">
            About
          </a>
          <a href="#visit" className="transition-colors hover:text-[#d8c39a]">
            Visit Us
          </a>
        </nav>

        <p className="m-0 text-[12px] text-[#a69e90]">
          © {new Date().getFullYear()} {BRAND.name} {BRAND.descriptor}
        </p>
      </div>
    </footer>
  );
}
