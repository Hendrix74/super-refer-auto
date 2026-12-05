import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Logo, OR} from '../lib';
// Réel 58 — « Pourquoi vos prospects partent chez un concurrent moins bon que vous ? » (05/12/2026)
// Mécanique reprise du réel @neilpatel du 30/11 « Most businesses don't lose customers to competitors. They lose them to the small stuff »
// (9 k vues ≈ 2× sa moyenne, 29 commentaires) : ce ne sont pas les concurrents, ce sont les petits détails → transposé au site sur téléphone.
// FORMAT COURT (30 s, test après R57 à 0 vue) : un seul décor qui évolue = le téléphone du prospect ; 3 détails = 3 départs comptés.
// Temps = temps réel de audio/r58.wav (voix déjà ×1,05).
export const dur = 31.0;
const INK = '#1F1A17', BG = '#FBF6EE', LINE = '#E8DECF', MID = '#8A7F73', GR = '#1E9E5A', RED = '#E2382D', BLUE = '#2F6FEB', CHOC = '#2B1D16', STAR = '#F2B01E';
const cl = (x: number) => Math.max(0, Math.min(1, x));
const P = (t: number, a: number, b: number) => cl((t - a) / (b - a));
const oc = (x: number) => 1 - Math.pow(1 - x, 3);
const io = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const ob = (x: number) => { const c = 1.9; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
const L = (a: number, b: number, x: number) => a + (b - a) * x;
const win = (t: number, a: number, b: number, f = 0.25) => P(t, a, a + f) * (1 - P(t, b - f, b));

// ---------- sous-titres ----------
const CAP: [number, number, string, string?][] = [
  [2.8, 4.15, 'Souvent, ce n’est pas le prix.', 'pas le prix'],
  [4.15, 5.5, 'C’est un petit détail.', 'petit détail'],
  [5.5, 8.1, 'Ce soir, ouvrez votre site sur votre téléphone.', 'sur votre téléphone'],
  [8.1, 9.25, 'Il met du temps à s’afficher ?', 'du temps'],
  [9.25, 10.1, 'Le prospect repart.', 'repart'],
  [10.1, 12.12, 'Votre numéro ne s’appelle pas d’un simple toucher ?', 'd’un simple toucher'],
  [12.12, 12.8, 'Il repart.', 'repart'],
  [12.8, 14.7, 'Votre formulaire demande dix informations ?', 'dix informations'],
  [14.7, 15.4, 'Il repart.', 'repart'],
  [15.4, 18.4, 'Et Google aussi mesure la vitesse de votre site sur téléphone.', 'la vitesse'],
  [18.4, 21.2, 'Réglez ces trois détails avant de payer un clic de plus.', 'trois détails'],
];
const Cap: React.FC<{t: number}> = ({t}) => { const c = CAP.find((x) => t >= x[0] && t < x[1]); if (!c) return null;
  const [a, , txt, hi] = c; const p = oc(P(t, a, a + 0.2)); const i = hi ? txt.indexOf(hi) : -1;
  return <div style={{position: 'absolute', left: 70, width: 940, top: 1600, textAlign: 'center', fontSize: 52, fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.13, color: INK, opacity: p, transform: `translateY(${(1 - p) * 18}px)`}}>
    {i < 0 ? txt : <>{txt.slice(0, i)}<span style={{color: OR}}>{hi}</span>{txt.slice(i + hi!.length)}</>}</div>; };

const Pill: React.FC<{c: string; bg: string; a?: number; fs?: number; children: React.ReactNode}> = ({c, bg, a = 1, fs = 30, children}) => (
  <div style={{fontSize: fs, fontWeight: 800, color: c, background: bg, borderRadius: 14, padding: '9px 18px', opacity: a, whiteSpace: 'nowrap', transform: `scale(${0.7 + 0.3 * ob(cl(a))})`, display: 'inline-block'}}>{children}</div>);

const Check: React.FC<{a: number; s?: number}> = ({a, s = 50}) => (
  <div style={{width: s, height: s, borderRadius: s / 2, background: GR, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${oc(cl(a)) * (1 + 0.3 * Math.sin(Math.PI * cl(a)))})`, flexShrink: 0}}>
    <svg width={s * 0.6} height={s * 0.6} viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#FFF" strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="24" strokeDashoffset={24 * (1 - oc(a))}/></svg></div>);

// ---------- le prospect (petit personnage) ----------
const Person: React.FC<{x: number; y: number; s?: number; c?: string; walk?: number; o?: number}> = ({x, y, s = 1, c = BLUE, walk = 0, o = 1}) => {
  const leg = Math.sin(walk * Math.PI * 2) * 12;
  return <div style={{position: 'absolute', left: x, top: y - Math.abs(Math.sin(walk * Math.PI * 2)) * 6, transform: `scale(${s})`, transformOrigin: '50% 100%', opacity: o}}>
    <svg width={90} height={150} viewBox="0 0 90 150">
      <circle cx={45} cy={26} r={20} fill={c}/>
      <rect x={20} y={52} width={50} height={56} rx={22} fill={c}/>
      <line x1={34} y1={104} x2={34 + leg} y2={142} stroke={c} strokeWidth={13} strokeLinecap="round"/><line x1={56} y1={104} x2={56 - leg} y2={142} stroke={c} strokeWidth={13} strokeLinecap="round"/>
    </svg></div>; };

const Spinner: React.FC<{t: number; s?: number; c?: string}> = ({t, s = 110, c = MID}) => (
  <svg width={s} height={s} viewBox="0 0 50 50" style={{transform: `rotate(${t * 400}deg)`}}><circle cx={25} cy={25} r={19} fill="none" stroke="#EDE6DA" strokeWidth={6}/><path d="M25 6a19 19 0 0 1 19 19" fill="none" stroke={c} strokeWidth={6} strokeLinecap="round"/></svg>);

// ---------- écran du téléphone ----------
type Mode = 'load' | 'num' | 'form' | 'ok';
const Screen: React.FC<{t: number; mode: Mode; m0: number}> = ({t, mode, m0}) => {
  if (mode === 'load') { const pr = 0.12 + 0.18 * P(t, m0, m0 + 6);
    return <div style={{padding: 26}}>
      <div style={{height: 26, width: 220, borderRadius: 13, background: '#EFE8DC'}}/>
      <div style={{marginTop: 26, height: 220, borderRadius: 22, background: '#F4EEE4', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Spinner t={t}/></div>
      {[300, 250, 280].map((w, i) => <div key={i} style={{marginTop: 18, width: w, height: 18, borderRadius: 9, background: '#F1EBE0'}}/>)}
      <div style={{position: 'absolute', left: 26, right: 26, bottom: 40}}><div style={{fontSize: 22, fontWeight: 700, color: MID, marginBottom: 8}}>Chargement…</div>
        <div style={{height: 14, borderRadius: 7, background: '#EFE8DC'}}><div style={{width: `${pr * 100}%`, height: 14, borderRadius: 7, background: RED}}/></div></div>
    </div>; }
  if (mode === 'num') { const tap = (k: number) => Math.sin(Math.PI * P(t, m0 + k, m0 + k + 0.35));
    return <div style={{padding: 26}}>
      <div style={{fontSize: 30, fontWeight: 800, color: INK}}>Contact</div>
      {[310, 260].map((w, i) => <div key={i} style={{marginTop: 18, width: w, height: 18, borderRadius: 9, background: '#F1EBE0'}}/>)}
      <div style={{marginTop: 40, fontSize: 22, fontWeight: 700, color: MID}}>Téléphone</div>
      <div style={{position: 'relative', marginTop: 8, fontSize: 40, fontWeight: 600, color: INK, letterSpacing: '0.02em'}}>04 •• •• •• ••
        {[0.25, 0.95].map((k, i) => tap(k) > 0 ? <div key={i} style={{position: 'absolute', left: 110, top: 26, width: 30 + 120 * (1 - tap(k)), height: 30 + 120 * (1 - tap(k)), marginLeft: -60 * (1 - tap(k)), marginTop: -60 * (1 - tap(k)), borderRadius: 999, border: `4px solid ${BLUE}`, opacity: tap(k)}}/> : null)}</div>
      <div style={{marginTop: 14, fontSize: 24, fontWeight: 800, color: RED, opacity: oc(P(t, m0 + 1.2, m0 + 1.5))}}>… rien ne se passe</div>
      {[290, 300, 220].map((w, i) => <div key={i} style={{marginTop: 18, width: w, height: 18, borderRadius: 9, background: '#F1EBE0'}}/>)}
    </div>; }
  if (mode === 'form') { const sc = io(P(t, m0 + 0.3, m0 + 2.0)) * 620;
    const fields = ['Nom', 'Prénom', 'Société', 'Fonction', 'E-mail', 'Téléphone', 'Adresse', 'Code postal', 'Effectif', 'Budget'];
    return <div style={{padding: 26, transform: `translateY(${-sc}px)`}}>
      <div style={{fontSize: 30, fontWeight: 800, color: INK}}>Demande de devis</div>
      {fields.map((f, i) => <div key={i} style={{marginTop: 14}}><div style={{fontSize: 20, fontWeight: 700, color: MID}}>{f} *</div><div style={{height: 46, borderRadius: 12, border: `3px solid ${LINE}`, background: '#FFF'}}/></div>)}
    </div>; }
  return <div style={{padding: 26}}>
    <div style={{fontSize: 30, fontWeight: 800, color: INK}}>votre-site.fr</div>
    <div style={{marginTop: 20, height: 180, borderRadius: 22, background: '#EAF6EF'}}/>
    <div style={{marginTop: 24, height: 70, borderRadius: 18, background: GR, color: '#FFF', fontSize: 30, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>Appeler</div>
    <div style={{marginTop: 16, height: 70, borderRadius: 18, border: `3px solid ${GR}`, color: GR, fontSize: 28, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>Devis en 3 champs</div>
  </div>; };

const Phone: React.FC<{x: number; y: number; s?: number; t: number; mode: Mode; m0: number; o?: number}> = ({x, y, s = 1, t, mode, m0, o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 420, height: 820, transform: `scale(${s})`, transformOrigin: '50% 0%', opacity: o}}>
    <div style={{position: 'absolute', inset: 0, borderRadius: 64, background: INK, boxShadow: '0 30px 70px #1F1A1733'}}/>
    <div style={{position: 'absolute', left: 18, top: 18, right: 18, bottom: 18, borderRadius: 48, background: '#FFF', overflow: 'hidden'}}>
      <div style={{height: 62, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><div style={{width: 120, height: 30, borderRadius: 15, background: INK}}/></div>
      <div style={{position: 'relative', height: 722, overflow: 'hidden'}}><Screen t={t} mode={mode} m0={m0}/></div></div></div>);

const Chrono: React.FC<{t: number; t0: number; a: number}> = ({t, t0, a}) => { const s = Math.max(0, t - t0) * 1.6 + 1;
  return <div style={{display: 'flex', alignItems: 'center', gap: 10, background: '#FFF', border: `4px solid ${RED}`, borderRadius: 20, padding: '8px 18px', opacity: a, transform: `scale(${0.7 + 0.3 * ob(cl(a))})`}}>
    <svg width={44} height={44} viewBox="0 0 24 24"><circle cx={12} cy={13} r={8} fill="none" stroke={RED} strokeWidth={2.4}/><path d="M12 13V9M10 3h4" stroke={RED} strokeWidth={2.4} strokeLinecap="round"/><path d={`M12 13l${(3.5 * Math.sin(t * 6)).toFixed(2)} ${(-3.5 * Math.cos(t * 6)).toFixed(2)}`} stroke={RED} strokeWidth={2.4} strokeLinecap="round"/></svg>
    <div style={{fontSize: 40, fontWeight: 800, color: RED, fontVariantNumeric: 'tabular-nums'}}>{`0:0${Math.min(9, Math.floor(s))}`}</div></div>; };

// ---------- départs comptés (1, 2, 3) ----------
const Departs: React.FC<{t: number}> = ({t}) => { const at = [9.3, 12.17, 14.78];
  return <div style={{position: 'absolute', left: 760, top: 470, display: 'flex', flexDirection: 'column', gap: 26}}>
    {['lent', 'numéro', 'formulaire'].map((l, i) => { const a = P(t, at[i], at[i] + 0.35);
      return <div key={i} style={{display: 'flex', alignItems: 'center', gap: 14, opacity: 0.25 + 0.75 * oc(a)}}>
        <div style={{width: 74, height: 74, borderRadius: 37, background: a > 0 ? RED : '#EDE5D8', color: '#FFF', fontSize: 40, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${1 + 0.25 * Math.sin(Math.PI * a)})`}}>{i + 1}</div>
        <div style={{fontSize: 32, fontWeight: 800, color: a > 0 ? INK : MID}}>{l}</div></div>; })}
  </div>; };

