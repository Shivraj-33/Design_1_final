export function scrollToSection(sectionId: string): void {
  const cleanId = sectionId.replace(/^#/, '');
  const el = document.getElementById(cleanId);
  if (!el) return;

  const headerOffset = 72;
  const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY - headerOffset);
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  window.scrollTo({
    top,
    behavior: prefersReducedMotion ? 'auto' : 'smooth',
  });
}
