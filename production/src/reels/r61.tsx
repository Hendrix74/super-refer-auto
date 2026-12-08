import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Logo, OR} from '../lib';
// Réel 61 — « Comment savoir ce qui cloche sur votre site, sans payer d'audit ? » (08/12/2026)
// Mécanique reprise des réels @qs_seo « Claude gère ma Fiche Google » (07/12, 2,6 k vues en 1 jour ≈ 4× sa moyenne, 21 commentaires)
// et « Claude gère mes finances » (≈ 3 k) : on fait faire le travail à une IA, gratuitement, en montrant le geste exact.
// FORMAT COURT (≈ 40 s). Décor unique : une fenêtre de discussion avec une IA, puis la page du site qui se complète.
// Temps = temps réel de audio/r61.wav (voix déjà ×1,05).
export const dur = 39.7;
const INK = '#1F2328', BG = '#F4F1EA', LINE = '#E2DED3', MID = '#7A8088', GR = '#17A34A', RED = '#E5342B', BLUE = '#2F6FEB', BRICK = '#4E1D16', SOFT = '#ECE8DE', AI = '#0F7B6C', STAR = '#F2B01E', GREY = '#D8D4CA';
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
  [3.45, 5.95, 'Un test gratuit, qui prend cinq minutes.', 'gratuit'],
  [5.95, 7.0, 'Ouvrez ChatGPT.', 'ChatGPT'],
  [7.0, 10.6, 'Collez votre page d’accueil… puis celle de votre concurrent.', 'votre concurrent'],
  [10.6, 16.1, 'Demandez : lequel j’appelle, et pourquoi ?', 'lequel j’appelle'],
  [16.1, 21.2, 'La réponse peut piquer.', 'piquer'],
  [21.2, 26.15, 'Exemple : un loueur de nacelles.', 'loueur de nacelles'],
  [26.15, 29.0, 'Chaque question sans réponse : répondez-y sur votre page.', 'répondez-y'],
  [29.0, 31.95, 'Ce qu’un acheteur ne trouve pas chez vous, il le trouve chez un autre.', 'chez un autre'],
];
const Cap: React.FC<{t: number}> = ({t}) => { const c = CAP.find((x) => t >= x[0] && t < x[1]); if (!c) return null;
  const [a, , txt, hi] = c; const p = oc(P(t, a, a + 0.2)); const i = hi ? txt.indexOf(hi) : -1;
  return <div style={{position: 'absolute', left: 70, width: 940, top: 1600, textAlign: 'center', fontSize: 52, fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.13, color: INK, opacity: p, transform: `translateY(${(1 - p) * 18}px)`}}>
    {i < 0 ? txt : <>{txt.slice(0, i)}<span style={{color: OR}}>{hi}</span>{txt.slice(i + hi!.length)}</>}</div>; };

const Pill: React.FC<{c: string; bg: string; a?: number; fs?: number; children: React.ReactNode}> = ({c, bg, a = 1, fs = 30, children}) => (
  <div style={{fontSize: fs, fontWeight: 800, color: c, background: bg, borderRadius: 14, padding: '9px 18px', opacity: cl(a), whiteSpace: 'nowrap', transform: `scale(${0.7 + 0.3 * ob(cl(a))})`, display: 'inline-block'}}>{children}</div>);

const Mark: React.FC<{a: number; c?: string; children: React.ReactNode}> = ({a, c = RED, children}) => (
  <div style={{position: 'relative', display: 'inline-block'}}>{children}
    {a > 0 ? <svg style={{position: 'absolute', left: -24, top: -16, width: 'calc(100% + 48px)', height: 'calc(100% + 32px)', overflow: 'visible'}} viewBox="0 0 100 100" preserveAspectRatio="none">
      <path d="M50 4 C82 3 98 22 97 50 C96 80 76 97 48 96 C18 95 2 78 3 49 C4 22 22 6 56 7" fill="none" stroke={c} strokeWidth={7} strokeLinecap="round" vectorEffect="non-scaling-stroke" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - oc(a)}/></svg> : null}
  </div>);

