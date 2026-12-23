// Preserve previously shared links to the former homepage approach section.
if ((location.pathname === '/' || location.pathname === '/index.html') &&
    ['#principles', '#why'].includes(location.hash)) {
  location.replace('/approach/');
}

// The line: fill each spine as you scroll and light the stop you are reading.
function spineTick() {
  var vh = innerHeight;
  document.querySelectorAll('.has-spine').forEach(function (box) {
    var r = box.getBoundingClientRect();
    var p = Math.min(1, Math.max(0, (vh * .6 - r.top) / r.height));
    var spine = box.querySelector('.spine');
    if (spine) spine.style.setProperty('--p', p.toFixed(4));
    var stops = box.querySelectorAll('.stop'), current = -1;
    stops.forEach(function (s, i) {
      var top = s.getBoundingClientRect().top;
      if (top < vh * .55) current = i;
      if (top < vh * .88) s.classList.add('seen');
    });
    stops.forEach(function (s, i) { s.classList.toggle('on', i === current); });
  });
}

// Articles: a line that follows you down the page.
var paper = document.querySelector('.paper'), readLine = document.querySelector('.read');
function readTick() {
  if (!paper || !readLine) return;
  var r = paper.getBoundingClientRect(), vh = innerHeight;
  var p = Math.min(1, Math.max(0, (vh * .5 - r.top) / (r.height - vh * .5)));
  readLine.style.setProperty('--r', p.toFixed(4));
  readLine.classList.toggle('show', r.top < vh * .6 && r.bottom > vh * .3);
}

function tick() { spineTick(); readTick(); }
addEventListener('scroll', tick, { passive: true });
addEventListener('resize', tick);
tick();

// Journal: filter by theme, or show only the essays that ask a question.
var filterButtons = [].slice.call(document.querySelectorAll('.filters button'));
if (filterButtons.length) {
  var theme = '', questionsOnly = false;
  var apply = function () {
    document.querySelectorAll('.row').forEach(function (row) {
      row.hidden = (theme && row.dataset.theme !== theme) || (questionsOnly && row.dataset.question !== '1');
    });
    document.querySelectorAll('.month').forEach(function (m) { m.hidden = !m.querySelector('.row:not([hidden])'); });
    tick();
  };
  filterButtons.forEach(function (b) {
    b.addEventListener('click', function () {
      if (b.dataset.question) {
        questionsOnly = !questionsOnly;
        b.setAttribute('aria-pressed', questionsOnly);
      } else {
        theme = b.dataset.theme;
        filterButtons.forEach(function (x) { if (!x.dataset.question) x.setAttribute('aria-pressed', x === b); });
      }
      apply();
    });
  });
}

// Subscribe: open Substack's signup form in a centered dialog instead of leaving the page.
document.addEventListener('click', function (e) {
  var a = e.target.closest && e.target.closest('a[data-subscribe]');
  if (!a || typeof HTMLDialogElement !== 'function' || e.metaKey || e.ctrlKey || e.shiftKey) return;
  e.preventDefault();
  var d = document.getElementById('sub-modal');
  if (!d) {
    var tr = document.documentElement.lang === 'tr';
    d = document.createElement('dialog');
    d.id = 'sub-modal';
    d.className = 'sub-modal';
    d.innerHTML = '<button type="button" aria-label="' + (tr ? 'Kapat' : 'Close') + '">×</button>' +
      '<iframe src="https://notonlyartificial.substack.com/embed" title="' + (tr ? 'Not Only Artificial bültenine abone ol' : 'Subscribe to Not Only Artificial') + '"></iframe>';
    d.querySelector('button').addEventListener('click', function () { d.close(); });
    d.addEventListener('click', function (ev) { if (ev.target === d) d.close(); });
    document.body.appendChild(d);
  }
  var menu = a.closest('details');
  if (menu) menu.open = false;
  d.showModal();
});

// Video: the YouTube player loads only when the visitor presses play (nothing from YouTube before that).
document.addEventListener('click', function (e) {
  var a = e.target.closest && e.target.closest('a[data-yt]');
  if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
  e.preventDefault();
  var f = document.createElement('iframe');
  f.src = 'https://www.youtube-nocookie.com/embed/' + a.dataset.yt + '?autoplay=1&rel=0';
  f.title = a.getAttribute('aria-label').replace(/^Play the video: /, '');
  f.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
  f.referrerPolicy = 'strict-origin-when-cross-origin';
  f.allowFullscreen = true;
  var box = document.createElement('div');
  box.className = 'ao-player';
  box.appendChild(f);
  a.replaceWith(box);
});
