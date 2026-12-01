import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import Button from "./Button";
import Icon from "./Icon";
import VehicleStage from "./VehicleStage";
import { company } from "../data/site";
import { useModal } from "../context/ModalContext";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

export default function HomeHero() {
  const root = useRef(null);
  const reduced = usePrefersReducedMotion();
  const { openBooking } = useModal();

  useLayoutEffect(() => {
    if (reduced) return undefined;
    const context = gsap.context(() => {
      const timeline = gsap.timeline({ defaults: { ease: "power4.out" } });
      timeline
        .from(".hero__top-meta > *", { y: 14, autoAlpha: 0, duration: 0.8, stagger: 0.08 }, 0.05)
        .from(".hero__line-inner", { yPercent: 112, duration: 1.15, stagger: 0.1 }, 0.12)
        .from(".hero__lede", { y: 22, autoAlpha: 0, duration: 0.9 }, 0.7)
        .from(".hero__actions", { y: 18, autoAlpha: 0, duration: 0.8 }, 0.82)
        .from(".hero__vehicle", { autoAlpha: 0, scale: 1.04, duration: 1.6, ease: "power2.out" }, 0.45)
        .from(".hero__rail > *", { y: 12, autoAlpha: 0, duration: 0.7, stagger: 0.08 }, 1)
        .from(".hero__orbit", { autoAlpha: 0, scale: 0.92, duration: 1.2, stagger: 0.12 }, 0.8);
    }, root);
    return () => context.revert();
  }, [reduced]);

  return (
    <section className="hero" ref={root} aria-labelledby="hero-title">
      <div className="hero__atmosphere" aria-hidden="true">
        <div className="hero__glow hero__glow--one" />
        <div className="hero__glow hero__glow--two" />
        <div className="hero__grid" />
        <div className="hero__scan" />
        <div className="hero__orbit hero__orbit--one" />
        <div className="hero__orbit hero__orbit--two" />
      </div>

      <div className="hero__inner">
        <div className="hero__top-meta">
          <span className="mono-label">COIMBATORE · TAMIL NADU · INDIA</span>
          <span className="mono-label">ELECTRIC MOBILITY / PRECISION ENGINEERING</span>
          <span className="mono-label">EST. {company.established}</span>
        </div>

        <div className="hero__content">
          <p className="hero__eyebrow eyebrow">
            <span className="status-dot" /> MECHNIDO / SHAPING THE FUTURE OF MOBILITY
          </p>
          <h1 id="hero-title" className="hero__title">
            <span className="hero__line">
              <span className="hero__line-inner">Shaping the</span>
            </span>
            <span className="hero__line">
              <span className="hero__line-inner">
                future of <em>mobility.</em>
              </span>
            </span>
          </h1>
          <div className="hero__lower">
            <p className="hero__lede">
              An electric mobility and precision engineering enterprise from Coimbatore — building toward a
              cleaner, more accessible way to move.
            </p>
            <div className="hero__actions">
              <Button to="/products" variant="primary" size="lg">
                Explore the E-Loader
              </Button>
              <button
                type="button"
                className="btn btn--ghost btn--lg"
                onClick={() => openBooking("MECHNIDO E-Loader")}
              >
                <span className="btn__label">Book Now</span>
                <span className="btn__icon">
                  <Icon name="arrowUpRight" size={17} />
                </span>
              </button>
            </div>
          </div>
        </div>

        <div className="hero__visual" aria-hidden="true">
          <VehicleStage
            src="images/vehicle/e-loader-hero.webp"
            mode="hero"
            allowThree
            className="hero__vehicle"
          />
          <div className="hero__visual-label">
            <span className="mono-label">E-LOADER / CATALOGUE VIEW</span>
          </div>
        </div>

        <div className="hero__rail">
          <a className="hero__scroll" href="#intro">
            <span className="hero__scroll-line" aria-hidden="true" />
            <span>Scroll to explore</span>
          </a>
          <span className="hero__rail-note">DRIVING THE WORLD / SINCE 2018</span>
          <span className="mono-label">11.0168° N / 76.9558° E</span>
        </div>
      </div>
    </section>
  );
}
