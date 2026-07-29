const links = Array.from(
  document.querySelectorAll<HTMLAnchorElement>('[data-section-link]'),
);

if ('IntersectionObserver' in window && links.length > 0) {
  const byId = new Map(links.map((link) => [link.dataset.sectionLink, link]));
  const latestEntries = new Map<Element, IntersectionObserverEntry>();
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => latestEntries.set(entry.target, entry));

      const active = Array.from(latestEntries.values())
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

      links.forEach((link) => link.removeAttribute('aria-current'));
      if (active) {
        byId.get(active.target.id)?.setAttribute('aria-current', 'location');
      }
    },
    { rootMargin: '-25% 0px -60% 0px', threshold: [0.05, 0.25, 0.5] },
  );

  ['work', 'experience', 'contact']
    .map((id) => document.getElementById(id))
    .filter((section): section is HTMLElement => section !== null)
    .forEach((section) => observer.observe(section));
}
