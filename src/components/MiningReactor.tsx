import { useId } from 'react';

export type ReactorState = 'idle' | 'mining' | 'ready';

const R = 150;
const C = 2 * Math.PI * R;

/**
 * S8G mining coin: the real S8G coin art floats over a soft shadow inside tilted rings.
 * The arc is the real 24h progress. Everything animates with transform/opacity only.
 */
export default function MiningReactor({ state, progress }: { state: ReactorState; progress: number }) {
  const id = useId().replace(/:/g, '');
  const p = state === 'ready' ? 100 : Math.max(0, Math.min(100, progress));
  return (
    <div className={`orbit gyro is-${state}`} aria-hidden="true">
      <div className="ob-glow" />
      <div className="ob-plane"><i className="ob-ring r1" /><i className="ob-ring r2" /></div>
      <svg viewBox="0 0 340 340" className="ob-gauge" fill="none">
        <defs><linearGradient id={`g${id}`} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#1a4f9e" /><stop offset=".6" stopColor="#5ec0ff" /><stop offset="1" stopColor="#f6d98f" /></linearGradient></defs>
        <circle className="ob-track" cx="170" cy="170" r={R} />
        <circle className="ob-arc" cx="170" cy="170" r={R} stroke={`url(#g${id})`} strokeDasharray={C} strokeDashoffset={C * (1 - p / 100)} style={{ transformOrigin: '170px 170px' }} />
      </svg>
      <div className="ob-shadow" />
      <div className="ob-coin"><img src="/s8g-coin.webp" alt="" width="240" height="240" decoding="async" draggable={false} /></div>
    </div>
  );
}
