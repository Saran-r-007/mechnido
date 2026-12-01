import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";

gsap.registerPlugin(ScrollTrigger);

export function useSiteAnimations(pathname) {
  const reduced = usePrefersReducedMotion();

  useLayoutEffect(() => {
    if (reduced) {
      document.documentElement.classList.remove("motion-on");
      document.querySelectorAll("[data-reveal]").forEach((element) => {
        element.style.opacity = "1";
        element.style.transform = "none";
      });
      return undefined;
    }

    document.documentElement.classList.add("motion-on");

    const context = gsap.context(() => {
      const reveals = gsap.utils.toArray("[data-reveal]");
      reveals.forEach((element) => {
        const delay = Number(element.dataset.delay || 0);
        const y = Number(element.dataset.revealY || 28);
        gsap.fromTo(
          element,
          { autoAlpha: 0, y },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.9,
            delay,
            ease: "power3.out",
            scrollTrigger: {
              trigger: element,
              start: "top 90%",
              once: true,
            },
          }
        );
      });

      gsap.utils.toArray("[data-parallax]").forEach((element) => {
        const strength = Number(element.dataset.parallax || 12);
        gsap.fromTo(
          element,
          { yPercent: -strength / 2 },
          {
            yPercent: strength / 2,
            ease: "none",
            scrollTrigger: {
              trigger: element.closest("[data-parallax-scope]") || element,
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
            },
          }
        );
      });

      gsap.utils.toArray("[data-scale-in]").forEach((element) => {
        gsap.fromTo(
          element,
          { scale: 1.08 },
          {
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: element,
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
            },
          }
        );
      });
    });

    const refresh = window.setTimeout(() => ScrollTrigger.refresh(), 180);

    return () => {
      window.clearTimeout(refresh);
      context.revert();
    };
  }, [pathname, reduced]);
}