const Person: React.FC<{x: number; y: number; s?: number; c?: string; walk?: number; o?: number; flip?: boolean}> = ({x, y, s = 1, c = BLUE, walk = 0, o = 1, flip}) => {
  const leg = Math.sin(walk * Math.PI * 2) * 12;
  return <div style={{position: 'absolute', left: x, top: y - Math.abs(Math.sin(walk * Math.PI * 2)) * 6, transform: `scale(${flip ? -s : s}, ${s})`, transformOrigin: '50% 100%', opacity: o}}>
    <svg width={90} height={150} viewBox="0 0 90 150">
      <circle cx={45} cy={26} r={20} fill={c}/>
      <rect x={20} y={52} width={50} height={56} rx={22} fill={c}/>
      <line x1={34} y1={104} x2={34 + leg} y2={142} stroke={c} strokeWidth={13} strokeLinecap="round"/><line x1={56} y1={104} x2={56 - leg} y2={142} stroke={c} strokeWidth={13} strokeLinecap="round"/>
    </svg></div>; };

// pastille « IA » (un nœud stylisé, pas de logo de marque)
const AiDot: React.FC<{s?: number}> = ({s = 56}) => (
  <div style={{width: s, height: s, borderRadius: s / 2, background: AI, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>
    <svg width={s * 0.6} height={s * 0.6} viewBox="0 0 24 24"><path d="M12 2l2.2 6.6L21 11l-6.8 2.4L12 20l-2.2-6.6L3 11l6.8-2.4z" fill="#FFF"/></svg></div>);

// fenêtre de discussion
const Chat: React.FC<{x: number; y: number; w: number; h: number; s?: number; o?: number; children: React.ReactNode; input?: React.ReactNode}> = ({x, y, w, h, s = 1, o = 1, children, input}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, transform: `scale(${s})`, transformOrigin: '50% 0%', opacity: o, background: '#FFF', borderRadius: 34, border: `3px solid ${LINE}`, boxShadow: '0 30px 70px #1F232822', overflow: 'hidden', display: 'flex', flexDirection: 'column'}}>
    <div style={{height: 76, background: SOFT, display: 'flex', alignItems: 'center', gap: 16, padding: '0 26px', flexShrink: 0}}>
      <AiDot s={44}/><div style={{fontSize: 30, fontWeight: 800, color: INK}}>ChatGPT</div><div style={{flex: 1}}/>
      {[0, 1, 2].map((k) => <div key={k} style={{width: 10, height: 10, borderRadius: 5, background: GREY}}/>)}</div>
    <div style={{flex: 1, padding: '28px 30px', display: 'flex', flexDirection: 'column', gap: 22, overflow: 'hidden'}}>{children}</div>
    <div style={{margin: '0 24px 24px', minHeight: 84, borderRadius: 26, border: `3px solid ${LINE}`, display: 'flex', alignItems: 'center', gap: 14, padding: '12px 18px', flexShrink: 0}}>
      {input ?? <div style={{fontSize: 28, fontWeight: 600, color: GREY}}>Posez une question…</div>}</div>
  </div>);

const UserB: React.FC<{a?: number; children: React.ReactNode}> = ({a = 1, children}) => (
  <div style={{alignSelf: 'flex-end', maxWidth: 680, background: '#E9EEF8', borderRadius: '30px 30px 8px 30px', padding: '20px 26px', fontSize: 36, fontWeight: 700, color: INK, lineHeight: 1.2, opacity: oc(a), transform: `translateY(${(1 - oc(a)) * 30}px)`}}>{children}</div>);
const AiB: React.FC<{a?: number; children: React.ReactNode}> = ({a = 1, children}) => (
  <div style={{display: 'flex', gap: 16, alignItems: 'flex-start', opacity: oc(a), transform: `translateY(${(1 - oc(a)) * 30}px)`}}><AiDot s={50}/>
    <div style={{flex: 1, fontSize: 38, fontWeight: 700, color: INK, lineHeight: 1.22}}>{children}</div></div>);

