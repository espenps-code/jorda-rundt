// MOTOREN – omvisning for lærere (lærersiden). Startes av seg selv første gang læreren ser
//   1) «Lag et nytt spill» (#nyttspill) – viser hvordan man lager spillet
//   2) selve spillet (#spillvisning)   – går gjennom menyene og ender med en sjekkliste
// Kan startes igjen med knappen «🧭 Omvisning» i toppmenyen.
// Teksten er norsk og oversettes med T() (engelske spillpakker: js/sprak/en.js).
// Husker hva læreren har sett i localStorage (per nettleser). Virker også uten (da vises den bare ikke automatisk igjen i samme økt).
import { T } from './sprak.js';

const NOKKEL = 'jr-omvisning-v1-';
const sett = new Set();
const harSett = (fase) => { if (sett.has(fase)) return true; try { return localStorage.getItem(NOKKEL + fase) === '1'; } catch { return false; } };
const merkSett = (fase) => { sett.add(fase); try { localStorage.setItem(NOKKEL + fase, '1'); } catch { /* privat modus o.l. */ } };

const $ = (s) => document.querySelector(s);
const synlig = (el) => !!el && !el.closest('.skjult') && el.getClientRects().length > 0;
const fane = (navn) => () => $(`nav.faner button[data-fane="${navn}"]`)?.click();
const kortRundt = (sel) => () => $(sel)?.closest('.kort') || $(sel);

// ---------- Trinnene ----------
const FASER = {
  start: [
    { tittel: 'Velkommen! 👋', tekst: 'Denne korte omvisningen viser deg hvordan du lager ditt første spill, og hvor du finner alt. Den tar et par minutter. Du kan hoppe over den nå og starte den igjen når du vil med knappen <b>Omvisning</b> øverst.' },
    { mål: '#pakkekort', tittel: 'Velg reise', tekst: 'Velg hva klassen skal reise rundt i – hele verden, en verdensdel, et land eller solsystemet. Reglene er de samme i alle.' },
    { mål: '#nyttnavn', tittel: 'Gi spillet et navn', tekst: 'For eksempel klassen og perioden. Navnet hjelper deg å holde orden hvis du får flere spill.' },
    { mål: '#lagspill', tittel: 'Lag spillet', tekst: 'Trykk her når du er klar. Etterpå tar omvisningen deg gjennom menyene i spillet.', siste: 'Skjønner' },
  ],
  spill: [
    { tittel: 'Spillet ditt er klart 🎉', tekst: 'Nå går vi gjennom menyene, én for én. Til slutt får du en sjekkliste for å gjøre spillet klart før første time.' },
    { mål: 'nav.faner', tittel: 'Menyene', tekst: 'Her bytter du mellom delene av spillet.' },
    { før: fane('oversikt'), mål: '#venterpanel', tittel: 'Venter på deg', tekst: 'Her dukker reiselogger som skal godkjennes og dueller som skal startes, opp. Gruppene kan ikke reise videre før du har godkjent reiseloggen, så sjekk denne ofte i spilltimene.' },
    { før: fane('oversikt'), mål: kortRundt('#poengtavle'), tittel: 'Poengtavle', tekst: 'Her ser du stillingen, og under den hva gruppene gjør akkurat nå – kjøp, reiser og erobringer.' },
    { før: fane('oversikt'), mål: kortRundt('#qr'), tittel: 'Del med elevene', tekst: 'Elevene åpner denne lenken eller skanner QR-koden, og logger inn med gruppekoden og PIN-en fra innloggingskortet. De trenger ingen konto.' },
    { før: fane('grupper'), mål: '#autogruppeknapp', tittel: 'Grupper', tekst: 'Start her: <b>Lag mange grupper</b> lager alle gruppene på én gang. Med <b>Ny gruppe</b> lager du én og én. Hver gruppe får sin egen kode og PIN.' },
    { før: fane('grupper'), mål: () => $('#skrivut')?.parentElement, tittel: 'Innloggingskort og reiselogg', tekst: 'Skriv ut innloggingskortene og gi ett til hver gruppe. Reiseloggen skriver du ut og kopierer – gruppene fyller ut en reiselogg for hvert sted de vil erobre.' },
    { før: fane('land'), mål: '[data-panel="land"] .kort', tittel: 'Stedene', tekst: 'Her ser du alle stedene i spillet og hvem som eier dem. Du kan også stenge steder du ikke vil at klassen skal reise til.' },
    { før: fane('dueller'), mål: kortRundt('#duellvalg'), tittel: 'Dueller', tekst: 'Vil to grupper ha samme sted, blir det duell. Velg hvilke dueller som kan trekkes, og lag gjerne egne. Dine egne dueller kan brukes i alle spillene dine.' },
    { før: fane('innstillinger'), mål: kortRundt('#innstskjema'), tittel: 'Regler', tekst: 'Sett sluttdato og startbeløp, og hvor mye jobber, quiz og dueller gir. Med <b>Pause</b> stopper du alle kjøp, for eksempel i friminuttet. Husk å trykke <b>Lagre regler</b>. Du kan endre reglene når som helst.' },
    { før: fane('innstillinger'), mål: '#laererkort', tittel: 'Medlærere', tekst: 'Inviter kolleger som skal hjelpe deg. De kan godkjenne reiselogger, kjøre dueller og vise tavla.' },
    { før: fane('logg'), mål: '[data-panel="logg"] .kort', tittel: 'Logg', tekst: 'Alt som skjer i spillet, med tid og beløp. Nyttig når en gruppe lurer på hvor pengene ble av.' },
    { før: fane('oversikt'), mål: '#tavlemodus', tittel: 'Tavla', tekst: 'Vis tavla på storskjermen i klasserommet. Den har en skuff der du kan godkjenne reiselogger og starte dueller uten å gå ut av tavla – fint når du bare har én PC.' },
    { mål: 'header.topp', tittel: 'Toppmenyen', tekst: '<b>Mine spill</b> viser alle spillene dine. <b>Rapporter</b> gir en reisedagbok per gruppe til utskrift. <b>Veiledning</b> åpner hele lærerveiledningen, og <b>Omvisning</b> starter denne turen på nytt.' },
    { tittel: 'Sjekkliste før første time ✅', liste: [
      'Lag gruppene under <b>Grupper</b>.',
      'Skriv ut innloggingskortene og reiseloggen.',
      'Sett sluttdato og startbeløp under <b>Innstillinger</b>, og trykk <b>Lagre regler</b>.',
      'Vis lenken eller QR-koden til elevene.',
      'Åpne tavla på storskjermen – og god tur!',
    ], siste: 'Ferdig' },
  ],
};

