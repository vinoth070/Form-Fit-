import { X } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { BRAND, type RunwayPiece } from '../data/brand';

interface PieceDetailModalProps {
  piece: RunwayPiece | null;
  onClose: () => void;
}

export function PieceDetailModal({ piece, onClose }: PieceDetailModalProps) {
  const closeRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!piece) return;
    closeRef.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [piece, onClose]);

  if (!piece) return null;

  return (
    <div
      className="fixed inset-0 z-[120] flex items-center justify-center bg-black/80 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="piece-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative grid w-full max-w-[680px] grid-cols-1 overflow-hidden border border-[rgba(216,195,154,0.28)] bg-[#101012] sm:grid-cols-[260px_1fr]">
        <div className="relative flex aspect-square items-center justify-center bg-[#18181b] p-6 sm:aspect-auto">
          <img
            src={piece.image}
            alt={piece.name}
            className="max-h-[260px] w-full object-contain"
            referrerPolicy="no-referrer"
          />
          <span className="absolute left-4 top-4 text-[11px] font-medium tracking-[0.18em] text-[#d8c39a] tabular-nums">
            0{piece.pinNumber}
          </span>
        </div>

        <div className="flex flex-col justify-between gap-6 p-7 sm:p-8">
          <div>
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="m-0 text-[11px] font-medium uppercase tracking-[0.18em] text-[#d8c39a]">
                  Look {piece.lookNumber} · {piece.lookName}
                </p>
                <h3
                  id="piece-modal-title"
                  className="mt-2 font-display text-[32px] font-normal leading-tight text-[#f3ede2]"
                >
                  {piece.name}
                </h3>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label="Close piece details"
                className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[rgba(243,237,226,0.22)] text-[#f3ede2] transition-colors hover:border-[#d8c39a] hover:text-[#d8c39a]"
              >
                <X size={16} strokeWidth={1.6} />
              </button>
            </div>

            <p className="mt-3 text-[12px] uppercase tracking-[0.16em] text-[#a69e90]">
              Category: {piece.category}
            </p>
            <p className="mt-5 text-[14px] leading-relaxed text-[rgba(243,237,226,0.82)]">
              {piece.description}
            </p>
          </div>

          <div className="border-t border-[rgba(243,237,226,0.12)] pt-5">
            <p className="m-0 text-[12px] leading-relaxed text-[#a69e90]">
              Styling reference only. Visit {BRAND.name} in Tiruppur to explore in-store
              garments and current seasonal pieces.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
