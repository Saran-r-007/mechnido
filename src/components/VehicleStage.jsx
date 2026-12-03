import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import Icon from "./Icon";
import { asset } from "../utils/asset";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";
import ThreeVehicleCanvas from "./ThreeVehicleCanvas";

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

export default function VehicleStage({
  src,
  video,
  alt = "",
  colourName,
  colourDot,
  accentColor = "#f2d43d",
  mode = "stage",
  controls = false,
  showHint = false,
  indexLabel,
  className = "",
  allowThree = false,
}) {
  const root = useRef(null);
  const imgRef = useRef(null);
  const videoRef = useRef(null);
  const floatRef = useRef(null);
  const tiltRef = useRef(null);
  const floatTween = useRef(null);
  const [paused, setPaused] = useState(false);
  const [useThree360, setUseThree360] = useState(() => mode === "studio" || (mode === "hero" && allowThree));
  const [videoFailed, setVideoFailed] = useState(false);
  const reduced = usePrefersReducedMotion();
  const useVideo = Boolean(video) && !videoFailed && !useThree360;

  useLayoutEffect(() => {
    setVideoFailed(false);
  }, [video]);

  useLayoutEffect(() => {
    if (reduced || !floatRef.current || useThree360) return undefined;
    const context = gsap.context(() => {
      floatTween.current = gsap.to(floatRef.current, {
        y: mode === "hero" ? -16 : -10,
        rotation: mode === "studio" ? 0.7 : 0.45,
        duration: mode === "hero" ? 5.2 : 4.4,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
      });
    }, root);
    return () => {
      context.revert();
      floatTween.current = null;
    };
  }, [reduced, mode, useThree360]);

  useEffect(() => {
    if (reduced || useThree360) return undefined;
    const node = useVideo ? videoRef.current : imgRef.current;
    if (!node) return undefined;
    const tween = gsap.fromTo(
      node,
      { autoAlpha: 0, scale: 1.045 },
      { autoAlpha: 1, scale: 1, duration: 0.7, ease: "power2.out", overwrite: "auto" }
    );
    return () => tween.kill();
  }, [src, video, useVideo, reduced, useThree360]);

  useEffect(() => {
    if (reduced || !root.current || !tiltRef.current || useThree360) return undefined;
    const stage = root.current;
    const tilt = tiltRef.current;
    let dragging = false;
    let startX = 0;
    let startY = 0;

    const onDown = (event) => {
      if (event.button !== undefined && event.button !== 0) return;
      dragging = true;
      startX = event.clientX;
      startY = event.clientY;
      gsap.killTweensOf(tilt, "rotateX,rotateY,x");
    };

    const onMove = (event) => {
      if (!dragging) return;
      const dx = event.clientX - startX;
      const dy = event.clientY - startY;
      gsap.to(tilt, {
        rotateY: clamp(dx * 0.12, -15, 15),
        rotateX: clamp(-dy * 0.07, -7, 7),
        x: clamp(dx * 0.05, -22, 22),
        duration: 0.45,
        ease: "power2.out",
        overwrite: "auto",
      });
    };

    const onUp = () => {
      if (!dragging) return;
      dragging = false;
      gsap.to(tilt, {
        rotateY: 0,
        rotateX: 0,
        x: 0,
        duration: 1.35,
        ease: "elastic.out(1, 0.45)",
      });
    };

    stage.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    return () => {
      stage.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      gsap.killTweensOf(tilt, "rotateX,rotateY,x");
    };
  }, [reduced, useThree360]);

  const stepTilt = (direction) => {
    if (!tiltRef.current || reduced) return;
    const current = Number(gsap.getProperty(tiltRef.current, "rotateY")) || 0;
    gsap.to(tiltRef.current, {
      rotateY: clamp(current + direction * 14, -24, 24),
      duration: 0.7,
      ease: "power3.out",
    });
  };

  const resetView = () => {
    if (!tiltRef.current) return;
    gsap.to(tiltRef.current, {
      rotateY: 0,
      rotateX: 0,
      x: 0,
      y: 0,
      duration: 1.1,
      ease: "elastic.out(1, 0.45)",
    });
  };

  const toggleMotion = () => {
    const next = !paused;
    if (floatTween.current) floatTween.current.paused(next);
    if (videoRef.current) {
      if (next) videoRef.current.pause();
      else videoRef.current.play().catch(() => {});
    }
    setPaused(next);
  };

  const interactive = mode !== "hero";
  const canUseThree = interactive || allowThree;
  const showModeSwitch = canUseThree;
  const showBottomHud = !useThree360 && mode !== "hero";
  const hudVisible = colourName || controls || canUseThree;

  return (
    <div
      ref={root}
      className={`vehicle-stage vehicle-stage--${mode} ${className}`.trim()}
      role={interactive ? "img" : undefined}
      aria-label={interactive ? alt || undefined : undefined}
    >
      {useThree360 && !reduced ? (
        <ThreeVehicleCanvas
          src={src}
          alt={alt}
          colourName={colourName}
          colourDot={colourDot}
          accentColor={colourDot || accentColor}
          mode={mode}
          controls={controls}
        />
      ) : (
        <div className="vehicle-stage__float" ref={floatRef}>
          <div className="vehicle-stage__tilt" ref={tiltRef}>
            {useVideo ? (
              <video
                key={video}
                ref={videoRef}
                className="vehicle-stage__video"
                src={asset(video)}
                poster={asset(src)}
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
                onError={() => setVideoFailed(true)}
                aria-label={alt || undefined}
              />
            ) : (
              <img
                ref={imgRef}
                src={asset(src)}
                alt={interactive ? "" : alt}
                draggable={false}
                data-parallax={mode === "studio" ? 8 : undefined}
              />
            )}
          </div>
        </div>
      )}

      {mode === "studio" ? <span className="vehicle-stage__sweep" aria-hidden="true" /> : null}
      {interactive ? <span className="vehicle-stage__floor" aria-hidden="true" /> : null}

      {hudVisible ? (
        <>
          <div className="vehicle-stage__hud vehicle-stage__hud--top">
            {colourName ? (
              <span className="vehicle-stage__chip">
                <span className="vehicle-stage__dot" style={{ background: colourDot || "var(--volt)" }} />
                {colourName}
              </span>
            ) : (
              <span />
            )}
            <div className="vehicle-stage__mode-switch">
              {showModeSwitch ? (
                <button
                  type="button"
                  className={`btn-subtle ${useThree360 ? "is-active" : ""}`}
                  onClick={() => setUseThree360(!useThree360)}
                  title="Toggle Three.js 360 Showroom Platform"
                >
                  {useThree360 ? "360° 3D Platform" : "2.5D Interactive Stage"}
                </button>
              ) : null}
              {indexLabel ? <span className="mono-label">{indexLabel}</span> : null}
            </div>
          </div>

          {showBottomHud ? (
            <div className="vehicle-stage__hud vehicle-stage__hud--bottom">
              <div className="vehicle-stage__actions">
                <button type="button" className="viewer-button" onClick={() => stepTilt(-1)} aria-label="Tilt vehicle left">
                  <Icon name="rotate" size={16} />
                </button>
                <button type="button" className="viewer-button" onClick={() => stepTilt(1)} aria-label="Tilt vehicle right">
                  <Icon name="rotate" size={16} className="rotate-180" />
                </button>
                {controls ? (
                  <button
                    type="button"
                    className="viewer-button"
                    onClick={toggleMotion}
                    aria-label={paused ? "Resume idle motion" : "Pause idle motion"}
                  >
                    <Icon name={paused ? "play" : "pause"} size={15} />
                  </button>
                ) : null}
                <button type="button" className="viewer-button" onClick={resetView} aria-label="Reset view">
                  <Icon name="reset" size={16} />
                </button>
              </div>
              {showHint ? (
                <span className="vehicle-stage__hint">
                  <span>Drag to tilt</span>
                  <span>Release to reset</span>
                </span>
              ) : null}
            </div>
          ) : null}

          <p className="vehicle-stage__disclaimer">
            {useThree360
              ? "Three.js 360° Showroom Platform · Interactive 3D Orbit"
              : useVideo
                ? "Genuine E-Loader catalogue visual · Colour film loop"
                : "Genuine E-Loader catalogue imagery · 360° tilt stage"}
          </p>
        </>
      ) : null}
    </div>
  );
}
