import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { BRAND } from '../data/brand';

const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'Runway', href: '#runway' },
  { label: 'Collections', href: '#collections' },
  { label: 'Accessories', href: '#accessories' },
  { label: 'About', href: '#about' },
  { label: 'Visit Us', href: '#visit' },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className="site-header shopify-section-group-header-group">
        <a
          href="#home"
          className="brand"
          aria-label={`${BRAND.name} ${BRAND.descriptor} home`}
        >
          <span className="brand-logo-wrap">
            <img
              src={BRAND.logoUrl}
              alt={`${BRAND.name} circular mark`}
              width={50}
              height={50}
              referrerPolicy="no-referrer"
            />
          </span>
          <span className="brand-text">
            <span className="brand-wordmark">{BRAND.name}</span>
            <span className="brand-descriptor">{BRAND.descriptor}</span>
          </span>
        </a>

        <nav aria-label="Main navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              aria-current={item.href === '#runway' ? 'page' : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className="mobile-menu-btn"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
        </button>
      </header>

      {menuOpen && (
        <div
          className="fixed inset-x-0 top-[68px] z-[60] border-b border-[rgba(243,237,226,0.14)] bg-[#0b0b0c] px-5 py-6 md:hidden"
          role="dialog"
          aria-label="Mobile navigation"
        >
          <nav className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[44px] items-center justify-between border-b border-[rgba(243,237,226,0.08)] text-[14px] font-medium tracking-[0.06em] text-[#f3ede2] last:border-b-0 hover:text-[#d8c39a]"
              >
                <span>{item.label}</span>
              </a>
            ))}
          </nav>
        </div>
      )}
    </>
  );
}
