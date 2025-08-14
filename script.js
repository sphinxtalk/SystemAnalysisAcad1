document.addEventListener('DOMContentLoaded', () => {
  // Подгрузка компонентов
  function loadComponent(id, file) {
    fetch(file)
      .then(r => r.text())
      .then(html => { document.getElementById(id).innerHTML = html; afterHeaderLoad(); })
      .catch(err => console.error('Load error:', file, err));
  }

  loadComponent('header-placeholder', 'components/header.html');
  loadComponent('footer-placeholder', 'components/footer.html');

  // Обработчики, которые зависят от наличия хедера
  function afterHeaderLoad() {
    // Активная ссылка меню
    const path = location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('a.link').forEach(a => {
      const href = a.getAttribute('href');
      if ((path === '' && href === 'index.html') || href === path) a.classList.add('active');
    });

    // Мобильное меню
    const toggle = document.querySelector('.nav-toggle');
    const menu = document.querySelector('.mobile-menu');
    if (toggle && menu) {
      toggle.addEventListener('click', () => menu.classList.toggle('open'));
      menu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => menu.classList.remove('open')));
    }
  }

  // Анимации появления секций
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('[data-animate]').forEach(el => io.observe(el));
});
