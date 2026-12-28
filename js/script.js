(() => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const sections = document.querySelectorAll(
    ".lab > h2, .cards > *, .stats, .three > *, .cta, .scroll, .lab > details, footer"
  );

  if (reduceMotion || !("IntersectionObserver" in window)) return;

  const siblingIndexes = new Map();
  sections.forEach((section) => {
    const parent = section.parentElement;
    const index = siblingIndexes.get(parent) || 0;
    siblingIndexes.set(parent, index + 1);
    section.style.setProperty("--reveal-delay", `${(index % 4) * 80}ms`);
    section.classList.add("reveal");
  });

  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      currentObserver.unobserve(entry.target);
    });
  }, {
    threshold: 0.12,
    rootMargin: "0px 0px -36px 0px"
  });

  sections.forEach((section) => observer.observe(section));
})();