// ---------- Utseende ----------
const CSS = `
.omv-lag{position:fixed;inset:0;z-index:9000;pointer-events:none}
.omv-lag.aktiv{pointer-events:auto}
.omv-hull{position:fixed;border-radius:14px;box-shadow:0 0 0 9999px rgba(10,22,40,.62);outline:3px solid var(--sol,#f5b83d);outline-offset:3px;transition:all .25s ease;pointer-events:none}
.omv-hull.midt{width:0;height:0;left:50%;top:40%;outline:none}
.omv-kort{position:fixed;width:min(380px,calc(100vw - 24px));background:#fffdf7;color:#14243b;border-radius:16px;padding:1.1rem 1.2rem 1rem;box-shadow:0 18px 50px rgba(0,0,0,.35);font-size:1rem;line-height:1.45;transition:top .25s ease,left .25s ease}
.omv-kort h3{margin:0 0 .45rem;font-size:1.25rem}
.omv-kort p{margin:0 0 .8rem}
.omv-kort ol{margin:0 0 .9rem;padding-left:1.3rem}
.omv-kort li{margin:.25rem 0}
.omv-bunn{display:flex;align-items:center;gap:.5rem;flex-wrap:wrap}
.omv-bunn .omv-tall{font-size:.8rem;color:#5b6b80;margin-right:auto}
.omv-hopp{background:none;border:0;color:#5b6b80;text-decoration:underline;cursor:pointer;font:inherit;font-size:.85rem;padding:.2rem}
`;

let lag = null, hull = null, kort = null, trinn = [], nr = 0, fase = null, maalEl = null;

function lagElementer() {
  if (lag) return;
  document.head.insertAdjacentHTML('beforeend', `<style>${CSS}</style>`);
  lag = document.createElement('div');
  lag.className = 'omv-lag';
  lag.innerHTML = '<div class="omv-hull midt"></div><div class="omv-kort" role="dialog" aria-modal="true" aria-labelledby="omv-tittel"></div>';
  document.body.append(lag);
  hull = lag.firstChild; kort = lag.lastChild;
  window.addEventListener('resize', plasser);
  window.addEventListener('scroll', plasser, true);
  document.addEventListener('keydown', (e) => {
    if (!lag.classList.contains('aktiv')) return;
    if (e.key === 'Escape') avslutt();
    else if (e.key === 'ArrowRight') gaaTil(nr + 1);
    else if (e.key === 'ArrowLeft' && nr > 0) gaaTil(nr - 1);
  });
}

function finnMaal(t) {
  if (!t.mål) return null;
  const el = typeof t.mål === 'function' ? t.mål() : $(t.mål);
  return synlig(el) ? el : null;
}

function plasser() {
  if (!lag?.classList.contains('aktiv')) return;
  const marg = 12, vw = innerWidth, vh = innerHeight;
  const kb = kort.getBoundingClientRect();
  if (!maalEl) {
    hull.classList.add('midt');
    hull.removeAttribute('style');
    kort.style.left = `${Math.max(marg, (vw - kb.width) / 2)}px`;
    kort.style.top = `${Math.max(marg, (vh - kb.height) / 2)}px`;
    return;
  }
  hull.classList.remove('midt');
  const r = maalEl.getBoundingClientRect(), p = 6;
  Object.assign(hull.style, { left: `${r.left - p}px`, top: `${r.top - p}px`, width: `${r.width + 2 * p}px`, height: `${r.height + 2 * p}px` });
  // Store mål (f.eks. hele regelskjemaet): kortet i nedre høyre hjørne, så det ikke dekker midten
  if (r.height > vh * 0.5) {
    kort.style.left = `${Math.max(marg, vw - kb.width - marg - 8)}px`;
    kort.style.top = `${Math.max(marg, vh - kb.height - marg - 8)}px`;
    return;
  }
  // Kortet under målet hvis det er plass, ellers over, ellers ved siden av / nederst
  let top = r.bottom + p + 14;
  if (top + kb.height > vh - marg) top = r.top - p - 14 - kb.height;
  if (top < marg) top = Math.min(vh - kb.height - marg, Math.max(marg, r.top));
  let left = r.left + r.width / 2 - kb.width / 2;
  left = Math.min(vw - kb.width - marg, Math.max(marg, left));
  kort.style.left = `${left}px`;
  kort.style.top = `${Math.max(marg, top)}px`;
}

