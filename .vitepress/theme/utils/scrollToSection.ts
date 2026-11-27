const HEADER_OFFSET = 80;

export function scrollToSection(sectionId: string, event?: Event) {
  if (event) {
    event.preventDefault();
  }

  const section = document.getElementById(sectionId);
  if (!section) return;

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  const elementPosition = section.getBoundingClientRect().top;
  const offsetPosition = elementPosition + window.pageYOffset - HEADER_OFFSET;

  window.scrollTo({
    top: offsetPosition,
    behavior: prefersReducedMotion ? "auto" : "smooth",
  });
}
