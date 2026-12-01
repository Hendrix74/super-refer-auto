import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Logo, OR} from '../lib';
// Réel 55 — « Pourquoi votre fiche Google ne sort que quand on tape votre nom ? » (01/12/2026)
// Mécanique reprise des pépites @qs_seo du 29-30/11 (« Je suis sûr que tu ne sais pas que tu peux faire ça sur ta Fiche Google »,
// 7,6 k vues ≈ 10× sa moyenne ; « Fais ça tout de suite si tu as une fiche Google ») : une action gratuite, à faire aujourd'hui.
// Transposé aux dirigeants de PME : remplir la rubrique Services de la fiche avec les mots des clients, puis une page par service.
// Décor : un téléphone avec Google, puis la fiche et son panneau Services. Temps = temps réel de audio/r55.wav (voix déjà ×1,05).
export const dur = 47.6;
const INK = '#1B2233', BG = '#F3F1EC', LINE = '#DDD8CE', MID = '#7E8494', GR = '#16A05A', RED = '#E0362C', BLUE = '#2F6FEB', WINE = '#4A1528', STAR = '#F2B01E', PAPER = '#FFF8D6';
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
  [2.95, 4.0, 'Faites ça aujourd’hui.', 'aujourd’hui'],
  [4.0, 6.3, 'C’est gratuit, et presque personne ne le fait.', 'gratuit'],
  [6.45, 8.3, 'Vos clients ne tapent pas votre nom.', 'pas votre nom'],
  [8.3, 11.7, 'Ils tapent ce qu’ils cherchent.', 'ce qu’ils cherchent'],
  [11.8, 14.3, 'Et votre fiche ne dit nulle part que vous le faites.', 'nulle part'],
  [14.35, 16.6, 'Ouvrez-la, rubrique Services.', 'Services'],
  [16.6, 20.9, 'Chaque prestation, avec les mots de vos clients.', 'les mots de vos clients'],
  [20.95, 24.1, 'Deux lignes pour chacune : pour qui, et où.', 'pour qui, et où'],
  [24.2, 27.6, 'Sur votre site : une page par service, avec les mêmes mots.', 'les mêmes mots'],
  [27.7, 31.0, 'Exemple : une fiche qui dit juste « maintenance ».', '« maintenance »'],
  [31.1, 34.3, 'Ses dépannages, personne ne les voit. Pas même Google.', 'Pas même Google'],
];
const Cap: React.FC<{t: number}> = ({t}) => { const c = CAP.find((x) => t >= x[0] && t < x[1]); if (!c) return null;
  const [a, , txt, hi] = c; const p = oc(P(t, a, a + 0.22)); const i = hi ? txt.indexOf(hi) : -1;
  return <div style={{position: 'absolute', left: 70, width: 940, top: 1560, textAlign: 'center', fontSize: 52, fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.13, color: INK, opacity: p, transform: `translateY(${(1 - p) * 18}px)`}}>
    {i < 0 ? txt : <>{txt.slice(0, i)}<span style={{color: OR}}>{hi}</span>{txt.slice(i + hi!.length)}</>}</div>; };

const Pill: React.FC<{c: string; bg: string; a?: number; fs?: number; children: React.ReactNode}> = ({c, bg, a = 1, fs = 30, children}) => (
  <div style={{fontSize: fs, fontWeight: 800, color: c, background: bg, borderRadius: 14, padding: '9px 18px', opacity: a, whiteSpace: 'nowrap', transform: `scale(${0.7 + 0.3 * ob(cl(a))})`, display: 'inline-block'}}>{children}</div>);

const Ico: React.FC<{k: string; c?: string; s?: number; w?: number}> = ({k, c = INK, s = 64, w = 2}) => {
  const st = {fill: 'none', stroke: c, strokeWidth: w, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};
  return <svg width={s} height={s} viewBox="0 0 24 24">
    {k === 'search' && <><circle cx="10.5" cy="10.5" r="6" {...st}/><path d="M15 15l5.5 5.5" {...st}/></>}
    {k === 'pin' && <><path d="M12 21s-6.5-6.2-6.5-11.2a6.5 6.5 0 0113 0C18.5 14.8 12 21 12 21z" {...st}/><circle cx="12" cy="9.8" r="2.3" {...st}/></>}
    {k === 'build' && <><path d="M4 20h16M6 20V10l6-5 6 5v10" {...st}/><path d="M10 20v-5h4v5" {...st}/></>}
    {k === 'wrench' && <path d="M14.5 6.5a4 4 0 015 5l-2-.5-1.5 1.5.5 2a4 4 0 01-5-5L5 16.5a1.8 1.8 0 002.5 2.5l6-6" {...st}/>}
    {k === 'user' && <><circle cx="12" cy="8" r="3.6" {...st}/><path d="M4.5 20c.8-4 3.8-6 7.5-6s6.7 2 7.5 6" {...st}/></>}
    {k === 'eyeoff' && <><path d="M3 12s3.3-6 9-6 9 6 9 6-3.3 6-9 6-9-6-9-6z" {...st}/><circle cx="12" cy="12" r="2.6" {...st}/><path d="M4 4l16 16" {...st}/></>}
    {k === 'doc' && <><path d="M7 3h7l4 4v14H7z" {...st}/><path d="M14 3v4h4M9.5 12h6M9.5 15.5h6" {...st}/></>}
    {k === 'edit' && <><path d="M4 20h4L19 9l-4-4L4 16z" {...st}/><path d="M13.5 6.5l4 4" {...st}/></>}
  </svg>; };

