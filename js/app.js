(function () {
  var nav = document.getElementById('nav'), burger = document.querySelector('.burger');
  function onScroll() { nav.classList.toggle('stuck', window.scrollY > 20); }
  onScroll(); window.addEventListener('scroll', onScroll, { passive: true });
  burger.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    burger.setAttribute('aria-expanded', open);
  });
  nav.querySelectorAll('nav a').forEach(function (a) {
    a.addEventListener('click', function () { nav.classList.remove('open'); burger.setAttribute('aria-expanded', false); });
  });
  document.getElementById('y').textContent = new Date().getFullYear();

  var targets = document.querySelectorAll('.reveal, .bars');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.15 });
    targets.forEach(function (t) { io.observe(t); });
  } else targets.forEach(function (t) { t.classList.add('in'); });

  // lightbox, navigates within the clicked project row
  var lb = document.getElementById('lb'), img = lb.querySelector('img'), cap = lb.querySelector('p');
  var list = [], idx = 0;
  function show(i) {
    idx = (i + list.length) % list.length;
    img.src = list[idx].href; cap.textContent = list[idx].dataset.title + ' (' + (idx + 1) + '/' + list.length + ')';
  }
  function close() { lb.hidden = true; document.body.style.overflow = ''; }
  document.querySelectorAll('.shot').forEach(function (s) {
    s.addEventListener('click', function (e) {
      e.preventDefault();
      list = Array.prototype.slice.call(s.parentNode.querySelectorAll('.shot'));
      lb.hidden = false; document.body.style.overflow = 'hidden'; show(list.indexOf(s));
    });
  });
  lb.querySelector('.prev').onclick = function () { show(idx - 1); };
  lb.querySelector('.next').onclick = function () { show(idx + 1); };
  lb.querySelector('.lb-close').onclick = close;
  lb.addEventListener('click', function (e) { if (e.target === lb) close(); });
  document.addEventListener('keydown', function (e) {
    if (lb.hidden) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') show(idx - 1);
    if (e.key === 'ArrowRight') show(idx + 1);
  });
})();