function tegn() {
  const t = trinn[nr];
  const siste = nr === trinn.length - 1;
  const liste = t.liste ? `<ol>${t.liste.map((x) => `<li>${T(x)}</li>`).join('')}</ol>` : '';
  kort.innerHTML = `<h3 id="omv-tittel">${T(t.tittel)}</h3>${t.tekst ? `<p>${T(t.tekst)}</p>` : ''}${liste}
    <div class="omv-bunn">
      <span class="omv-tall">${nr + 1} / ${trinn.length}</span>
      ${siste ? '' : `<button class="omv-hopp" data-omv="hopp">${T('Hopp over omvisningen')}</button>`}
      ${nr > 0 ? `<button class="knapp lys mini" data-omv="tilbake">${T('Tilbake')}</button>` : ''}
      <button class="knapp mini" data-omv="neste">${T(siste ? (t.siste || 'Ferdig') : 'Neste')}</button>
    </div>`;
  kort.querySelector('[data-omv="neste"]').onclick = () => (siste ? avslutt() : gaaTil(nr + 1));
  const tb = kort.querySelector('[data-omv="tilbake"]'); if (tb) tb.onclick = () => gaaTil(nr - 1);
  const hp = kort.querySelector('[data-omv="hopp"]'); if (hp) hp.onclick = avslutt;
  kort.querySelector('[data-omv="neste"]').focus({ preventScroll: true });
}

function gaaTil(n) {
  if (n < 0 || n >= trinn.length) return;
  nr = n;
  const t = trinn[nr];
  try { t.før?.(); } catch { /* fanen finnes ikke i denne varianten */ }
  // Vent ett bilde så fanen rekker å vises før vi måler
  requestAnimationFrame(() => {
    maalEl = finnMaal(t);
    if (maalEl) {
      const r = maalEl.getBoundingClientRect();
      if (r.top < 70 || r.bottom > innerHeight - 40) maalEl.scrollIntoView({ block: r.height > innerHeight * 0.5 ? 'start' : 'center' });
    }
    tegn();
    requestAnimationFrame(plasser);
  });
}

function avslutt() {
  if (!lag) return;
  lag.classList.remove('aktiv');
  lag.style.display = 'none';
  merkSett(fase);
  if (fase === 'spill') fane('oversikt')();
  fase = null;
}

export function startOmvisning(hvilken) {
  hvilken = hvilken || (synlig($('#spillvisning')) ? 'spill' : 'start');
  if (!FASER[hvilken]) return;
  lagElementer();
  fase = hvilken;
  trinn = FASER[hvilken].filter((t) => !t.mål || typeof t.mål === 'function' || $(t.mål));
  lag.style.display = '';
  lag.classList.add('aktiv');
  gaaTil(0);
}

// ---------- Knapp i toppmenyen + automatisk start ----------
function leggTilKnapp() {
  if ($('#omvisningknapp')) return;
  const ved = $('#veiledningslenke');
  if (!ved) return;
  const b = document.createElement('button');
  b.id = 'omvisningknapp';
  b.className = 'knapp lys mini';
  b.type = 'button';
  b.title = T('Ta en omvisning i lærersiden');
  b.innerHTML = `🧭 ${T('Omvisning')}`;
  b.onclick = () => {
    const nyttspill = synlig($('#nyttspill'));
    startOmvisning(synlig($('#spillvisning')) ? 'spill' : (nyttspill ? 'start' : 'spill'));
  };
  ved.before(b);
}

function sjekkAutomatisk() {
  if (fase) return;                                   // en omvisning går allerede
  if (synlig($('#innlogging'))) return;               // ikke før læreren er logget inn
  if (synlig($('#nyttspill')) && !harSett('start')) { setTimeout(() => synlig($('#nyttspill')) && !fase && startOmvisning('start'), 600); return; }
  if (synlig($('#spillvisning')) && !harSett('spill')) { setTimeout(() => synlig($('#spillvisning')) && !fase && startOmvisning('spill'), 900); }
}

function init() {
  leggTilKnapp();
  const obs = new MutationObserver(() => sjekkAutomatisk());
  for (const id of ['innlogging', 'nyttspill', 'spillvisning', 'minespilloversikt']) {
    const el = document.getElementById(id);
    if (el) obs.observe(el, { attributes: true, attributeFilter: ['class'] });
  }
  sjekkAutomatisk();
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
