(function () {
  let ok = false;
  try { ok = !!LYPLUS_setupBlurEffect(); } catch (e) {}
  if (!ok) { document.documentElement.classList.add('nogl'); return; }
  LYPLUS_requestProcessNewArtwork(ART.chill);
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) LYPLUS_requestProcessNewArtwork(ART[e.target.dataset.art]); });
  }, { rootMargin: '-45% 0px -45% 0px' });
  document.querySelectorAll('[data-art]').forEach(s => io.observe(s));
})();
