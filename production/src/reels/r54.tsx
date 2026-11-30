import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Logo, OR} from '../lib';
// Réel 54 — « Que faire, chaque semaine, pour que votre site vous rapporte des clients ? » (30/11/2026)
// Mécanique reprise du réel @neilpatel du 29/11 (« The top 1% run a routine… », 12,4 k vues ≈ 2× sa moyenne) : une routine
// jour / semaine / mois plutôt qu'un grand coup. Transposé aux dirigeants de PME, angle site + référencement :
// répondre aux demandes le jour même, tester son propre formulaire comme un client, ajouter une page ou une preuve par mois.
// Décor unique : l'agenda du dirigeant (colonnes JOUR / SEMAINE / MOIS) qui se remplit.
// Temps = temps réel de audio/r54.wav (voix déjà accélérée ×1,05).
export const dur = 52.9;
const INK = '#221D2B', BG = '#F4F0E8', LINE = '#E0D9CC', MID = '#857D8C', GR = '#16A05A', RED = '#E0362C', BLUE = '#2F6FEB', PLUM = '#3A1D47', PAPER = '#FFF8D6', STAR = '#F2B01E';
const cl = (x: number) => Math.max(0, Math.min(1, x));
const P = (t: number, a: number, b: number) => cl((t - a) / (b - a));
const oc = (x: number) => 1 - Math.pow(1 - x, 3);
const io = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const ob = (x: number) => { const c = 1.9; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
const L = (a: number, b: number, x: number) => a + (b - a) * x;
const win = (t: number, a: number, b: number, f = 0.3) => P(t, a, a + f) * (1 - P(t, b - f, b));

// ---------- sous-titres ----------
const CAP: [number, number, string, string?][] = [
  [3.6, 5.2, 'Pas un grand chantier.', 'grand chantier'],
  [5.25, 8.8, 'Une routine : un geste par jour, par semaine, par mois.', 'routine'],
  [8.85, 10.85, 'Un site qu’on oublie décroche, sans prévenir.', 'décroche'],
  [10.9, 15.85, 'Chaque demande reçue : réponse dans la journée.', 'dans la journée'],
  [15.9, 19.7, 'Le premier qui répond prend l’avance.', 'prend l’avance'],
  [19.8, 23.9, 'Faites une demande de devis sur votre site, comme un client.', 'comme un client'],
  [23.95, 27.7, 'Le formulaire marche ? Qui reçoit ? Qui rappelle ?', 'Qui rappelle ?'],
  [27.85, 30.4, 'Ajoutez une page ou une preuve.', 'une page ou une preuve'],
  [30.45, 34.4, 'La question n° 1 de vos commerciaux, une réalisation, un avis.', 'question n° 1'],
  [34.5, 36.4, 'Exemple : une société de nettoyage industriel.', 'nettoyage industriel'],
  [36.42, 41.2, 'Sa demande de test arrive dans une boîte que plus personne ne lit.', 'plus personne ne lit'],
];
const Cap: React.FC<{t: number}> = ({t}) => { const c = CAP.find((x) => t >= x[0] && t < x[1]); if (!c) return null;
  const [a, , txt, hi] = c; const p = oc(P(t, a, a + 0.22)); const i = hi ? txt.indexOf(hi) : -1;
  return <div style={{position: 'absolute', left: 70, width: 940, top: 1530, textAlign: 'center', fontSize: 54, fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.13, color: INK, opacity: p, transform: `translateY(${(1 - p) * 18}px)`}}>
    {i < 0 ? txt : <>{txt.slice(0, i)}<span style={{color: OR}}>{hi}</span>{txt.slice(i + hi!.length)}</>}</div>; };

const Pill: React.FC<{c: string; bg: string; a?: number; fs?: number; children: React.ReactNode}> = ({c, bg, a = 1, fs = 30, children}) => (
  <div style={{fontSize: fs, fontWeight: 800, color: c, background: bg, borderRadius: 14, padding: '9px 18px', opacity: a, whiteSpace: 'nowrap', transform: `scale(${0.7 + 0.3 * ob(cl(a))})`, display: 'inline-block'}}>{children}</div>);

// ---------- icônes dessinées (aucune marque) ----------
const Ico: React.FC<{k: string; c?: string; s?: number; w?: number}> = ({k, c = INK, s = 64, w = 2}) => {
  const st = {fill: 'none', stroke: c, strokeWidth: w, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};
  return <svg width={s} height={s} viewBox="0 0 24 24">
    {k === 'mail' && <><rect x="3" y="5.5" width="18" height="13" rx="2" {...st}/><path d="M3.5 6.5l8.5 6.5 8.5-6.5" {...st}/></>}
    {k === 'sun' && <><circle cx="12" cy="12" r="4" {...st}/><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8" {...st}/></>}
    {k === 'week' && <><rect x="3.5" y="5" width="17" height="15" rx="2" {...st}/><path d="M3.5 9.5h17M8 3v4M16 3v4M7.5 14h2M11 14h2M14.5 14h2" {...st}/></>}
    {k === 'month' && <><rect x="3.5" y="5" width="17" height="15" rx="2" {...st}/><path d="M3.5 9.5h17M8 3v4M16 3v4" {...st}/><path d="M8.5 13h1M11.5 13h1M14.5 13h1M8.5 16.5h1M11.5 16.5h1" {...st}/></>}
    {k === 'phone' && <><rect x="7" y="2.5" width="10" height="19" rx="2.2" {...st}/><path d="M10.5 18.5h3" {...st}/></>}
    {k === 'call' && <path d="M6.5 3.5l3 .5 1.2 4-2 1.5a11 11 0 005.8 5.8l1.5-2 4 1.2.5 3c0 1-1 2-2 2C10.5 19.5 4.5 13.5 4.5 5.5c0-1 1-2 2-2z" {...st}/>}
    {k === 'inbox' && <><path d="M3.5 13l2.5-7.5h12L20.5 13v5.5h-17z" {...st}/><path d="M3.5 13h5l1 2h5l1-2h5" {...st}/></>}
    {k === 'reply' && <><path d="M10 6L4 11.5l6 5.5" {...st}/><path d="M4.5 11.5H14a6 6 0 016 6v1" {...st}/></>}
    {k === 'doc' && <><path d="M7 3h7l4 4v14H7z" {...st}/><path d="M14 3v4h4M9.5 12h6M9.5 15.5h6" {...st}/></>}
    {k === 'photo' && <><rect x="3.5" y="5" width="17" height="14" rx="2" {...st}/><circle cx="9" cy="10" r="1.8" {...st}/><path d="M4 17l5-4.5 3.5 3 3-2.5L20 17" {...st}/></>}
    {k === 'star' && <path d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.1l-5.7 3.2 1.2-6.4-4.7-4.4 6.4-.8z" {...st}/>}
    {k === 'chk' && <path d="M5 12.5l4.5 4.5L19 7.5" {...st}/>}
    {k === 'build' && <><path d="M4 20h16M6 20V10l6-5 6 5v10" {...st}/><path d="M10 20v-5h4v5" {...st}/></>}
    {k === 'user' && <><circle cx="12" cy="8" r="3.6" {...st}/><path d="M4.5 20c.8-4 3.8-6 7.5-6s6.7 2 7.5 6" {...st}/></>}
  </svg>; };

const Check: React.FC<{a: number; s?: number}> = ({a, s = 56}) => (
  <div style={{width: s, height: s, borderRadius: s / 2, background: a > 0 ? GR : 'transparent', border: a > 0 ? 'none' : `3px dashed ${LINE}`, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${1 + 0.3 * Math.sin(Math.PI * cl(a))})`, flexShrink: 0}}>
    {a > 0 ? <svg width={s * 0.6} height={s * 0.6} viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#FFF" strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="24" strokeDashoffset={24 * (1 - oc(a))}/></svg> : null}</div>);

// ---------- l'agenda : 3 colonnes ----------
const COLS = [{l: 'JOUR', k: 'sun'}, {l: 'SEMAINE', k: 'week'}, {l: 'MOIS', k: 'month'}];
const Planner: React.FC<{t: number; y: number; on: number[]; act?: number; done?: number[]; h?: number}> = ({t, y, on, act = -1, done = [0, 0, 0], h = 520}) => (
  <div style={{position: 'absolute', left: 90, top: y, width: 900, height: h, borderRadius: 32, background: '#FFF', border: `3px solid ${LINE}`, boxShadow: '0 24px 60px #221D2B18', display: 'flex', overflow: 'hidden'}}>
    {COLS.map((c, i) => { const a = oc(on[i]); const hot = act === i;
      return <div key={i} style={{flex: 1, borderLeft: i ? `3px solid ${LINE}` : 'none', background: hot ? '#FFF3EC' : '#FFF', display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 34, gap: 16, opacity: 0.25 + 0.75 * a}}>
        <div style={{width: 96, height: 96, borderRadius: 26, background: hot ? OR : '#F1ECE3', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${0.8 + 0.2 * ob(a)})`}}><Ico k={c.k} s={60} c={hot ? '#FFF' : INK} w={2.2}/></div>
        <div style={{fontSize: 38, fontWeight: 800, letterSpacing: '0.04em', color: hot ? OR : INK}}>{c.l}</div>
        <div style={{fontSize: 26, fontWeight: 700, color: MID}}>1 geste</div>
        <div style={{marginTop: 'auto', marginBottom: 40}}><Check a={done[i]} s={84}/></div>
      </div>; })}
  </div>);