// une page web en miniature (carte qu'on colle)
const PageCard: React.FC<{name: string; c: string; w?: number; title?: string}> = ({name, c, w = 330, title}) => (
  <div style={{width: w, background: '#FFF', borderRadius: 20, border: `3px solid ${LINE}`, overflow: 'hidden', boxShadow: '0 14px 30px #1F232818'}}>
    <div style={{height: 40, background: SOFT, fontSize: 20, fontWeight: 700, color: MID, display: 'flex', alignItems: 'center', padding: '0 14px'}}>{name}</div>
    <div style={{padding: 16}}>
      {title ? <div style={{fontSize: 24, fontWeight: 800, color: INK, marginBottom: 10}}>{title}</div> : <div style={{height: 20, width: '70%', borderRadius: 10, background: c, marginBottom: 12}}/>}
      <div style={{height: 12, width: '90%', borderRadius: 6, background: SOFT}}/><div style={{height: 12, width: '60%', borderRadius: 6, background: SOFT, marginTop: 8}}/>
      <div style={{height: 60, borderRadius: 10, background: c, opacity: 0.35, marginTop: 12}}/></div></div>);

const Chip: React.FC<{name: string; c: string; a: number}> = ({name, c, a}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 10, background: SOFT, borderRadius: 14, padding: '10px 14px', opacity: oc(a), transform: `scale(${0.6 + 0.4 * ob(cl(a))})`}}>
    <div style={{width: 30, height: 36, borderRadius: 6, background: c}}/><div style={{fontSize: 24, fontWeight: 700, color: INK, whiteSpace: 'nowrap'}}>{name}</div></div>);

const Stopwatch: React.FC<{t: number; a: number}> = ({t, a}) => { const r = 120, c = 2 * Math.PI * r; const arc = P(t, 3.6, 5.6); const ang = arc * 360;
  return <div style={{opacity: oc(a), transform: `scale(${0.6 + 0.4 * ob(cl(a))})`}}>
    <svg width={320} height={350} viewBox="0 0 320 350">
      <rect x={140} y={4} width={40} height={30} rx={8} fill={INK}/>
      <circle cx={160} cy={190} r={150} fill="#FFF" stroke={INK} strokeWidth={14}/>
      <circle cx={160} cy={190} r={r} fill="none" stroke={GR} strokeWidth={34} strokeDasharray={`${c * arc} ${c}`} transform="rotate(-90 160 190)" opacity={0.9}/>
      <line x1={160} y1={190} x2={160 + 100 * Math.sin(ang * Math.PI / 180)} y2={190 - 100 * Math.cos(ang * Math.PI / 180)} stroke={INK} strokeWidth={10} strokeLinecap="round"/>
      <circle cx={160} cy={190} r={14} fill={INK}/></svg></div>; };

const Q: React.FC<{txt: string; a: number; good: number}> = ({txt, a, good}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 18, opacity: oc(a), transform: `translateX(${(1 - oc(a)) * 40}px)`}}>
    <div style={{width: 52, height: 52, borderRadius: 26, background: good > 0.5 ? GR : RED, color: '#FFF', fontSize: 36, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, transform: `scale(${1 + 0.25 * Math.sin(Math.PI * cl(good))})`}}>{good > 0.5 ? '✓' : '?'}</div>
    <div style={{fontSize: 40, fontWeight: 800, color: good > 0.5 ? INK : RED, letterSpacing: '-0.02em'}}>{txt}</div></div>);

