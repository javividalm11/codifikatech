/** Original, bounded scroll presentation. Reads all geometry before writing transforms. */
export function createPartnerScrollMotion(root: HTMLElement) {
  const cards = [...root.querySelectorAll<HTMLElement>('[data-partner-card]')].map((slot) => ({
    slot,
    surface: slot.querySelector<HTMLElement>('[data-partner-surface]')!,
  }));
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  const connection = (
    navigator as Navigator & { connection?: EventTarget & { saveData?: boolean } }
  ).connection;
  let frame = 0;
  let intersecting = false;
  let allowed = false;
  let disposed = false;
  const clamp = (value: number) => Math.max(-1, Math.min(1, value));

  function cancel() {
    cancelAnimationFrame(frame);
    frame = 0;
  }
  function reset() {
    root.dataset.scrollMotion = 'static';
    for (const { surface } of cards) {
      surface.style.removeProperty('--partner-shift');
      surface.style.removeProperty('--partner-tilt');
      surface.style.removeProperty('will-change');
    }
  }
  function update() {
    frame = 0;
    if (disposed || !allowed || !intersecting || document.hidden) return;
    const compact = innerWidth <= 760;
    const bounds = cards.map(({ slot }) => slot.getBoundingClientRect());
    bounds.forEach((bounds, index) => {
      const progress = clamp(
        (innerHeight * 0.52 - bounds.top - bounds.height / 2) /
          (innerHeight * 0.5 + bounds.height / 2),
      );
      const direction = index % 2 ? 1 : -1;
      const amplitude = compact ? 12 : index % 2 ? 36 : 26;
      const shift = progress * amplitude * (compact ? -1 : direction);
      const tilt = compact ? 0 : direction * (0.4 + progress * 1.0);
      const surface = cards[index].surface;
      surface.style.setProperty('--partner-shift', `${shift.toFixed(2)}px`);
      surface.style.setProperty('--partner-tilt', `${tilt.toFixed(3)}deg`);
      surface.style.willChange =
        bounds.bottom > -80 && bounds.top < innerHeight + 80 ? 'transform' : 'auto';
    });
  }
  function schedule() {
    if (!disposed && allowed && intersecting && !document.hidden && !frame)
      frame = requestAnimationFrame(update);
  }
  function syncPreference() {
    allowed = !preference.matches && !connection?.saveData;
    cancel();
    if (!allowed) reset();
    else {
      root.dataset.scrollMotion = 'ready';
      schedule();
    }
  }
  function visibilityChanged() {
    if (document.hidden) cancel();
    else schedule();
  }
  const observer = new IntersectionObserver(
    ([entry]) => {
      intersecting = entry.isIntersecting;
      if (intersecting) schedule();
      else cancel();
    },
    { rootMargin: '120px 0px' },
  );
  const resize = new ResizeObserver(schedule);
  observer.observe(root);
  resize.observe(root);
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule, { passive: true });
  document.addEventListener('visibilitychange', visibilityChanged);
  preference.addEventListener('change', syncPreference);
  connection?.addEventListener('change', syncPreference);
  void document.fonts.ready.then(schedule);
  syncPreference();
  return () => {
    disposed = true;
    cancel();
    observer.disconnect();
    resize.disconnect();
    window.removeEventListener('scroll', schedule);
    window.removeEventListener('resize', schedule);
    document.removeEventListener('visibilitychange', visibilityChanged);
    preference.removeEventListener('change', syncPreference);
    connection?.removeEventListener('change', syncPreference);
    reset();
  };
}
