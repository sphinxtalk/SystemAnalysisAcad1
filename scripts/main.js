document.addEventListener('DOMContentLoaded', () => {
  // 1. Подгружаем header и footer
  const load = (id, file) => {
    fetch(file)
      .then(r => r.text())
      .then(html => document.getElementById(id).innerHTML = html)
      .catch(err => console.error(`Ошибка загрузки ${file}:`, err));
  };

  load('header-placeholder', 'components/header.html');
  load('footer-placeholder', 'components/footer.html');

  // 2. Подсветка активного пункта меню (после загрузки header)
  document.addEventListener('click', () => {
    const links = document.querySelectorAll('.nav-list li a');
    const path = window.location.pathname.replace(/\/+$/, '');
    const current = path.substring(path.lastIndexOf('/') + 1) || 'index.html';

    links.forEach(link => {
      const href = link.getAttribute('href');
      if (!href || href.startsWith('#')) return;
      const target = href.replace(/\/+$/, '');
      const targetFile = target.substring(target.lastIndexOf('/') + 1);
      if (targetFile === current) {
        link.classList.add('active');
      }
    });
  });
});
// Появление секций при скролле
function checkVisibleSections() {
  document.querySelectorAll('[data-animate]').forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      el.classList.add('visible');
    }
  });
}

// Проверка при загрузке
window.addEventListener('load', checkVisibleSections);

// И при скролле
document.addEventListener('scroll', checkVisibleSections);
