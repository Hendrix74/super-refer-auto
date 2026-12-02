import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Logo, OR} from '../lib';
// Réel 56 — « Pub, réseaux sociaux, Google : où mettre votre budget marketing ? » (02/12/2026)
// Mécanique reprise du réel @neilpatel du 01/12 (23,5 k vues ≈ 4× sa moyenne) : ne pas choisir un canal d'abord,
// partir du problème → à chaque problème son canal (pub = vite mais s'arrête, référencement = être trouvé, preuves = faire signer, e-mail = faire revenir).
// Format : diagnostic « symptôme → remède », 4 fiches qui se succèdent, puis un exemple qui rejoue la 1re image.
// Temps = temps réel de audio/r56.wav (voix déjà ×1,05). Plus court que R50-R55 (44 s) : les shorts de 50 s ne sont plus distribués.
export const dur = 44.4;
const INK = '#16202E', BG = '#EFF3F1', LINE = '#D5DDD8', MID = '#77818C', GR = '#14995A', RED = '#E0362C', BLUE = '#2F6FEB', PET = '#0D3A42', YEL = '#FFE873', STAR = '#F2B01E', VIO = '#6D4AE0';
const cl = (x: number) => Math.max(0, Math.min(1, x));
const P = (t: number, a: number, b: number) => cl((t - a) / (b - a));
const oc = (x: number) => 1 - Math.pow(1 - x, 3);
const io = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const ob = (x: number) => { const c = 1.9; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
const L = (a: number, b: number, x: number) => a + (b - a) * x;
const win = (t: number, a: number, b: number, f = 0.3) => P(t, a, a + f) * (1 - P(t, b - f, b));
const typed = (s: string, t: number, a: number, b: number) => s.slice(0, Math.round(s.length * P(t, a, b)));

// ---------- sous-titres ----------
const CAP: [number, number, string, string?][] = [
  [4.45, 5.95, 'Ne choisissez pas un canal.', 'pas un canal'],
  [5.95, 7.5, 'Partez de votre problème.', 'votre problème'],
  [7.5, 9.05, 'Besoin de clients cette semaine ?', 'cette semaine'],
  [9.05, 10.15, 'La pub. Rapide…', 'La pub'],
  [10.15, 12.6, '… mais elle s’arrête quand vous arrêtez de payer.', 'arrêtez de payer'],
  [12.6, 14.65, 'On ne vous trouve pas quand on vous cherche ?', 'On ne vous trouve pas'],
  [14.65, 18.05, 'Le référencement : Google, et les réponses des IA.', 'Le référencement'],
  [18.05, 20.4, 'Vos prospects hésitent et ne signent pas ?', 'ne signent pas'],
  [20.4, 25.2, 'Des preuves : réalisations, avis, réponses aux objections.', 'Des preuves'],
  [25.2, 26.45, 'Vos clients ne reviennent pas ?', 'ne reviennent pas'],
  [26.45, 28.0, 'Un e-mail régulier.', 'e-mail régulier'],
  [28.0, 31.4, 'Exemple : une entreprise de location de matériel coupe sa pub…', 'coupe sa pub'],
  [31.4, 33.8, '… et les demandes s’arrêtent net.', 's’arrêtent net'],
  [33.8, 35.85, 'Son vrai problème : sans pub, personne ne la trouvait.', 'personne ne la trouvait'],
];
const Cap: React.FC<{t: number}> = ({t}) => { const c = CAP.find((x) => t >= x[0] && t < x[1]); if (!c) return null;
  const [a, , txt, hi] = c; const p = oc(P(t, a, a + 0.22)); const i = hi ? txt.indexOf(hi) : -1;
  return <div style={{position: 'absolute', left: 70, width: 940, top: 1580, textAlign: 'center', fontSize: 50, fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.13, color: INK, opacity: p, transform: `translateY(${(1 - p) * 18}px)`}}>
    {i < 0 ? txt : <>{txt.slice(0, i)}<span style={{color: OR}}>{hi}</span>{txt.slice(i + hi!.length)}</>}</div>; };

const Pill: React.FC<{c: string; bg: string; a?: number; fs?: number; children: React.ReactNode}> = ({c, bg, a = 1, fs = 30, children}) => (
  <div style={{fontSize: fs, fontWeight: 800, color: c, background: bg, borderRadius: 14, padding: '9px 18px', opacity: a, whiteSpace: 'nowrap', transform: `scale(${0.7 + 0.3 * ob(cl(a))})`, display: 'inline-block'}}>{children}</div>);

const Ico: React.FC<{k: string; c?: string; s?: number; w?: number}> = ({k, c = INK, s = 64, w = 2}) => {
  const st = {fill: 'none', stroke: c, strokeWidth: w, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};
  return <svg width={s} height={s} viewBox="0 0 24 24">
    {k === 'mega' && <><path d="M4 10v4h3l7 4V6L7 10z" {...st}/><path d="M17.5 9.5a3.5 3.5 0 010 5" {...st}/></>}
    {k === 'heart' && <path d="M12 20s-7-4.4-7-9.6A3.9 3.9 0 0112 8a3.9 3.9 0 017 2.4C19 15.6 12 20 12 20z" {...st}/>}
    {k === 'search' && <><circle cx="10.5" cy="10.5" r="6" {...st}/><path d="M15 15l5.5 5.5" {...st}/></>}
    {k === 'mail' && <><rect x="3.5" y="6" width="17" height="12" rx="2" {...st}/><path d="M4 7l8 6 8-6" {...st}/></>}
    {k === 'user' && <><circle cx="12" cy="8" r="3.6" {...st}/><path d="M4.5 20c.8-4 3.8-6 7.5-6s6.7 2 7.5 6" {...st}/></>}
    {k === 'spark' && <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z" {...st}/>}
    {k === 'photo' && <><rect x="3.5" y="5" width="17" height="14" rx="2" {...st}/><circle cx="9" cy="10" r="1.8" {...st}/><path d="M4 17l5-4.5 3.5 3 3-2.5 4.5 4" {...st}/></>}
    {k === 'chat' && <><path d="M4 5h16v11H9l-5 4z" {...st}/><path d="M8.5 9.5h7M8.5 12.5h4.5" {...st}/></>}
    {k === 'truck' && <><path d="M3 7h11v9H3zM14 10h4l3 3v3h-7" {...st}/><circle cx="7" cy="17.5" r="1.8" {...st}/><circle cx="17" cy="17.5" r="1.8" {...st}/></>}
  </svg>; };

const Check: React.FC<{a: number; s?: number}> = ({a, s = 50}) => (
  <div style={{width: s, height: s, borderRadius: s / 2, background: GR, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${oc(cl(a)) * (1 + 0.3 * Math.sin(Math.PI * cl(a)))})`, flexShrink: 0}}>
    <svg width={s * 0.6} height={s * 0.6} viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#FFF" strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="24" strokeDashoffset={24 * (1 - oc(a))}/></svg></div>);

const Stars: React.FC<{n: number; s?: number}> = ({n, s = 26}) => <div style={{display: 'flex', gap: 2}}>{[0, 1, 2, 3, 4].map((k) => <svg key={k} width={s} height={s} viewBox="0 0 24 24"><path d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.1l-5.7 3.2 1.2-6.4-4.7-4.4 6.4-.8z" fill={k < n ? STAR : '#E4DED3'}/></svg>)}</div>;

// ---------- interrupteur ----------
const Toggle: React.FC<{on: number; s?: number}> = ({on, s = 1}) => (
  <div style={{width: 128 * s, height: 68 * s, borderRadius: 34 * s, background: on > 0.5 ? GR : RED, position: 'relative', transition: 'none'}}>
    <div style={{position: 'absolute', top: 7 * s, left: L(7, 67, on) * s, width: 54 * s, height: 54 * s, borderRadius: 27 * s, background: '#FFF', boxShadow: '0 3px 8px #0003'}}/>
    <div style={{position: 'absolute', top: 0, height: 68 * s, left: on > 0.5 ? 16 * s : 66 * s, display: 'flex', alignItems: 'center', fontSize: 24 * s, fontWeight: 800, color: '#FFF'}}>{on > 0.5 ? 'ON' : 'OFF'}</div></div>);

// ---------- tableau de bord « Demandes reçues » : la courbe plonge quand la pub s'arrête ----------
// cut = abscisse (0-1) de l'arrêt de la pub ; drop = avancement de la chute (0-1) ; on = état de l'interrupteur
const Dash: React.FC<{x: number; y: number; on: number; drop: number; cut?: number; title?: string; pulse?: number}> = ({x, y, on, drop, cut = 0.6, title = 'Demandes reçues', pulse = 0}) => {
  const W = 820, H = 380; const pts: [number, number][] = [];
  for (let i = 0; i <= 40; i++) { const u = i / 40; const base = 0.55 + 0.12 * Math.sin(u * 13) + 0.06 * Math.sin(u * 31);
    const v = u < cut ? base : L(base, 0.04, cl((u - cut) / 0.12) * drop); if (u > cut + 0.12 * drop + 0.001 && drop < 1) break; pts.push([u * W, H - v * H]); }
  const d = pts.map((p, i) => `${i ? 'L' : 'M'} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' '); const last = pts[pts.length - 1];
  return <div style={{position: 'absolute', left: x, top: y, width: 940, borderRadius: 34, background: '#FFF', border: `3px solid ${LINE}`, boxShadow: '0 24px 60px #16202E1C', padding: '30px 60px 40px', boxSizing: 'border-box'}}>
    <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
      <div style={{fontSize: 38, fontWeight: 800, color: INK}}>{title}</div>
      <div style={{display: 'flex', alignItems: 'center', gap: 16}}><Ico k="mega" s={46} c={on > 0.5 ? GR : RED} w={2.3}/><div style={{fontSize: 32, fontWeight: 800, color: INK}}>Pub</div><Toggle on={on} s={0.9}/></div></div>
    <svg width={W} height={H + 20} style={{marginTop: 26, overflow: 'visible'}}>
      {[0.25, 0.5, 0.75].map((g) => <line key={g} x1={0} x2={W} y1={H * g} y2={H * g} stroke="#EDF0EE" strokeWidth={3}/>)}
      <line x1={cut * W} x2={cut * W} y1={0} y2={H} stroke={on > 0.5 ? '#0000' : RED} strokeWidth={4} strokeDasharray="10 10"/>
      <path d={d + ` L ${last[0]} ${H} L 0 ${H} Z`} fill={drop > 0.5 ? '#E0362C14' : '#2F6FEB14'}/>
      <path d={d} fill="none" stroke={drop > 0.5 ? RED : BLUE} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round"/>
      <circle cx={last[0]} cy={last[1]} r={12 + 6 * Math.sin(pulse * Math.PI * 2) ** 2} fill={drop > 0.5 ? RED : BLUE}/>
    </svg></div>; };

// ---------- bulle « symptôme » du dirigeant ----------
const Symptom: React.FC<{t: number; a: number; n: number; txt: string}> = ({t, a, n, txt}) => { const p = oc(P(t, a, a + 0.35));
  return <div style={{position: 'absolute', left: 70, top: 360, width: 940, display: 'flex', alignItems: 'center', gap: 22, opacity: p, transform: `translateY(${(1 - p) * -30}px)`}}>
    <div style={{width: 96, height: 96, borderRadius: 48, background: INK, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}><Ico k="user" s={58} c="#FFF" w={2.2}/></div>
    <div style={{position: 'relative', flex: 1, background: '#FFF', border: `3px solid ${INK}`, borderRadius: 26, padding: '20px 28px', fontSize: 40, fontWeight: 800, color: INK, letterSpacing: '-0.02em', lineHeight: 1.12}}>{txt}
      <div style={{position: 'absolute', right: 18, top: -22, fontSize: 24, fontWeight: 800, color: '#FFF', background: OR, borderRadius: 10, padding: '4px 12px'}}>problème {n}/4</div></div></div>; };
// ---------- étiquette « remède » ----------
const Cure: React.FC<{t: number; a: number; ico: string; txt: string; c: string}> = ({t, a, ico, txt, c}) => { const p = P(t, a, a + 0.4);
  return p > 0 ? <div style={{position: 'absolute', left: 0, width: 1080, top: 1395, display: 'flex', justifyContent: 'center', opacity: oc(p), transform: `scale(${0.6 + 0.4 * ob(p)})`}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 16, background: c, borderRadius: 24, padding: '16px 34px', boxShadow: `0 16px 36px ${c}55`}}>
      <Ico k={ico} s={56} c="#FFF" w={2.3}/><div style={{fontSize: 52, fontWeight: 800, color: '#FFF', letterSpacing: '-0.02em'}}>{txt}</div></div></div> : null; };

export const R56: React.FC = () => { const t = useCurrentFrame() / 30;
  // ---------- fin : marque puis appel à l'action ----------
  if (t >= 35.85) { const p = oc(P(t, 35.9, 36.3)); const cta = P(t, 40.65, 41.0);
    return <AbsoluteFill style={{fontFamily: 'ID, sans-serif', background: PET}}>
      <AbsoluteFill style={{background: `radial-gradient(90% 50% at 50% 0%, #17606C 0%, ${PET} 62%)`}}/>
      <div style={{position: 'absolute', left: 0, width: 1080, top: 430, display: 'flex', justifyContent: 'center', opacity: p, transform: `translateY(${(1 - p) * -20}px)`}}><div style={{background: BG, borderRadius: 36, padding: '26px 44px'}}><Logo s={66}/></div></div>
      <div style={{position: 'absolute', left: 80, width: 920, top: 650, textAlign: 'center', fontSize: 58, fontWeight: 700, color: BG, lineHeight: 1.2, letterSpacing: '-0.025em', opacity: oc(P(t, 36.6, 37.0))}}>On construit votre site<br/><span style={{opacity: oc(P(t, 38.55, 38.9))}}>et on pilote<br/><span style={{color: OR}}>votre référencement.</span></span></div>
      <div style={{position: 'absolute', left: 60, width: 960, top: 1130, textAlign: 'center', opacity: oc(cta), transform: `translateY(${(1 - oc(cta)) * 30}px)`}}>
        <div style={{fontSize: 104, fontWeight: 800, color: BG, letterSpacing: '-0.04em', lineHeight: 1}}>Commentez <span style={{color: OR}}>« SEO »</span></div>
        <div style={{fontSize: 54, fontWeight: 600, color: BG, marginTop: 28, lineHeight: 1.2, opacity: oc(P(t, 42.25, 42.6))}}>pour réserver<br/>votre premier échange</div>
      </div></AbsoluteFill>; }

  const hookBig = 1 - P(t, 3.85, 4.35);
  const pA = 1 - P(t, 4.2, 4.5);             // tableau de bord : la pub coupée, les demandes plongent
  const pB = win(t, 4.4, 7.5, 0.3);          // 4 canaux, rayés → post-it « votre problème ? »
  const pC = win(t, 7.45, 12.65, 0.3);       // 1 : clients cette semaine → pub (fente à pièces)
  const pD = win(t, 12.6, 18.1, 0.3);        // 2 : on ne vous trouve pas → référencement
  const pE = win(t, 18.05, 25.25, 0.3);      // 3 : prospects qui hésitent → preuves
  const pF = win(t, 25.2, 28.05, 0.3);       // 4 : clients qui ne reviennent pas → e-mail
  const pG = P(t, 28.0, 28.3);               // exemple : location de matériel

  return <AbsoluteFill style={{fontFamily: 'ID, sans-serif', background: BG, overflow: 'hidden'}}>
    <AbsoluteFill style={{backgroundImage: `linear-gradient(${LINE}88 2px, transparent 2px), linear-gradient(90deg, ${LINE}88 2px, transparent 2px)`, backgroundSize: '72px 72px', opacity: 0.55}}/>
    {/* question : en entier dès la première image, puis rappel en bandeau */}
    {t < 28.0 ? <div style={{position: 'absolute', left: 50, width: 980, top: L(70, 90, 1 - hookBig), textAlign: 'center', fontWeight: 800, letterSpacing: '-0.035em', color: INK, fontSize: L(40, 78, hookBig), lineHeight: 1.06, opacity: t < 4.35 ? 1 : 0.55}}>
      Pub, réseaux sociaux, Google :<br/>où mettre votre<br/><span style={{color: OR}}>budget marketing</span> ?</div> : null}

    {/* A — tableau de bord : pub coupée, demandes qui plongent (problème visible dès la 1re image) */}
    {pA > 0 ? <div style={{opacity: pA}}>
      <Dash x={70} y={470} on={0} drop={1} pulse={t * 1.2}/>
      <div style={{position: 'absolute', left: 560, top: 1010, transform: `rotate(-5deg) scale(${1 + 0.08 * Math.sin(Math.PI * P(t, 0.1, 0.5))})`}}>
        <div style={{fontSize: 40, fontWeight: 800, color: '#FFF', background: RED, borderRadius: 14, padding: '12px 24px', boxShadow: '0 12px 28px #E0362C55'}}>pub coupée = plus rien</div></div>
      <div style={{position: 'absolute', left: 0, width: 1080, top: 1220, display: 'flex', justifyContent: 'center', gap: 18}}>
        {[['Pub', 'mega', 1.0], ['Réseaux', 'heart', 1.5], ['Google', 'search', 2.0], ['E-mail', 'mail', 2.5]].map(([l, k, a], i) => <div key={i} style={{display: 'flex', alignItems: 'center', gap: 10, background: '#FFF', border: `3px solid ${LINE}`, borderRadius: 18, padding: '12px 20px', opacity: oc(P(t, a as number, (a as number) + 0.3)), transform: `translateY(${(1 - oc(P(t, a as number, (a as number) + 0.3))) * 30}px)`}}>
          <Ico k={k as string} s={40} c={INK}/><div style={{fontSize: 32, fontWeight: 800, color: INK}}>{l}</div></div>)}</div>
      <div style={{position: 'absolute', left: 0, width: 1080, top: 1340, display: 'flex', justifyContent: 'center', opacity: oc(P(t, 2.9, 3.2))}}><div style={{fontSize: 44, fontWeight: 800, color: INK}}>lequel <span style={{color: OR}}>choisir</span> ?</div></div>
    </div> : null}

    {/* B — les 4 canaux, un curseur hésite, tout est rayé → post-it « votre problème ? » */}
    {pB > 0 ? (() => { const items: [string, string][] = [['Pub', 'mega'], ['Réseaux sociaux', 'heart'], ['Google', 'search'], ['E-mail', 'mail']];
      const path = [[0, 4.5], [1, 4.85], [2, 5.15], [3, 5.45]] as [number, number][]; let hi = -1; for (const [i, a] of path) if (t >= a) hi = i;
      const strike = oc(P(t, 5.55, 5.95)); const fade = P(t, 5.95, 6.25); const note = P(t, 6.05, 6.45);
      const pos = (i: number) => [140 + (i % 2) * 420, 520 + Math.floor(i / 2) * 300];
      const cur = hi < 0 ? pos(0) : pos(hi); const cx = cur[0] + 330, cy = cur[1] + 150;
      return <div style={{opacity: pB}}>
        <div style={{opacity: 1 - fade * 0.75, filter: `blur(${fade * 6}px)`}}>
          {items.map(([l, k], i) => { const [x, y] = pos(i); const on = hi === i && strike === 0;
            return <div key={i} style={{position: 'absolute', left: x, top: y, width: 380, height: 250, borderRadius: 30, background: '#FFF', border: `4px solid ${on ? OR : LINE}`, boxShadow: on ? `0 18px 40px ${OR}33` : '0 12px 30px #16202E12', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 14, transform: `scale(${on ? 1.04 : 1})`, opacity: oc(P(t, 4.4 + i * 0.06, 4.7 + i * 0.06))}}>
              <Ico k={k} s={84} c={on ? OR : INK} w={2}/><div style={{fontSize: 38, fontWeight: 800, color: INK}}>{l}</div>
              <div style={{position: 'absolute', left: 30, right: 30, top: '50%', height: 10, borderRadius: 5, background: RED, transform: `rotate(-14deg) scaleX(${strike})`, transformOrigin: '0 50%'}}/></div>; })}
          {strike === 0 ? <svg style={{position: 'absolute', left: cx, top: cy}} width={70} height={80} viewBox="0 0 24 28"><path d="M3 2l16 12-7 1.2 4 8.3-3 1.5-4-8.4L3 21z" fill="#FFF" stroke={INK} strokeWidth={1.6} strokeLinejoin="round"/></svg> : null}
        </div>
        {note > 0 ? <div style={{position: 'absolute', left: 240, top: 640, width: 600, height: 420, background: YEL, borderRadius: 10, boxShadow: '0 26px 50px #0000002E', transform: `rotate(-4deg) scale(${0.5 + 0.5 * ob(note)})`, opacity: oc(note), display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', fontSize: 76, fontWeight: 800, color: INK, letterSpacing: '-0.03em', lineHeight: 1.05}}>
          <div>Votre<br/><span style={{color: OR}}>problème</span> ?</div></div> : null}
      </div>; })() : null}

    {/* C — 1 : il faut des clients cette semaine → la pub : rapide, mais la fente à pièces */}
    {pC > 0 ? (() => { const pay = t < 11.35; const fl = (k: number) => { const s0 = 10.0 + k * 0.28; return pay || s0 < 11.35 ? P(t, s0, s0 + 0.7) : 0; };
      const stop = P(t, 11.4, 11.7);
      return <div style={{opacity: pC}}>
        <Symptom t={t} a={7.5} n={1} txt="Il me faut des clients cette semaine."/>
        {/* fente à pièces → demandes */}
        <div style={{position: 'absolute', left: 120, top: 700, width: 360, height: 500, borderRadius: 40, background: '#FFF', border: `4px solid ${INK}`, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: oc(P(t, 9.1, 9.4))}}>
          <div style={{marginTop: 50, width: 150, height: 22, borderRadius: 11, background: INK}}/>
          <div style={{marginTop: 26, fontSize: 32, fontWeight: 800, color: MID}}>budget pub</div>
          <div style={{marginTop: 60, display: 'flex', alignItems: 'center', gap: 12}}><Ico k="mega" s={80} c={stop > 0 ? RED : GR} w={2}/></div>
          <div style={{marginTop: 30}}><Toggle on={1 - stop} s={1}/></div></div>
        {[0, 1, 2, 3].map((k) => { const s0 = 9.9 + k * 0.28; const c = pay ? P(t, s0, s0 + 0.35) : 0; return c > 0 && c < 1 ? <div key={k} style={{position: 'absolute', left: 265, top: L(620, 740, io(c)), width: 70, height: 70, borderRadius: 35, background: STAR, border: '5px solid #D9951A', opacity: 1 - P(c, 0.8, 1)}}/> : null; })}
        {[0, 1, 2, 3, 4].map((k) => { const f = fl(k); return f > 0 ? <div key={k} style={{position: 'absolute', left: L(480, 640 + (k % 2) * 160, oc(f)), top: L(950, 700 + k * 105, oc(f)), display: 'flex', alignItems: 'center', gap: 10, background: '#FFF', border: `3px solid ${stop > 0 ? '#E8C9C6' : LINE}`, borderRadius: 16, padding: '10px 18px', opacity: oc(f) * (1 - 0.65 * stop), filter: stop > 0 ? 'grayscale(1)' : 'none'}}>
          <Ico k="mail" s={36} c={BLUE}/><div style={{fontSize: 26, fontWeight: 800, color: INK}}>demande</div></div> : null; })}
        {stop > 0 ? <div style={{position: 'absolute', left: 0, width: 1080, top: 1255, display: 'flex', justifyContent: 'center', transform: `rotate(-3deg) scale(${0.6 + 0.4 * ob(stop)})`, opacity: oc(stop)}}><Pill c="#FFF" bg={RED} fs={36}>vous arrêtez de payer = plus rien</Pill></div> : null}
        <Cure t={t} a={9.1} ico="mega" txt="La pub : rapide" c={GR}/>
      </div>; })() : null}

    {/* D — 2 : on ne vous trouve pas → référencement (Google + réponses des IA) */}
    {pD > 0 ? (() => { const q = typed('location nacelle Lyon', t, 12.9, 14.0); const res = P(t, 14.75, 15.1); const ai = P(t, 16.85, 17.25);
      return <div style={{opacity: pD}}>
        <Symptom t={t} a={12.6} n={2} txt="On ne me trouve pas quand on cherche ce que je vends."/>
        <div style={{position: 'absolute', left: 90, top: 620, width: 900, height: 110, borderRadius: 55, background: '#FFF', border: `3px solid ${BLUE}`, boxShadow: '0 16px 40px #16202E18', display: 'flex', alignItems: 'center', gap: 18, padding: '0 36px', boxSizing: 'border-box', opacity: oc(P(t, 12.65, 12.95))}}>
          <Ico k="search" s={50} c={MID}/><div style={{fontSize: 42, fontWeight: 700, color: INK}}>{q}{t < 14.6 && Math.floor(t * 4) % 2 ? '|' : ''}</div></div>
        {[0, 1, 2].map((i) => { const me = i === 0; const a = P(t, 14.75 + i * 0.12, 15.05 + i * 0.12);
          return <div key={i} style={{position: 'absolute', left: 90, top: 770 + i * 130, width: 900, height: 112, borderRadius: 20, background: me ? '#FFF6EF' : '#FFF', border: `3px solid ${me ? OR : LINE}`, display: 'flex', alignItems: 'center', gap: 18, padding: '0 28px', boxSizing: 'border-box', opacity: oc(a) * (me ? 1 : 0.6), transform: `translateY(${(1 - oc(a)) * 30}px)`}}>
            <div style={{width: 60, height: 60, borderRadius: 14, background: me ? OR : '#E6EAE8', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{me ? <Ico k="truck" s={40} c="#FFF"/> : null}</div>
            {me ? <div><div style={{fontSize: 34, fontWeight: 800, color: INK}}>votre-site.fr</div><div style={{fontSize: 24, fontWeight: 600, color: MID}}>Location de nacelles à Lyon</div></div>
              : <div><div style={{width: [380, 330][i - 1], height: 22, borderRadius: 11, background: '#E3E8E5'}}/><div style={{marginTop: 12, width: 520, height: 16, borderRadius: 8, background: '#EEF1EF'}}/></div>}
            {me ? <div style={{marginLeft: 'auto'}}><Check a={P(t, 15.6, 16.0)} s={56}/></div> : null}</div>; })}
        {ai > 0 ? <div style={{position: 'absolute', left: 140, top: 1180, width: 800, borderRadius: 26, background: '#F3EFFF', border: `3px solid ${VIO}`, padding: '20px 26px', boxSizing: 'border-box', opacity: oc(ai), transform: `translateY(${(1 - oc(ai)) * 40}px)`}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 12}}><Ico k="spark" s={40} c={VIO} w={2.2}/><div style={{fontSize: 28, fontWeight: 800, color: VIO}}>Réponse de l’IA</div></div>
          <div style={{marginTop: 10, fontSize: 30, fontWeight: 700, color: INK, lineHeight: 1.2}}>« … d’après <span style={{background: '#FFE3D1', borderRadius: 6, padding: '0 6px'}}>votre-site.fr</span>, la location se fait… »</div></div> : null}
        {t < 16.8 ? <Cure t={t} a={14.75} ico="search" txt="Le référencement" c={BLUE}/> : null}
      </div>; })() : null}

    {/* E — 3 : prospects qui hésitent → des preuves sur le site */}
    {pE > 0 ? (() => { const proofs = [{k: 'photo', l: 'Réalisations', a: 22.0}, {k: 'star', l: 'Avis clients', a: 22.95}, {k: 'chat', l: 'Réponses aux objections', a: 23.6}];
      const signed = P(t, 24.3, 24.6); const wob = t < 20.4 ? Math.sin(t * 9) * 18 : 0;
      return <div style={{opacity: pE}}>
        <Symptom t={t} a={18.1} n={3} txt="Mes prospects hésitent, et ne signent pas."/>
        <div style={{position: 'absolute', left: 120, top: 640, width: 840, borderRadius: 30, background: '#FFF', border: `3px solid ${LINE}`, boxShadow: '0 22px 54px #16202E1A', padding: '30px 36px 36px', boxSizing: 'border-box', opacity: oc(P(t, 18.2, 18.55))}}>
          <div style={{fontSize: 36, fontWeight: 800, color: INK}}>Votre devis</div>
          <div style={{marginTop: 14, width: 560, height: 18, borderRadius: 9, background: '#EEF1EF'}}/><div style={{marginTop: 10, width: 460, height: 18, borderRadius: 9, background: '#EEF1EF'}}/>
          <div style={{marginTop: 20, display: 'flex', flexDirection: 'column', gap: 12}}>
            {proofs.map((p, i) => { const a = P(t, p.a, p.a + 0.35); return a > 0 ? <div key={i} style={{height: 86, borderRadius: 18, background: '#F4FAF6', border: `3px solid #BFE3CD`, display: 'flex', alignItems: 'center', gap: 16, padding: '0 22px', opacity: oc(a), transform: `translateX(${(1 - oc(a)) * 70}px)`}}>
              {p.k === 'star' ? <Stars n={5} s={34}/> : <Ico k={p.k} s={46} c={GR} w={2.2}/>}<div style={{fontSize: 32, fontWeight: 800, color: INK}}>{p.l}</div></div> : null; })}</div>
          <div style={{marginTop: 22, height: 96, borderRadius: 20, background: signed > 0 ? GR : OR, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16, fontSize: 40, fontWeight: 800, color: '#FFF'}}>
            {signed > 0 ? <><Check a={signed} s={56}/>Devis signé</> : 'Signer le devis'}</div>
        </div>
        {t < 20.4 ? <div style={{position: 'absolute', left: 560 + wob, top: 1000 + wob * 0.4, opacity: oc(P(t, 18.5, 18.8))}}>
          <svg width={70} height={80} viewBox="0 0 24 28"><path d="M3 2l16 12-7 1.2 4 8.3-3 1.5-4-8.4L3 21z" fill="#FFF" stroke={INK} strokeWidth={1.6} strokeLinejoin="round"/></svg>
          <div style={{position: 'absolute', left: 60, top: -50, width: 80, height: 80, borderRadius: 40, background: RED, color: '#FFF', fontSize: 56, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${0.6 + 0.4 * ob(P(t, 19.0, 19.3))})`, opacity: oc(P(t, 19.0, 19.3))}}>?</div></div> : null}
        <Cure t={t} a={20.5} ico="photo" txt="Des preuves sur votre site" c={GR}/>
      </div>; })() : null}

    {/* F — 4 : clients qui ne reviennent pas → un e-mail régulier */}
    {pF > 0 ? (() => { const away = io(P(t, 25.35, 26.3)); const env = P(t, 26.5, 27.0); const back = io(P(t, 27.1, 27.8));
      const ux = L(L(540, 900, away), 470, back);
      return <div style={{opacity: pF}}>
        <Symptom t={t} a={25.2} n={4} txt="Mes clients ne reviennent pas."/>
        <div style={{position: 'absolute', left: 120, top: 760, width: 300, height: 300, borderRadius: 40, background: '#FFF', border: `4px solid ${INK}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10}}>
          <Ico k="truck" s={110} c={INK}/><div style={{fontSize: 30, fontWeight: 800, color: INK}}>chez vous</div></div>
        <div style={{position: 'absolute', left: ux, top: 800, opacity: 1 - 0.6 * away * (1 - back)}}><div style={{width: 200, height: 200, borderRadius: 100, background: '#FFF', border: `4px solid ${back > 0.5 ? GR : MID}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Ico k="user" s={120} c={back > 0.5 ? GR : MID}/></div></div>
        {env > 0 ? <div style={{position: 'absolute', left: L(200, 640, oc(env)), top: L(1160, 1100, oc(env)), opacity: oc(env) * (1 - P(t, 27.6, 27.9)), transform: `rotate(${L(-20, 6, oc(env))}deg)`}}>
          <div style={{width: 150, height: 110, borderRadius: 16, background: OR, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 14px 30px ${OR}55`}}><Ico k="mail" s={80} c="#FFF" w={2}/></div></div> : null}
        <div style={{position: 'absolute', left: 0, width: 1080, top: 1240, display: 'flex', justifyContent: 'center', gap: 14, opacity: oc(P(t, 26.6, 26.9))}}>
          {['janv.', 'févr.', 'mars', 'avr.'].map((m, i) => <div key={i} style={{fontSize: 28, fontWeight: 800, color: INK, background: '#FFF', border: `3px solid ${P(t, 26.7 + i * 0.15, 26.9 + i * 0.15) > 0 ? OR : LINE}`, borderRadius: 14, padding: '8px 16px', display: 'flex', alignItems: 'center', gap: 8}}><Ico k="mail" s={28} c={OR}/>{m}</div>)}</div>
        <Cure t={t} a={26.5} ico="mail" txt="Un e-mail régulier" c={OR}/>
      </div>; })() : null}

    {/* G — exemple : location de matériel, la pub coupée, puis introuvable sans elle */}
    {pG > 0 ? (() => { const on = 1 - P(t, 30.55, 30.75); const drop = io(P(t, 31.5, 32.5)); const zoom = P(t, 33.85, 34.25);
      return <div style={{opacity: oc(pG)}}>
        <div style={{position: 'absolute', left: 0, width: 1080, top: 120, display: 'flex', justifyContent: 'center', opacity: oc(P(t, 28.05, 28.35))}}><Pill c="#FFF" bg={INK} fs={38}>Exemple : une entreprise de location de matériel</Pill></div>
        <div style={{opacity: 1 - 0.85 * zoom, filter: `blur(${zoom * 5}px)`}}><Dash x={70} y={300} on={on} drop={drop} title="Ses demandes" pulse={t}/></div>
        {on < 0.5 && zoom === 0 ? <div style={{position: 'absolute', left: 620, top: 850, transform: `rotate(-5deg) scale(${0.6 + 0.4 * ob(P(t, 30.6, 30.95))})`}}><Pill c="#FFF" bg={RED} fs={40}>pub coupée</Pill></div> : null}
        {zoom > 0 ? <div style={{position: 'absolute', left: 90, top: 380, width: 900, opacity: oc(zoom), transform: `translateY(${(1 - oc(zoom)) * 40}px)`}}>
          <div style={{height: 110, borderRadius: 55, background: '#FFF', border: `3px solid ${LINE}`, display: 'flex', alignItems: 'center', gap: 18, padding: '0 36px', boxShadow: '0 16px 40px #16202E18'}}><Ico k="search" s={50} c={MID}/><div style={{fontSize: 40, fontWeight: 700, color: INK}}>location de matériel Lyon</div></div>
          {[0, 1, 2].map((i) => <div key={i} style={{marginTop: 18, height: 104, borderRadius: 20, background: '#FFF', border: `3px solid ${LINE}`, display: 'flex', alignItems: 'center', padding: '0 28px', gap: 18}}>
            <div style={{width: 56, height: 56, borderRadius: 14, background: '#E6EAE8'}}/><div style={{fontSize: 32, fontWeight: 800, color: MID}}>Concurrent {'ABC'[i]}</div></div>)}
          <div style={{marginTop: 18, height: 104, borderRadius: 20, background: '#FBF4F3', border: `4px dashed ${RED}`, display: 'flex', alignItems: 'center', padding: '0 28px', gap: 18, opacity: 0.5 + 0.5 * oc(P(t, 34.5, 34.8))}}>
            <div style={{width: 56, height: 56, borderRadius: 14, background: '#F3E4E2', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Ico k="truck" s={38} c="#C9A8A4"/></div><div style={{fontSize: 32, fontWeight: 800, color: '#B9A9A6'}}>Son site : introuvable</div></div>
          <div style={{marginTop: 34, display: 'flex', justifyContent: 'center'}}><Pill c="#FFF" bg={RED} fs={42} a={oc(P(t, 34.55, 34.9))}>sans pub, personne ne la trouve</Pill></div>
        </div> : null}
      </div>; })() : null}

    <Cap t={t}/>
  </AbsoluteFill>; };
