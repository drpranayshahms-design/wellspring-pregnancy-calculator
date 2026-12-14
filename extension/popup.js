// All maths runs locally. No network calls, no storage of what is typed.
const DAY = 86400000;

function parseDate(v) {
  if (!v) return null;
  const [y, m, d] = v.split('-').map(Number);
  return Date.UTC(y, m - 1, d);
}
function todayUTC() {
  const n = new Date();
  return Date.UTC(n.getFullYear(), n.getMonth(), n.getDate());
}
function fmt(t) {
  return new Date(t).toLocaleDateString('en-IN', { timeZone: 'UTC', weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
}
function cycleLen(id) {
  const c = Number(document.getElementById(id).value);
  return c >= 20 && c <= 45 ? c : null;
}
function el(html) { return html; }
function show(id, html) { document.getElementById(id).innerHTML = html; }
function gestation(start) {
  // start = the date that counts as "week 0, day 0" (LMP-equivalent)
  const days = Math.floor((todayUTC() - start) / DAY);
  if (days < 0 || days > 300) return '';
  const w = Math.floor(days / 7), d = days % 7;
  const tri = w < 13 ? 'first' : w < 27 ? 'second' : 'third';
  return `<div class="card">Today you would be about <b>${w} weeks ${d} days</b> pregnant (${tri} trimester).</div>`;
}

// Tabs
document.querySelectorAll('.tab').forEach(btn => btn.addEventListener('click', () => {
  document.querySelectorAll('.tab').forEach(b => b.classList.toggle('active', b === btn));
  document.querySelectorAll('.panel').forEach(p => p.classList.toggle('active', p.id === btn.dataset.tab));
}));

// Due date from last period (Naegele's rule, adjusted for cycle length)
document.getElementById('due-go').addEventListener('click', () => {
  const lmp = parseDate(document.getElementById('due-lmp').value);
  const c = cycleLen('due-cycle');
  if (!lmp || !c) return show('due-out', '<p class="err">Please enter the date and a cycle length between 20 and 45 days.</p>');
  if (lmp > todayUTC()) return show('due-out', '<p class="err">The date of the last period cannot be in the future.</p>');
  const shift = (c - 28) * DAY;
  const due = lmp + 280 * DAY + shift;
  const conception = lmp + (c - 14) * DAY;
  show('due-out',
    `<div class="card">Estimated due date: <b>${fmt(due)}</b></div>` +
    `<div class="card">Likely conception around <b>${fmt(conception)}</b><br><small>Most babies arrive within two weeks either side of the due date.</small></div>` +
    gestation(lmp + shift));
});

// Ovulation and fertile window for the next 3 cycles
document.getElementById('ovu-go').addEventListener('click', () => {
  const lmp = parseDate(document.getElementById('ovu-lmp').value);
  const c = cycleLen('ovu-cycle');
  if (!lmp || !c) return show('ovu-out', '<p class="err">Please enter the date and a cycle length between 20 and 45 days.</p>');
  let html = '';
  for (let i = 0; i < 3; i++) {
    const start = lmp + i * c * DAY;
    const next = start + c * DAY;
    const ov = next - 14 * DAY;
    html += `<div class="card">Cycle starting ${fmt(start)}<br>` +
      `Fertile window: <b>${fmt(ov - 5 * DAY)}</b> to <b>${fmt(ov)}</b> (ovulation day)<br>` +
      `Likely ovulation: <b>${fmt(ov)}</b><br><small>Next period expected ${fmt(next)}</small></div>`;
  }
  show('ovu-out', html);
});

// Due date after IVF / frozen embryo transfer
document.getElementById('ivf-go').addEventListener('click', () => {
  const t = parseDate(document.getElementById('ivf-date').value);
  const age = Number(document.getElementById('ivf-day').value);
  if (!t) return show('ivf-out', '<p class="err">Please enter the transfer date.</p>');
  const lmpEq = t - (14 + age) * DAY;      // LMP-equivalent date
  const due = lmpEq + 280 * DAY;
  const test = t + 13 * DAY; // beta hCG test: 13 days after transfer
  show('ivf-out',
    `<div class="card">Estimated due date: <b>${fmt(due)}</b></div>` +
    `<div class="card">Blood pregnancy test (beta hCG) usually around <b>${fmt(test)}</b><br><small>Follow the exact date your clinic gives you.</small></div>` +
    gestation(lmpEq));
});
