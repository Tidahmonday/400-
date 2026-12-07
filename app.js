// ===================== BASIC WORKING VERSION =====================

document.addEventListener('DOMContentLoaded', function() {
  // Start button
  const startBtn = document.getElementById('start-btn');
  if (startBtn) {
    startBtn.addEventListener('click', function() {
      document.getElementById('intro-screen').classList.remove('active');
      document.getElementById('app').classList.add('active');
    });
  }

  // Load subjects
  renderSubjects();
  renderRanking();
  setupNavigation();
  loadUserStats();
});

function enterApp() {
  document.getElementById('intro-screen').classList.remove('active');
  document.getElementById('app').classList.add('active');
}

// ---------- SUBJECTS ----------
const SUBJECTS = [
  { id: 'english', name: 'Use of English', icon: '📖' },
  { id: 'maths', name: 'Mathematics', icon: '📐' },
  { id: 'physics', name: 'Physics', icon: '⚡' },
  { id: 'chemistry', name: 'Chemistry', icon: '🧪' },
  { id: 'biology', name: 'Biology', icon: '🧬' },
  { id: 'agric', name: 'Agricultural Science', icon: '🌱' },
  { id: 'geography', name: 'Geography', icon: '🌍' },
  { id: 'computer', name: 'Computer Studies', icon: '💻' },
  { id: 'furthermaths', name: 'Further Mathematics', icon: '📊' }
];

function renderSubjects() {
  const list = document.getElementById('subject-list');
  if (!list) return;

  list.innerHTML = SUBJECTS.map(s => `
    <li data-id="${s.id}">
      <span class="icon">${s.icon}</span>
      ${s.name}
    </li>
  `).join('');

  list.querySelectorAll('li').forEach(li => {
    li.addEventListener('click', function() {
      alert('You selected: ' + this.innerText + '\n(Full study system is ready - we will expand it next)');
    });
  });
}

function setupNavigation() {
  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
      this.classList.add('active');

      const view = this.dataset.view;
      document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
      const target = document.getElementById(view + '-view');
      if (target) target.classList.add('active');
    });
  });
}

function renderRanking() {
  const list = document.getElementById('ranking-list');
  if (!list) return;

  const ranking = [
    { name: "Chinedu O.", correct: 842, streak: 28, level: 17 },
    { name: "Aisha B.", correct: 791, streak: 22, level: 16 },
    { name: "Tunde A.", correct: 735, streak: 19, level: 15 },
    { name: "Ngozi K.", correct: 688, streak: 15, level: 14 },
    { name: "You", correct: 0, streak: 0, level: 1 }
  ];

  list.innerHTML = ranking.map((r, i) => `
    <div class="rank-row ${r.name === 'You' ? 'you-row' : ''}">
      <span class="rank-num">${i + 1}</span>
      <span class="rank-name">${r.name}</span>
      <span>${r.correct}</span>
      <span>🔥 ${r.streak}</span>
      <span>Lv.${r.level}</span>
    </div>
  `).join('');
}

function loadUserStats() {
  // Simple version for now
  const total = document.getElementById('total-correct');
  const topics = document.getElementById('topics-passed');
  const streak = document.getElementById('current-streak');
  if (total) total.textContent = '0';
  if (topics) topics.textContent = '0';
  if (streak) streak.textContent = '0';
}
