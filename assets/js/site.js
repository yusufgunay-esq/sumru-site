// Tern (Sumru) product site. One clock, three jobs, no dependencies.
// Reveal on enter, tip the weigh bars once, and keep the header rule as a scroll progress line.
(function () {
  var yavas = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var gorunur = new IntersectionObserver(function (girdiler) {
    girdiler.forEach(function (g) {
      if (!g.isIntersecting) return;
      g.target.classList.add('gorunur');
      gorunur.unobserve(g.target);
    });
  }, { rootMargin: '0px 0px -12% 0px', threshold: 0.08 });
  document.querySelectorAll('.belir').forEach(function (e) { gorunur.observe(e); });

  var terazi = document.querySelector('.terazi');
  if (terazi) {
    var goz = new IntersectionObserver(function (girdiler) {
      girdiler.forEach(function (g) {
        if (!g.isIntersecting) return;
        terazi.classList.add('acik');
        goz.disconnect();
      });
    }, { threshold: 0.25 });
    goz.observe(terazi);
    if (yavas) terazi.classList.add('acik');
  }

  var ust = document.querySelector('.ust');
  var bekliyor = false;
  function olcu() {
    bekliyor = false;
    var yukseklik = document.documentElement.scrollHeight - window.innerHeight;
    var oran = yukseklik > 0 ? Math.min(1, window.scrollY / yukseklik) : 0;
    ust.style.setProperty('--ilerle', oran.toFixed(4));
  }
  window.addEventListener('scroll', function () {
    if (!bekliyor) { bekliyor = true; requestAnimationFrame(olcu); }
  }, { passive: true });
  olcu();
})();