const Check: React.FC<{a: number; s?: number}> = ({a, s = 50}) => (
  <div style={{width: s, height: s, borderRadius: s / 2, background: a > 0 ? GR : 'transparent', border: a > 0 ? 'none' : `3px dashed ${LINE}`, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${1 + 0.3 * Math.sin(Math.PI * cl(a))})`, flexShrink: 0}}>
    {a > 0 ? <svg width={s * 0.6} height={s * 0.6} viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#FFF" strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="24" strokeDashoffset={24 * (1 - oc(a))}/></svg> : null}</div>);

const Stars: React.FC<{n: number; s?: number}> = ({n, s = 26}) => <div style={{display: 'flex', gap: 2}}>{[0, 1, 2, 3, 4].map((k) => <svg key={k} width={s} height={s} viewBox="0 0 24 24"><path d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.1l-5.7 3.2 1.2-6.4-4.7-4.4 6.4-.8z" fill={k < n ? STAR : '#E4DED3'}/></svg>)}</div>;

// ---------- une fiche dans les résultats locaux ----------
const Listing: React.FC<{name: string; n: number; sub: string; a?: number; ghost?: boolean}> = ({name, n, sub, a = 1, ghost}) => (
  <div style={{height: 132, borderRadius: 20, background: ghost ? '#FBF6F5' : '#FFF', border: ghost ? `4px dashed ${RED}` : `2px solid ${LINE}`, display: 'flex', alignItems: 'center', gap: 18, padding: '0 20px', boxSizing: 'border-box', opacity: a, transform: `translateY(${(1 - oc(a)) * 30}px)`}}>
    <div style={{width: 78, height: 78, borderRadius: 18, background: ghost ? '#F3E4E2' : '#E9EEF8', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}><Ico k={ghost ? 'build' : 'wrench'} s={46} c={ghost ? '#C9A8A4' : BLUE}/></div>
    <div style={{flex: 1, minWidth: 0}}>
      <div style={{fontSize: 30, fontWeight: 800, color: ghost ? '#B9A9A6' : INK, whiteSpace: 'nowrap'}}>{name}</div>
      {ghost ? <div style={{fontSize: 24, fontWeight: 700, color: '#C9B9B6', marginTop: 4}}>{sub}</div> : <div style={{display: 'flex', alignItems: 'center', gap: 8, marginTop: 6}}><Stars n={n} s={22}/><div style={{fontSize: 22, fontWeight: 600, color: MID, whiteSpace: 'nowrap'}}>{sub}</div></div>}
    </div>
  </div>);

// ---------- ligne de service ----------
const Svc: React.FC<{l: string; a: number; ok: number; w?: number; hot?: boolean}> = ({l, a, ok, w = 820, hot}) => (
  <div style={{width: w, height: 104, borderRadius: 20, background: hot ? '#FFF3EC' : '#FFF', border: `3px solid ${hot ? OR : LINE}`, display: 'flex', alignItems: 'center', gap: 18, padding: '0 24px', boxSizing: 'border-box', opacity: oc(a), transform: `translateX(${(1 - oc(a)) * 80}px) scale(${0.9 + 0.1 * ob(a)})`}}>
    <Ico k="wrench" s={44} c={hot ? OR : INK} w={2.2}/><div style={{flex: 1, fontSize: 34, fontWeight: 800, color: INK, whiteSpace: 'nowrap'}}>{l}</div><Check a={ok} s={56}/></div>);

export const R55: React.FC = () => { const t = useCurrentFrame() / 30;
  // ---------- fin : marque puis appel à l'action ----------
  if (t >= 37.45) { const p = oc(P(t, 37.5, 37.9)); const cta = P(t, 43.4, 43.75);
    return <AbsoluteFill style={{fontFamily: 'ID, sans-serif', background: WINE}}>
      <AbsoluteFill style={{background: `radial-gradient(90% 50% at 50% 0%, #74263F 0%, ${WINE} 62%)`}}/>
      <div style={{position: 'absolute', left: 0, width: 1080, top: 430, display: 'flex', justifyContent: 'center', opacity: p, transform: `translateY(${(1 - p) * -20}px)`}}><div style={{background: BG, borderRadius: 36, padding: '26px 44px'}}><Logo s={66}/></div></div>
      <div style={{position: 'absolute', left: 80, width: 920, top: 640, textAlign: 'center', fontSize: 56, fontWeight: 700, color: BG, lineHeight: 1.2, letterSpacing: '-0.025em', opacity: oc(P(t, 38.3, 38.7))}}>On construit votre site<br/>et on pilote<br/>votre référencement,<br/><span style={{color: OR, opacity: oc(P(t, 41.85, 42.2))}}>fiche Google comprise.</span></div>
      <div style={{position: 'absolute', left: 60, width: 960, top: 1130, textAlign: 'center', opacity: oc(cta), transform: `translateY(${(1 - oc(cta)) * 30}px)`}}>
        <div style={{fontSize: 104, fontWeight: 800, color: BG, letterSpacing: '-0.04em', lineHeight: 1}}>Commentez <span style={{color: OR}}>« SEO »</span></div>
        <div style={{fontSize: 54, fontWeight: 600, color: BG, marginTop: 28, lineHeight: 1.2, opacity: oc(P(t, 44.95, 45.3))}}>pour réserver<br/>votre premier échange</div>
      </div></AbsoluteFill>; }

  const hookBig = 1 - P(t, 2.5, 2.95);
  const pA = 1 - P(t, 6.2, 6.5);            // résultats Google : votre fiche absente
  const pB = win(t, 6.3, 11.75, 0.3);       // la barre de recherche : votre nom → ce qu'ils cherchent
  const pC = win(t, 11.7, 14.35, 0.3);      // votre fiche : rubrique Services vide
  const pD = win(t, 14.3, 20.95, 0.3);      // panneau Services : on ajoute les prestations
  const pE = win(t, 20.9, 24.25, 0.3);      // deux lignes : pour qui, où
  const pF = win(t, 24.2, 27.7, 0.3);       // une page par service, mêmes mots
  const pG = win(t, 27.65, 34.35, 0.3);     // exemple : maintenance industrielle
  const pH = P(t, 34.3, 34.6);              // conclusion

  return <AbsoluteFill style={{fontFamily: 'ID, sans-serif', background: BG, overflow: 'hidden'}}>
    <AbsoluteFill style={{backgroundImage: `radial-gradient(${LINE} 2.5px, transparent 2.5px)`, backgroundSize: '44px 44px', opacity: 0.7}}/>
    {/* question : en entier dès la première image, puis rappel en bandeau */}
    {t < 34.3 ? <div style={{position: 'absolute', left: 50, width: 980, top: L(70, 100, 1 - hookBig), textAlign: 'center', fontWeight: 800, letterSpacing: '-0.035em', color: INK, fontSize: L(46, 76, hookBig), lineHeight: 1.06}}>
      Pourquoi votre <span style={{color: OR}}>fiche Google</span><br/>ne sort que quand<br/>on tape votre nom ?</div> : null}

    {/* A — téléphone : résultats Google, 3 concurrents, votre fiche absente */}
    {pA > 0 ? <div style={{opacity: pA}}>
      <div style={{position: 'absolute', left: 230, top: L(410, 300, 1 - hookBig), width: 620, height: 1120, borderRadius: 64, background: INK, padding: 18, boxSizing: 'border-box', boxShadow: '0 30px 70px #1B223333'}}>
        <div style={{width: '100%', height: '100%', borderRadius: 48, background: '#FFF', overflow: 'hidden', position: 'relative'}}>
          <div style={{margin: '40px 26px 0', height: 70, borderRadius: 35, border: `2px solid ${LINE}`, display: 'flex', alignItems: 'center', gap: 12, padding: '0 22px', boxShadow: '0 4px 12px #0000000D'}}>
            <Ico k="search" s={34} c={MID}/><div style={{fontSize: 27, fontWeight: 700, color: INK, whiteSpace: 'nowrap'}}>dépannage compresseur Lyon</div></div>
          {/* carte */}
          <div style={{margin: '22px 26px 0', height: 200, borderRadius: 20, background: '#E8EEE6', position: 'relative', overflow: 'hidden'}}>
            <div style={{position: 'absolute', left: -20, top: 90, width: 640, height: 18, background: '#FFF', transform: 'rotate(-8deg)'}}/>
            <div style={{position: 'absolute', left: 250, top: -20, width: 16, height: 260, background: '#FFF', transform: 'rotate(14deg)'}}/>
            {[[90, 50], [300, 110], [430, 40]].map(([x, y], i) => <div key={i} style={{position: 'absolute', left: x, top: y}}><Ico k="pin" s={52} c={RED} w={2.4}/></div>)}
          </div>
          <div style={{margin: '18px 26px 0', display: 'flex', flexDirection: 'column', gap: 14}}>
            <Listing name="Concurrent A" n={5} sub="4,8 · Lyon 7e"/>
            <Listing name="Concurrent B" n={4} sub="4,5 · Vénissieux"/>
            <Listing name="Concurrent C" n={4} sub="4,4 · Villeurbanne"/>
            <Listing name="Votre entreprise" n={0} sub="introuvable sur cette recherche" ghost a={0.75 + 0.25 * oc(P(t, 0.2, 0.6))}/>
          </div>
        </div></div>
      <div style={{position: 'absolute', left: 640, top: L(1300, 1200, 1 - hookBig), transform: `rotate(-6deg) scale(${0.7 + 0.3 * ob(P(t, 0.15, 0.5))})`, opacity: oc(P(t, 0.15, 0.4))}}>
        <div style={{fontSize: 40, fontWeight: 800, color: '#FFF', background: RED, borderRadius: 14, padding: '12px 24px', boxShadow: '0 12px 28px #E0362C55'}}>absente</div></div>
      {t >= 2.95 ? <div style={{position: 'absolute', left: 0, width: 1080, top: 1430, display: 'flex', justifyContent: 'center', gap: 16}}>
        <Pill c="#FFF" bg={INK} fs={36} a={oc(P(t, 2.98, 3.3))}>aujourd’hui</Pill>
        {t >= 4.0 ? <Pill c="#FFF" bg={GR} fs={36} a={oc(P(t, 4.05, 4.35))}>gratuit</Pill> : null}
        {t >= 4.85 ? <Pill c={OR} bg="#FFE9DF" fs={36} a={oc(P(t, 4.9, 5.2))}>presque personne</Pill> : null}
      </div> : null}
    </div> : null}

    {/* B — la barre de recherche : on ne tape pas votre nom, on tape ce qu'on cherche */}
    {pB > 0 ? (() => { const s1 = typed('Votre Entreprise', t, 6.55, 7.3); const strike = oc(P(t, 7.45, 7.75)); const clear = P(t, 8.2, 8.35);
      const s2 = typed('dépannage de compresseur', t, 9.7, 10.85) + (t >= 11.1 ? typed(' Lyon', t, 11.1, 11.4) : '');
      const txt = clear > 0 ? s2 : s1; const caret = Math.floor(t * 4) % 2 ? '|' : '';
      return <div style={{opacity: pB}}>
        <div style={{position: 'absolute', left: 0, width: 1080, top: 470, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 16, opacity: oc(P(t, 6.4, 6.7))}}>
          {[0, 1, 2].map((i) => <div key={i} style={{width: 92, height: 92, borderRadius: 46, background: '#FFF', border: `4px solid ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginLeft: i ? -26 : 0}}><Ico k="user" s={56}/></div>)}
          <div style={{fontSize: 38, fontWeight: 800, color: INK, marginLeft: 12}}>vos futurs clients</div></div>
        <div style={{position: 'absolute', left: 70, top: 640, width: 940, height: 132, borderRadius: 66, background: '#FFF', border: `3px solid ${clear > 0 ? BLUE : LINE}`, boxShadow: '0 18px 44px #1B22331A', display: 'flex', alignItems: 'center', gap: 20, padding: '0 40px', boxSizing: 'border-box'}}>
          <Ico k="search" s={56} c={MID}/>
          <div style={{position: 'relative', fontSize: 44, fontWeight: 700, color: INK, whiteSpace: 'nowrap'}}>{txt}{caret}
            {clear === 0 ? <div style={{position: 'absolute', left: -4, right: 10, top: '52%', height: 7, borderRadius: 4, background: RED, transform: `scaleX(${strike})`, transformOrigin: '0 50%'}}/> : null}</div></div>
        {t >= 7.55 && t < 8.3 ? <div style={{position: 'absolute', left: 0, width: 1080, top: 830, display: 'flex', justifyContent: 'center'}}><Pill c={RED} bg="#FDE3E0" fs={38} a={oc(P(t, 7.55, 7.8))}>personne ne tape votre nom</Pill></div> : null}
        {t >= 9.7 ? <div style={{position: 'absolute', left: 0, width: 1080, top: 830, display: 'flex', justifyContent: 'center', gap: 16}}>
          <Pill c="#FFF" bg={BLUE} fs={38} a={oc(P(t, 10.0, 10.3))}>un besoin</Pill>
          {t >= 11.1 ? <Pill c="#FFF" bg={BLUE} fs={38} a={oc(P(t, 11.1, 11.35))}>une ville</Pill> : null}</div> : null}
        {/* résultats fantômes */}
        {[0, 1, 2].map((i) => <div key={i} style={{position: 'absolute', left: 120, top: 960 + i * 150, width: 840, height: 120, borderRadius: 20, background: '#FFF', border: `2px solid ${LINE}`, opacity: 0.6 * oc(P(t, 10.9 + i * 0.12, 11.2 + i * 0.12))}}>
          <div style={{margin: '28px 28px 0', width: [480, 420, 520][i], height: 24, borderRadius: 12, background: '#E6E1D8'}}/><div style={{margin: '14px 28px 0', width: 600, height: 16, borderRadius: 8, background: '#EFEBE4'}}/></div>)}
      </div>; })() : null}

    {/* C — votre fiche : catégorie seule, rubrique Services vide */}
    {pC > 0 ? (() => { const q = P(t, 12.7, 13.0);
      return <div style={{opacity: pC}}>
        <div style={{position: 'absolute', left: 110, top: 430, width: 860, borderRadius: 34, background: '#FFF', border: `3px solid ${LINE}`, boxShadow: '0 24px 60px #1B22331C', padding: '36px 40px 40px', boxSizing: 'border-box', transform: `translateY(${(1 - oc(P(t, 11.75, 12.2))) * 50}px)`}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 22}}>
            <div style={{width: 110, height: 110, borderRadius: 26, background: '#FFE9DF', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Ico k="build" s={66} c={OR}/></div>
            <div><div style={{fontSize: 46, fontWeight: 800, color: INK, letterSpacing: '-0.02em'}}>Votre Entreprise</div>
              <div style={{display: 'flex', alignItems: 'center', gap: 10, marginTop: 6}}><Stars n={5} s={28}/><div style={{fontSize: 26, fontWeight: 700, color: MID}}>avis clients</div></div></div></div>
          <div style={{marginTop: 26, display: 'inline-block', fontSize: 30, fontWeight: 800, color: INK, background: '#EEF1F6', borderRadius: 12, padding: '10px 18px'}}>Entreprise de maintenance</div>
          <div style={{marginTop: 34, fontSize: 34, fontWeight: 800, color: INK}}>Services</div>
          {[0, 1, 2].map((i) => <div key={i} style={{marginTop: 16, height: 84, borderRadius: 18, border: `3px dashed ${q > 0 ? RED : LINE}`, background: q > 0 ? '#FDF4F3' : 'transparent'}}/>)}
          {q > 0 ? <div style={{position: 'absolute', left: 0, width: 860, top: 470, display: 'flex', justifyContent: 'center'}}>
            <div style={{width: 160, height: 160, borderRadius: 80, background: RED, color: '#FFF', fontSize: 110, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${0.5 + 0.5 * ob(q)})`, opacity: oc(q), boxShadow: '0 16px 40px #E0362C55'}}>?</div></div> : null}
        </div>
        {t >= 13.2 ? <div style={{position: 'absolute', left: 0, width: 1080, top: 1330, display: 'flex', justifyContent: 'center'}}><Pill c={RED} bg="#FDE3E0" fs={40} a={oc(P(t, 13.2, 13.5))}>rien sur ce que vous vendez</Pill></div> : null}
      </div>; })() : null}

    {/* D — panneau « Modifier la fiche » : onglet Services, les prestations s'ajoutent */}
    {pD > 0 ? (() => { const tab = P(t, 15.3, 15.6); const svcs = [['Dépannage de compresseurs', 16.75], ['Révision de pompes', 17.5], ['Contrat de maintenance', 18.2], ['Réseaux d’air comprimé', 18.9]] as [string, number][];
      const jar = P(t, 20.0, 20.25); const jx = oc(P(t, 20.3, 20.55));
      return <div style={{opacity: pD}}>
        <div style={{position: 'absolute', left: 80, top: 410, width: 920, height: 1090, borderRadius: 34, background: '#FFF', border: `3px solid ${LINE}`, boxShadow: '0 24px 60px #1B22331C', overflow: 'hidden', transform: `translateY(${(1 - oc(P(t, 14.35, 14.8))) * 60}px)`}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 14, padding: '30px 40px 0'}}><Ico k="edit" s={44} c={INK}/><div style={{fontSize: 40, fontWeight: 800, color: INK}}>Modifier la fiche</div></div>
          <div style={{display: 'flex', gap: 10, padding: '26px 40px 0', borderBottom: `3px solid ${LINE}`}}>
            {['Infos', 'Horaires', 'Photos', 'Services'].map((l, i) => { const on = i === 3 && tab > 0;
              return <div key={i} style={{fontSize: 31, fontWeight: 800, color: on ? OR : MID, padding: '0 14px 18px', borderBottom: on ? `6px solid ${OR}` : '6px solid transparent', transform: on ? `scale(${1 + 0.12 * Math.sin(Math.PI * tab)})` : undefined}}>{l}</div>; })}</div>
          <div style={{padding: '30px 50px 0', display: 'flex', flexDirection: 'column', gap: 18}}>
            {svcs.map(([l, a], i) => <Svc key={i} l={l} a={P(t, a, a + 0.35)} ok={P(t, a + 0.35, a + 0.6)} hot={i === 0 && t < 18.0}/>)}
            {/* le jargon, rayé */}
            {jar > 0 ? <div style={{position: 'relative', width: 820, height: 104, borderRadius: 20, background: '#F6F3EE', border: `3px dashed ${LINE}`, display: 'flex', alignItems: 'center', padding: '0 24px', boxSizing: 'border-box', opacity: oc(jar) * (1 - 0.15 * jx)}}>
              <div style={{position: 'relative', fontSize: 34, fontWeight: 800, color: MID, fontStyle: 'italic'}}>Solutions fluides 360°
                <div style={{position: 'absolute', left: -6, right: -6, top: '52%', height: 7, borderRadius: 4, background: RED, transform: `scaleX(${jx})`, transformOrigin: '0 50%'}}/></div>
              <div style={{marginLeft: 'auto', fontSize: 26, fontWeight: 800, color: RED, background: '#FDE3E0', borderRadius: 10, padding: '6px 12px', opacity: jx}}>jargon</div></div> : null}
          </div>
        </div>
        {t >= 18.6 && t < 20.0 ? <div style={{position: 'absolute', left: 0, width: 1080, top: 1240, display: 'flex', justifyContent: 'center', transform: 'rotate(-3deg)'}}>
          <div style={{fontSize: 42, fontWeight: 800, color: INK, background: PAPER, borderRadius: 10, padding: '14px 28px', boxShadow: '0 12px 28px #0000002A', opacity: oc(P(t, 18.6, 18.9))}}>les mots de <span style={{color: OR}}>vos clients</span></div></div> : null}
      </div>; })() : null}

    {/* E — deux lignes par service : pour qui, et où */}
    {pE > 0 ? (() => { const l1 = P(t, 22.55, 22.9); const l2 = P(t, 23.25, 23.6);
      return <div style={{opacity: pE}}>
        <div style={{position: 'absolute', left: 0, width: 1080, top: 430, display: 'flex', justifyContent: 'center'}}><Pill c="#FFF" bg={OR} fs={40} a={oc(P(t, 21.0, 21.3))}>2 lignes par service</Pill></div>
        <div style={{position: 'absolute', left: 90, top: 560, width: 900, borderRadius: 32, background: '#FFF', border: `4px solid ${OR}`, boxShadow: `0 24px 60px ${OR}26`, padding: '36px 40px', boxSizing: 'border-box', transform: `scale(${0.92 + 0.08 * oc(P(t, 20.95, 21.4))})`}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 18}}><Ico k="wrench" s={60} c={OR} w={2.2}/><div style={{fontSize: 46, fontWeight: 800, color: INK, letterSpacing: '-0.02em'}}>Dépannage de compresseurs</div></div>
          {[{k: 'user', h: 'Pour qui', v: 'usines, ateliers, chantiers', a: l1}, {k: 'pin', h: 'Où', v: 'Lyon et alentours', a: l2}].map((r, i) => (
            <div key={i} style={{marginTop: 28, height: 130, borderRadius: 22, background: r.a > 0 ? '#F1F5FD' : '#FAF8F4', border: `3px solid ${r.a > 0 ? '#C9D8F6' : LINE}`, display: 'flex', alignItems: 'center', gap: 22, padding: '0 28px', opacity: 0.3 + 0.7 * oc(r.a), transform: `translateX(${(1 - oc(r.a)) * 60}px)`}}>
              <Ico k={r.k} s={56} c={BLUE} w={2.2}/>
              <div><div style={{fontSize: 26, fontWeight: 800, color: BLUE, letterSpacing: '0.03em', textTransform: 'uppercase'}}>{r.h}</div>
                <div style={{fontSize: 38, fontWeight: 800, color: INK, marginTop: 2}}>{typed(r.v, t, (i ? 23.3 : 22.6), (i ? 23.9 : 23.3))}</div></div></div>))}
        </div>
      </div>; })() : null}

    {/* F — sur le site : une page par service, avec les mêmes mots */}
    {pF > 0 ? (() => { const rows = ['Dépannage de compresseurs', 'Révision de pompes', 'Contrat de maintenance']; const hl = oc(P(t, 26.2, 26.6));
      return <div style={{opacity: pF}}>
        <div style={{position: 'absolute', left: 60, top: 440, width: 960, display: 'flex', justifyContent: 'space-between', fontSize: 32, fontWeight: 800, color: MID, opacity: oc(P(t, 24.25, 24.6))}}>
          <div style={{width: 400, textAlign: 'center'}}>votre fiche</div><div style={{width: 470, textAlign: 'center'}}>votre site</div></div>
        <svg style={{position: 'absolute', left: 0, top: 0}} width={1080} height={1920}>
          {rows.map((_, i) => { const d = oc(P(t, 24.7 + i * 0.55, 25.1 + i * 0.55)); const y = 580 + i * 250 + 60;
            return <path key={i} d={`M 460 ${y} C 520 ${y}, 500 ${y}, 560 ${y}`} stroke={OR} strokeWidth={6} fill="none" strokeDasharray="120" strokeDashoffset={120 * (1 - d)} strokeLinecap="round"/>; })}
        </svg>
        {rows.map((l, i) => { const a = P(t, 24.3 + i * 0.12, 24.6 + i * 0.12); const pg = P(t, 24.9 + i * 0.55, 25.3 + i * 0.55); const y = 580 + i * 250;
          return <React.Fragment key={i}>
            <div style={{position: 'absolute', left: 60, top: y + 10, width: 400, height: 100, borderRadius: 20, background: '#FFF', border: `3px solid ${LINE}`, display: 'flex', alignItems: 'center', gap: 12, padding: '0 18px', boxSizing: 'border-box', opacity: oc(a)}}>
              <Ico k="wrench" s={36} c={INK}/><div style={{fontSize: 27, fontWeight: 800, color: INK, lineHeight: 1.05, background: hl > 0 ? `linear-gradient(transparent 62%, ${OR}55 62%)` : 'none'}}>{l}</div></div>
            <div style={{position: 'absolute', left: 560, top: y - 20, width: 460, height: 180, borderRadius: 22, background: '#FFF', border: `3px solid ${pg > 0 ? OR : LINE}`, boxShadow: '0 14px 36px #1B223314', overflow: 'hidden', opacity: oc(pg), transform: `scale(${0.85 + 0.15 * ob(pg)})`}}>
              <div style={{height: 38, background: '#ECE8E1', display: 'flex', alignItems: 'center', gap: 6, padding: '0 14px'}}>{[0, 1, 2].map((k) => <div key={k} style={{width: 11, height: 11, borderRadius: 6, background: ['#F26B5B', '#F5BD4F', '#5BC46B'][k]}}/>)}
                <div style={{marginLeft: 10, fontSize: 17, fontWeight: 700, color: MID, whiteSpace: 'nowrap'}}>votre-site.fr/{['depannage-compresseurs', 'revision-pompes', 'contrat-maintenance'][i]}</div></div>
              <div style={{padding: '16px 20px 0', fontSize: 30, fontWeight: 800, color: INK, lineHeight: 1.05}}><span style={{background: hl > 0 ? `linear-gradient(transparent 62%, ${OR}55 62%)` : 'none'}}>{l}</span></div>
              <div style={{margin: '12px 20px 0', width: 380, height: 14, borderRadius: 7, background: '#EFEBE4'}}/><div style={{margin: '10px 20px 0', width: 300, height: 14, borderRadius: 7, background: '#EFEBE4'}}/>
            </div></React.Fragment>; })}
        {hl > 0 ? <div style={{position: 'absolute', left: 0, width: 1080, top: 1330, display: 'flex', justifyContent: 'center'}}><Pill c="#FFF" bg={OR} fs={40} a={hl}>les mêmes mots</Pill></div> : null}
      </div>; })() : null}

    {/* G — exemple : une fiche qui dit juste « maintenance » */}
    {pG > 0 ? (() => { const hid = P(t, 31.15, 31.5); const fog = io(P(t, 32.1, 32.9)); const eye = P(t, 33.45, 33.75);
      const hidden = ['Dépannage de compresseurs', 'Révision de pompes', 'Contrats de maintenance'];
      return <div style={{opacity: pG}}>
        <div style={{position: 'absolute', left: 0, width: 1080, top: 420, display: 'flex', justifyContent: 'center', opacity: oc(P(t, 27.75, 28.05))}}><Pill c="#FFF" bg={INK} fs={34}>Exemple : une entreprise de maintenance industrielle</Pill></div>
        <div style={{position: 'absolute', left: 150, top: 540, width: 780, borderRadius: 30, background: '#FFF', border: `3px solid ${LINE}`, boxShadow: '0 22px 54px #1B22331A', padding: '30px 36px', boxSizing: 'border-box', opacity: oc(P(t, 28.2, 28.55))}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 18}}><div style={{width: 84, height: 84, borderRadius: 22, background: '#EEF1F6', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Ico k="build" s={52} c={INK}/></div>
            <div style={{fontSize: 38, fontWeight: 800, color: INK}}>Sa fiche Google</div></div>
          <div style={{marginTop: 24, fontSize: 30, fontWeight: 700, color: MID}}>Services :</div>
          <div style={{marginTop: 10, display: 'inline-block', fontSize: 52, fontWeight: 800, color: INK, background: PAPER, borderRadius: 14, padding: '8px 24px', transform: `scale(${0.8 + 0.2 * ob(P(t, 29.9, 30.3))})`, opacity: oc(P(t, 29.9, 30.2))}}>« maintenance »</div>
        </div>
        {/* ce qu'elle fait vraiment, dans le brouillard */}
        <div style={{position: 'absolute', left: 150, top: 1000, width: 780, display: 'flex', flexDirection: 'column', gap: 14}}>
          {hidden.map((l, i) => { const a = P(hid, i / 3, (i + 1) / 3 + 0.2);
            return <div key={i} style={{height: 92, borderRadius: 18, background: '#FFF', border: `3px solid ${LINE}`, display: 'flex', alignItems: 'center', gap: 16, padding: '0 22px', opacity: oc(a) * (1 - 0.55 * fog), filter: `blur(${fog * 9}px)`, transform: `translateY(${(1 - oc(a)) * 30}px)`}}>
              <Ico k="wrench" s={40} c={INK}/><div style={{fontSize: 32, fontWeight: 800, color: INK}}>{l}</div></div>; })}
        </div>
        {fog > 0 ? <div style={{position: 'absolute', left: 100, top: 970, width: 880, height: 360, borderRadius: 40, background: `radial-gradient(closest-side, #FFFFFFD0, #FFFFFF00)`, opacity: fog}}/> : null}
        {t >= 32.2 ? <div style={{position: 'absolute', left: 0, width: 1080, top: 1110, display: 'flex', justifyContent: 'center'}}><Pill c={RED} bg="#FDE3E0" fs={40} a={oc(P(t, 32.2, 32.5))}>personne ne les voit</Pill></div> : null}
        {eye > 0 ? <div style={{position: 'absolute', left: 0, width: 1080, top: 1220, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 16, opacity: oc(eye), transform: `scale(${0.7 + 0.3 * ob(eye)})`}}>
          <div style={{width: 100, height: 100, borderRadius: 50, background: INK, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Ico k="eyeoff" s={60} c="#FFF" w={2.2}/></div>
          <div style={{fontSize: 52, fontWeight: 800, color: INK, letterSpacing: '-0.03em'}}>pas même <span style={{color: BLUE}}>Google</span></div></div> : null}
      </div>; })() : null}

    {/* H — conclusion */}
    {pH > 0 ? (() => { const w = P(t, 36.0, 36.4);
      return <div style={{opacity: oc(pH)}}>
        <div style={{position: 'absolute', left: 70, top: 560, width: 940, height: 120, borderRadius: 60, background: '#FFF', border: `3px solid ${LINE}`, boxShadow: '0 18px 44px #1B22331A', display: 'flex', alignItems: 'center', gap: 18, padding: '0 36px', boxSizing: 'border-box', transform: `translateY(${(1 - oc(pH)) * 30}px)`}}>
          <Ico k="search" s={52} c={MID}/><div style={{fontSize: 40, fontWeight: 700, color: INK}}>votre service + votre ville</div></div>
        <div style={{position: 'absolute', left: 60, width: 960, top: 780, textAlign: 'center', fontSize: 70, fontWeight: 800, color: INK, letterSpacing: '-0.04em', lineHeight: 1.1}}>
          Google ne peut pas<br/>vous proposer pour<br/>un service que vous<br/><span style={{color: OR, display: 'inline-block', transform: `scale(${1 + 0.08 * Math.sin(Math.PI * w)})`}}>n’écrivez nulle part.</span></div>
      </div>; })() : null}

    <Cap t={t}/>
  </AbsoluteFill>; };
