import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Logo, OR} from '../lib';
// Réel 57 — « Comment être recommandé par ChatGPT quand un client cherche un fournisseur ? » (04/12/2026)
// Mécanique reprise du réel @qs_seo du 03/12 « Google te dit exactement quoi faire pour apparaître dans les IA » (≈ 3 k vues en 1 jour, ≈ 4× sa moyenne) :
// action concrète et méconnue pour sortir dans les réponses des IA, transposée aux fournisseurs B2B.
// Fait vérifié : documentation OpenAI (developers.openai.com/api/docs/bots) — les sites qui bloquent OAI-SearchBot ne sont pas montrés dans les réponses de recherche de ChatGPT.
// Format : fenêtre de discussion avec l'IA (votre nom absent dès la 1re image) → 1 : le robot bloqué (robots.txt / pare-feu) → 2 : la page qui dit quoi / pour qui / où → exemple emballages → « lire, et comprendre ».
// Temps = temps réel de audio/r57.wav (voix déjà ×1,05).
export const dur = 48.25;
const INK = '#1B1830', BG = '#F7F3EA', LINE = '#E2DACB', MID = '#857D72', GR = '#159A57', RED = '#E0362C', VIO = '#6D4AE0', VIOL = '#EFEAFE', NIGHT = '#221A45', STAR = '#F2B01E';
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
  [4.04, 6.35, 'Vos clients ne demandent plus seulement à Google.', 'seulement à Google'],
  [6.35, 7.5, 'Ils demandent à l’IA.', 'à l’IA'],
  [7.5, 8.8, 'Et elle répond avec trois noms.', 'trois noms'],
  [8.8, 11.45, 'Si le vôtre n’y est pas, la raison est parfois toute bête.', 'toute bête'],
  [11.45, 15.15, 'ChatGPT envoie son propre robot lire les sites.', 'son propre robot'],
  [15.15, 18.3, 'S’il est bloqué (robots.txt, pare-feu)…', 'bloqué'],
  [18.3, 21.25, '… votre site ne peut pas sortir dans ses réponses.', 'ne peut pas sortir'],
  [21.25, 22.2, 'Faites-le vérifier.', 'vérifier'],
  [22.2, 26.3, 'Écrivez noir sur blanc ce que vous faites, pour qui, et où.', 'pour qui, et où'],
  [26.3, 28.05, 'L’IA ne devine pas : elle reprend.', 'elle reprend'],
  [28.05, 31.4, 'Son site dit juste « solutions\u00a0packaging\u00a0» ?', '« solutions\u00a0packaging\u00a0»'],
  [31.4, 34.5, 'On demande à l’IA : emballages pour l’agroalimentaire, près de Lyon…', 'près de Lyon'],
  [34.5, 35.7, '… elle n’a rien à citer.', 'rien à citer'],
];
const Cap: React.FC<{t: number}> = ({t}) => { const c = CAP.find((x) => t >= x[0] && t < x[1]); if (!c) return null;
  const [a, , txt, hi] = c; const p = oc(P(t, a, a + 0.22)); const i = hi ? txt.indexOf(hi) : -1;
  return <div style={{position: 'absolute', left: 70, width: 940, top: 1590, textAlign: 'center', fontSize: 50, fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.13, color: INK, opacity: p, transform: `translateY(${(1 - p) * 18}px)`}}>
    {i < 0 ? txt : <>{txt.slice(0, i)}<span style={{color: OR}}>{hi}</span>{txt.slice(i + hi!.length)}</>}</div>; };

const Pill: React.FC<{c: string; bg: string; a?: number; fs?: number; children: React.ReactNode}> = ({c, bg, a = 1, fs = 30, children}) => (
  <div style={{fontSize: fs, fontWeight: 800, color: c, background: bg, borderRadius: 14, padding: '9px 18px', opacity: a, whiteSpace: 'nowrap', transform: `scale(${0.7 + 0.3 * ob(cl(a))})`, display: 'inline-block'}}>{children}</div>);