export const R58: React.FC = () => { const t = useCurrentFrame() / 30;
  // ---------- fin : marque puis appel à l'action (fond brun chocolat) ----------
  if (t >= 21.3) { const p = oc(P(t, 21.35, 21.75)); const cta = P(t, 25.95, 26.3);
    return <AbsoluteFill style={{fontFamily: 'ID, sans-serif', background: CHOC}}>
      <AbsoluteFill style={{background: `radial-gradient(90% 50% at 50% 0%, #5A3A26 0%, ${CHOC} 62%)`}}/>
      <div style={{position: 'absolute', left: 0, width: 1080, top: 420, display: 'flex', justifyContent: 'center', opacity: p, transform: `translateY(${(1 - p) * -20}px)`}}><div style={{background: BG, borderRadius: 36, padding: '26px 44px'}}><Logo s={66}/></div></div>
      <div style={{position: 'absolute', left: 70, width: 940, top: 650, textAlign: 'center', fontSize: 58, fontWeight: 700, color: BG, lineHeight: 1.2, letterSpacing: '-0.025em', opacity: oc(P(t, 22.2, 22.55))}}>On construit votre site<br/>
        <span style={{color: OR, opacity: oc(P(t, 24.0, 24.35))}}>et on pilote son référencement.</span></div>
      <div style={{position: 'absolute', left: 60, width: 960, top: 1100, textAlign: 'center', opacity: oc(cta), transform: `translateY(${(1 - oc(cta)) * 30}px)`}}>
        <div style={{fontSize: 104, fontWeight: 800, color: BG, letterSpacing: '-0.04em', lineHeight: 1}}>Commentez <span style={{color: OR}}>« SEO »</span></div>
        <div style={{fontSize: 54, fontWeight: 600, color: BG, marginTop: 28, lineHeight: 1.2, opacity: oc(P(t, 27.9, 28.25))}}>pour réserver<br/>votre premier échange</div>
      </div></AbsoluteFill>; }

  const hookBig = 1 - P(t, 2.6, 3.0);
  const pA = 1 - P(t, 2.7, 2.95);            // 1re image : le téléphone qui charge, le prospect file chez le concurrent
  const pB = win(t, 2.75, 5.5);              // pas le prix → un petit détail
  const pD = win(t, 5.45, 15.4);             // le téléphone : ce soir, puis les 3 détails
  const pE = win(t, 15.35, 18.45);           // Google mesure la vitesse
  const pF = P(t, 18.4, 18.65);              // 3 détails réglés, clic payant en pause

  return <AbsoluteFill style={{fontFamily: 'ID, sans-serif', background: BG, overflow: 'hidden'}}>
    <AbsoluteFill style={{backgroundImage: `linear-gradient(${LINE}66 2px, transparent 2px), linear-gradient(90deg, ${LINE}66 2px, transparent 2px)`, backgroundSize: '60px 60px'}}/>
    {/* question : en entier dès la première image, puis rappel en bandeau */}
    {t < 18.4 ? <div style={{position: 'absolute', left: 50, width: 980, top: L(70, 60, 1 - hookBig), textAlign: 'center', fontWeight: 800, letterSpacing: '-0.035em', color: INK, fontSize: L(40, 72, hookBig), lineHeight: 1.06, opacity: t < 3 ? 1 : 0.55}}>
      Pourquoi vos prospects<br/>partent chez <span style={{color: RED}}>un concurrent</span><br/>moins bon que vous ?</div> : null}

    {/* A — 1re image : votre site qui charge, chrono rouge, le prospect part chez le concurrent */}
    {pA > 0 ? (() => { const go = io(P(t, 0.9, 2.3));
      return <div style={{opacity: pA}}>
        <Phone x={90} y={390} s={1.02} t={t} mode="load" m0={0}/>
        <div style={{position: 'absolute', left: 150, top: 330}}><Chrono t={t} t0={0} a={1}/></div>
        <div style={{position: 'absolute', left: 620, top: 560, width: 380, borderRadius: 30, background: '#FFF', border: `3px solid ${LINE}`, boxShadow: '0 20px 50px #1F1A1722', padding: '22px 24px', boxSizing: 'border-box'}}>
          <div style={{fontSize: 26, fontWeight: 700, color: MID}}>Concurrent</div>
          <div style={{marginTop: 6, display: 'flex', gap: 3}}>{[0, 1, 2].map((k) => <div key={k} style={{width: 22, height: 22, borderRadius: 11, background: STAR}}/>)}{[3, 4].map((k) => <div key={k} style={{width: 22, height: 22, borderRadius: 11, background: '#E8E0D2'}}/>)}</div>
          <div style={{marginTop: 18, height: 64, borderRadius: 16, background: GR, color: '#FFF', fontSize: 28, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>Appeler</div></div>
        <svg style={{position: 'absolute', left: 470, top: 900}} width={300} height={140} viewBox="0 0 300 140"><path d="M10 120 Q150 0 290 60" fill="none" stroke={RED} strokeWidth={8} strokeDasharray="18 14" strokeLinecap="round"/><path d="M262 40l30 22-34 14" fill="none" stroke={RED} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round"/></svg>
        <Person x={L(420, 760, go)} y={L(1070, 900, go)} walk={t * 1.6} c={BLUE}/>
        <div style={{position: 'absolute', left: 560, top: 1120, transform: 'rotate(-4deg)'}}><Pill c="#FFF" bg={RED} fs={36} a={1}>parti chez le concurrent</Pill></div>
      </div>; })() : null}

    {/* B — ce n'est pas le prix → c'est un petit détail */}
    {pB > 0 ? (() => { const cross = oc(P(t, 3.35, 3.7)); const lens = oc(P(t, 4.2, 4.6)); const tag = 1 - P(t, 4.05, 4.3);
      return <div style={{opacity: pB}}>
        {tag > 0 ? <div style={{position: 'absolute', left: 290, top: 560, width: 500, height: 330, opacity: tag, transform: `rotate(-6deg) scale(${0.8 + 0.2 * ob(P(t, 2.85, 3.2))})`}}>
          <div style={{position: 'absolute', inset: 0, borderRadius: 40, background: '#FFF', border: `6px solid ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            <div style={{position: 'absolute', left: 40, top: 40, width: 40, height: 40, borderRadius: 20, border: `6px solid ${INK}`}}/>
            <div style={{fontSize: 120, fontWeight: 800, color: INK, letterSpacing: '-0.04em'}}>Prix</div></div>
          <svg style={{position: 'absolute', left: -30, top: -30}} width={560} height={390} viewBox="0 0 560 390"><path d="M30 360L530 30" stroke={RED} strokeWidth={22} strokeLinecap="round" strokeDasharray="610" strokeDashoffset={610 * (1 - cross)}/></svg></div> : null}
        {lens > 0 ? <div style={{position: 'absolute', left: 0, width: 1080, top: 520, display: 'flex', justifyContent: 'center', opacity: lens}}>
          <div style={{position: 'relative', width: 520, height: 520}}>
            <div style={{position: 'absolute', left: 30, top: 30, width: 400, height: 400, borderRadius: 200, border: `18px solid ${INK}`, background: '#FFFFFFCC', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${0.6 + 0.4 * ob(lens)})`}}>
              <div style={{width: L(8, 120, oc(P(t, 4.45, 5.0))), height: L(8, 120, oc(P(t, 4.45, 5.0))), borderRadius: 999, background: RED, boxShadow: `0 0 0 ${16 * Math.sin(Math.PI * P(t, 4.6, 5.3))}px ${RED}33`}}/></div>
            <div style={{position: 'absolute', left: 370, top: 370, width: 170, height: 46, borderRadius: 23, background: INK, transform: 'rotate(45deg)', transformOrigin: '0 50%'}}/></div></div> : null}
      </div>; })() : null}

    {/* D — le téléphone : ce soir, puis 3 détails = 3 départs */}
    {pD > 0 ? (() => { const mode: Mode = t < 9.95 ? 'load' : t < 12.7 ? 'num' : 'form'; const m0 = t < 9.95 ? 8.1 : t < 12.7 ? 10.15 : 12.85;
      const enter = oc(P(t, 5.5, 6.0)); const moon = win(t, 5.55, 8.1, 0.3); const toLeft = io(P(t, 7.9, 8.4));
      const leave = (a: number) => io(P(t, a, a + 0.75));
      const exits = [9.3, 12.17, 14.78];
      return <div style={{opacity: pD}}>
        <Phone x={L(330, 170, toLeft)} y={L(520, 420, toLeft) + (1 - enter) * 300} s={L(1.0, 1.0, toLeft)} t={t} mode={mode} m0={m0} o={enter}/>
        {moon > 0 ? <div style={{position: 'absolute', left: 800, top: 420, opacity: moon, transform: `rotate(${-10 + 10 * oc(moon)}deg)`}}>
          <svg width={160} height={160} viewBox="0 0 24 24"><path d="M20 14.5A8 8 0 019.5 4a8 8 0 1010.5 10.5z" fill={STAR}/></svg>
          <div style={{marginTop: 8, textAlign: 'center'}}><Pill c="#FFF" bg={INK} fs={32}>ce soir</Pill></div></div> : null}
        {t > 8.1 && t < 9.95 ? <div style={{position: 'absolute', left: 240, top: 330}}><Chrono t={t} t0={8.1} a={P(t, 8.15, 8.4)}/></div> : null}
        {t > 8.2 ? <Departs t={t}/> : null}
        {exits.map((a, i) => { const l = leave(a); return t > a - 0.05 && t < a + 1.1 ? <div key={i}>
          <Person x={L(400, 900, l)} y={1180} walk={t * 2} c={BLUE} o={1 - P(t, a + 0.75, a + 1.0)}/>
          <div style={{position: 'absolute', left: 620, top: 1350, transform: 'rotate(-3deg)'}}><Pill c="#FFF" bg={RED} fs={38} a={P(t, a, a + 0.25) * (1 - P(t, a + 0.8, a + 1.0))}>il repart</Pill></div></div> : null; })}
      </div>; })() : null}

    {/* E — Google mesure la vitesse sur téléphone : jauge qui tombe dans le rouge */}
    {pE > 0 ? (() => { const g = io(P(t, 16.5, 17.6)); const ang = L(-70, -150, g) + 4 * Math.sin(t * 20) * (1 - P(t, 17.6, 17.8)) * (t > 16.5 ? 1 : 0);
      return <div style={{opacity: pE}}>
        <div style={{position: 'absolute', left: 0, width: 1080, top: 400, display: 'flex', justifyContent: 'center', opacity: oc(P(t, 15.4, 15.7))}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 14, background: '#FFF', border: `3px solid ${LINE}`, borderRadius: 22, padding: '14px 26px'}}>
            <svg width={50} height={50} viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6" fill="none" stroke={BLUE} strokeWidth={2.4}/><path d="M15 15l5.5 5.5" stroke={BLUE} strokeWidth={2.4} strokeLinecap="round"/></svg>
            <div style={{fontSize: 40, fontWeight: 800, color: INK}}>Google</div></div></div>
        <div style={{position: 'absolute', left: 140, top: 560, width: 800, height: 480}}>
          <svg width={800} height={480} viewBox="0 0 800 480">
            <path d="M80 420 A320 320 0 0 1 186 182" fill="none" stroke={RED} strokeWidth={56}/>
            <path d="M186 182 A320 320 0 0 1 614 182" fill="none" stroke={STAR} strokeWidth={56}/>
            <path d="M614 182 A320 320 0 0 1 720 420" fill="none" stroke={GR} strokeWidth={56}/>
            <g transform={`translate(400 420) rotate(${ang})`}><path d="M0 -14 L290 0 L0 14z" fill={INK}/></g><circle cx={400} cy={420} r={30} fill={INK}/>
          </svg>
          <div style={{position: 'absolute', left: 0, width: 800, top: 470, textAlign: 'center', fontSize: 40, fontWeight: 800, color: MID}}>vitesse sur mobile</div></div>
        <div style={{position: 'absolute', left: 0, width: 1080, top: 1180, display: 'flex', justifyContent: 'center'}}><Pill c="#FFF" bg={RED} fs={40} a={P(t, 17.6, 17.9)}>trop lent</Pill></div>
      </div>; })() : null}

    {/* F — les 3 détails réglés, avant le prochain clic payant */}
    {pF > 0 ? (() => { const items: [string, number][] = [['Site rapide sur téléphone', 18.6], ['Numéro qui s’appelle d’un toucher', 18.95], ['Formulaire court', 19.3]]; const coin = P(t, 19.9, 20.3);
      return <div style={{opacity: oc(pF)}}>
        <div style={{position: 'absolute', left: 60, width: 960, top: 150, textAlign: 'center', fontSize: 66, fontWeight: 800, color: INK, letterSpacing: '-0.03em', lineHeight: 1.08}}>Avant de payer<br/><span style={{color: OR}}>un clic de plus :</span></div>
        <div style={{position: 'absolute', left: 110, top: 460, width: 860, display: 'flex', flexDirection: 'column', gap: 24}}>
          {items.map(([l, a], i) => { const p = P(t, a, a + 0.3); return <div key={i} style={{display: 'flex', alignItems: 'center', gap: 24, padding: '24px 28px', borderRadius: 26, background: '#FFF', border: `3px solid ${p > 0.5 ? '#BFE3CD' : LINE}`, opacity: 0.3 + 0.7 * oc(p), transform: `translateX(${(1 - oc(p)) * 60}px)`}}>
            <Check a={P(t, a + 0.1, a + 0.45)} s={70}/><div style={{fontSize: 42, fontWeight: 800, color: INK}}>{l}</div></div>; })}</div>
        {coin > 0 ? <div style={{position: 'absolute', left: 0, width: 1080, top: 1020, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 26, opacity: oc(coin), transform: `scale(${0.7 + 0.3 * ob(coin)})`}}>
          <div style={{width: 170, height: 170, borderRadius: 85, background: STAR, border: `8px solid #D99A10`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 40, fontWeight: 800, color: '#7A5200'}}>clic</div>
          <div style={{display: 'flex', gap: 14}}>{[0, 1].map((k) => <div key={k} style={{width: 34, height: 120, borderRadius: 10, background: INK}}/>)}</div>
          <div style={{fontSize: 44, fontWeight: 800, color: INK}}>clic payant :<br/><span style={{color: MID}}>après.</span></div></div> : null}
      </div>; })() : null}

    <Cap t={t}/>
  </AbsoluteFill>; };
