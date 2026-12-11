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
