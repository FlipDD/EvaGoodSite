export type SectionId = 'home' | 'design' | 'art' | 'contact';

export const SECTION_IDS: SectionId[] = ['home', 'design', 'art', 'contact'];

export function scrollToSection(id: SectionId) {
  window.history.pushState(null, '', `#${id}`);
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
}
