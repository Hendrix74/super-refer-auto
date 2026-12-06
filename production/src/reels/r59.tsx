import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Logo, OR} from '../lib';
// Réel 59 — « Comment avoir plus de clients quand le bouche-à-oreille ne suffit plus ? » (06/12/2026)
// Mécanique reprise des réels @neilpatel « Word of mouth shouldn't be your only door » (≈ 6 k vues, au-dessus de sa moyenne ≈ 4,5 k)
// et « people find you, skip the click, come back later by typing your name » : le bouche-à-oreille passe maintenant par Google.
// FORMAT COURT (≈ 37 s, après R58 à 31 s = 17 vues en 20 h contre 1 pour R57 à 49 s). Décor : le téléphone du prospect + la recommandation.
// Temps = temps réel de audio/r59.wav (voix déjà ×1,05).
export const dur = 37.2;
const INK = '#1C2321', BG = '#F7F3EA', LINE = '#E3DCCD', MID = '#7C8682', GR = '#17A34A', RED = '#E5342B', BLUE = '#2F6FEB', TEAL = '#0E4A4F', STAR = '#F2B01E', GREY = '#D9D3C6';
const cl = (x: number) => Math.max(0, Math.min(1, x));
const P = (t: number, a: number, b: number) => cl((t - a) / (b - a));
const oc = (x: number) => 1 - Math.pow(1 - x, 3);
const io = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const ob = (x: number) => { const c = 1.9; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
const L = (a: number, b: number, x: number) => a + (b - a) * x;
const win = (t: number, a: number, b: number, f = 0.25) => P(t, a, a + f) * (1 - P(t, b - f, b));

// ---------- sous-titres ----------
const CAP: [number, number, string, string?][] = [
  [2.9, 5.55, 'Faites un test, ce soir, sur votre téléphone.', 'ce soir'],
  [5.55, 7.8, 'Tapez le nom de votre entreprise sur Google.', 'le nom de votre entreprise'],
  [7.8, 11.1, 'C’est ce que fait un prospect quand un client vous recommande.', 'un client vous recommande'],
  [11.1, 14.85, 'Trois avis, un vieux site, aucune réalisation…', 'aucune réalisation'],
  [14.85, 15.95, '… il appelle quelqu’un d’autre.', 'quelqu’un d’autre'],
  [15.95, 17.45, 'Le bouche-à-oreille ne s’arrête pas.', 'ne s’arrête pas'],
  [17.45, 18.55, 'Il se perd en route.', 'en route'],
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

const Person: React.FC<{x: number; y: number; s?: number; c?: string; walk?: number; o?: number}> = ({x, y, s = 1, c = BLUE, walk = 0, o = 1}) => {
  const leg = Math.sin(walk * Math.PI * 2) * 12;
  return <div style={{position: 'absolute', left: x, top: y - Math.abs(Math.sin(walk * Math.PI * 2)) * 6, transform: `scale(${s})`, transformOrigin: '50% 100%', opacity: o}}>
    <svg width={90} height={150} viewBox="0 0 90 150">
      <circle cx={45} cy={26} r={20} fill={c}/>
      <rect x={20} y={52} width={50} height={56} rx={22} fill={c}/>
      <line x1={34} y1={104} x2={34 + leg} y2={142} stroke={c} strokeWidth={13} strokeLinecap="round"/><line x1={56} y1={104} x2={56 - leg} y2={142} stroke={c} strokeWidth={13} strokeLinecap="round"/>
    </svg></div>; };

// étoiles : n pleines sur 5 (couleur au choix)
const Stars: React.FC<{n: number; c?: string; s?: number}> = ({n, c = STAR, s = 26}) => (
  <div style={{display: 'flex', gap: 4}}>{[0, 1, 2, 3, 4].map((k) => { const f = cl(n - k);
    return <svg key={k} width={s} height={s} viewBox="0 0 24 24"><defs><linearGradient id={`g${k}${c}`}><stop offset={f} stopColor={c}/><stop offset={f} stopColor={GREY}/></linearGradient></defs>
      <path d="M12 2l3 6.6 7.2.8-5.4 4.9 1.5 7.1L12 17.8 5.7 21.4l1.5-7.1L1.8 9.4 9 8.6z" fill={`url(#g${k}${c})`}/></svg>; })}</div>);

// bulle de message (SMS)
const Bubble: React.FC<{a: number; txt: string; w?: number; fs?: number}> = ({a, txt, w = 330, fs = 26}) => (
  <div style={{width: w, background: '#E9E9EB', borderRadius: 26, borderBottomLeftRadius: 6, padding: '14px 20px', fontSize: fs, fontWeight: 600, color: INK, lineHeight: 1.2, opacity: oc(a), transform: `scale(${0.6 + 0.4 * ob(cl(a))})`, transformOrigin: '0% 100%', boxSizing: 'border-box'}}>{txt}</div>);

// barre de recherche Google
const Search: React.FC<{q: string; w?: number; caret?: boolean; fs?: number}> = ({q, w = 360, caret, fs = 26}) => (
  <div style={{width: w, display: 'flex', alignItems: 'center', gap: 10, border: `3px solid ${LINE}`, borderRadius: 30, padding: '10px 16px', background: '#FFF', boxSizing: 'border-box'}}>
    <svg width={30} height={30} viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6" fill="none" stroke={BLUE} strokeWidth={2.6}/><path d="M15 15l5.5 5.5" stroke={BLUE} strokeWidth={2.6} strokeLinecap="round"/></svg>
    <div style={{fontSize: fs, fontWeight: 600, color: INK, whiteSpace: 'nowrap', overflow: 'hidden'}}>{q}{caret ? <span style={{color: BLUE}}>|</span> : null}</div></div>);

// résultat Google de l'entreprise recommandée : faible (bad) ou soigné (good)
const Result: React.FC<{t: number; bad: number; hl?: [number, number, number]}> = ({t, bad, hl = [0, 0, 0]}) => {
  const good = 1 - bad; const ring = (k: number) => hl[k] > 0 ? {boxShadow: `0 0 0 ${L(10, 4, oc(hl[k]))}px ${RED}`, borderRadius: 10} : {};
  return <div style={{background: '#FFF', borderRadius: 22, border: `3px solid ${LINE}`, padding: '18px 20px', boxSizing: 'border-box'}}>
    <div style={{fontSize: 30, fontWeight: 800, color: INK}}>Atelier Dumont</div>
    <div style={{marginTop: 8, display: 'flex', alignItems: 'center', gap: 10, padding: 4, ...ring(0)}}>
      <Stars n={L(3, 5, good)} c={good > 0.5 ? GR : STAR} s={26}/>
      <div style={{fontSize: 22, fontWeight: 700, color: MID}}>{good > 0.5 ? 'avis récents' : '3 avis'}</div></div>
    <div style={{marginTop: 10, display: 'flex', alignItems: 'center', gap: 10, padding: 4, ...ring(1)}}>
      <div style={{width: 46, height: 34, borderRadius: 6, background: good > 0.5 ? '#DCEFE3' : '#E7E2D8'}}/>
      <div style={{fontSize: 22, fontWeight: 700, color: good > 0.5 ? GR : MID}}>{good > 0.5 ? 'site à jour' : 'site · © 2014'}</div></div>
    <div style={{marginTop: 10, display: 'flex', gap: 8, padding: 4, ...ring(2)}}>
      {[0, 1, 2].map((k) => <div key={k} style={{flex: 1, height: 58, borderRadius: 10, background: good > 0.5 ? ['#CDE6F5', '#F5E3C8', '#D8EED9'][k] : 'transparent', border: good > 0.5 ? 'none' : `3px dashed ${GREY}`}}/>)}</div>
    <div style={{marginTop: 6, fontSize: 20, fontWeight: 700, color: good > 0.5 ? GR : MID}}>{good > 0.5 ? 'réalisations' : 'aucune réalisation'}</div>
  </div>; };

// téléphone générique
const Phone: React.FC<{x: number; y: number; s?: number; o?: number; children: React.ReactNode}> = ({x, y, s = 1, o = 1, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 420, height: 820, transform: `scale(${s})`, transformOrigin: '50% 0%', opacity: o}}>
    <div style={{position: 'absolute', inset: 0, borderRadius: 64, background: INK, boxShadow: '0 30px 70px #1C232133'}}/>
    <div style={{position: 'absolute', left: 18, top: 18, right: 18, bottom: 18, borderRadius: 48, background: '#FFF', overflow: 'hidden'}}>
      <div style={{height: 62, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><div style={{width: 120, height: 30, borderRadius: 15, background: INK}}/></div>
      <div style={{position: 'relative', height: 722, overflow: 'hidden', padding: 22, boxSizing: 'border-box'}}>{children}</div></div></div>);

const typed = (s: string, t: number, a: number, b: number) => s.slice(0, Math.round(s.length * P(t, a, b)));

export const R59: React.FC = () => { const t = useCurrentFrame() / 30;
  // ---------- fin : marque puis appel à l'action (fond vert canard) ----------
  if (t >= 27.6) { const p = oc(P(t, 27.65, 28.05)); const cta = P(t, 32.7, 33.05);
    return <AbsoluteFill style={{fontFamily: 'ID, sans-serif', background: TEAL}}>
      <AbsoluteFill style={{background: `radial-gradient(90% 50% at 50% 0%, #1F6E73 0%, ${TEAL} 62%)`}}/>
      <div style={{position: 'absolute', left: 0, width: 1080, top: 420, display: 'flex', justifyContent: 'center', opacity: p, transform: `translateY(${(1 - p) * -20}px)`}}><div style={{background: BG, borderRadius: 36, padding: '26px 44px'}}><Logo s={66}/></div></div>
      <div style={{position: 'absolute', left: 70, width: 940, top: 650, textAlign: 'center', fontSize: 58, fontWeight: 700, color: BG, lineHeight: 1.2, letterSpacing: '-0.025em', opacity: oc(P(t, 28.6, 28.95))}}>On construit votre site<br/>
        <span style={{color: OR, opacity: oc(P(t, 30.6, 30.95))}}>et on pilote son référencement.</span></div>
      <div style={{position: 'absolute', left: 60, width: 960, top: 1100, textAlign: 'center', opacity: oc(cta), transform: `translateY(${(1 - oc(cta)) * 30}px)`}}>
        <div style={{fontSize: 104, fontWeight: 800, color: BG, letterSpacing: '-0.04em', lineHeight: 1}}>Commentez <span style={{color: OR}}>« SEO »</span></div>
        <div style={{fontSize: 54, fontWeight: 600, color: BG, marginTop: 28, lineHeight: 1.2, opacity: oc(P(t, 34.1, 34.45))}}>pour réserver<br/>votre premier échange</div>
      </div></AbsoluteFill>; }

  const hookBig = 1 - P(t, 2.6, 3.0);
  const pA = 1 - P(t, 2.7, 2.95);            // 1re image : recommandation → résultat faible → il appelle un autre
  const pB = win(t, 2.8, 7.85);              // ce soir, sur votre téléphone : on tape le nom
  const pC = win(t, 7.8, 11.15);             // le client recommande → le prospect tape votre nom
  const pD = win(t, 11.1, 15.95);            // trois défauts → il part
  const pE = win(t, 15.9, 18.6);             // la recommandation se perd en route
  const pF = P(t, 18.55, 18.8);              // quoi faire

  return <AbsoluteFill style={{fontFamily: 'ID, sans-serif', background: BG, overflow: 'hidden'}}>
    <AbsoluteFill style={{backgroundImage: `radial-gradient(${LINE} 3px, transparent 3px)`, backgroundSize: '54px 54px', opacity: 0.8}}/>
    {/* question : en entier dès la première image, puis rappel en bandeau */}
    {t < 18.55 ? <div style={{position: 'absolute', left: 50, width: 980, top: L(70, 60, 1 - hookBig), textAlign: 'center', fontWeight: 800, letterSpacing: '-0.035em', color: INK, fontSize: L(40, 72, hookBig), lineHeight: 1.06, opacity: t < 3 ? 1 : 0.55}}>
      Comment avoir plus de clients<br/>quand <span style={{color: RED}}>le bouche-à-oreille</span><br/>ne suffit plus ?</div> : null}

    {/* A — 1re image : « Je te conseille l'Atelier Dumont » → résultat faible → il appelle un autre */}
    {pA > 0 ? (() => { const go = io(P(t, 1.0, 2.4));
      return <div style={{opacity: pA}}>
        <Phone x={80} y={390} s={1.02}>
          <Bubble a={1} txt="Je te conseille l’Atelier Dumont, ils sont top 👍" w={340} fs={25}/>
          <div style={{marginTop: 18}}><Search q="Atelier Dumont" w={334} fs={24}/></div>
          <div style={{marginTop: 16}}><Result t={t} bad={1} hl={[1, 1, 1]}/></div>
        </Phone>
        <div style={{position: 'absolute', left: 600, top: 560, width: 400, borderRadius: 30, background: '#FFF', border: `3px solid ${LINE}`, boxShadow: '0 20px 50px #1C232122', padding: '22px 24px', boxSizing: 'border-box'}}>
          <div style={{fontSize: 26, fontWeight: 700, color: MID}}>Un autre fournisseur</div>
          <div style={{marginTop: 18, height: 64, borderRadius: 16, background: GR, color: '#FFF', fontSize: 28, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>Appeler</div></div>
        <svg style={{position: 'absolute', left: 470, top: 880}} width={300} height={140} viewBox="0 0 300 140"><path d="M10 120 Q150 0 290 60" fill="none" stroke={RED} strokeWidth={8} strokeDasharray="18 14" strokeLinecap="round"/><path d="M262 40l30 22-34 14" fill="none" stroke={RED} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round"/></svg>
        <Person x={L(540, 800, go)} y={L(1090, 900, go)} walk={t * 1.6} c={BLUE}/>
        <div style={{position: 'absolute', left: 560, top: 1110, transform: 'rotate(-4deg)'}}><Pill c="#FFF" bg={RED} fs={36}>il appelle un autre</Pill></div>
      </div>; })() : null}

    {/* B — ce soir, sur votre téléphone : on tape le nom de son entreprise */}
    {pB > 0 ? (() => { const enter = oc(P(t, 2.9, 3.4)); const moon = win(t, 3.6, 5.6, 0.3); const q = typed('Votre entreprise', t, 5.8, 7.2);
      return <div style={{opacity: pB}}>
        <Phone x={330} y={430 + (1 - enter) * 300} o={enter}>
          <div style={{marginTop: 30, display: 'flex', justifyContent: 'center', fontSize: 64, fontWeight: 800, color: BLUE, letterSpacing: '-0.03em'}}>Google</div>
          <div style={{marginTop: 34}}><Search q={t < 5.8 ? '' : q} w={334} caret={t > 5.6 && Math.floor(t * 3) % 2 === 0}/></div>
          {t > 7.2 ? <div style={{marginTop: 26, display: 'flex', flexDirection: 'column', gap: 16, opacity: oc(P(t, 7.2, 7.5))}}>
            {[300, 250, 280].map((w, i) => <div key={i} style={{width: w, height: 20, borderRadius: 10, background: '#EFEAE0'}}/>)}</div> : null}
        </Phone>
        {moon > 0 ? <div style={{position: 'absolute', left: 120, top: 520, opacity: moon, transform: `rotate(${-10 + 10 * oc(moon)}deg)`}}>
          <svg width={160} height={160} viewBox="0 0 24 24"><path d="M20 14.5A8 8 0 019.5 4a8 8 0 1010.5 10.5z" fill={STAR}/></svg>
          <div style={{marginTop: 8, textAlign: 'center'}}><Pill c="#FFF" bg={INK} fs={32}>ce soir</Pill></div></div> : null}
        {t > 5.7 ? <div style={{position: 'absolute', left: 90, top: 820, width: 220, textAlign: 'center', opacity: oc(P(t, 5.7, 6.0))}}>
          <svg width={120} height={120} viewBox="0 0 24 24"><path d="M9 11V5.5a1.5 1.5 0 013 0V10m0-1.5a1.5 1.5 0 013 0V11m0-1a1.5 1.5 0 013 0v4.5A6.5 6.5 0 0111.5 21h-.6a5 5 0 01-4-2l-3.2-4.3a1.6 1.6 0 012.5-2L9 15" fill="none" stroke={INK} strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round"/></svg>
          <div style={{fontSize: 30, fontWeight: 800, color: INK}}>votre nom</div></div> : null}
      </div>; })() : null}

    {/* C — un client vous recommande → le prospect tape votre nom */}
    {pC > 0 ? (() => { const bub = P(t, 8.0, 8.4); const fly = io(P(t, 9.3, 10.3)); const q = typed('Atelier Dumont', t, 10.0, 10.9);
      return <div style={{opacity: pC}}>
        <Person x={130} y={900} s={1.5} c={GR}/>
        <div style={{position: 'absolute', left: 140, top: 1150, width: 160, textAlign: 'center', fontSize: 30, fontWeight: 800, color: GR}}>votre client</div>
        <div style={{position: 'absolute', left: L(90, 520, fly), top: L(560, 480, fly), opacity: 1 - 0.6 * fly}}><Bubble a={bub} txt="Appelle l’Atelier Dumont, ils sont top !" w={440} fs={38}/></div>
        <Person x={850} y={900} s={1.5} c={BLUE}/>
        <div style={{position: 'absolute', left: 820, top: 1150, width: 170, textAlign: 'center', fontSize: 30, fontWeight: 800, color: BLUE}}>le prospect</div>
        {t > 9.9 ? <div style={{position: 'absolute', left: 520, top: 760, opacity: oc(P(t, 9.9, 10.2)), transform: `scale(${0.8 + 0.2 * ob(P(t, 9.9, 10.3))})`}}><Search q={q} w={420} caret={Math.floor(t * 3) % 2 === 0}/></div> : null}
        <svg style={{position: 'absolute', left: 330, top: 960}} width={440} height={80} viewBox="0 0 440 80"><path d="M10 40 H420" stroke={MID} strokeWidth={6} strokeDasharray="14 12" strokeLinecap="round" strokeDashoffset={-t * 40}/><path d="M400 22l24 18-24 18" fill="none" stroke={MID} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round"/></svg>
      </div>; })() : null}

    {/* D — ce qu'il trouve : trois défauts → il appelle quelqu'un d'autre */}
    {pD > 0 ? (() => { const hl: [number, number, number] = [P(t, 11.9, 12.2), P(t, 12.75, 13.05), P(t, 13.6, 13.9)]; const go = io(P(t, 15.0, 15.8));
      return <div style={{opacity: pD}}>
        <Phone x={90} y={400} o={oc(P(t, 11.1, 11.4))}>
          <Search q="Atelier Dumont" w={334} fs={24}/>
          <div style={{marginTop: 18}}><Result t={t} bad={1} hl={hl}/></div>
        </Phone>
        <div style={{position: 'absolute', left: 600, top: 480, display: 'flex', flexDirection: 'column', gap: 30}}>
          {['3 avis', 'vieux site', '0 réalisation'].map((l, i) => { const a = hl[i];
            return <div key={i} style={{display: 'flex', alignItems: 'center', gap: 14, opacity: 0.25 + 0.75 * oc(a)}}>
              <div style={{width: 74, height: 74, borderRadius: 37, background: a > 0 ? RED : '#E6E0D4', color: '#FFF', fontSize: 44, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${1 + 0.25 * Math.sin(Math.PI * a)})`}}>!</div>
              <div style={{fontSize: 38, fontWeight: 800, color: a > 0 ? INK : MID}}>{l}</div></div>; })}</div>
        {t > 14.9 ? <>
          <Person x={L(560, 920, go)} y={1180} walk={t * 2} c={BLUE} o={1 - P(t, 15.7, 15.95)}/>
          <div style={{position: 'absolute', left: 600, top: 1000, width: 400, borderRadius: 26, background: '#FFF', border: `3px solid ${LINE}`, padding: '16px 20px', boxSizing: 'border-box', opacity: oc(P(t, 14.9, 15.2))}}>
            <div style={{fontSize: 24, fontWeight: 700, color: MID}}>Un autre fournisseur</div>
            <div style={{marginTop: 10, height: 56, borderRadius: 14, background: GR, color: '#FFF', fontSize: 26, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>Appeler</div></div>
        </> : null}
      </div>; })() : null}

    {/* E — la recommandation se perd en route */}
    {pE > 0 ? (() => { const mv = io(P(t, 16.2, 18.0)); const fade = P(t, 17.5, 18.1); const bx = L(150, 330, mv), by = 700 + Math.sin(mv * Math.PI) * -120;
      return <div style={{opacity: pE}}>
        <Person x={100} y={1000} s={1.4} c={GR}/>
        <Person x={880} y={1000} s={1.4} c={BLUE}/>
        <svg style={{position: 'absolute', left: 0, top: 0}} width={1080} height={1400} viewBox="0 0 1080 1400"><path d="M200 900 Q540 480 900 900" fill="none" stroke={MID} strokeWidth={7} strokeDasharray="16 14" strokeLinecap="round" opacity={0.7}/></svg>
        <div style={{position: 'absolute', left: bx, top: by, opacity: 1 - fade, filter: `blur(${fade * 10}px)`, transform: `scale(${1 - 0.4 * fade})`}}><Bubble a={1} txt="Appelle l’Atelier Dumont, ils sont top !" w={420} fs={36}/></div>
        {fade > 0 ? <div style={{position: 'absolute', left: 0, width: 1080, top: 1200, display: 'flex', justifyContent: 'center'}}><Pill c="#FFF" bg={RED} fs={42} a={P(t, 17.6, 17.9)}>perdue en route</Pill></div> : null}
      </div>; })() : null}

    {/* F — quoi faire : 3 gestes, puis le résultat qui se réécrit */}
    {pF > 0 ? (() => { const items: [string, string, number][] = [['À chaque mission terminée', 'demandez un avis Google', 18.7], ['Sur votre site', 'vos réalisations récentes', 21.6], ['Pour ceux qui ne vous connaissent pas', 'une page par service, avec leurs mots', 23.85]];
      const fix = io(P(t, 26.3, 27.0)); const panel = P(t, 25.9, 26.3);
      return <div style={{opacity: oc(pF)}}>
        <div style={{position: 'absolute', left: 60, width: 960, top: 130, textAlign: 'center', fontSize: 70, fontWeight: 800, color: INK, letterSpacing: '-0.03em', lineHeight: 1.08}}>Ce qu’il faut faire<span style={{color: OR}}> :</span></div>
        <div style={{position: 'absolute', left: 80, top: 330, width: 920, display: 'flex', flexDirection: 'column', gap: 22, opacity: 1 - 0.75 * panel, transform: `translateY(${-panel * 40}px)`}}>
          {items.map(([h, l, a], i) => { const p = P(t, a, a + 0.35); return <div key={i} style={{display: 'flex', alignItems: 'center', gap: 24, padding: '24px 28px', borderRadius: 26, background: '#FFF', border: `3px solid ${p > 0.5 ? '#BFE3CD' : LINE}`, opacity: 0.2 + 0.8 * oc(p), transform: `translateX(${(1 - oc(p)) * 60}px)`}}>
            <Check a={P(t, a + 0.15, a + 0.5)} s={70}/>
            <div><div style={{fontSize: 28, fontWeight: 700, color: MID}}>{h}</div><div style={{fontSize: 42, fontWeight: 800, color: INK, letterSpacing: '-0.02em'}}>{l}</div></div>
            {i === 0 ? <div style={{marginLeft: 'auto'}}><Stars n={L(0, 5, P(t, 19.6, 21.0))} c={STAR} s={30}/></div> : null}
            {i === 1 ? <div style={{marginLeft: 'auto', display: 'flex', gap: 8}}>{[0, 1, 2].map((k) => <div key={k} style={{width: 52, height: 52, borderRadius: 10, background: ['#CDE6F5', '#F5E3C8', '#D8EED9'][k], transform: `scale(${oc(P(t, 22.3 + k * 0.25, 22.6 + k * 0.25))})`}}/>)}</div> : null}
          </div>; })}</div>
        {t > 24.6 && t < 26.3 ? <div style={{position: 'absolute', left: 230, top: 1000, opacity: oc(P(t, 24.6, 24.9)) * (1 - P(t, 26.0, 26.3))}}><Search q={typed('maintenance compresseur Lyon', t, 24.7, 25.9)} w={620} fs={30}/></div> : null}
        {panel > 0 ? <div style={{position: 'absolute', left: 290, top: 900, width: 500, opacity: oc(panel), transform: `scale(${0.85 + 0.15 * ob(panel)})`}}>
          <Result t={t} bad={1 - fix}/>
          <div style={{marginTop: 20, textAlign: 'center'}}><Pill c="#FFF" bg={GR} fs={36} a={P(t, 26.9, 27.2)}>la recommandation tient</Pill></div></div> : null}
      </div>; })() : null}

    <Cap t={t}/>
  </AbsoluteFill>; };
