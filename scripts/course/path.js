// scripts/course/path.js
(function(){
  const STORAGE_KEY = 'saPathProgressV1';

  const steps = [
    { id: 1, title: 'Системный анализ с нуля',       weeks: 4, level: 'Начальный',  path: 'courses/course-1.html', status: 'not_started' },
    { id: 2, title: 'Требования на практике',        weeks: 5, level: 'Средний',    path: 'courses/course-2.html', status: 'not_started' },
    { id: 3, title: 'Моделирование процессов',       weeks: 3, level: 'Средний',    path: 'courses/course-3.html', status: 'not_started' },
    { id: 4, title: 'Архитектура для аналитика',     weeks: 4, level: 'Средний',    path: 'courses/course-4.html', status: 'not_started' },
    { id: 5, title: 'Коммуникации и фасилитация',    weeks: 2, level: 'Все уровни', path: 'courses/course-5.html', status: 'not_started' },
    { id: 6, title: 'Экзамен и портфолио',           weeks: 1, level: 'Финал',      path: 'courses/course-6.html', status: 'not_started' }
  ];

  // restore (безопасный парсинг)
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}'); }
  catch(e){ saved = {}; }
  steps.forEach(s => { if (saved[s.id]) s.status = saved[s.id]; });

  function save(){
    const data = {};
    steps.forEach(s => { data[s.id] = s.status; });
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }

  function calcProgress(){
    const done = steps.filter(s => s.status === 'done').length;
    const pct = Math.round((done / steps.length) * 100);
    return { done, total: steps.length, pct };
  }

  function statusLabel(s){
    if (s === 'done') return '🟢 Пройдено';
    if (s === 'in_progress') return '🟡 В процессе';
    return '⚪ Не начат';
  }

  function setStatus(id, status){
    const step = steps.find(s => s.id === id);
    if (!step) return;
    step.status = status;
    save();
    render();
  }

  function render(){
    const app = document.getElementById('sa-path-app');
    if (!app) return;

    const { done, total, pct } = calcProgress();

    app.innerHTML = `
      <div class="sa-path">
        <div class="sa-path-header">
          <div class="sa-path-title">Путь аналитика</div>
          <div class="sa-path-kpis">
            <span><strong>${done}</strong> из ${total} пройдено</span>
            <span>Прогресс: <strong>${pct}%</strong></span>
          </div>
          <div class="sa-progress">
            <div class="sa-progress-fill" style="width:${pct}%"></div>
          </div>
          <div class="sa-path-actions">
            <button class="sa-btn sa-ghost" id="saReset">Сбросить прогресс</button>
          </div>
        </div>

        <div class="sa-steps">
          ${steps.map((s, i) => `
            <div class="sa-step ${s.status}">
              <div class="sa-step-num">${i + 1}</div>
              <div class="sa-step-main">
                <div class="sa-step-title">${s.title}</div>
                <div class="sa-step-meta">
                  <span>${s.weeks} нед.</span>
                  <span>${s.level}</span>
                </div>
              </div>
              <div class="sa-step-status">${statusLabel(s.status)}</div>
              <div class="sa-step-actions">
                <a class="sa-btn" href="${s.path}">Открыть</a>
                ${s.status !== 'in_progress' ? `<button class="sa-btn" data-action="start" data-id="${s.id}">Начать</button>` : ''}
                ${s.status !== 'done' ? `<button class="sa-btn ok" data-action="done" data-id="${s.id}">Готово</button>` : ''}
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;

    // actions (только кнопки прогресса)
    app.querySelectorAll('[data-action="start"]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = Number(e.currentTarget.getAttribute('data-id'));
        setStatus(id, 'in_progress');
      });
    });

    app.querySelectorAll('[data-action="done"]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = Number(e.currentTarget.getAttribute('data-id'));
        setStatus(id, 'done');
      });
    });

    const reset = app.querySelector('#saReset');
    if (reset) {
      reset.addEventListener('click', () => {
        if (!confirm('Сбросить прогресс по всем шагам?')) return;
        steps.forEach(s => { s.status = 'not_started'; });
        save();
        render();
      });
    }
  }

  document.addEventListener('DOMContentLoaded', render);
})();
