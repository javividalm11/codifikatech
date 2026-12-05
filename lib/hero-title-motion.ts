export type HeroPointer = { x: number; y: number; strength: number };

/** Small local glyph offsets; the real heading remains selectable, semantic HTML. */
export function createHeroTitleMotion(heading: HTMLElement, surface: HTMLElement) {
  const glyphs = Array.from(heading.querySelectorAll<HTMLElement>('[data-hero-glyph]'));
  let centers: { x: number; y: number }[] = [];
  let width = 1;
  let height = 1;
  let dirty = true;
  let moved = false;
  const observer = new ResizeObserver(() => {
    dirty = true;
  });
  observer.observe(heading);
  observer.observe(surface);
  const invalidate = () => {
    dirty = true;
  };
  document.fonts.addEventListener('loadingdone', invalidate);
  function reset() {
    glyphs.forEach((glyph) => glyph.style.removeProperty('transform'));
    moved = false;
  }
  function measure() {
    reset();
    const bounds = surface.getBoundingClientRect();
    width = bounds.width;
    height = bounds.height;
    centers = glyphs.map((glyph) => {
      const rect = glyph.getBoundingClientRect();
      return {
        x: rect.left + rect.width / 2 - bounds.left,
        y: rect.top + rect.height / 2 - bounds.top,
      };
    });
    dirty = false;
  }
  return {
    reset,
    update(pointer: HeroPointer) {
      if (pointer.strength < 0.002) {
        if (moved) reset();
        return;
      }
      if (dirty) measure();
      const radius = Math.min(210, Math.max(115, width * 0.17));
      const amplitude = width <= 760 ? 4 : 8;
      glyphs.forEach((glyph, index) => {
        const dx = centers[index].x - pointer.x * width;
        const dy = centers[index].y - pointer.y * height;
        const influence = Math.exp(-(dx * dx + dy * dy) / (radius * radius)) * pointer.strength;
        const x = (dx / radius) * amplitude * influence;
        const y = (dy / radius) * amplitude * influence;
        const angle = (dx / radius) * 4 * influence;
        glyph.style.transform = `translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,0) rotate(${angle.toFixed(2)}deg)`;
      });
      moved = true;
    },
    dispose() {
      observer.disconnect();
      document.fonts.removeEventListener('loadingdone', invalidate);
      reset();
    },
  };
}