export const R61: React.FC = () => { const t = useCurrentFrame() / 30;
  // ---------- fin : marque puis appel à l'action (fond rouge brique) ----------
  if (t >= 31.95) { const p = oc(P(t, 32.0, 32.4)); const cta = P(t, 36.5, 36.85);
    return <AbsoluteFill style={{fontFamily: 'ID, sans-serif', background: BRICK}}>
      <AbsoluteFill style={{background: `radial-gradient(90% 50% at 50% 0%, #7A3324 0%, ${BRICK} 62%)`}}/>
      <div style={{position: 'absolute', left: 0, width: 1080, top: 420, display: 'flex', justifyContent: 'center', opacity: p, transform: `translateY(${(1 - p) * -20}px)`}}><div style={{background: BG, borderRadius: 36, padding: '26px 44px'}}><Logo s={66}/></div></div>
      <div style={{position: 'absolute', left: 70, width: 940, top: 650, textAlign: 'center', fontSize: 58, fontWeight: 700, color: BG, lineHeight: 1.2, letterSpacing: '-0.025em', opacity: oc(P(t, 32.9, 33.25))}}>On écrit les pages de votre site<br/>
        <span style={{color: OR, opacity: oc(P(t, 34.4, 34.75))}}>et on pilote son référencement.</span></div>
      <div style={{position: 'absolute', left: 60, width: 960, top: 1100, textAlign: 'center', opacity: oc(cta), transform: `translateY(${(1 - oc(cta)) * 30}px)`}}>
        <div style={{fontSize: 104, fontWeight: 800, color: BG, letterSpacing: '-0.04em', lineHeight: 1}}>Commentez <span style={{color: OR}}>« SEO »</span></div>
        <div style={{fontSize: 54, fontWeight: 600, color: BG, marginTop: 28, lineHeight: 1.2, opacity: oc(P(t, 37.6, 37.95))}}>pour réserver<br/>votre premier échange</div>
      </div></AbsoluteFill>; }

  const hookBig = 1 - P(t, 3.1, 3.5);
  const pA = 1 - P(t, 3.3, 3.6);             // 1re image : la réponse de l'IA, votre entreprise entourée
  const pB = win(t, 3.4, 6.0);               // test gratuit, 5 minutes
  const pC = win(t, 5.95, 21.25);            // la discussion : coller, demander, réponse
  const pF = win(t, 21.2, 26.2);             // exemple : loueurs de nacelles
  const pG = win(t, 26.15, 29.1);            // la page se complète
  const pH = P(t, 29.0, 29.3);               // l'acheteur part chez un autre

  return <AbsoluteFill style={{fontFamily: 'ID, sans-serif', background: BG, overflow: 'hidden'}}>
    <AbsoluteFill style={{backgroundImage: `radial-gradient(${LINE} 3px, transparent 3px)`, backgroundSize: '48px 48px', opacity: 0.8}}/>
    {/* question : en entier dès la première image, puis rappel en bandeau */}
    {t < 29.0 ? <div style={{position: 'absolute', left: 50, width: 980, top: L(70, 56, 1 - hookBig), textAlign: 'center', fontWeight: 800, letterSpacing: '-0.035em', color: INK, fontSize: L(40, 80, hookBig), lineHeight: 1.05, opacity: t < 3.5 ? 1 : 0.55}}>
      Comment savoir ce qui<br/><span style={{color: RED}}>cloche</span> sur votre site,<br/>sans payer d’audit ?</div> : null}

    {/* A — 1re image : l'IA a choisi le concurrent, votre entreprise entourée en rouge */}
    {pA > 0 ? <div style={{opacity: pA}}>
      <Chat x={90} y={380} w={900} h={800}>
        <UserB>Je cherche un fournisseur. Lequel j’appelle ?</UserB>
        <AiB>J’appellerais <span style={{color: GR}}>le Concurrent A</span> : on comprend tout de suite ce qu’il fait.</AiB>
        <div style={{marginTop: 18, marginLeft: 66}}><Mark a={1}>
          <div style={{background: '#FDECEA', borderRadius: 20, padding: '18px 22px'}}>
            <div style={{fontSize: 30, fontWeight: 800, color: MID}}>Votre entreprise :</div>
            <div style={{fontSize: 40, fontWeight: 800, color: RED, lineHeight: 1.15}}>on ne sait pas ce que vous faites.</div></div></Mark></div>
      </Chat>
      <div style={{position: 'absolute', left: 0, width: 1080, top: 1250, display: 'flex', justifyContent: 'center', transform: 'rotate(-3deg)'}}><Pill c="#FFF" bg={RED} fs={46}>il appelle l’autre ←</Pill></div>
    </div> : null}

    {/* B — un test gratuit, cinq minutes */}
    {pB > 0 ? <div style={{opacity: pB}}>
      <div style={{position: 'absolute', left: 0, width: 1080, top: 440, display: 'flex', justifyContent: 'center'}}><Stopwatch t={t} a={P(t, 3.45, 3.85)}/></div>
      <div style={{position: 'absolute', left: 0, width: 1080, top: 840, textAlign: 'center', fontSize: 120, fontWeight: 800, color: INK, letterSpacing: '-0.04em', opacity: oc(P(t, 4.6, 4.9))}}>5 min</div>
      <div style={{position: 'absolute', left: 0, width: 1080, top: 1010, display: 'flex', justifyContent: 'center', gap: 24}}>
        <Pill c="#FFF" bg={GR} fs={52} a={P(t, 3.9, 4.25)}>gratuit</Pill></div>
    </div> : null}

    {/* C — la discussion : coller les deux pages, demander, la réponse */}
    {pC > 0 ? (() => {
      const fly1 = io(P(t, 7.1, 7.9)), fly2 = io(P(t, 8.9, 9.7));
      const chips = <>{fly1 >= 1 ? <Chip name="votre-entreprise.fr" c={BLUE} a={1}/> : null}{fly2 >= 1 ? <Chip name="concurrent-a.fr" c={STAR} a={1}/> : null}
        {t > 10.0 && t < 15.6 ? <div style={{flex: 1, fontSize: 26, fontWeight: 600, color: MID, whiteSpace: 'nowrap', overflow: 'hidden'}}>{t < 10.6 ? '' : '…'}</div> : null}</>;
      const prompt = 'Je suis acheteur. Lequel j’appelle, et pourquoi ? Quelles questions restent sans réponse ?';
      const sent = P(t, 15.6, 15.9);
      return <div style={{opacity: pC}}>
        <Chat x={90} y={300} w={900} h={1000} s={L(0.94, 1, oc(P(t, 6.0, 6.4)))} input={fly1 < 1 && t < 7.9 ? undefined : chips}>
          {/* la question tapée dans la bulle */}
          {t > 10.7 ? <UserB a={P(t, 10.7, 11.0)}>
            {sent > 0 ? <div style={{display: 'flex', gap: 10, marginBottom: 12}}><Chip name="votre-entreprise.fr" c={BLUE} a={1}/><Chip name="concurrent-a.fr" c={STAR} a={1}/></div> : null}
            {typed(prompt, t, 11.0, 15.4)}{t < 15.6 && Math.floor(t * 3) % 2 ? '|' : ''}</UserB> : null}
          {/* la réponse */}
          {t > 16.2 ? <AiB a={P(t, 16.2, 16.5)}>
            <div style={{marginBottom: 18}}>J’appellerais <span style={{color: GR}}>concurrent-a.fr</span>.<br/>Chez vous, il me manque :</div>
            <div style={{display: 'flex', flexDirection: 'column', gap: 18}}>
              <Q txt="ce que vous faites" a={P(t, 17.3, 17.6)} good={0}/>
              <Q txt="vos délais" a={P(t, 18.58, 18.88)} good={0}/>
              <Q txt="une preuve que vous savez le faire" a={P(t, 19.43, 19.73)} good={0}/></div></AiB> : null}
          {t > 16.2 && t < 17.3 ? <div style={{alignSelf: 'center', marginTop: 20}}><Pill c="#FFF" bg={RED} fs={40} a={P(t, 16.4, 16.7)}>aïe</Pill></div> : null}
        </Chat>
        {/* les deux pages qui glissent dans la zone de saisie */}
        {t > 7.0 && fly1 < 1 ? <div style={{position: 'absolute', left: L(120, 130, fly1), top: L(560, 1200, fly1), transform: `scale(${L(1.2, 0.35, fly1)}) rotate(${L(-4, 0, fly1)}deg)`, transformOrigin: '0 0', opacity: 1 - 0.3 * fly1}}><PageCard name="votre-entreprise.fr" c={BLUE} w={420}/></div> : null}
        {t > 8.8 && fly2 < 1 ? <div style={{position: 'absolute', left: L(540, 420, fly2), top: L(560, 1200, fly2), transform: `scale(${L(1.2, 0.35, fly2)}) rotate(${L(4, 0, fly2)}deg)`, transformOrigin: '0 0', opacity: 1 - 0.3 * fly2}}><PageCard name="concurrent-a.fr" c={STAR} w={420}/></div> : null}
        {t > 6.0 && t < 7.05 ? <div style={{position: 'absolute', left: 0, width: 1080, top: 760, display: 'flex', justifyContent: 'center'}}><Pill c="#FFF" bg={AI} fs={56} a={P(t, 6.05, 6.35)}>ouvrez ChatGPT</Pill></div> : null}
      </div>; })() : null}

    {/* F — exemple : deux loueurs de nacelles */}
    {pF > 0 ? (() => { const x = P(t, 24.85, 25.15);
      const Card = ({name, ok, a, left}: {name: string; ok: boolean; a: number; left: number}) => (
        <div style={{position: 'absolute', left, top: 470, width: 440, opacity: oc(a), transform: `translateY(${(1 - oc(a)) * 60}px)`, background: '#FFF', borderRadius: 28, border: `3px solid ${ok ? GR : LINE}`, padding: 26, boxSizing: 'border-box', boxShadow: '0 20px 50px #1F232818'}}>
          <div style={{fontSize: 22, fontWeight: 700, color: MID}}>{name}</div>
          <div style={{fontSize: 36, fontWeight: 800, color: INK, marginTop: 6, lineHeight: 1.1}}>Location<br/>de nacelles</div>
          {/* nacelle stylisée */}
          <svg width={388} height={250} viewBox="0 0 388 250" style={{marginTop: 14}}>
            <rect x={0} y={0} width={388} height={250} rx={16} fill={ok ? '#E3F2E8' : SOFT}/>
            <rect x={70} y={190} width={200} height={34} rx={10} fill={ok ? '#F2B01E' : GREY}/><circle cx={110} cy={226} r={16} fill={INK}/><circle cx={230} cy={226} r={16} fill={INK}/>
            <line x1={140} y1={190} x2={230} y2={80} stroke={ok ? '#C98A00' : '#B8B3A8'} strokeWidth={14} strokeLinecap="round"/>
            <rect x={200} y={44} width={100} height={46} rx={6} fill="none" stroke={ok ? '#C98A00' : '#B8B3A8'} strokeWidth={10}/></svg>
          <div style={{marginTop: 18, display: 'flex', alignItems: 'center', gap: 12}}>
            <div style={{width: 46, height: 46, borderRadius: 23, background: ok ? GR : RED, color: '#FFF', fontSize: 30, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{ok ? '✓' : '?'}</div>
            <div style={{fontSize: 30, fontWeight: 800, color: ok ? INK : RED}}>{ok ? 'Délais de livraison affichés' : 'Délais : ?'}</div></div>
        </div>);
      return <div style={{opacity: pF}}>
        <Card name="concurrent-a.fr" ok a={P(t, 21.4, 21.8)} left={70}/>
        <div style={{opacity: 1 - 0.25 * x}}><Card name="votre-entreprise.fr" ok={false} a={P(t, 22.2, 22.6)} left={570}/></div>
        {t > 23.3 ? <div style={{position: 'absolute', left: 70, top: 1150, width: 440, display: 'flex', justifyContent: 'center'}}><Pill c="#FFF" bg={GR} fs={40} a={P(t, 23.3, 23.6)}>lui, oui</Pill></div> : null}
        {x > 0 ? <div style={{position: 'absolute', left: 570, top: 1150, width: 440, display: 'flex', justifyContent: 'center'}}><div style={{transform: `rotate(-8deg) scale(${L(1.8, 1, ob(x))})`, opacity: x, fontSize: 64, fontWeight: 800, color: RED, border: `8px solid ${RED}`, borderRadius: 18, padding: '6px 26px', letterSpacing: '0.02em'}}>LUI, NON</div></div> : null}
      </div>; })() : null}

    {/* G — chaque question devient une réponse sur la page */}
    {pG > 0 ? (() => { const g1 = P(t, 26.9, 27.3), g2 = P(t, 27.4, 27.8), g3 = P(t, 27.9, 28.3);
      return <div style={{opacity: pG}}>
        <div style={{position: 'absolute', left: 90, top: 380, width: 900, background: '#FFF', borderRadius: 30, border: `3px solid ${LINE}`, boxShadow: '0 30px 70px #1F232822', overflow: 'hidden', transform: `scale(${L(0.94, 1, oc(P(t, 26.2, 26.6)))})`}}>
          <div style={{height: 64, background: SOFT, display: 'flex', alignItems: 'center', gap: 10, padding: '0 22px'}}>
            {['#F26B5B', '#F4C04E', '#5DC26A'].map((c) => <div key={c} style={{width: 16, height: 16, borderRadius: 8, background: c}}/>)}
            <div style={{marginLeft: 16, flex: 1, height: 38, borderRadius: 19, background: '#FFF', fontSize: 22, fontWeight: 600, color: MID, display: 'flex', alignItems: 'center', padding: '0 18px'}}>votre-entreprise.fr</div></div>
          <div style={{padding: '34px 40px 40px', display: 'flex', flexDirection: 'column', gap: 30}}>
            <div style={{fontSize: 30, fontWeight: 800, color: MID}}>Votre page d’accueil</div>
            {([['Ce que vous faites ?', 'Location de nacelles, pour chantiers et industrie', g1], ['Vos délais ?', 'Délais de livraison écrits noir sur blanc', g2], ['Une preuve ?', 'Réalisations + avis clients signés', g3]] as [string, string, number][]).map(([q, r, g], i) =>
              <div key={i} style={{display: 'flex', alignItems: 'center', gap: 20}}>
                <div style={{width: 58, height: 58, borderRadius: 29, background: g > 0.5 ? GR : RED, color: '#FFF', fontSize: 38, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, transform: `scale(${1 + 0.3 * Math.sin(Math.PI * g)})`}}>{g > 0.5 ? '✓' : '?'}</div>
                <div style={{fontSize: g > 0.5 ? 38 : 40, fontWeight: 800, color: g > 0.5 ? INK : RED, lineHeight: 1.15}}>{g > 0.5 ? typed(r, t, 26.9 + i * 0.5 + 0.2, 26.9 + i * 0.5 + 0.7) : q}</div></div>)}
          </div></div>
        <div style={{position: 'absolute', left: 0, width: 1080, top: 1260, display: 'flex', justifyContent: 'center'}}><Pill c="#FFF" bg={GR} fs={46} a={P(t, 28.3, 28.6)}>plus de question sans réponse</Pill></div>
      </div>; })() : null}

    {/* H — l'acheteur va chercher ailleurs ce qu'il ne trouve pas */}
    {pH > 0 ? (() => { const go = io(P(t, 30.4, 31.7));
      return <div style={{opacity: oc(pH)}}>
        <div style={{position: 'absolute', left: 50, top: 480, opacity: 1 - 0.4 * go}}><PageCard name="votre-entreprise.fr" c={GREY} w={450} title="Délais : ?"/></div>
        <div style={{position: 'absolute', left: 580, top: 480}}><PageCard name="concurrent-a.fr" c={GR} w={450} title="Délais affichés ✓"/></div>
        <Person x={L(220, 760, go)} y={1080} s={1.3} walk={go > 0 && go < 1 ? t * 1.8 : 0} c={BLUE}/>
        {go > 0.2 ? <div style={{position: 'absolute', left: 0, width: 1080, top: 1340, display: 'flex', justifyContent: 'center', transform: 'rotate(-3deg)'}}><Pill c="#FFF" bg={RED} fs={48} a={P(t, 30.7, 31.0)}>il le trouve chez un autre →</Pill></div> : null}
      </div>; })() : null}

    <Cap t={t}/>
  </AbsoluteFill>; };
