// The header on every page: the menu on narrow screens, and, on the home page, the chapter you're reading
// marked among the header's links.
(() => {
  const toggle = document.querySelector('.menu-toggle');
  const menu = document.getElementById('site-menu');
  if (toggle && menu) {
    const open = (opened) => {
      menu.classList.toggle('open', opened);
      toggle.setAttribute('aria-expanded', String(opened));
    };
    toggle.addEventListener('click', () => open(!menu.classList.contains('open')));
    menu.addEventListener('click', (event) => {
      if (event.target.closest('a')) open(false);
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && menu.classList.contains('open')) {
        open(false);
        toggle.focus();
      }
    });
  }

  const links = new Map();
  document.querySelectorAll('.menu ul a').forEach((link) => {
    if (link.pathname === location.pathname && link.hash) links.set(link.hash.slice(1), link);
  });
  const chapters = [...document.querySelectorAll('.chapter')].filter((chapter) => links.has(chapter.id));
  if (!chapters.length || !('IntersectionObserver' in window)) return;
  // A chapter is the one you're reading while it crosses a band just above the middle of the screen.
  const reading = new Set();
  const seen = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      if (isIntersecting) reading.add(target.id);
      else reading.delete(target.id);
    }
    const current = chapters.find((chapter) => reading.has(chapter.id));
    links.forEach((link, id) => {
      if (current && id === current.id) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }, { rootMargin: '-40% 0px -55% 0px' });
  chapters.forEach((chapter) => seen.observe(chapter));
})();
