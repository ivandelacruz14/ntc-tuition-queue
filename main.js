const $ = (q, r = document) => r.querySelector(q);
const $$ = (q, r = document) => [...r.querySelectorAll(q)];

const fmt = ts => new Date(ts).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

function toast(m, bad) {
  let t = $('#toast');
  if (!t) {
    t = document.createElement('div');
    t.id = 'toast';
    document.body.append(t);
  }
  const d = document.createElement('div');
  d.textContent = m;
  if (bad) d.className = 'err';
  t.append(d);
  setTimeout(() => d.remove(), 2800);
}

// show a toast for a queue action result and pass it through
function res(r) {
  toast(r.msg, !r.ok);
  return r;
}

function shell() {
  const el = $('header.top');
  if (!el) return;

  const b = document.body.dataset.base || '';
  const here = location.pathname.split('/').pop() || 'index.html';

  const links = [
    ['index.html', 'Home'],
    ['kiosk.html', 'Kiosk'],
    ['display.html', 'Display'],
    ['cashier.html', 'Cashier'],
    ['analytics.html', 'Analytics']
  ];

  el.innerHTML = `
    <h1>NTC Tuition Queue Management System</h1>
    <time id="clock"></time>
    <nav>
      ${links.map(([h, n]) => `<a href="${b}${h}" class="${h.endsWith(here) ? 'on' : ''}">${n}</a>`).join('')}
      <a href="#" id="reset">Reset Demo Data</a>
    </nav>`;

  $('#reset').onclick = e => {
    e.preventDefault();
    if (confirm('Reset all queue data?')) {
      Q.reset();
      toast('Demo data reset');
    }
  };

  const tick = () => {
    $('#clock').textContent = new Date().toLocaleString([], { dateStyle: 'full', timeStyle: 'medium' });
  };
  tick();
  setInterval(tick, 1000);
}

document.addEventListener('DOMContentLoaded', shell);