// ---------- une ligne de boîte mail ----------
const MailRow: React.FC<{from: string; sub: string; meta: string; unread?: boolean; hl?: number; w?: number}> = ({from, sub, meta, unread, hl = 0, w = 860}) => (
  <div style={{width: w, height: 116, borderRadius: 20, background: hl > 0 ? '#FFF1EE' : '#FFF', border: `${hl > 0 ? 5 : 3}px solid ${hl > 0 ? RED : LINE}`, display: 'flex', alignItems: 'center', gap: 20, padding: '0 24px', boxSizing: 'border-box'}}>
    <div style={{width: 18, height: 18, borderRadius: 9, background: unread ? RED : 'transparent', flexShrink: 0}}/>
    <div style={{width: 62, height: 62, borderRadius: 31, background: unread ? '#FDE3E0' : '#ECE7DF', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}><Ico k="mail" s={36} c={unread ? RED : MID}/></div>
    <div style={{flex: 1, minWidth: 0}}>
      <div style={{fontSize: 31, fontWeight: unread ? 800 : 600, color: unread ? INK : MID, whiteSpace: 'nowrap'}}>{sub}</div>
      <div style={{fontSize: 24, fontWeight: 600, color: MID, marginTop: 2, whiteSpace: 'nowrap'}}>{from}</div></div>
    <div style={{fontSize: 24, fontWeight: 800, color: unread ? RED : MID, whiteSpace: 'nowrap'}}>{meta}</div>
  </div>);

// ---------- carte « entreprise » ----------
const Co: React.FC<{x: number; y: number; name: string; me?: boolean; state: number; label: string; bad?: boolean}> = ({x, y, name, me, state, label, bad}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 280, height: 300, borderRadius: 26, background: '#FFF', border: `${me && state > 0 ? 6 : 3}px solid ${me && state > 0 ? OR : LINE}`, boxShadow: me && state > 0 ? `0 18px 44px ${OR}33` : '0 12px 30px #221D2B12', display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 30, boxSizing: 'border-box', transform: `scale(${me ? 1 + 0.05 * oc(state) : 1})`, opacity: bad ? 1 - 0.35 * state : 1}}>
    <div style={{width: 80, height: 80, borderRadius: 22, background: me ? '#FFE9DF' : '#ECE7DF', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Ico k="build" s={50} c={me ? OR : MID}/></div>
    <div style={{fontSize: 32, fontWeight: 800, color: INK, marginTop: 14}}>{name}</div>
    <div style={{marginTop: 26, fontSize: 25, fontWeight: 800, color: me ? GR : MID, background: me ? '#DDF3E5' : '#F1ECE3', borderRadius: 12, padding: '8px 14px', opacity: oc(state), whiteSpace: 'nowrap'}}>{label}</div>
  </div>);

// ---------- enveloppe ----------
const Env: React.FC<{x: number; y: number; s?: number; r?: number; a?: number; c?: string}> = ({x, y, s = 1, r = 0, a = 1, c = BLUE}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 150, height: 104, transform: `translate(-50%, -50%) rotate(${r}deg) scale(${s})`, opacity: a}}>
    <svg width={150} height={104} viewBox="0 0 150 104"><rect x="3" y="3" width="144" height="98" rx="12" fill="#FFF" stroke={c} strokeWidth="5"/><path d="M8 10l67 50 67-50" fill="none" stroke={c} strokeWidth="5" strokeLinejoin="round"/></svg></div>);

