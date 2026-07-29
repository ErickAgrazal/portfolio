const links = Array.from(
  document.querySelectorAll<HTMLAnchorElement>('[data-section-link]'),
);

if ('IntersectionObserver' in window && links.length > 0) {
  const byId = new Map(links.map((link) => [link.dataset.sectionLink, link]));
  const observer = new IntersectionObserver(
    (entries) => {
      const active = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

      if (!active) return;
      links.forEach((link) => link.removeAttribute('aria-current'));
      byId.get(active.target.id)?.setAttribute('aria-current', 'location');
    },
    { rootMargin: '-25% 0px -60% 0px', threshold: [0.05, 0.25, 0.5] },
  );

  ['work', 'experience', 'contact']
    .map((id) => document.getElementById(id))
    .filter((section): section is HTMLElement => section !== null)
    .forEach((section) => observer.observe(section));
}
