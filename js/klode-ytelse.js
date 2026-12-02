// MOTOREN – gjør globe.gl-kloden lettere å ha på siden. Brukes av klode.js i alle spillpakkene:
//   import { lettKlode } from '#motor/klode-ytelse.js';
//   lettKlode(globe, el, { zoom: valg.zoom !== false });
// Tre ting:
//  1) Kloden hviler (tegnes ikke) når den er scrollet ut av syne, ligger i en skjult fane, eller fanen i nettleseren er bak.
//  2) Scrollhjulet zoomer først etter at man har trykket på kloden – ellers scroller siden som vanlig.
//     Pekeren ut av kloden = vanlig scrolling igjen. På nettbrett virker klyping som før.
//  3) Mens siden scrolles, venter vi med å løfte/farge landet under pekeren (det får alle landene til å regnes om),
//     og gjør det én gang når scrollingen stopper.
export function lettKlode(globe, el, { zoom = true } = {}) {
  const c = globe.controls();

  // 1) Hvil når kloden ikke synes
  let synlig = true;
  const styr = () => { if (synlig && !document.hidden) globe.resumeAnimation(); else globe.pauseAnimation(); };
  if ('IntersectionObserver' in window) new IntersectionObserver(([e]) => { synlig = e.isIntersecting; styr(); }).observe(el);
  document.addEventListener('visibilitychange', styr);

  // 2) Zoom bare etter et trykk på kloden
  c.enableZoom = false;
  if (zoom) {
    el.addEventListener('pointerdown', () => { c.enableZoom = true; }, true);
    el.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') c.enableZoom = false; });
  }

  // 3) Ikke regn om landene mens siden scrolles
  const hover = globe.onPolygonHover();
  if (typeof hover === 'function') {
    let scrollTil = 0, venter = null, harVenter = false, tid = null;
    const ferdig = () => {
      tid = null;
      if (performance.now() < scrollTil) { tid = setTimeout(ferdig, 80); return; }
      if (harVenter) { harVenter = false; hover(...venter); }
    };
    addEventListener('scroll', () => { scrollTil = performance.now() + 200; }, { passive: true, capture: true });
    globe.onPolygonHover((...a) => {
      if (performance.now() < scrollTil) { venter = a; harVenter = true; if (!tid) tid = setTimeout(ferdig, 220); return; }
      harVenter = false; hover(...a);
    });
  }
}