const Ico: React.FC<{k: string; c?: string; s?: number; w?: number}> = ({k, c = INK, s = 64, w = 2}) => {
  const st = {fill: 'none', stroke: c, strokeWidth: w, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};
  return <svg width={s} height={s} viewBox="0 0 24 24">
    {k === 'spark' && <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z" {...st}/>}
    {k === 'search' && <><circle cx="10.5" cy="10.5" r="6" {...st}/><path d="M15 15l5.5 5.5" {...st}/></>}
    {k === 'user' && <><circle cx="12" cy="8" r="3.6" {...st}/><path d="M4.5 20c.8-4 3.8-6 7.5-6s6.7 2 7.5 6" {...st}/></>}
    {k === 'box' && <><path d="M3.5 7.5L12 3.5l8.5 4v9L12 20.5l-8.5-4z" {...st}/><path d="M3.5 7.5L12 11.5l8.5-4M12 11.5v9" {...st}/></>}
    {k === 'shield' && <path d="M12 3l7.5 3v5.5c0 4.5-3.2 8-7.5 9.5-4.3-1.5-7.5-5-7.5-9.5V6z" {...st}/>}
    {k === 'eye' && <><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z" {...st}/><circle cx="12" cy="12" r="3" {...st}/></>}
    {k === 'bulb' && <><path d="M9 17.5h6M10 20.5h4M12 3.5a6 6 0 00-3.6 10.8c.6.5 1.1 1.3 1.1 2.2h5c0-.9.5-1.7 1.1-2.2A6 6 0 0012 3.5z" {...st}/></>}
    {k === 'what' && <><rect x="4" y="4" width="16" height="16" rx="3" {...st}/><path d="M8 9h8M8 13h5" {...st}/></>}
    {k === 'pin' && <><path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0113 0c0 5-6.5 11-6.5 11z" {...st}/><circle cx="12" cy="10" r="2.3" {...st}/></>}
    {k === 'quote' && <path d="M7 7h4v5c0 2.5-1.5 4-4 4.5M14 7h4v5c0 2.5-1.5 4-4 4.5" {...st}/>}
  </svg>; };

const Check: React.FC<{a: number; s?: number}> = ({a, s = 50}) => (
  <div style={{width: s, height: s, borderRadius: s / 2, background: GR, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${oc(cl(a)) * (1 + 0.3 * Math.sin(Math.PI * cl(a)))})`, flexShrink: 0}}>
    <svg width={s * 0.6} height={s * 0.6} viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#FFF" strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="24" strokeDashoffset={24 * (1 - oc(a))}/></svg></div>);

const Stars: React.FC<{n: number; s?: number}> = ({n, s = 24}) => <div style={{display: 'flex', gap: 2}}>{[0, 1, 2, 3, 4].map((k) => <svg key={k} width={s} height={s} viewBox="0 0 24 24"><path d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.1l-5.7 3.2 1.2-6.4-4.7-4.4 6.4-.8z" fill={k < n ? STAR : '#E4DED3'}/></svg>)}</div>;

// ---------- petit robot d'exploration (marche : step = phase) ----------
const Bot: React.FC<{x: number; y: number; step: number; s?: number; hit?: number; happy?: number}> = ({x, y, step, s = 1, hit = 0, happy = 0}) => {
  const bob = Math.abs(Math.sin(step * Math.PI)) * 10; const legA = Math.sin(step * Math.PI) * 14;
  return <div style={{position: 'absolute', left: x, top: y - bob, transform: `scale(${s}) rotate(${-8 * hit}deg)`, transformOrigin: '50% 100%'}}>
    <svg width={170} height={230} viewBox="0 0 170 230">
      <line x1={85} y1={8} x2={85} y2={34} stroke={INK} strokeWidth={6} strokeLinecap="round"/><circle cx={85} cy={10} r={9} fill={happy > 0.5 ? GR : VIO}/>
      <rect x={25} y={34} width={120} height={92} rx={26} fill="#FFF" stroke={INK} strokeWidth={6}/>
      {hit > 0.3 ? <><path d="M52 70l16 14M68 70L52 84M102 70l16 14M118 70l-16 14" stroke={INK} strokeWidth={6} strokeLinecap="round"/></>
        : <><circle cx={60} cy={78} r={10} fill={INK}/><circle cx={110} cy={78} r={10} fill={INK}/></>}
      {happy > 0.5 ? <path d="M66 102q19 14 38 0" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round"/> : <line x1={70} y1={106} x2={100} y2={106} stroke={INK} strokeWidth={6} strokeLinecap="round"/>}
      <rect x={40} y={132} width={90} height={58} rx={16} fill={VIO}/>
      <line x1={62} y1={190} x2={62 + legA} y2={222} stroke={INK} strokeWidth={9} strokeLinecap="round"/><line x1={108} y1={190} x2={108 - legA} y2={222} stroke={INK} strokeWidth={9} strokeLinecap="round"/>
    </svg></div>; };

// ---------- fenêtre de discussion avec l'IA (1re image) ----------
const Chat: React.FC<{t: number}> = ({t}) => {
  const rows = ['Fournisseur A', 'Fournisseur B', 'Fournisseur C'];
  const glow = (i: number) => Math.sin(Math.PI * P(t, 7.55 + i * 0.3, 7.95 + i * 0.3));
  const lens = oc(P(t, 8.85, 9.5));
  return <div style={{position: 'absolute', left: 70, top: 440, width: 940, borderRadius: 34, background: '#FFF', border: `3px solid ${LINE}`, boxShadow: '0 26px 60px #1B183022', padding: '28px 34px 34px', boxSizing: 'border-box'}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 12}}><div style={{width: 46, height: 46, borderRadius: 23, background: VIO, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Ico k="spark" s={30} c="#FFF" w={2.4}/></div>
      <div style={{fontSize: 30, fontWeight: 800, color: INK}}>Assistant IA</div></div>
    <div style={{marginTop: 22, display: 'flex', justifyContent: 'flex-end'}}><div style={{maxWidth: 680, background: INK, color: '#FFF', borderRadius: '26px 26px 6px 26px', padding: '18px 26px', fontSize: 34, fontWeight: 700, lineHeight: 1.2}}>Quel fournisseur d’emballages sur mesure, près de Lyon ?</div></div>
    <div style={{marginTop: 22, background: VIOL, borderRadius: '26px 26px 26px 6px', padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: 12}}>
      <div style={{fontSize: 28, fontWeight: 700, color: VIO}}>Voici trois fournisseurs recommandés :</div>
      {rows.map((r, i) => <div key={i} style={{display: 'flex', alignItems: 'center', gap: 16, background: '#FFF', borderRadius: 18, padding: '12px 18px', transform: `scale(${1 + 0.05 * glow(i)})`, boxShadow: glow(i) > 0 ? `0 0 0 ${4 * glow(i)}px ${VIO}55` : 'none'}}>
        <div style={{width: 44, height: 44, borderRadius: 22, background: VIO, color: '#FFF', fontSize: 26, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{i + 1}</div>
        <div style={{fontSize: 32, fontWeight: 800, color: INK}}>{r}</div><div style={{marginLeft: 'auto'}}><Stars n={5}/></div></div>)}
      <div style={{position: 'relative', display: 'flex', alignItems: 'center', gap: 16, background: '#FBF1F0', border: `4px dashed ${RED}`, borderRadius: 18, padding: '10px 18px'}}>
        <div style={{width: 44, height: 44, borderRadius: 22, background: '#F3DEDB'}}/>
        <div style={{fontSize: 32, fontWeight: 800, color: '#C3A5A1'}}>Votre entreprise</div>
        <div style={{marginLeft: 'auto', transform: `rotate(-4deg) scale(${1 + 0.1 * Math.sin(Math.PI * P(t, 0.1, 0.5))})`}}><Pill c="#FFF" bg={RED} fs={30}>absente</Pill></div>
        {lens > 0 ? <div style={{position: 'absolute', left: L(700, 230, lens), top: -40, opacity: lens}}><Ico k="search" s={130} c={INK} w={2.2}/></div> : null}
      </div></div></div>; };

export const R57: React.FC = () => { const t = useCurrentFrame() / 30;
  // ---------- fin : marque puis appel à l'action ----------
  if (t >= 38.45) { const p = oc(P(t, 38.5, 38.9)); const cta = P(t, 44.6, 44.95);
    return <AbsoluteFill style={{fontFamily: 'ID, sans-serif', background: NIGHT}}>
      <AbsoluteFill style={{background: `radial-gradient(90% 50% at 50% 0%, #3B2E78 0%, ${NIGHT} 62%)`}}/>
      <div style={{position: 'absolute', left: 0, width: 1080, top: 420, display: 'flex', justifyContent: 'center', opacity: p, transform: `translateY(${(1 - p) * -20}px)`}}><div style={{background: BG, borderRadius: 36, padding: '26px 44px'}}><Logo s={66}/></div></div>
      <div style={{position: 'absolute', left: 70, width: 940, top: 640, textAlign: 'center', fontSize: 56, fontWeight: 700, color: BG, lineHeight: 1.2, letterSpacing: '-0.025em', opacity: oc(P(t, 39.7, 40.1))}}>On construit votre site<br/><span style={{opacity: oc(P(t, 41.2, 41.55))}}>et on pilote votre référencement,</span><br/>
        <span style={{color: OR, opacity: oc(P(t, 42.6, 42.95))}}>sur Google comme dans les IA.</span></div>
      <div style={{position: 'absolute', left: 60, width: 960, top: 1140, textAlign: 'center', opacity: oc(cta), transform: `translateY(${(1 - oc(cta)) * 30}px)`}}>
        <div style={{fontSize: 104, fontWeight: 800, color: BG, letterSpacing: '-0.04em', lineHeight: 1}}>Commentez <span style={{color: OR}}>« SEO »</span></div>
        <div style={{fontSize: 54, fontWeight: 600, color: BG, marginTop: 28, lineHeight: 1.2, opacity: oc(P(t, 46.45, 46.8))}}>pour réserver<br/>votre premier échange</div>
      </div></AbsoluteFill>; }

  const hookBig = 1 - P(t, 3.8, 4.3);
  const pA = 1 - P(t, 11.2, 11.5);          // discussion avec l'IA : votre nom absent
  const pB = win(t, 11.4, 22.25, 0.3);       // 1 : le robot bloqué
  const pC = win(t, 22.2, 28.1, 0.3);        // 2 : quoi / pour qui / où
  const pD = win(t, 28.05, 35.75, 0.3);      // exemple : emballages
  const pE = P(t, 35.7, 36.0);               // lire, et comprendre

  return <AbsoluteFill style={{fontFamily: 'ID, sans-serif', background: BG, overflow: 'hidden'}}>
    <AbsoluteFill style={{backgroundImage: `radial-gradient(${LINE} 3px, transparent 3px)`, backgroundSize: '54px 54px', opacity: 0.7}}/>
    {/* question : en entier dès la première image, puis rappel en bandeau */}
    {t < 35.7 ? <div style={{position: 'absolute', left: 50, width: 980, top: L(80, 70, 1 - hookBig), textAlign: 'center', fontWeight: 800, letterSpacing: '-0.035em', color: INK, fontSize: L(40, 70, hookBig), lineHeight: 1.06, opacity: t < 4.3 ? 1 : 0.55}}>
      Comment être <span style={{color: VIO}}>recommandé par ChatGPT</span><br/>quand un client cherche<br/>un fournisseur ?</div> : null}

    {/* A — la discussion avec l'IA, votre entreprise absente */}
    {pA > 0 ? <div style={{opacity: pA}}>
      <Chat t={t}/>
      <div style={{position: 'absolute', left: 0, width: 1080, top: 1390, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 22}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 10, background: '#FFF', border: `3px solid ${LINE}`, borderRadius: 18, padding: '12px 22px', opacity: oc(P(t, 4.1, 4.4))}}><Ico k="search" s={40} c={MID}/><div style={{fontSize: 34, fontWeight: 800, color: MID}}>Google</div></div>
        <div style={{fontSize: 50, fontWeight: 800, color: INK, opacity: oc(P(t, 6.4, 6.6))}}>+</div>
        <div style={{display: 'flex', alignItems: 'center', gap: 10, background: VIO, borderRadius: 18, padding: '12px 22px', opacity: oc(P(t, 6.45, 6.75)), transform: `scale(${0.6 + 0.4 * ob(P(t, 6.45, 6.85))})`}}><Ico k="spark" s={40} c="#FFF" w={2.3}/><div style={{fontSize: 34, fontWeight: 800, color: '#FFF'}}>l’IA</div></div>
      </div>
      {t > 9.3 ? <div style={{position: 'absolute', left: 0, width: 1080, top: 1390, display: 'flex', justifyContent: 'center', background: BG, paddingBottom: 30, opacity: oc(P(t, 9.3, 9.6))}}><Pill c="#FFF" bg={INK} fs={40}>pourquoi pas vous ?</Pill></div> : null}
    </div> : null}

    {/* B — 1 : le robot de ChatGPT bloqué par robots.txt / pare-feu, puis la barrière se lève */}
    {pB > 0 ? (() => { const walk1 = io(P(t, 11.6, 14.6)); const open = P(t, 21.3, 21.8); const walk2 = io(P(t, 21.6, 22.2));
      const bx = L(70, 430, walk1) + L(0, 240, walk2); const hit = Math.sin(Math.PI * P(t, 15.6, 16.3)); const barrier = oc(P(t, 15.25, 15.6)); const fw = oc(P(t, 17.0, 17.4));
      const disallow = open < 0.5; const empty = P(t, 18.6, 19.0);
      return <div style={{opacity: pB}}>
        <div style={{position: 'absolute', left: 70, top: 330, display: 'flex', alignItems: 'center', gap: 16, opacity: oc(P(t, 11.45, 11.75))}}>
          <div style={{width: 76, height: 76, borderRadius: 38, background: OR, color: '#FFF', fontSize: 46, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>1</div>
          <div style={{fontSize: 44, fontWeight: 800, color: INK}}>Laissez entrer son robot</div></div>
        {/* fichier robots.txt */}
        <div style={{position: 'absolute', left: 70, top: 460, width: 940, borderRadius: 24, background: '#1E1B2E', padding: '24px 32px', boxSizing: 'border-box', fontFamily: 'monospace', fontSize: 36, color: '#E8E4F5', lineHeight: 1.5, opacity: oc(P(t, 15.25, 15.6)), transform: `translateY(${(1 - oc(P(t, 15.25, 15.6))) * -30}px)`}}>
          <div style={{fontSize: 24, color: '#9C95B8', fontFamily: 'ID, sans-serif', fontWeight: 700}}>votre-site.fr/robots.txt</div>
          <div>User-agent: <span style={{color: '#C9B8FF'}}>OAI-SearchBot</span></div>
          <div style={{color: disallow ? '#FF8A80' : '#7EE2A8', fontWeight: 700}}>{disallow ? 'Disallow: /' : 'Allow: /'}{disallow && t > 15.6 ? '   ← bloqué' : ''}{!disallow ? '   ← ouvert' : ''}</div></div>
        {/* le site */}
        <div style={{position: 'absolute', left: 690, top: 760, width: 320, height: 380, borderRadius: 28, background: '#FFF', border: `4px solid ${INK}`, overflow: 'hidden', opacity: oc(P(t, 11.6, 11.9))}}>
          <div style={{height: 54, background: INK, display: 'flex', alignItems: 'center', gap: 8, padding: '0 16px'}}>{[RED, STAR, GR].map((c) => <div key={c} style={{width: 14, height: 14, borderRadius: 7, background: c}}/>)}</div>
          <div style={{padding: 22}}><div style={{fontSize: 30, fontWeight: 800, color: INK}}>votre-site.fr</div>
            {[220, 250, 190, 240, 160].map((w, i) => <div key={i} style={{marginTop: 16, width: w, height: 16, borderRadius: 8, background: '#ECE6DA'}}/>)}</div></div>
        {/* barrière + pare-feu */}
        <div style={{position: 'absolute', left: 620, top: 800, width: 26, height: 330, transformOrigin: '50% 100%', transform: `translateY(${(1 - barrier) * -400}px)`, opacity: barrier * (1 - open)}}>
          <div style={{width: 26, height: 330, borderRadius: 8, background: `repeating-linear-gradient(-45deg, ${RED} 0 22px, #FFF 22px 44px)`, border: `3px solid ${INK}`, boxSizing: 'border-box'}}/></div>
        {fw > 0 ? <div style={{position: 'absolute', left: 640, top: 1150, display: 'flex', alignItems: 'center', gap: 10, opacity: fw * (1 - open), transform: `scale(${0.6 + 0.4 * ob(fw)})`}}><Ico k="shield" s={56} c={RED} w={2.4}/><div style={{fontSize: 34, fontWeight: 800, color: RED}}>pare-feu</div></div> : null}
        {open > 0 ? <div style={{position: 'absolute', left: 780, top: 690}}><Check a={P(t, 21.4, 21.8)} s={88}/></div> : null}
        <Bot x={bx} y={900} step={walk1 < 1 && t < 15.3 ? t * 2.2 : walk2 > 0 && walk2 < 1 ? t * 2.2 : 0} hit={hit} happy={open}/>
        <div style={{position: 'absolute', left: bx - 10, top: 1150, width: 200, textAlign: 'center', fontSize: 24, fontWeight: 800, color: VIO, opacity: oc(P(t, 12.3, 12.6)) * (1 - walk2)}}>OAI-SearchBot</div>
        {/* bulle vide de l'IA */}
        {empty > 0 ? <div style={{position: 'absolute', left: 70, top: 1230, width: 940, borderRadius: 24, background: VIOL, border: `3px solid ${VIO}`, padding: '16px 24px', boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 14, opacity: oc(empty) * (1 - open)}}>
          <Ico k="spark" s={40} c={VIO} w={2.2}/><div style={{fontSize: 32, fontWeight: 700, color: INK}}>Votre site : <span style={{color: RED, fontWeight: 800}}>jamais cité</span></div></div> : null}
      </div>; })() : null}

    {/* C — 2 : la page qui dit quoi, pour qui, où */}
    {pC > 0 ? (() => { const rows: [string, string, string, number][] = [['what', 'Ce que vous faites', 'Emballages carton sur mesure', 23.3], ['user', 'Pour qui', 'Industriels de l’agroalimentaire', 25.17], ['pin', 'Où', 'Lyon et sa région', 25.8]];
      const vague = 1 - P(t, 22.9, 23.3); const scan = P(t, 26.5, 27.6); const quote = P(t, 27.2, 27.6);
      return <div style={{opacity: pC}}>
        <div style={{position: 'absolute', left: 70, top: 330, display: 'flex', alignItems: 'center', gap: 16, opacity: oc(P(t, 22.25, 22.55))}}>
          <div style={{width: 76, height: 76, borderRadius: 38, background: OR, color: '#FFF', fontSize: 46, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>2</div>
          <div style={{fontSize: 44, fontWeight: 800, color: INK}}>Écrivez-le noir sur blanc</div></div>
        <div style={{position: 'absolute', left: 90, top: 470, width: 900, height: 640, borderRadius: 30, background: '#FFF', border: `3px solid ${LINE}`, boxShadow: '0 22px 54px #1B18301C', padding: '30px 36px', boxSizing: 'border-box', overflow: 'hidden'}}>
          <div style={{fontSize: 26, fontWeight: 700, color: MID}}>votre-site.fr / emballages-sur-mesure</div>
          {vague > 0 ? <div style={{opacity: vague, filter: `blur(${(1 - vague) * 6}px)`, marginTop: 30}}>
            <div style={{fontSize: 56, fontWeight: 800, color: '#BDB4A6'}}>Nos solutions</div>
            {[700, 640, 720, 520].map((w, i) => <div key={i} style={{marginTop: 20, width: w, height: 20, borderRadius: 10, background: '#EFEAE0'}}/>)}</div> : null}
          <div style={{marginTop: vague > 0 ? -300 : 26, display: 'flex', flexDirection: 'column', gap: 18}}>
            {rows.map(([k, l, v, a], i) => { const p = P(t, a, a + 0.35); return p > 0 ? <div key={i} style={{display: 'flex', alignItems: 'center', gap: 20, padding: '18px 22px', borderRadius: 22, background: '#F4F9F5', border: `3px solid #BFE3CD`, opacity: oc(p), transform: `translateX(${(1 - oc(p)) * 80}px)`}}>
              <div style={{width: 74, height: 74, borderRadius: 18, background: GR, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}><Ico k={k} s={46} c="#FFF" w={2.3}/></div>
              <div><div style={{fontSize: 26, fontWeight: 800, color: GR}}>{l}</div><div style={{fontSize: 38, fontWeight: 800, color: INK}}>{v}</div></div></div> : null; })}</div>
          {scan > 0 && scan < 1 ? <div style={{position: 'absolute', left: 0, right: 0, top: L(90, 600, scan), height: 8, background: VIO, boxShadow: `0 0 30px ${VIO}`, opacity: 0.7}}/> : null}
        </div>
        {quote > 0 ? <div style={{position: 'absolute', left: 140, top: 1160, width: 800, borderRadius: 26, background: VIOL, border: `3px solid ${VIO}`, padding: '18px 26px', boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 14, opacity: oc(quote), transform: `translateY(${(1 - oc(quote)) * 40}px)`}}>
          <Ico k="spark" s={44} c={VIO} w={2.2}/><div style={{fontSize: 30, fontWeight: 700, color: INK, lineHeight: 1.2}}>« … fabrique des emballages sur mesure pour l’agroalimentaire, à Lyon. »</div></div> : null}
      </div>; })() : null}

    {/* D — exemple : « solutions packaging », l'IA n'a rien à citer */}
    {pD > 0 ? (() => { const q = typed('Emballages pour l’agroalimentaire, près de Lyon ?', t, 31.55, 33.4); const scan = P(t, 33.5, 34.5); const none = P(t, 34.6, 34.95);
      return <div style={{opacity: pD}}>
        <div style={{position: 'absolute', left: 0, width: 1080, top: 330, display: 'flex', justifyContent: 'center', opacity: oc(P(t, 28.1, 28.4))}}><Pill c="#FFF" bg={INK} fs={36}>Exemple : un fabricant d’emballages</Pill></div>
        <div style={{position: 'absolute', left: 140, top: 450, width: 800, height: 480, borderRadius: 30, background: '#FFF', border: `4px solid ${INK}`, overflow: 'hidden', opacity: oc(P(t, 28.3, 28.65)), transform: `scale(${0.9 + 0.1 * oc(P(t, 28.3, 28.65))})`}}>
          <div style={{height: 58, background: INK, display: 'flex', alignItems: 'center', gap: 8, padding: '0 18px'}}>{[RED, STAR, GR].map((c) => <div key={c} style={{width: 15, height: 15, borderRadius: 8, background: c}}/>)}<div style={{marginLeft: 16, fontSize: 24, fontWeight: 700, color: '#CFC8E6'}}>site-de-l-entreprise.fr</div></div>
          <div style={{padding: '40px 44px'}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 18}}><Ico k="box" s={80} c={MID} w={1.8}/><div style={{fontSize: 64, fontWeight: 800, color: INK, letterSpacing: '-0.03em'}}>Solutions packaging</div></div>
            <div style={{marginTop: 18, fontSize: 32, fontWeight: 600, color: MID, fontStyle: 'italic'}}>« L’excellence au service de vos projets. »</div>
            {[620, 560].map((w, i) => <div key={i} style={{marginTop: 20, width: w, height: 18, borderRadius: 9, background: '#EFEAE0'}}/>)}</div>
          {scan > 0 && scan < 1 ? <div style={{position: 'absolute', left: 0, right: 0, top: L(60, 470, scan), height: 8, background: VIO, boxShadow: `0 0 30px ${VIO}`, opacity: 0.7}}/> : null}
          {[['agroalimentaire ?', 0], ['Lyon ?', 1]].map(([w, i]) => { const a = P(t, 34.0 + (i as number) * 0.25, 34.3 + (i as number) * 0.25); return a > 0 ? <div key={i as number} style={{position: 'absolute', right: 30, top: 300 + (i as number) * 70, opacity: oc(a), transform: `scale(${0.6 + 0.4 * ob(a)})`}}><Pill c={RED} bg="#FCE9E7" fs={28}>{`« ${w} » : introuvable`}</Pill></div> : null; })}
        </div>
        <div style={{position: 'absolute', left: 90, top: 980, width: 900, opacity: oc(P(t, 31.45, 31.75))}}>
          <div style={{display: 'flex', justifyContent: 'flex-end'}}><div style={{background: INK, color: '#FFF', borderRadius: '26px 26px 6px 26px', padding: '18px 26px', fontSize: 34, fontWeight: 700, minHeight: 42}}>{q}{t < 33.4 && Math.floor(t * 4) % 2 ? '|' : ''}</div></div>
          {none > 0 ? <div style={{marginTop: 20, display: 'flex', alignItems: 'center', gap: 14, background: VIOL, borderRadius: '26px 26px 26px 6px', padding: '18px 24px', width: 720, opacity: oc(none), transform: `translateY(${(1 - oc(none)) * 30}px)`}}>
            <Ico k="spark" s={42} c={VIO} w={2.2}/><div style={{fontSize: 32, fontWeight: 800, color: INK}}>Ce site : <span style={{color: RED}}>rien à citer.</span></div></div> : null}
        </div>
      </div>; })() : null}

    {/* E — l'IA recommande ceux qu'elle peut lire, et comprendre */}
    {pE > 0 ? (() => { const a = P(t, 36.55, 36.9); const b = P(t, 37.35, 37.7);
      return <div style={{opacity: oc(pE)}}>
        <div style={{position: 'absolute', left: 60, width: 960, top: 420, textAlign: 'center', fontSize: 62, fontWeight: 800, color: INK, letterSpacing: '-0.03em', lineHeight: 1.1}}>L’IA recommande<br/>ceux qu’elle peut…</div>
        <div style={{position: 'absolute', left: 0, width: 1080, top: 720, display: 'flex', justifyContent: 'center', gap: 40}}>
          {[['eye', 'lire.', a, VIO], ['bulb', 'comprendre.', b, OR]].map(([k, w, p, c], i) => (p as number) > 0 ? <div key={i} style={{width: 420, height: 460, borderRadius: 40, background: '#FFF', border: `4px solid ${c}`, boxShadow: `0 24px 50px ${c}33`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 24, opacity: oc(p as number), transform: `scale(${0.6 + 0.4 * ob(p as number)})`}}>
            <Ico k={k as string} s={170} c={c as string} w={1.8}/><div style={{fontSize: 64, fontWeight: 800, color: INK, letterSpacing: '-0.03em'}}>{w}</div></div> : <div key={i} style={{width: 420}}/>)}
        </div></div>; })() : null}

    <Cap t={t}/>
  </AbsoluteFill>; };
