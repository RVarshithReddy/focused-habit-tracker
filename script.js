// ─── INTERSECTION OBSERVER ───
const revealEls = document.querySelectorAll('.reveal, .feature-card, .outcome-card, .stat-box');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.12 });
revealEls.forEach(el => observer.observe(el));

// ─── RING ANIMATION ───
function animateRing() {
  const ring = document.getElementById('ring');
  if (ring) {
    const circumference = 2 * Math.PI * 35;
    const pct = 0.78;
    ring.style.strokeDasharray = circumference;
    ring.style.strokeDashoffset = circumference * (1 - pct);
  }
}
const ringObs = new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting) animateRing();
}, { threshold: 0.3 });
const analyticsTab = document.getElementById('tab-analytics');
if (analyticsTab) ringObs.observe(analyticsTab);

// ─── COUNTER ANIMATION ───
function animateCounter(el, target, suffix = '') {
  let current = 0;
  const step = target / 60;
  const timer = setInterval(() => {
    current = Math.min(current + step, target);
    el.textContent = Math.round(current) + suffix;
    if (current >= target) clearInterval(timer);
  }, 25);
}

const statsObs = new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting) {
    animateCounter(document.getElementById('counter1'), 12);
    animateCounter(document.getElementById('counter2'), 87, '%');
    animateCounter(document.getElementById('counter3'), 21);
    animateCounter(document.getElementById('counter4'), 3, 'x');
  }
}, { threshold: 0.3 });
statsObs.observe(document.getElementById('stats'));

// ─── TABS ───
function switchTab(id) {
  document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  document.getElementById('tab-' + id).classList.add('active');
  event.target.classList.add('active');
  if (id === 'analytics') setTimeout(animateRing, 100);
}

// ─── TRACKER DEMO ───
const EMOJIS = ['🏃', '📖', '💧', '🧘', '🍎', '💪', '🎯', '✍️', '😴', '🎵', '🌿', '🏋️'];
let habits = [
  { id: 1, name: 'Morning Exercise', streak: 5, done: false },
  { id: 2, name: 'Read 20 Pages', streak: 3, done: false },
];
let nextId = 3;

function renderHabits() {
  const container = document.getElementById('habit-items');
  const done = habits.filter(h => h.done).length;
  const pct = habits.length > 0 ? Math.round((done / habits.length) * 100) : 0;

  document.getElementById('completion-text').textContent = `${done} of ${habits.length} completed today`;
  document.getElementById('progress-pct').textContent = pct + '%';

  container.innerHTML = habits.map((h, i) => `
    <div class="habit-row" id="hr-${h.id}">
      <span class="emoji">${EMOJIS[i % EMOJIS.length]}</span>
      <span class="hname">${h.name}</span>
      <span class="streak-pill">🔥 ${h.streak} day${h.streak !== 1 ? 's' : ''}</span>
      <button class="check-btn ${h.done ? 'done' : ''}" onclick="toggleHabit(${h.id})">
        ${h.done ? '✓' : ''}
      </button>
      <button class="del-btn" onclick="deleteHabit(${h.id})">✕</button>
    </div>
  `).join('') || '<p style="text-align:center;color:var(--muted);padding:2rem;font-size:0.9rem">No habits yet. Add one above to get started!</p>';
}

function addHabit() {
  const input = document.getElementById('habit-input');
  const val = input.value.trim();
  if (!val) { input.focus(); return; }
  habits.push({ id: nextId++, name: val, streak: 0, done: false });
  input.value = '';
  renderHabits();
}

function toggleHabit(id) {
  const h = habits.find(h => h.id === id);
  if (!h) return;
  h.done = !h.done;
  if (h.done) h.streak++;
  renderHabits();
}

function deleteHabit(id) {
  habits = habits.filter(h => h.id !== id);
  renderHabits();
}

document.getElementById('habit-input').addEventListener('keydown', e => {
  if (e.key === 'Enter') addHabit();
});

// ─── DATE ───
const d = new Date();
document.getElementById('today-date').textContent = d.toLocaleDateString('en-US', {
  weekday: 'long',
  month: 'long',
  day: 'numeric'
});

renderHabits();