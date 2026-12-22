import { useCallback, useEffect, useState } from 'react';
import { BRAND } from '../data/brand';

interface IntroOverlayProps {
  onComplete: () => void;
}

export function IntroOverlay({ onComplete }: IntroOverlayProps) {
  const [phase, setPhase] = useState<'idle' | 'entered' | 'seam' | 'split' | 'done'>('idle');
  const [leaving, setLeaving] = useState(false);

  const finish = useCallback(() => {
    setLeaving(true);
    setPhase('done');
    onComplete();
  }, [onComplete]);

  useEffect(() => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    if (reduced) {
      const t = window.setTimeout(finish, 180);
      return () => window.clearTimeout(t);
    }

    const t1 = window.setTimeout(() => setPhase('entered'), 60);
    const t2 = window.setTimeout(() => setPhase('seam'), 1150);
    const t3 = window.setTimeout(() => {
      setLeaving(true);
      setPhase('split');
    }, 1580);
    const t4 = window.setTimeout(() => finish(), 2680);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(t4);
    };
  }, [finish]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') finish();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [finish]);

  if (phase === 'done') return null;

  const renderLogoLockup = () => (
    <div className="ff-intro__lockup">
      <div className="ff-intro__disc">
        <img
          src={BRAND.logoUrl}
          alt={`${BRAND.name} logo`}
          draggable={false}
          referrerPolicy="no-referrer"
        />
      </div>
    </div>
  );

  const stateClass =
    phase === 'entered'
      ? 'is-entered'
      : phase === 'seam'
      ? 'is-seam'
      : phase === 'split'
      ? 'is-split'
      : '';

  return (
    <div
      className={`ff-intro ${stateClass} ${leaving ? 'is-leaving' : ''}`}
      role="presentation"
      aria-hidden={leaving}
    >
      <div className="ff-intro__half ff-intro__half--top">{renderLogoLockup()}</div>
      <div className="ff-intro__half ff-intro__half--bottom">{renderLogoLockup()}</div>
      <div className="ff-intro__seam" aria-hidden="true" />
      <button
        type="button"
        className="ff-intro__skip"
        onClick={finish}
        aria-label="Skip intro animation"
      >
        Skip intro
      </button>
    </div>
  );
}
