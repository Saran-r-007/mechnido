import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";

gsap.registerPlugin(ScrollTrigger);

// Fallback used when the animation setup itself fails. Without this the
// `motion-on` class would leave every [data-reveal] node at opacity 0 and the
// page would render as an empty dark screen.
function revealEverything() {
  document.documentElement.classList.remove("motion-on");
  document.querySelectorAll("[data-reveal]").forEach((element) => {
    element.style.opacity = "1";
    element.style.visibility = "visible";
    element.style.transform = "none";
  });
}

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

    let context;
    try {
      context = gsap.context(() => {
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
    } catch (error) {
      console.error("MECHNIDO: scroll animations failed, revealing content immediately.", error);
      revealEverything();
      return undefined;
    }

    const refresh = window.setTimeout(() => {
      try {
        ScrollTrigger.refresh();
      } catch (error) {
        console.error("MECHNIDO: ScrollTrigger refresh failed.", error);
        revealEverything();
      }
    }, 180);

    return () => {
      window.clearTimeout(refresh);
      if (context) context.revert();
    };
  }, [pathname, reduced]);
}
