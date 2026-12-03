// Program timeline, dates mode only (see _data/program.yml).
// The page is built with the build day's statuses. GitHub Pages rebuilds only
// when someone pushes, so this updates "We are here" and the date-driven
// statuses to the visitor's actual date. Without JavaScript the build-time
// version still shows.
(function () {
  var tl = document.querySelector('.tl[data-mode="dates"]');
  if (!tl) return;
  var now = Date.now() / 1000;
  var a0 = Number(tl.dataset.axisStart), a1 = Number(tl.dataset.axisEnd);
  var here = tl.querySelector('.tl-here');
  if (here && a1 > a0) {
    var frac = (now - a0) / (a1 - a0);
    here.hidden = frac < 0 || frac > 1;
    tl.style.setProperty('--tl-here', Math.min(Math.max(frac, 0), 1).toFixed(4));
    here.classList.toggle('tl-here-flip', frac > 0.8);
  }
  var labels = { done: 'Completed', now: 'Ongoing', next: 'Upcoming' };
  tl.querySelectorAll('.tl-item[data-auto]').forEach(function (li) {
    var s0 = Number(li.dataset.start), s1 = Number(li.dataset.end);
    var cls = now > s1 ? 'done' : (now >= s0 ? 'now' : 'next');
    li.classList.remove('tl-done', 'tl-now', 'tl-next');
    li.classList.add('tl-' + cls);
    var st = li.querySelector('.tl-status');
    if (st) st.textContent = labels[cls];
  });
})();
