import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Logo, OR} from '../lib';
// Réel 60 — « Quelles phrases font fuir les visiteurs de votre site ? » (07/12/2026)
// Mécanique reprise du réel @neilpatel « Never put these on your website » (14,9 k vues en 13 h, ≈ 3× sa moyenne ≈ 4,5 k) :
// une liste de phrases à bannir, chacune remplacée par ce qu'il faut écrire. Nos mots, nos images.
// FORMAT COURT (≈ 35 s). Décor unique : la page d'accueil de l'entreprise, qui se réécrit phrase par phrase.
// Temps = temps réel de audio/r60.wav (voix déjà ×1,05).
export const dur = 34.9;
const INK = '#1F2328', BG = '#F6F4EE', LINE = '#E2DED3', MID = '#7A8088', GR = '#17A34A', RED = '#E5342B', BLUE = '#2F6FEB', OLIVE = '#34401C', STAR = '#F2B01E', GREY = '#D8D4CA', SOFT = '#ECE8DE';
const cl = (x: number) => Math.max(0, Math.min(1, x));
const P = (t: number, a: number, b: number) => cl((t - a) / (b - a));
const oc = (x: number) => 1 - Math.pow(1 - x, 3);
const io = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const ob = (x: number) => { const c = 1.9; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
const L = (a: number, b: number, x: number) => a + (b - a) * x;
const win = (t: number, a: number, b: number, f = 0.25) => P(t, a, a + f) * (1 - P(t, b - f, b));
const typed = (s: string, t: number, a: number, b: number) => s.slice(0, Math.round(s.length * P(t, a, b)));

// ---------- sous-titres ----------
const CAP: [number, number, string, string?][] = [
  [2.6, 4.9, 'Un visiteur décide en quelques secondes s’il reste.', 'quelques secondes'],
  [4.9, 7.75, 'Trois phrases le font partir… sûrement sur votre page d’accueil.', 'Trois phrases'],
  [9.4, 10.45, 'Il le sait, il est dessus.', 'il est dessus'],
  [10.45, 12.7, 'Écrivez ce que vous faites, pour qui, et où.', 'pour qui, et où'],
  [14.65, 16.4, 'Tout le monde le dit, donc personne ne le croit.', 'personne ne le croit'],
  [16.4, 19.0, 'Montrez une preuve : une réalisation, un avis signé.', 'une preuve'],
  [20.8, 21.6, 'Envoyer quoi ?', 'quoi ?'],
  [21.6, 23.9, 'Écrivez ce qu’on obtient.', 'ce qu’on obtient'],
  [23.9, 25.9, 'Chaque phrase doit donner une raison de rester.', 'une raison de rester'],
];
const Cap: React.FC<{t: number}> = ({t}) => { const c = CAP.find((x) => t >= x[0] && t < x[1]); if (!c) return null;
  const [a, , txt, hi] = c; const p = oc(P(t, a, a + 0.2)); const i = hi ? txt.indexOf(hi) : -1;
  return <div style={{position: 'absolute', left: 70, width: 940, top: 1610, textAlign: 'center', fontSize: 52, fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.13, color: INK, opacity: p, transform: `translateY(${(1 - p) * 18}px)`}}>
    {i < 0 ? txt : <>{txt.slice(0, i)}<span style={{color: OR}}>{hi}</span>{txt.slice(i + hi!.length)}</>}</div>; };

const Pill: React.FC<{c: string; bg: string; a?: number; fs?: number; children: React.ReactNode}> = ({c, bg, a = 1, fs = 30, children}) => (
  <div style={{fontSize: fs, fontWeight: 800, color: c, background: bg, borderRadius: 14, padding: '9px 18px', opacity: cl(a), whiteSpace: 'nowrap', transform: `scale(${0.7 + 0.3 * ob(cl(a))})`, display: 'inline-block'}}>{children}</div>);

// cercle au feutre rouge autour d'un élément + pastille numérotée
const Mark: React.FC<{a: number; n?: number; na?: number; c?: string; children: React.ReactNode}> = ({a, n, na = 0, c = RED, children}) => (
  <div style={{position: 'relative', display: 'inline-block'}}>{children}
    {a > 0 ? <svg style={{position: 'absolute', left: -26, top: -18, width: 'calc(100% + 52px)', height: 'calc(100% + 36px)', overflow: 'visible'}} viewBox="0 0 100 100" preserveAspectRatio="none">
      <path d="M50 4 C82 3 98 22 97 50 C96 80 76 97 48 96 C18 95 2 78 3 49 C4 22 22 6 56 7" fill="none" stroke={c} strokeWidth={7} strokeLinecap="round" vectorEffect="non-scaling-stroke" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - oc(a)}/></svg> : null}
    {n && na > 0 ? <div style={{position: 'absolute', left: -46, top: -40, width: 60, height: 60, borderRadius: 30, background: c, color: '#FFF', fontSize: 36, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${ob(cl(na))})`}}>{n}</div> : null}
  </div>);

const Person: React.FC<{x: number; y: number; s?: number; c?: string; walk?: number; o?: number; flip?: boolean}> = ({x, y, s = 1, c = BLUE, walk = 0, o = 1, flip}) => {
  const leg = Math.sin(walk * Math.PI * 2) * 12;
  return <div style={{position: 'absolute', left: x, top: y - Math.abs(Math.sin(walk * Math.PI * 2)) * 6, transform: `scale(${flip ? -s : s}, ${s})`, transformOrigin: '50% 100%', opacity: o}}>
    <svg width={90} height={150} viewBox="0 0 90 150">
      <circle cx={45} cy={26} r={20} fill={c}/>
      <rect x={20} y={52} width={50} height={56} rx={22} fill={c}/>
      <line x1={34} y1={104} x2={34 + leg} y2={142} stroke={c} strokeWidth={13} strokeLinecap="round"/><line x1={56} y1={104} x2={56 - leg} y2={142} stroke={c} strokeWidth={13} strokeLinecap="round"/>
    </svg></div>; };

const Stars: React.FC<{n: number; s?: number}> = ({n, s = 30}) => (
  <div style={{display: 'flex', gap: 4}}>{[0, 1, 2, 3, 4].map((k) => { const f = cl(n - k);
    return <svg key={k} width={s} height={s} viewBox="0 0 24 24"><defs><linearGradient id={`s60${k}`}><stop offset={f} stopColor={STAR}/><stop offset={f} stopColor={GREY}/></linearGradient></defs>
      <path d="M12 2l3 6.6 7.2.8-5.4 4.9 1.5 7.1L12 17.8 5.7 21.4l1.5-7.1L1.8 9.4 9 8.6z" fill={`url(#s60${k})`}/></svg>; })}</div>);

// fenêtre de navigateur
const Browser: React.FC<{x: number; y: number; w: number; s?: number; o?: number; url?: string; children: React.ReactNode}> = ({x, y, w, s = 1, o = 1, url = 'votre-entreprise.fr', children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, transform: `scale(${s})`, transformOrigin: '50% 0%', opacity: o, background: '#FFF', borderRadius: 30, border: `3px solid ${LINE}`, boxShadow: '0 30px 70px #1F232822', overflow: 'hidden'}}>
    <div style={{height: 64, background: SOFT, display: 'flex', alignItems: 'center', gap: 10, padding: '0 22px'}}>
      {['#F26B5B', '#F4C04E', '#5DC26A'].map((c) => <div key={c} style={{width: 16, height: 16, borderRadius: 8, background: c}}/>)}
      <div style={{marginLeft: 16, flex: 1, height: 38, borderRadius: 19, background: '#FFF', fontSize: 22, fontWeight: 600, color: MID, display: 'flex', alignItems: 'center', padding: '0 18px'}}>{url}</div></div>
    <div style={{padding: '26px 36px 34px'}}>{children}</div></div>);

const Nav: React.FC = () => (
  <div style={{display: 'flex', alignItems: 'center', gap: 18, marginBottom: 30}}>
    <div style={{width: 60, height: 60, borderRadius: 16, background: INK}}/>
    <div style={{flex: 1}}/>{[90, 110, 80].map((w, i) => <div key={i} style={{width: w, height: 16, borderRadius: 8, background: SOFT}}/>)}</div>);

// bouton du site : « Envoyer » → « Recevoir mon devis »
const Btn: React.FC<{good: number; fs?: number}> = ({good, fs = 40}) => (
  <div style={{display: 'inline-flex', alignItems: 'center', gap: 14, fontSize: fs, fontWeight: 800, color: '#FFF', background: good > 0.5 ? OR : '#9AA0A6', borderRadius: 18, padding: `${fs * 0.45}px ${fs * 0.9}px`, transform: `scale(${1 + 0.12 * Math.sin(Math.PI * cl(good))})`}}>
    {good > 0.5 ? <>Recevoir mon devis<svg width={fs} height={fs} viewBox="0 0 24 24"><path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="#FFF" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round"/></svg></> : 'Envoyer'}</div>);

// mini-site concurrent
const Mini: React.FC<{x: number; y: number; a: number; dim: number; name: string}> = ({x, y, a, dim, name}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 420, opacity: oc(a) * (1 - 0.55 * dim), transform: `scale(${0.7 + 0.3 * ob(cl(a))})`, filter: `grayscale(${dim})`}}>
    <div style={{background: '#FFF', borderRadius: 22, border: `3px solid ${LINE}`, padding: '18px 22px'}}>
      <div style={{fontSize: 24, fontWeight: 700, color: MID}}>{name}</div>
      <div style={{marginTop: 10, fontSize: 34, fontWeight: 800, color: INK, letterSpacing: '-0.02em', lineHeight: 1.1}}>Les meilleurs<br/>de la région</div></div></div>);

const Chrono: React.FC<{x: number; y: number; t: number; a: number}> = ({x, y, t, a}) => { const ang = (t * 140) % 360; const arc = cl((t - 2.7) / 2.1);
  const r = 70, c = 2 * Math.PI * r;
  return <div style={{position: 'absolute', left: x, top: y, opacity: oc(a), transform: `scale(${0.6 + 0.4 * ob(cl(a))})`}}>
    <svg width={200} height={220} viewBox="0 0 200 220">
      <rect x={88} y={4} width={24} height={22} rx={6} fill={INK}/>
      <circle cx={100} cy={120} r={88} fill="#FFF" stroke={INK} strokeWidth={10}/>
      <circle cx={100} cy={120} r={r} fill="none" stroke={RED} strokeWidth={22} strokeDasharray={`${c * arc} ${c}`} transform="rotate(-90 100 120)" opacity={0.85}/>
      <line x1={100} y1={120} x2={100 + 62 * Math.sin(ang * Math.PI / 180)} y2={120 - 62 * Math.cos(ang * Math.PI / 180)} stroke={INK} strokeWidth={8} strokeLinecap="round"/>
      <circle cx={100} cy={120} r={10} fill={INK}/></svg></div>; };

export const R60: React.FC = () => { const t = useCurrentFrame() / 30;
  // ---------- fin : marque puis appel à l'action (fond vert olive) ----------
  if (t >= 25.85) { const p = oc(P(t, 25.9, 26.3)); const cta = P(t, 30.8, 31.15);
    return <AbsoluteFill style={{fontFamily: 'ID, sans-serif', background: OLIVE}}>
      <AbsoluteFill style={{background: `radial-gradient(90% 50% at 50% 0%, #56662E 0%, ${OLIVE} 62%)`}}/>
      <div style={{position: 'absolute', left: 0, width: 1080, top: 420, display: 'flex', justifyContent: 'center', opacity: p, transform: `translateY(${(1 - p) * -20}px)`}}><div style={{background: BG, borderRadius: 36, padding: '26px 44px'}}><Logo s={66}/></div></div>
      <div style={{position: 'absolute', left: 70, width: 940, top: 650, textAlign: 'center', fontSize: 58, fontWeight: 700, color: BG, lineHeight: 1.2, letterSpacing: '-0.025em', opacity: oc(P(t, 27.2, 27.55))}}>On écrit les pages de votre site<br/>
        <span style={{color: OR, opacity: oc(P(t, 28.9, 29.25))}}>et on pilote son référencement.</span></div>
      <div style={{position: 'absolute', left: 60, width: 960, top: 1100, textAlign: 'center', opacity: oc(cta), transform: `translateY(${(1 - oc(cta)) * 30}px)`}}>
        <div style={{fontSize: 104, fontWeight: 800, color: BG, letterSpacing: '-0.04em', lineHeight: 1}}>Commentez <span style={{color: OR}}>« SEO »</span></div>
        <div style={{fontSize: 54, fontWeight: 600, color: BG, marginTop: 28, lineHeight: 1.2, opacity: oc(P(t, 32.6, 32.95))}}>pour réserver<br/>votre premier échange</div>
      </div></AbsoluteFill>; }

  const hookBig = 1 - P(t, 2.5, 2.9);
  const pA = 1 - P(t, 7.65, 7.95);          // la page d'accueil (1re image → chrono → trois phrases)
  const pD = win(t, 7.75, 12.75);           // 1 : « Bienvenue sur notre site »
  const pE = win(t, 12.7, 19.05);           // 2 : « Les meilleurs de la région »
  const pF = win(t, 19.0, 23.95);           // 3 : bouton « Envoyer »
  const pG = P(t, 23.85, 24.15);            // la page réécrite : il reste

  return <AbsoluteFill style={{fontFamily: 'ID, sans-serif', background: BG, overflow: 'hidden'}}>
    <AbsoluteFill style={{backgroundImage: `linear-gradient(${LINE}66 2px, transparent 2px), linear-gradient(90deg, ${LINE}66 2px, transparent 2px)`, backgroundSize: '60px 60px'}}/>
    {/* question : en entier dès la première image, puis rappel en bandeau */}
    {t < 23.9 ? <div style={{position: 'absolute', left: 50, width: 980, top: L(70, 56, 1 - hookBig), textAlign: 'center', fontWeight: 800, letterSpacing: '-0.035em', color: INK, fontSize: L(40, 80, hookBig), lineHeight: 1.05, opacity: t < 2.9 ? 1 : 0.55}}>
      Quelles phrases<br/><span style={{color: RED}}>font fuir</span> les visiteurs<br/>de votre site ?</div> : null}

    {/* A — la page d'accueil, trois phrases entourées, le visiteur repart */}
    {pA > 0 ? (() => { const go = io(P(t, 0.3, 2.3)); const big = 1 - P(t, 2.5, 2.9);
      const r1 = t < 4.9 ? 1 : P(t, 5.2, 5.6), r2 = t < 4.9 ? 1 : P(t, 5.7, 6.1), r3 = t < 4.9 ? 1 : P(t, 6.2, 6.6);
      const fadeR = t > 4.6 && t < 4.95 ? 0 : 1; const top = L(470, 380, 1 - big);
      return <div style={{opacity: pA}}>
        <Browser x={90} y={top} w={900}>
          <Nav/>
          <Mark a={r1 * fadeR} n={1} na={P(t, 5.2, 5.5)}><div style={{fontSize: 62, fontWeight: 800, color: INK, letterSpacing: '-0.03em', lineHeight: 1.05}}>Bienvenue sur notre site</div></Mark>
          <div style={{height: 20, width: 560, borderRadius: 10, background: SOFT, marginTop: 26}}/>
          <div style={{height: 20, width: 440, borderRadius: 10, background: SOFT, marginTop: 14}}/>
          <div style={{marginTop: 40}}><Mark a={r2 * fadeR} n={2} na={P(t, 5.7, 6.0)}><div style={{fontSize: 36, fontWeight: 800, color: INK, background: '#FFF4D6', border: `3px solid ${STAR}`, borderRadius: 40, padding: '12px 26px'}}>★ Les meilleurs de la région</div></Mark></div>
          <div style={{marginTop: 50, display: 'flex', alignItems: 'center', gap: 30}}>
            <Mark a={r3 * fadeR} n={3} na={P(t, 6.2, 6.5)}><Btn good={0}/></Mark>
            <div style={{flex: 1, height: 150, borderRadius: 18, background: SOFT}}/></div>
        </Browser>
        {/* le visiteur qui repart */}
        {t < 5.0 ? <>
          <Person x={L(470, 900, go)} y={L(1300, 1290, go) - (1 - big) * 60} s={1.15} walk={t * 1.7} c={BLUE} o={1 - P(t, 4.6, 4.95)}/>
          <div style={{position: 'absolute', left: 620, top: 1460 - (1 - big) * 60, transform: 'rotate(-4deg)', opacity: 1 - P(t, 4.6, 4.95)}}><Pill c="#FFF" bg={RED} fs={44}>il repart ←</Pill></div>
        </> : null}
        {/* quelques secondes */}
        {t > 2.6 && t < 5.0 ? <Chrono x={830} y={190} t={t} a={P(t, 2.65, 3.0) * (1 - P(t, 4.7, 5.0))}/> : null}
        {t > 6.6 ? <div style={{position: 'absolute', left: 0, width: 1080, top: 1440, display: 'flex', justifyContent: 'center'}}><Pill c="#FFF" bg={INK} fs={40} a={P(t, 6.6, 6.95)}>votre page d’accueil</Pill></div> : null}
      </div>; })() : null}

    {/* D — « Bienvenue sur notre site » : il le sait → quoi / pour qui / où */}
    {pD > 0 ? (() => { const strike = P(t, 10.4, 10.75); const lines: [string, string, number][] = [['Maintenance de compresseurs', 'quoi', 10.75], ['pour les sites industriels', 'pour qui', 11.7], ['autour de Lyon', 'où', 12.2]];
      return <div style={{opacity: pD}}>
        <div style={{position: 'absolute', left: 0, width: 1080, top: 330, display: 'flex', justifyContent: 'center'}}><Pill c="#FFF" bg={RED} fs={40} a={P(t, 7.8, 8.1)}>phrase n° 1</Pill></div>
        <Browser x={90} y={460} w={900} s={L(0.92, 1, oc(P(t, 7.8, 8.3)))}>
          <div style={{position: 'relative', display: 'inline-block', opacity: 1 - 0.55 * strike}}>
            <div style={{fontSize: 74, fontWeight: 800, color: INK, letterSpacing: '-0.035em', lineHeight: 1.05}}>Bienvenue sur<br/>notre site</div>
            {['24%', '72%'].map((y, k) => <div key={k} style={{position: 'absolute', left: -10, top: y, height: 12, borderRadius: 6, background: RED, width: `${cl(strike * 2 - k) * (k ? 70 : 104)}%`}}/>)}</div>
          <div style={{marginTop: 40, minHeight: 330}}>
            {lines.map(([txt, tag, a], i) => { const p = P(t, a, a + 0.5);
              return p > 0 ? <div key={i} style={{display: 'flex', alignItems: 'center', gap: 20, marginTop: i ? 22 : 0}}>
                <div style={{fontSize: i ? 44 : 50, fontWeight: 800, color: i ? MID : INK, letterSpacing: '-0.025em', whiteSpace: 'nowrap'}}>{typed(txt, t, a, a + 0.45)}</div>
                <div style={{marginLeft: 'auto'}}><Pill c="#FFF" bg={GR} fs={26} a={P(t, a + 0.3, a + 0.55)}>{tag}</Pill></div></div> : null; })}
          </div></Browser>
        {t > 9.4 && t < 10.5 ? <div style={{position: 'absolute', left: 640, top: 1180, opacity: oc(P(t, 9.4, 9.65)) * (1 - P(t, 10.3, 10.5))}}>
          <svg width={110} height={110} viewBox="0 0 24 24"><path d="M5 3l14 8-6 1.6 3.6 6.4-2.6 1.4-3.6-6.4L6 18z" fill={INK} stroke="#FFF" strokeWidth={1.2} strokeLinejoin="round"/></svg>
          <div style={{marginTop: 4, marginLeft: -60}}><Pill c="#FFF" bg={INK} fs={34}>il est déjà dessus</Pill></div></div> : null}
      </div>; })() : null}

    {/* E — « Les meilleurs de la région » : tout le monde le dit → une preuve */}
    {pE > 0 ? (() => { const dim = P(t, 15.5, 16.0); const minis = P(t, 14.65, 14.8) * (1 - P(t, 16.3, 16.6)); const proof = P(t, 16.45, 16.8);
      return <div style={{opacity: pE}}>
        <div style={{position: 'absolute', left: 0, width: 1080, top: 330, display: 'flex', justifyContent: 'center'}}><Pill c="#FFF" bg={RED} fs={40} a={P(t, 12.75, 13.05)}>phrase n° 2</Pill></div>
        {/* la phrase seule, en grand */}
        {t < 14.75 ? <div style={{position: 'absolute', left: 0, width: 1080, top: 680, display: 'flex', justifyContent: 'center', transform: `scale(${L(0.8, 1, ob(P(t, 13.1, 13.5)))})`}}>
          <div style={{fontSize: 64, fontWeight: 800, color: INK, background: '#FFF4D6', border: `4px solid ${STAR}`, borderRadius: 60, padding: '22px 44px', letterSpacing: '-0.03em'}}>★ Les meilleurs de la région</div></div> : null}
        {/* tout le monde le dit */}
        {minis > 0 ? <div style={{opacity: minis}}>
          {([['Concurrent A', 80, 470, 14.75], ['Concurrent B', 580, 470, 14.95], ['Concurrent C', 80, 790, 15.15], ['Concurrent D', 580, 790, 15.35]] as [string, number, number, number][]).map(([n, x, y, a]) =>
            <Mini key={n} x={x} y={y} a={P(t, a, a + 0.3)} dim={dim} name={n}/>)}
          {dim > 0 ? <div style={{position: 'absolute', left: 0, width: 1080, top: 1180, display: 'flex', justifyContent: 'center'}}><Pill c="#FFF" bg={RED} fs={46} a={dim}>personne n’y croit</Pill></div> : null}
        </div> : null}
        {/* une preuve : une réalisation, un avis signé */}
        {proof > 0 ? <div style={{opacity: oc(proof)}}>
          <div style={{position: 'absolute', left: 0, width: 1080, top: 460, textAlign: 'center', fontSize: 64, fontWeight: 800, color: INK, letterSpacing: '-0.03em'}}>Une <span style={{color: GR}}>preuve</span> :</div>
          {(() => { const a = P(t, 17.3, 17.65); return <div style={{position: 'absolute', left: 90, top: 600, width: 440, opacity: oc(a), transform: `translateY(${(1 - oc(a)) * 50}px)`, background: '#FFF', borderRadius: 26, border: `3px solid ${LINE}`, padding: 20, boxSizing: 'border-box'}}>
            <div style={{height: 260, borderRadius: 16, background: '#DCE9F3', position: 'relative', overflow: 'hidden'}}>
              <svg style={{position: 'absolute', left: 0, bottom: 0}} width={400} height={200} viewBox="0 0 400 200"><path d="M0 200V110l70-40v40l70-40v40l70-40v40l70-40V40h40v160z" fill="#8FA9BF"/><rect x={300} y={20} width={22} height={40} fill="#8FA9BF"/></svg></div>
            <div style={{marginTop: 14, fontSize: 34, fontWeight: 800, color: INK}}>Réalisation</div>
            <div style={{fontSize: 24, fontWeight: 600, color: MID}}>photo · client · ce qui a été fait</div></div>; })()}
          {(() => { const a = P(t, 18.25, 18.6); return <div style={{position: 'absolute', left: 560, top: 600, width: 430, opacity: oc(a), transform: `translateY(${(1 - oc(a)) * 50}px)`, background: '#FFF', borderRadius: 26, border: `3px solid ${LINE}`, padding: 26, boxSizing: 'border-box'}}>
            <Stars n={L(0, 5, P(t, 18.4, 19.0))} s={44}/>
            <div style={{marginTop: 20, display: 'flex', flexDirection: 'column', gap: 12}}>{[340, 300, 220].map((w, i) => <div key={i} style={{width: w, height: 18, borderRadius: 9, background: SOFT}}/>)}</div>
            <div style={{marginTop: 22, display: 'flex', alignItems: 'center', gap: 14}}>
              <div style={{width: 62, height: 62, borderRadius: 31, background: '#F5E3C8'}}/>
              <div><div style={{fontSize: 28, fontWeight: 800, color: INK}}>Avis signé</div><div style={{fontSize: 22, fontWeight: 600, color: MID}}>nom · fonction · entreprise</div></div></div></div>; })()}
          <div style={{position: 'absolute', left: 0, width: 1080, top: 1140, display: 'flex', justifyContent: 'center'}}><Pill c="#FFF" bg={GR} fs={44} a={P(t, 18.6, 18.9)}>ça, on le croit</Pill></div>
        </div> : null}
      </div>; })() : null}

    {/* F — le bouton « Envoyer » : envoyer quoi ? → « Recevoir mon devis » */}
    {pF > 0 ? (() => { const q = P(t, 20.8, 21.1) * (1 - P(t, 22.6, 22.9)); const good = P(t, 22.85, 23.2);
      return <div style={{opacity: pF}}>
        <div style={{position: 'absolute', left: 0, width: 1080, top: 330, display: 'flex', justifyContent: 'center'}}><Pill c="#FFF" bg={RED} fs={40} a={P(t, 19.05, 19.35)}>phrase n° 3</Pill></div>
        {/* formulaire */}
        <div style={{position: 'absolute', left: 140, top: 470, width: 800, background: '#FFF', borderRadius: 30, border: `3px solid ${LINE}`, padding: 40, boxSizing: 'border-box', opacity: oc(P(t, 19.05, 19.4))}}>
          <div style={{fontSize: 36, fontWeight: 800, color: INK}}>Contact</div>
          {['Nom', 'E-mail', 'Votre besoin'].map((l, i) => <div key={l} style={{marginTop: 18, height: i === 2 ? 120 : 64, borderRadius: 14, border: `3px solid ${LINE}`, fontSize: 26, fontWeight: 600, color: MID, padding: '14px 18px', boxSizing: 'border-box'}}>{l}</div>)}
          <div style={{marginTop: 34, display: 'flex', justifyContent: 'center'}}><Mark a={P(t, 19.6, 20.1) * (1 - good)} c={RED}><Btn good={good} fs={52}/></Mark></div>
        </div>
        {q > 0 ? [[-300, -60, -14, 0], [300, -90, 12, 0.08], [-250, 90, 8, 0.16], [280, 80, -10, 0.24]].map(([dx, dy, r, d], i) => { const a = P(t, 20.85 + d, 21.15 + d) * (1 - P(t, 22.6, 22.9));
          return <div key={i} style={{position: 'absolute', left: 500 + dx, top: 1040 + dy, fontSize: 110, fontWeight: 800, color: RED, opacity: oc(a), transform: `rotate(${r}deg) scale(${ob(cl(a))})`}}>?</div>; }) : null}
        {t > 21.6 ? <div style={{position: 'absolute', left: 0, width: 1080, top: 1300, display: 'flex', justifyContent: 'center'}}><Pill c="#FFF" bg={good > 0.5 ? GR : INK} fs={42} a={P(t, 21.65, 21.95)}>{good > 0.5 ? 'le client sait ce qu’il obtient' : 'qu’est-ce que j’obtiens ?'}</Pill></div> : null}
      </div>; })() : null}

    {/* G — la page réécrite : le visiteur reste */}
    {pG > 0 ? (() => { const come = io(P(t, 24.2, 25.2));
      return <div style={{opacity: oc(pG)}}>
        <Browser x={90} y={250} w={900} s={L(0.94, 1, oc(pG))}>
          <Nav/>
          <div style={{fontSize: 56, fontWeight: 800, color: INK, letterSpacing: '-0.03em', lineHeight: 1.06}}>Maintenance de compresseurs</div>
          <div style={{fontSize: 40, fontWeight: 700, color: MID, marginTop: 10}}>pour les sites industriels, autour de Lyon</div>
          <div style={{marginTop: 34, display: 'flex', gap: 16}}>
            <div style={{flex: 1, height: 150, borderRadius: 16, background: '#DCE9F3'}}/><div style={{flex: 1, height: 150, borderRadius: 16, background: '#F5E3C8'}}/>
            <div style={{flex: 1, borderRadius: 16, background: '#FFF8E6', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Stars n={5} s={30}/></div></div>
          <div style={{marginTop: 36}}><Btn good={1} fs={44}/></div>
        </Browser>
        <Person x={L(1000, 640, come)} y={1180} s={1.2} walk={come < 1 ? t * 1.7 : 0} c={BLUE} flip/>
        <div style={{position: 'absolute', left: 260, top: 1260, transform: 'rotate(-3deg)'}}><Pill c="#FFF" bg={GR} fs={48} a={P(t, 25.0, 25.3)}>il reste ✓</Pill></div>
      </div>; })() : null}

    <Cap t={t}/>
  </AbsoluteFill>; };
