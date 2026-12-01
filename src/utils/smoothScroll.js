export function getScrollOffset() {
  const header = document.querySelector(".site-header");
  const subnav = document.querySelector(".product-nav");
  const headerHeight = header?.getBoundingClientRect().height || 88;
  const subnavHeight = subnav?.getBoundingClientRect().height || 0;
  return headerHeight + subnavHeight + 18;
}

export function scrollToTop({ behavior = "auto" } = {}) {
  window.scrollTo({ top: 0, left: 0, behavior });
}

export function scrollToSection(target, options = {}) {
  const element = typeof target === "string" ? document.getElementById(target) : target;
  if (!element) return false;

  const top = Math.max(0, element.getBoundingClientRect().top + window.scrollY - getScrollOffset());
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  window.scrollTo({
    top,
    left: 0,
    behavior: reduced || options.instant ? "instant" : "smooth",
  });

  options.onComplete?.();
  return true;
}
