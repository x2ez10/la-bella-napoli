// язык
const D = document, root = D.documentElement;
function setLang(l) {
  const t = I18N[l] || I18N.en;
  D.querySelectorAll('[data-i18n]').forEach(e => { e.textContent = t[e.dataset.i18n]; });
  D.querySelectorAll('[data-lang]').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === l));
  root.lang = l;
  try { localStorage.setItem('la-bella-napoli-lang', l); } catch {}
  status();
}
D.querySelectorAll('[data-lang]').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));

// открыто / закрыто: считаем по времени Орландо, а не посетителя. HOURS[0] = воскресенье, минуты от полуночи
function status() {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' })
    .formatToParts(new Date()).map(x => [x.type, x.value]));
  const day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(p.weekday), now = +p.hour * 60 + +p.minute, h = HOURS[day];
  const open = !!h && now >= h[0] && now < h[1], t = I18N[root.lang] || I18N.en;
  D.querySelectorAll('.status').forEach(e => { e.textContent = open ? t.open : t.closed; e.classList.toggle('is-open', open); });
  D.querySelectorAll('.hours tr').forEach(r => r.classList.toggle('is-today', r.dataset.days.includes(day)));
}

let saved = 'en';
try { saved = localStorage.getItem('la-bella-napoli-lang') || 'en'; } catch {}
setLang(I18N[saved] ? saved : 'en');
setInterval(status, 60000);

// появление блоков
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  D.querySelectorAll('.rv').forEach(e => io.observe(e));
} else root.classList.remove('js');
