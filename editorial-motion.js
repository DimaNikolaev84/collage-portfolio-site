(() => {
  if (!('IntersectionObserver' in window) || !Element.prototype.animate) return;
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (motion.matches) return;
  const mobile = window.matchMedia('(max-width: 700px)');
  const prints = [...document.querySelectorAll('.gallery > .work')].slice(0, 2);
  const rules = document.querySelectorAll('.service-list, .contacts');
  const active = new Map();

  function reveal(el, frames, options, motionRoot = el) {
    if (motion.matches || el.matches(':focus-visible') || el.querySelector(':focus-visible')) return;
    const animation = el.animate(frames, {
      easing: 'cubic-bezier(.22,.72,.24,1)',
      ...options
    });
    active.set(animation, motionRoot);
    animation.finished.then(
      () => active.delete(animation),
      () => active.delete(animation)
    );
  }

  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting || entry.intersectionRatio < .12) continue;
      const el = entry.target;
      observer.unobserve(el);
      const index = prints.indexOf(el);
      if (index === -1) {
        reveal(el, [
          { borderTopColor: 'transparent' },
          { borderTopColor: getComputedStyle(el).borderTopColor }
        ], { duration: 200 });
        continue;
      }

      const side = index === 0 ? -1 : 1;
      const distance = mobile.matches ? 4 : 8;
      const angle = mobile.matches ? .4 : .7;
      reveal(el.querySelector('img'), [
        { transform: `translate(${side * distance}px, ${distance}px) rotate(${side * angle}deg)` },
        { transform: 'none' }
      ], { duration: mobile.matches ? 240 : 300 }, el);
    }
  }, { threshold: .12 });

  [...prints, ...rules].forEach((element) => observer.observe(element));
  document.addEventListener('focusin', (event) => {
    for (const [animation, el] of active) {
      if (el === event.target || el.contains(event.target)) animation.cancel();
    }
  });
  motion.addEventListener?.('change', (event) => {
    if (!event.matches) return;
    observer.disconnect();
    for (const animation of active.keys()) animation.cancel();
  });
})();
