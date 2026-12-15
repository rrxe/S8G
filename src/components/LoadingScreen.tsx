import { translate, type Lang } from '../lib/i18n';

const RING = (r: number, dash: string, color: string, o: number, w = 1) => (
  <circle r={r} stroke={color} strokeOpacity={o} strokeWidth={w} strokeDasharray={dash} strokeLinecap="round" />
);

export default function LoadingScreen({ leaving = false, lang = 'en' }: { leaving?: boolean; lang?: Lang }) {
  const t = (key: string) => translate(lang, key);
  return (
    <main className={`ld${leaving ? ' is-leaving' : ''}`} role="status" aria-label={t('loadingApp')} aria-live="polite" dir="ltr">
      <div className="ld-vig" />
      <section className="ld-main">
        <div className="ld-orb" aria-hidden="true">
          <span className="ld-halo" />
          <svg className="ld-ring ld-spin-r" viewBox="-100 -100 200 200" fill="none">{RING(96, '.5 9.4', '#d9a441', .6, 2.2)}</svg>
          <svg className="ld-ring ld-spin" viewBox="-100 -100 200 200" fill="none">{RING(76, '.1 5', '#f1e4cd', .5)}</svg>
          <svg className="ld-ring" viewBox="-100 -100 200 200" fill="none">{RING(86, '', '#f6dfb0', .22, .7)}</svg>
          <div className="ld-core"><img src="/s8g-coin.webp" alt="" width="120" height="120" decoding="async" /></div>
        </div>
        <h1 className="ld-name" aria-label="S8G">{['S', '8', 'G'].map((c, i) => <span key={i} style={{ ['--i' as any]: i }}>{c}</span>)}</h1>
        <div className="ld-sub"><i />{t('loadingBrand')}<i /></div>
        <div className="ld-bar"><span /></div>
        <div className="ld-meta"><span>{leaving ? t('loadingReady') : t('loadingSecure')}</span><b>TON</b></div>
      </section>
    </main>
  );
}
