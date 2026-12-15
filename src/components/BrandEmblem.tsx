import { useId } from 'react';

/** S8G mark: isometric blue cube with a gold edge. */
export default function BrandEmblem() {
  const id = useId().replace(/:/g, '');
  const u = (n: string) => `${n}${id}`;
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={u('t')} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#bfe4ff" /><stop offset="1" stopColor="#4aa3ff" /></linearGradient>
        <linearGradient id={u('l')} x1="0" y1="0" x2="0" y2="1"><stop stopColor="#2f8cff" /><stop offset="1" stopColor="#123d82" /></linearGradient>
        <linearGradient id={u('r')} x1="0" y1="0" x2="0" y2="1"><stop stopColor="#1c5fc4" /><stop offset="1" stopColor="#0a2150" /></linearGradient>
        <linearGradient id={u('g')} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#f6d98f" /><stop offset="1" stopColor="#b98a2d" /></linearGradient>
      </defs>
      <path d="M32 4 L56 18 L32 32 L8 18 Z" fill={`url(#${u('t')})`} />
      <path d="M8 18 L32 32 L32 60 L8 46 Z" fill={`url(#${u('l')})`} />
      <path d="M56 18 L32 32 L32 60 L56 46 Z" fill={`url(#${u('r')})`} />
      <path d="M8 18 L32 4 L56 18 M32 32 V60" stroke={`url(#${u('g')})`} strokeWidth="2" strokeLinejoin="round" />
      <path d="M8 18 L32 32 L56 18" stroke={`url(#${u('g')})`} strokeWidth="1.4" strokeLinejoin="round" />
      <circle cx="20" cy="38" r="3.4" stroke="#fff" strokeOpacity=".85" strokeWidth="1.8" /><circle cx="20" cy="47" r="4.2" stroke="#fff" strokeOpacity=".85" strokeWidth="1.8" transform="translate(0 -3)" />
    </svg>
  );
}
