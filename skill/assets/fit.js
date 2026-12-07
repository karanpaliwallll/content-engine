// Auto-fit: shrink text in [data-fit] boxes until it fits the box.
// Box size comes from CSS (width + height). data-fit-min sets the smallest font size in px (default 12).
// Marks data-fit-clamped="1" when the minimum was reached and the text still overflows.
// Sets window.__fitDone = true when finished (render.mjs waits for it).
(function () {
  window.__fitDone = false;
  function overflows(el) {
    return el.scrollHeight > el.clientHeight + 1 || el.scrollWidth > el.clientWidth + 1;
  }
  function fit(el) {
    const max = parseFloat(getComputedStyle(el).fontSize);
    const min = parseFloat(el.dataset.fitMin || '12');
    if (!overflows(el)) return;
    let lo = min, hi = max, best = min;
    for (let i = 0; i < 18 && hi - lo > 0.25; i++) {
      const mid = (lo + hi) / 2;
      el.style.fontSize = mid + 'px';
      if (overflows(el)) hi = mid; else { best = mid; lo = mid; }
    }
    el.style.fontSize = best + 'px';
    if (overflows(el)) el.dataset.fitClamped = '1';
  }
  function run() {
    document.querySelectorAll('[data-fit]').forEach(fit);
    window.__fitDone = true;
  }
  // Wait for the page to lay out (which is when web fonts start loading), then for the fonts.
  // Running from <head> straight away would see no pending fonts and fit with fallback metrics.
  function start() {
    (document.fonts ? document.fonts.ready : Promise.resolve()).then(run);
  }
  if (document.readyState === 'complete') start();
  else window.addEventListener('load', start);
})();
