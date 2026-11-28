(() => {
  const root = document.documentElement;
  const toggle = document.getElementById('theme-toggle');
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');

  const paint = (theme) => {
    root.dataset.theme = theme;
    const dark = theme === 'dark';
    toggle.setAttribute('aria-checked', String(dark));
    toggle.title = dark ? 'Switch to light mode' : 'Switch to dark mode';
  };

  // Circular reveal that grows from the centre of the switch
  const go = (theme, x, y) => {
    localStorage.setItem('theme-toggle', theme);
    if (!document.startViewTransition || reduceMotion.matches) return paint(theme);

    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    const transition = document.startViewTransition(() => paint(theme));
    transition.ready.then(() => {
      root.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 700, easing: 'cubic-bezier(.6,.05,.2,1)', pseudoElement: '::view-transition-new(root)' }
      );
    }).catch(() => {});
  };

  toggle.addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    const box = toggle.getBoundingClientRect();
    go(next, box.left + box.width / 2, box.top + box.height / 2);
  });

  paint(root.dataset.theme);
})();
