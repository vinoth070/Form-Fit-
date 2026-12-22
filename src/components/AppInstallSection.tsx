import { Check, Download, PlusSquare, Share, Smartphone, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { BRAND } from '../data/brand';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { MagneticButton } from './MagneticLink';

export function AppInstallSection() {
  const { isInstallable, isInstalled, isIOS, outcome, install } = usePWAInstall();
  const sectionRef = useRef<HTMLElement | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);

  const [visible, setVisible] = useState(false);
  const [showIOSGuide, setShowIOSGuide] = useState(false);
  const [showBrowserHint, setShowBrowserHint] = useState(false);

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
      { threshold: 0.2 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!showIOSGuide) return;
    closeRef.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowIOSGuide(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [showIOSGuide]);

  const handleInstallClick = async () => {
    setShowBrowserHint(false);
    if (isInstalled) return;

    if (isInstallable) {
      await install();
      return;
    }

    if (isIOS) {
      setShowIOSGuide(true);
      return;
    }

    setShowBrowserHint(true);
  };

  return (
    <section
      id="install-app"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-[rgba(216,195,154,0.22)] bg-[#050506] py-24 sm:py-32"
      aria-labelledby="install-heading"
    >
      {/* Subtle animated champagne light */}
      <div
        aria-hidden="true"
        className="ff-ambient-glow pointer-events-none absolute left-1/2 top-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full"
      />

      <div className="relative mx-auto max-w-[1040px] px-6 sm:px-10">
        <div className="relative border border-[rgba(216,195,154,0.28)] bg-[#09090b]/92 px-7 py-14 text-center sm:px-14 sm:py-20">
          {/* Corner editorial hairline accents */}
          <span
            aria-hidden="true"
            className="absolute left-0 top-0 h-5 w-5 border-l-2 border-t-2 border-[#d8c39a]"
          />
          <span
            aria-hidden="true"
            className="absolute right-0 top-0 h-5 w-5 border-r-2 border-t-2 border-[#d8c39a]"
          />
          <span
            aria-hidden="true"
            className="absolute bottom-0 left-0 h-5 w-5 border-b-2 border-l-2 border-[#d8c39a]"
          />
          <span
            aria-hidden="true"
            className="absolute bottom-0 right-0 h-5 w-5 border-b-2 border-r-2 border-[#d8c39a]"
          />

          {/* Cinematic logo reveal with gold sheen */}
          <div
            className={`mx-auto mb-8 w-[124px] transition-all duration-1000 sm:w-[144px] ${
              visible ? 'scale-100 opacity-100' : 'scale-90 opacity-0'
            }`}
          >
            <div
              className={`ff-app-disc aspect-square w-full border border-[rgba(216,195,154,0.38)] bg-black shadow-[0_24px_60px_rgba(0,0,0,0.8)] ${
                visible ? 'is-visible' : ''
              }`}
            >
              <img
                src={BRAND.logoUrl}
                alt={`${BRAND.name} app icon`}
                className="h-full w-full scale-[1.07] object-cover object-center"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          <p className="m-0 inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.24em] text-[#d8c39a]">
            <Smartphone size={13} strokeWidth={1.7} aria-hidden="true" />
            <span>{BRAND.name} Web App</span>
          </p>

          <h2
            id="install-heading"
            className="mt-4 font-display text-[clamp(2.2rem,4.6vw,3.8rem)] font-normal leading-[1.04] tracking-[0.02em] text-[#f3ede2]"
          >
            TAKE FORM &amp; FIT WITH YOU
          </h2>

          <p className="mx-auto mt-5 max-w-[52ch] text-[15px] leading-relaxed text-[#a69e90]">
            Discover our latest styles and access FORM &amp; FIT directly from your home screen.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4">
            {isInstalled ? (
              <div
                role="status"
                className="inline-flex min-h-[52px] items-center gap-2.5 border border-[rgba(216,195,154,0.5)] bg-[rgba(216,195,154,0.1)] px-8 text-[12px] font-semibold uppercase tracking-[0.16em] text-[#d8c39a]"
              >
                <Check size={16} strokeWidth={2} aria-hidden="true" />
                <span>App Installed on This Device</span>
              </div>
            ) : (
              <MagneticButton
                onClick={handleInstallClick}
                className="btn-champagne inline-flex min-h-[54px] cursor-pointer items-center justify-center gap-3 px-9 text-[12px] font-semibold uppercase tracking-[0.18em]"
                ariaLabel="Install FORM & FIT web application"
              >
                <Download size={16} strokeWidth={2} aria-hidden="true" />
                <span>INSTALL APP</span>
              </MagneticButton>
            )}

            {/* Honest prompt outcome feedback — never fake installation success */}
            {!isInstalled && outcome === 'dismissed' && (
              <p role="status" className="m-0 text-[12px] text-[#a69e90]">
                Installation dismissed. You can install anytime from your browser menu.
              </p>
            )}

            {!isInstalled && outcome === 'accepted' && (
              <p role="status" className="m-0 text-[12px] text-[#d8c39a]">
                Install request accepted — confirm completion from your device home screen.
              </p>
            )}

            {!isInstalled && showBrowserHint && (
              <div
                role="status"
                className="mt-2 max-w-[48ch] border border-[rgba(243,237,226,0.14)] bg-[#121215] px-5 py-3.5 text-[12.5px] leading-relaxed text-[#a69e90]"
              >
                Your browser has not offered an automatic install prompt right now. To add{' '}
                <strong className="font-medium text-[#f3ede2]">FORM &amp; FIT</strong>, open your
                browser menu and select <strong className="font-medium text-[#f3ede2]">Install app</strong>{' '}
                or <strong className="font-medium text-[#f3ede2]">Add to Home Screen</strong>.
              </div>
            )}

            {!isInstalled && !isInstallable && isIOS && !showIOSGuide && (
              <p className="m-0 text-[12px] text-[#a69e90]">
                On iPhone or iPad, tap above for Safari Home Screen instructions.
              </p>
            )}
          </div>
        </div>
      </div>

      {/* iOS Safari Add to Home Screen Instructional Modal */}
      {showIOSGuide && (
        <div
          className="fixed inset-0 z-[150] flex items-center justify-center bg-black/88 p-5"
          role="dialog"
          aria-modal="true"
          aria-labelledby="ios-install-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowIOSGuide(false);
          }}
        >
          <div className="relative w-full max-w-md border border-[rgba(216,195,154,0.34)] bg-[#0f0f11] p-7 text-left sm:p-8">
            <button
              ref={closeRef}
              type="button"
              onClick={() => setShowIOSGuide(false)}
              aria-label="Close installation instructions"
              className="absolute right-4 top-4 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[rgba(243,237,226,0.22)] text-[#f3ede2] hover:border-[#d8c39a] hover:text-[#d8c39a]"
            >
              <X size={16} strokeWidth={1.6} />
            </button>

            <div className="flex items-center gap-3.5">
              <img
                src="/apple-touch-icon.png"
                alt="FORM & FIT app icon"
                className="h-12 w-12 rounded-xl border border-[rgba(216,195,154,0.3)]"
              />
              <div>
                <p className="m-0 text-[10px] font-medium uppercase tracking-[0.2em] text-[#d8c39a]">
                  iPhone &amp; iPad
                </p>
                <h3
                  id="ios-install-title"
                  className="mt-0.5 font-display text-[24px] font-normal text-[#f3ede2]"
                >
                  Add to Home Screen
                </h3>
              </div>
            </div>

            <p className="mt-5 text-[13.5px] leading-relaxed text-[#a69e90]">
              Safari does not support automatic install prompts. Follow these steps to add{' '}
              <strong className="font-medium text-[#f3ede2]">FORM &amp; FIT</strong> manually:
            </p>

            <ol className="mt-5 space-y-4 border-t border-[rgba(243,237,226,0.12)] pt-5 text-[13.5px] text-[#f3ede2]">
              <li className="flex items-start gap-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[rgba(216,195,154,0.4)] text-[#d8c39a]">
                  <Share size={14} strokeWidth={1.7} aria-hidden="true" />
                </span>
                <span>
                  Tap the <strong className="font-medium">Share</strong> icon in the Safari toolbar.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[rgba(216,195,154,0.4)] text-[#d8c39a]">
                  <PlusSquare size={14} strokeWidth={1.7} aria-hidden="true" />
                </span>
                <span>
                  Scroll down and select <strong className="font-medium">Add to Home Screen</strong>.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[rgba(216,195,154,0.4)] text-[12px] font-semibold text-[#d8c39a]">
                  3
                </span>
                <span>
                  Confirm by tapping <strong className="font-medium">Add</strong> in the top-right
                  corner.
                </span>
              </li>
            </ol>

            <button
              type="button"
              onClick={() => setShowIOSGuide(false)}
              className="btn-champagne mt-7 flex h-11 w-full cursor-pointer items-center justify-center text-[12px] font-semibold uppercase tracking-[0.14em]"
            >
              Got It
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