export const R54: React.FC = () => { const t = useCurrentFrame() / 30;
  // ---------- fin : marque puis appel à l'action ----------
  if (t >= 44.55) { const p = oc(P(t, 44.6, 45.0)); const cta = P(t, 49.3, 49.65);
    return <AbsoluteFill style={{fontFamily: 'ID, sans-serif', background: PLUM}}>
      <AbsoluteFill style={{background: `radial-gradient(90% 50% at 50% 0%, #5A2F6E 0%, ${PLUM} 60%)`}}/>
      <div style={{position: 'absolute', left: 0, width: 1080, top: 430, display: 'flex', justifyContent: 'center', opacity: p, transform: `translateY(${(1 - p) * -20}px)`}}><div style={{background: BG, borderRadius: 36, padding: '26px 44px'}}><Logo s={66}/></div></div>
      <div style={{position: 'absolute', left: 80, width: 920, top: 640, textAlign: 'center', fontSize: 56, fontWeight: 700, color: BG, lineHeight: 1.2, letterSpacing: '-0.025em', opacity: oc(P(t, 45.1, 45.5))}}>On tient cette routine<br/>pour vous,<br/><span style={{color: OR, opacity: oc(P(t, 47.4, 47.75))}}>et on pilote votre<br/>référencement.</span></div>
      <div style={{position: 'absolute', left: 60, width: 960, top: 1080, textAlign: 'center', opacity: oc(cta), transform: `translateY(${(1 - oc(cta)) * 30}px)`}}>
        <div style={{fontSize: 104, fontWeight: 800, color: BG, letterSpacing: '-0.04em', lineHeight: 1}}>Commentez <span style={{color: OR}}>« SEO »</span></div>
        <div style={{fontSize: 54, fontWeight: 600, color: BG, marginTop: 28, lineHeight: 1.2, opacity: oc(P(t, 50.6, 50.95))}}>pour réserver<br/>votre premier échange</div>
      </div></AbsoluteFill>; }

  const hookBig = 1 - P(t, 1.4, 1.8);
  const pA = 1 - P(t, 5.3, 5.65);                     // boîte mail : demande non lue (problème visible dès la 1re image)
  const pA2 = win(t, 5.35, 8.95, 0.3);                // l'agenda apparaît : jour / semaine / mois
  const pB = win(t, 8.8, 10.95, 0.3);                 // le site qu'on oublie décroche
  const pC = win(t, 10.85, 15.95, 0.3);               // JOUR : réponse dans la journée
  const pC2 = win(t, 15.85, 19.75, 0.3);              // le premier qui répond
  const pD = win(t, 19.7, 23.95, 0.3);                // SEMAINE : demande de devis comme un client
  const pD2 = win(t, 23.85, 27.8, 0.3);               // les 3 questions
  const pE = win(t, 27.75, 34.45, 0.3);               // MOIS : une page ou une preuve
  const pF = win(t, 34.4, 41.25, 0.3);                // exemple nettoyage industriel
  const pG = P(t, 41.2, 41.55);                       // conclusion

  return <AbsoluteFill style={{fontFamily: 'ID, sans-serif', background: BG, overflow: 'hidden'}}>
    <AbsoluteFill style={{backgroundImage: `linear-gradient(${LINE}66 2px, transparent 2px), linear-gradient(90deg, ${LINE}66 2px, transparent 2px)`, backgroundSize: '60px 60px', opacity: 0.6}}/>
    {/* question : en entier dès la première image, puis rappel en bandeau */}
    {t < 41.2 ? <div style={{position: 'absolute', left: 50, width: 980, top: L(80, 110, 1 - hookBig), textAlign: 'center', fontWeight: 800, letterSpacing: '-0.035em', color: INK, fontSize: L(46, 80, hookBig), lineHeight: 1.05}}>
      Que faire, <span style={{color: OR}}>chaque semaine</span>,<br/>pour que votre site<br/>vous rapporte des clients ?</div> : null}

    {/* A — la boîte mail : une demande de devis non lue depuis 3 jours */}
    {pA > 0 ? <div style={{opacity: pA}}>
      <div style={{position: 'absolute', left: 90, top: L(450, 410, 1 - hookBig), width: 900, borderRadius: 30, background: '#FBFAF7', border: `3px solid ${LINE}`, boxShadow: '0 22px 54px #221D2B18', padding: '26px 20px 26px', boxSizing: 'border-box'}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 14, padding: '0 10px 20px'}}><Ico k="inbox" s={48} c={INK}/><div style={{fontSize: 38, fontWeight: 800, color: INK}}>Boîte de réception</div></div>
        <div style={{display: 'flex', flexDirection: 'column', gap: 14}}>
          <MailRow unread hl={1} from="via votre site" sub="Nouvelle demande de devis" meta="non lue · 3 j"/>
          <div style={{opacity: 0.6}}><MailRow from="Newsletter" sub="Les offres du mois" meta="lu"/></div>
          <div style={{opacity: 0.45}}><MailRow from="Fournisseur" sub="Facture disponible" meta="lu"/></div>
        </div>
      </div>
      {t >= 3.62 ? <div style={{position: 'absolute', left: 0, width: 1080, top: 1000, display: 'flex', justifyContent: 'center', gap: 18}}>
        <div style={{position: 'relative'}}><Pill c={MID} bg="#ECE7DF" fs={36} a={oc(P(t, 3.65, 3.95))}>un grand chantier</Pill>
          <div style={{position: 'absolute', left: -6, right: -6, top: '50%', height: 7, borderRadius: 4, background: RED, transform: `scaleX(${oc(P(t, 4.3, 4.6))})`, transformOrigin: '0 50%'}}/></div>
        {t >= 5.0 ? <Pill c="#FFF" bg={OR} fs={36} a={oc(P(t, 5.0, 5.3))}>une routine</Pill> : null}
      </div> : null}
    </div> : null}

    {/* A2 — l'agenda : un geste par jour, par semaine, par mois */}
    {pA2 > 0 ? <div style={{opacity: pA2}}>
      <Planner t={t} h={640} y={L(470, 430, oc(P(t, 5.35, 5.8)))} on={[P(t, 6.18, 6.5), P(t, 7.27, 7.6), P(t, 8.14, 8.45)]} act={t < 6.18 ? -1 : t < 7.27 ? 0 : t < 8.14 ? 1 : 2}/>
      <div style={{position: 'absolute', left: 0, width: 1080, top: 1150, display: 'flex', justifyContent: 'center', opacity: oc(P(t, 5.5, 5.8))}}><Pill c="#FFF" bg={OR} fs={36}>une routine</Pill></div>
    </div> : null}

    {/* B — un site qu'on oublie décroche, sans prévenir */}
    {pB > 0 ? (() => { const d = io(P(t, 9.2, 10.6));
      return <div style={{opacity: pB}}>
        <div style={{position: 'absolute', left: 140, top: 400, width: 800, height: 900, borderRadius: 30, background: '#FFF', border: `3px solid ${LINE}`, boxShadow: '0 22px 54px #221D2B14', overflow: 'hidden'}}>
          <div style={{margin: '30px 34px 10px', height: 64, borderRadius: 32, background: '#F1ECE3', display: 'flex', alignItems: 'center', padding: '0 26px', fontSize: 28, fontWeight: 600, color: MID}}>votre métier + votre ville</div>
          {[0, 1, 2, 3, 4, 5].map((i) => <div key={i} style={{position: 'absolute', left: 34, top: 130 + i * 122, width: 732, height: 100, borderRadius: 18, background: '#FAF8F4', border: `2px solid ${LINE}`}}>
            <div style={{margin: '22px 24px 0', width: [420, 380, 450, 360, 410, 390][i], height: 22, borderRadius: 11, background: '#E6E0D6'}}/><div style={{margin: '14px 24px 0', width: 520, height: 14, borderRadius: 7, background: '#EFEAE2'}}/></div>)}
          {/* votre site glisse vers le bas */}
          <div style={{position: 'absolute', left: 30, top: L(130 + 122, 130 + 5 * 122, d), width: 740, height: 104, borderRadius: 18, background: '#FFF3EC', border: `4px solid ${OR}`, display: 'flex', alignItems: 'center', gap: 16, padding: '0 22px', boxSizing: 'border-box', boxShadow: `0 10px 26px ${OR}26`, filter: `grayscale(${d * 0.7})`}}>
            <div style={{fontSize: 34, fontWeight: 800, color: INK}}>votre-site.fr</div><div style={{flex: 1}}/>
            <svg width={50} height={50} viewBox="0 0 24 24"><path d="M12 5v14M6 13l6 6 6-6" fill="none" stroke={RED} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" opacity={P(t, 9.3, 9.6)}/></svg></div>
        </div>
        {t >= 10.2 ? <div style={{position: 'absolute', left: 0, width: 1080, top: 1340, display: 'flex', justifyContent: 'center'}}><Pill c={RED} bg="#FDE3E0" fs={36} a={oc(P(t, 10.2, 10.5))}>sans prévenir</Pill></div> : null}
      </div>; })() : null}

    {/* C — JOUR : chaque demande a sa réponse dans la journée */}
    {pC > 0 ? (() => { const arr = oc(P(t, 12.95, 13.45)); const rep = P(t, 14.3, 14.7); const ok = P(t, 15.0, 15.3);
      return <div style={{opacity: pC}}>
        <div style={{position: 'absolute', left: 0, width: 1080, top: 390, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 18, opacity: oc(P(t, 10.93, 11.25))}}>
          <div style={{width: 84, height: 84, borderRadius: 24, background: OR, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Ico k="sun" s={56} c="#FFF" w={2.2}/></div>
          <div style={{fontSize: 64, fontWeight: 800, color: INK, letterSpacing: '-0.03em'}}>Chaque <span style={{color: OR}}>jour</span></div></div>
        <div style={{position: 'absolute', left: 90, top: 560, width: 900, borderRadius: 30, background: '#FBFAF7', border: `3px solid ${LINE}`, padding: 22, boxSizing: 'border-box', transform: `translateY(${(1 - arr) * 40}px)`, opacity: arr}}>
          <MailRow unread={rep === 0} from="via votre site" sub="Nouvelle demande de devis" meta={rep > 0 ? 'répondu' : 'à l’instant'} w={852}/></div>
        {rep > 0 ? <div style={{position: 'absolute', left: 90, top: 760, width: 900, height: 150, borderRadius: 26, background: '#F1FAF4', border: `3px solid #BFE6CF`, display: 'flex', alignItems: 'center', gap: 22, padding: '0 30px', boxSizing: 'border-box', opacity: oc(rep), transform: `translateX(${(1 - oc(rep)) * 120}px)`}}>
          <Ico k="reply" s={60} c={GR} w={2.4}/><div style={{fontSize: 40, fontWeight: 800, color: INK}}>Réponse envoyée</div><div style={{flex: 1}}/><Check a={ok} s={70}/></div> : null}
        {ok > 0 ? <div style={{position: 'absolute', left: 0, width: 1080, top: 960, display: 'flex', justifyContent: 'center'}}><Pill c="#FFF" bg={GR} fs={40} a={oc(ok)}>le jour même</Pill></div> : null}
      </div>; })() : null}

    {/* C2 — le prospect écrit à plusieurs entreprises : le premier qui répond prend l'avance */}
    {pC2 > 0 ? (() => { const fly = io(P(t, 16.1, 16.9)); const win1 = P(t, 17.95, 18.3); const lead = P(t, 18.75, 19.05);
      return <div style={{opacity: pC2}}>
        <div style={{position: 'absolute', left: 492, top: 400, width: 96, height: 96, borderRadius: 48, background: '#FFF', border: `5px solid ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Ico k="user" s={58} c={INK}/></div>
        <div style={{position: 'absolute', left: 0, width: 1080, top: 510, textAlign: 'center', fontSize: 30, fontWeight: 800, color: MID}}>le prospect qui compare</div>
        {[0, 1, 2].map((i) => <Env key={i} x={L(540, 200 + i * 340, fly)} y={L(470, 700, fly)} s={0.55} a={fly > 0 && fly < 1 ? 1 : 0} r={(i - 1) * 12}/>)}
        {[{n: 'Concurrent A'}, {n: 'Vous', me: true}, {n: 'Concurrent B'}].map((c, i) => (
          <Co key={i} x={60 + i * 340} y={760} name={c.n} me={c.me} state={c.me ? win1 : P(t, 18.2, 18.5)} bad={!c.me} label={c.me ? 'Répondu en 1er' : 'toujours rien'}/>))}
        {lead > 0 ? <div style={{position: 'absolute', left: 0, width: 1080, top: 1110, display: 'flex', justifyContent: 'center'}}><Pill c="#FFF" bg={OR} fs={40} a={oc(lead)}>il prend l’avance</Pill></div> : null}
      </div>; })() : null}

    {/* D — SEMAINE : faire une demande de devis sur son propre site */}
    {pD > 0 ? (() => { const typ = P(t, 20.9, 22.6); const send = P(t, 22.6, 22.9); const lab = P(t, 23.05, 23.35);
      const fields = [['Nom', 'Votre nom'], ['Téléphone', '06 •• •• •• ••'], ['Besoin', 'Un devis, svp']];
      return <div style={{opacity: pD}}>
        <div style={{position: 'absolute', left: 0, width: 1080, top: 390, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 18, opacity: oc(P(t, 19.85, 20.15))}}>
          <div style={{width: 84, height: 84, borderRadius: 24, background: OR, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Ico k="week" s={56} c="#FFF" w={2.2}/></div>
          <div style={{fontSize: 64, fontWeight: 800, color: INK, letterSpacing: '-0.03em'}}>Chaque <span style={{color: OR}}>semaine</span></div></div>
        {/* téléphone */}
        <div style={{position: 'absolute', left: 300, top: 530, width: 480, height: 820, borderRadius: 60, background: INK, padding: 18, boxSizing: 'border-box', boxShadow: '0 30px 70px #221D2B33', transform: `translateY(${(1 - oc(P(t, 19.9, 20.4))) * 80}px)`}}>
          <div style={{width: '100%', height: '100%', borderRadius: 44, background: '#FFF', padding: '50px 30px', boxSizing: 'border-box'}}>
            <div style={{fontSize: 22, fontWeight: 700, color: MID}}>votre-site.fr/devis</div>
            <div style={{fontSize: 40, fontWeight: 800, color: INK, marginTop: 10, letterSpacing: '-0.02em'}}>Demande de devis</div>
            {fields.map(([k, v], i) => { const ft = P(typ, i / 3, (i + 1) / 3); const n = Math.round(v.length * ft);
              return <div key={i} style={{marginTop: 22}}><div style={{fontSize: 22, fontWeight: 700, color: MID}}>{k}</div>
                <div style={{marginTop: 6, height: 66, borderRadius: 14, border: `3px solid ${ft > 0 && ft < 1 ? OR : LINE}`, display: 'flex', alignItems: 'center', padding: '0 16px', fontSize: 28, fontWeight: 700, color: INK}}>{v.slice(0, n)}{ft > 0 && ft < 1 && Math.floor(t * 4) % 2 ? '|' : ''}</div></div>; })}
            <div style={{marginTop: 34, height: 80, borderRadius: 40, background: OR, color: '#FFF', fontSize: 32, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${1 - 0.06 * Math.sin(Math.PI * send)})`}}>Envoyer</div>
          </div></div>
        {lab > 0 ? <div style={{position: 'absolute', left: 0, width: 1080, top: 1240, display: 'flex', justifyContent: 'center', transform: 'rotate(-3deg)'}}>
          <div style={{fontSize: 42, fontWeight: 800, color: INK, background: PAPER, borderRadius: 10, padding: '14px 28px', boxShadow: '0 12px 28px #0000002A', opacity: oc(lab), transform: `scale(${0.6 + 0.4 * ob(lab)})`}}>comme <span style={{color: OR}}>un client</span></div></div> : null}
      </div>; })() : null}

    {/* D2 — les 3 questions du test */}
    {pD2 > 0 ? <div style={{opacity: pD2}}>
      <div style={{position: 'absolute', left: 90, top: 420, width: 900, borderRadius: 30, background: '#FFF', border: `3px solid ${LINE}`, boxShadow: '0 22px 54px #221D2B14', padding: '34px 40px', boxSizing: 'border-box'}}>
        <div style={{fontSize: 44, fontWeight: 800, color: INK, letterSpacing: '-0.03em', marginBottom: 10}}>Le test de la semaine</div>
        {[{l: 'Le formulaire marche sur téléphone ?', k: 'phone', at: 23.98}, {l: 'Qui reçoit le message ?', k: 'inbox', at: 25.78}, {l: 'Qui rappelle ?', k: 'call', at: 26.79}].map((q, i) => { const a = P(t, q.at, q.at + 0.3); const ok = P(t, q.at + 0.75, q.at + 1.0);
          return <div key={i} style={{marginTop: 22, height: 150, borderRadius: 22, background: ok > 0 ? '#F1FAF4' : '#FAF8F4', border: `3px solid ${ok > 0 ? '#BFE6CF' : LINE}`, display: 'flex', alignItems: 'center', gap: 22, padding: '0 26px', opacity: 0.2 + 0.8 * oc(a), transform: `translateX(${(1 - oc(a)) * 60}px)`}}>
            <Ico k={q.k} s={60} c={a > 0 ? INK : MID} w={2.2}/><div style={{flex: 1, fontSize: 36, fontWeight: 800, color: INK, lineHeight: 1.1}}>{q.l}</div><Check a={ok} s={66}/></div>; })}
      </div>
    </div> : null}

    {/* E — MOIS : une page ou une preuve, empilées sur le site */}
    {pE > 0 ? (() => { const bricks = [{l: 'Page : la question n° 1 de vos commerciaux', k: 'doc', at: 30.5}, {l: 'Une réalisation, en photos', k: 'photo', at: 32.35}, {l: 'Un avis client', k: 'star', at: 33.45}];
      return <div style={{opacity: pE}}>
        <div style={{position: 'absolute', left: 0, width: 1080, top: 390, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 18, opacity: oc(P(t, 27.9, 28.2))}}>
          <div style={{width: 84, height: 84, borderRadius: 24, background: OR, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Ico k="month" s={56} c="#FFF" w={2.2}/></div>
          <div style={{fontSize: 64, fontWeight: 800, color: INK, letterSpacing: '-0.03em'}}>Chaque <span style={{color: OR}}>mois</span></div></div>
        <div style={{position: 'absolute', left: 0, width: 1080, top: 520, display: 'flex', justifyContent: 'center', gap: 20}}>
          <Pill c={INK} bg="#FFF" fs={36} a={oc(P(t, 28.65, 28.95))}>+ une page</Pill>{t >= 29.55 ? <Pill c={INK} bg="#FFF" fs={36} a={oc(P(t, 29.55, 29.85))}>+ une preuve</Pill> : null}</div>
        {/* le site, dont la pile grandit */}
        <div style={{position: 'absolute', left: 140, top: 640, width: 800, height: 700, borderRadius: 30, background: '#FFF', border: `3px solid ${LINE}`, boxShadow: '0 22px 54px #221D2B14', overflow: 'hidden'}}>
          <div style={{height: 60, background: '#ECE7DF', display: 'flex', alignItems: 'center', padding: '0 24px', gap: 10}}>
            {[0, 1, 2].map((i) => <div key={i} style={{width: 16, height: 16, borderRadius: 8, background: ['#F26B5B', '#F5BD4F', '#5BC46B'][i]}}/>)}
            <div style={{marginLeft: 16, flex: 1, height: 36, borderRadius: 18, background: '#FFF', fontSize: 22, fontWeight: 600, color: MID, display: 'flex', alignItems: 'center', padding: '0 16px'}}>votre-site.fr</div></div>
          {bricks.map((b, i) => { const a = P(t, b.at, b.at + 0.35); const y = 470 - i * 150;
            return <div key={i} style={{position: 'absolute', left: 40, top: L(y - 260, y, ob(a)), width: 720, height: 128, borderRadius: 20, background: i === 0 ? '#FFF3EC' : '#FAF8F4', border: `3px solid ${i === 0 ? OR : LINE}`, display: 'flex', alignItems: 'center', gap: 18, padding: '0 24px', boxSizing: 'border-box', opacity: oc(a)}}>
              <Ico k={b.k} s={54} c={i === 0 ? OR : INK} w={2.2}/>
              <div style={{fontSize: i === 0 ? 30 : 34, fontWeight: 800, color: INK, lineHeight: 1.1}}>{b.l}</div>
              {i === 2 ? <div style={{display: 'flex', gap: 2, marginLeft: 'auto'}}>{[0, 1, 2, 3, 4].map((k) => <svg key={k} width={30} height={30} viewBox="0 0 24 24"><path d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.1l-5.7 3.2 1.2-6.4-4.7-4.4 6.4-.8z" fill={STAR}/></svg>)}</div> : null}</div>; })}
          <div style={{position: 'absolute', left: 40, bottom: 30, width: 720, height: 40, borderRadius: 12, background: '#EFEAE2'}}/>
        </div>
      </div>; })() : null}

    {/* F — exemple : une société de nettoyage industriel */}
    {pF > 0 ? (() => { const fly = io(P(t, 36.6, 37.8)); const dust = P(t, 37.9, 38.4); const pile = P(t, 38.6, 40.0); const stamp = P(t, 40.0, 40.35);
      return <div style={{opacity: pF}}>
        <div style={{position: 'absolute', left: 0, width: 1080, top: 390, display: 'flex', justifyContent: 'center', opacity: oc(P(t, 34.55, 34.85))}}><Pill c="#FFF" bg={INK} fs={34}>Exemple : une société de nettoyage industriel</Pill></div>
        {/* le dirigeant envoie sa demande de test */}
        <div style={{position: 'absolute', left: 110, top: 560, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, opacity: oc(P(t, 35.0, 35.3))}}>
          <div style={{width: 130, height: 130, borderRadius: 65, background: '#FFF', border: `5px solid ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Ico k="user" s={80} c={INK}/></div>
          <div style={{fontSize: 30, fontWeight: 800, color: INK}}>le dirigeant</div></div>
        {t >= 36.5 ? <Env x={L(240, 760, fly)} y={L(800, 760, fly) - Math.sin(Math.PI * fly) * 160} s={L(0.9, 0.55, fly)} r={L(-10, 6, fly)} a={1 - P(t, 37.75, 37.95)}/> : null}
        {t >= 36.5 ? <div style={{position: 'absolute', left: 140, top: 870, width: 220, textAlign: 'center', fontSize: 26, fontWeight: 800, color: BLUE, opacity: oc(P(t, 36.5, 36.8)) * (1 - P(t, 37.4, 37.6))}}>demande de test</div> : null}
        {/* la boîte oubliée */}
        <div style={{position: 'absolute', left: 560, top: 560, width: 420, height: 420, borderRadius: 30, background: '#FFF', border: `3px solid ${LINE}`, boxShadow: '0 20px 50px #221D2B18', display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 34, boxSizing: 'border-box', filter: `grayscale(${0.8 * dust})`, opacity: oc(P(t, 35.3, 35.6))}}>
          <Ico k="inbox" s={110} c={MID} w={1.8}/>
          <div style={{fontSize: 30, fontWeight: 800, color: INK, marginTop: 12}}>contact@…</div>
          <div style={{marginTop: 16, fontSize: 26, fontWeight: 800, color: RED, background: '#FDE3E0', borderRadius: 12, padding: '8px 14px', opacity: oc(dust)}}>plus personne ne lit</div>
          {/* poussière / toiles */}
          {Array.from({length: 18}).map((_, i) => <div key={i} style={{position: 'absolute', left: 30 + ((i * 73) % 360), top: 30 + ((i * 131) % 360), width: 8 + (i % 3) * 4, height: 8 + (i % 3) * 4, borderRadius: 8, background: '#B8AFA3', opacity: 0.5 * dust}}/>)}
        </div>
        {/* la pile de demandes non lues */}
        {Array.from({length: 7}).map((_, i) => { const a = P(pile, i / 7, (i + 1) / 7);
          return <Env key={i} x={770 + ((i % 2) * 2 - 1) * 30 + (i % 3) * 8} y={1180 - i * 34} s={0.75} r={((i * 37) % 17) - 8} a={oc(a)} c={RED}/>; })}
        {t >= 38.6 ? <div style={{position: 'absolute', left: 560, top: 1290, width: 420, textAlign: 'center', fontSize: 28, fontWeight: 800, color: RED, opacity: oc(P(t, 38.6, 38.9))}}>demandes jamais lues</div> : null}
        {stamp > 0 ? <div style={{position: 'absolute', left: 0, width: 1080, top: 700, display: 'flex', justifyContent: 'center'}}>
          <div style={{transform: `rotate(-8deg) scale(${0.6 + 0.4 * ob(stamp)})`, opacity: oc(stamp), fontSize: 72, fontWeight: 800, color: RED, border: `8px solid ${RED}`, borderRadius: 20, padding: '8px 30px', background: '#FFFFFFE8', whiteSpace: 'nowrap', letterSpacing: '-0.02em'}}>ses clients perdus</div></div> : null}
      </div>; })() : null}

    {/* G — conclusion : l'agenda coché, la régularité */}
    {pG > 0 ? <div style={{opacity: oc(pG)}}>
      <Planner t={t} y={L(440, 400, oc(pG))} h={440} on={[1, 1, 1]} done={[P(t, 41.5, 41.8), P(t, 41.85, 42.15), P(t, 42.2, 42.5)]}/>
      <div style={{position: 'absolute', left: 60, width: 960, top: 960, textAlign: 'center', fontSize: 64, fontWeight: 800, color: INK, letterSpacing: '-0.035em', lineHeight: 1.1, opacity: oc(P(t, 41.35, 41.7))}}>Rien de spectaculaire.</div>
      <div style={{position: 'absolute', left: 60, width: 960, top: 1070, textAlign: 'center', fontSize: 72, fontWeight: 800, color: INK, letterSpacing: '-0.04em', lineHeight: 1.08, opacity: oc(P(t, 42.4, 42.75)), transform: `translateY(${(1 - oc(P(t, 42.4, 42.75))) * 26}px)`}}>C’est la <span style={{color: OR}}>régularité</span><br/>qui fait remonter<br/>un site.</div>
    </div> : null}

    <Cap t={t}/>
  </AbsoluteFill>; };
