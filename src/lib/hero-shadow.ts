function initializeHeroShadow() {
  const hero = document.querySelector<HTMLElement>('.hero-shadow');
  const heroCopy = hero?.querySelector<HTMLElement>('.hero-shadow-copy');

  if (hero && heroCopy) {
    const copyItems = heroCopy.querySelectorAll('h1, p, a');

    const updateHeroShadow = () => {
      const bounds = hero.getBoundingClientRect();
      if (!bounds.width || !bounds.height) return;

      const aspectAngle = Math.atan2(bounds.width, bounds.height) * 180 / Math.PI;
      const angle = Math.min(90, Math.max(0, 3 * (aspectAngle - 25)));
      const radians = angle * Math.PI / 180;
      const horizontal = Math.sin(radians);
      const vertical = Math.cos(radians);
      const length = bounds.width * horizontal + bounds.height * vertical;
      const range = document.createRange();
      let edge = 0;

      // Project the far edge of each line onto the gradient axis.
      for (const item of copyItems) {
        range.selectNodeContents(item);
        for (const rect of range.getClientRects()) {
          edge = Math.max(edge, (rect.right - bounds.left) * horizontal + (bounds.bottom - rect.top) * vertical);
        }
      }

      hero.style.setProperty('--hero-shadow-angle', `${angle}deg`);
      hero.style.setProperty('--hero-copy-edge', `${Math.min(100, (edge + 8) / length * 100)}%`);
    };

    const observer = new ResizeObserver(updateHeroShadow);
    document.addEventListener('astro:before-swap', () => observer.disconnect(), { once: true });
    observer.observe(hero);
    observer.observe(heroCopy);
    document.fonts.ready.then(updateHeroShadow);
    updateHeroShadow();
  }
}

initializeHeroShadow();
document.addEventListener('astro:after-swap', initializeHeroShadow);
