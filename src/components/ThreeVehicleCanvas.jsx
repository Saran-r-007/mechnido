import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { asset } from "../utils/asset";
import Icon from "./Icon";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

export default function ThreeVehicleCanvas({
  src,
  alt = "",
  colourName,
  colourDot,
  accentColor = "#f2d43d",
  mode = "stage",
  controls = true,
  onRotateLeft,
  onRotateRight,
}) {
  const mountRef = useRef(null);
  const reduced = usePrefersReducedMotion();
  const [isPaused, setIsPaused] = useState(false);
  const [webglFailed, setWebglFailed] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(1);
  const sceneRef = useRef(null);
  const rendererRef = useRef(null);
  const vehicleMeshRef = useRef(null);
  const platformGroupRef = useRef(null);
  const pausedRef = useRef(false);
  const controlsRef = useRef({ isDragging: false, previousMousePosition: { x: 0, y: 0 }, rotationY: 0 });

  useEffect(() => {
    pausedRef.current = isPaused;
  }, [isPaused]);

  useEffect(() => {
    if (reduced || webglFailed || !mountRef.current) return undefined;

    const container = mountRef.current;
    const width = container.clientWidth || 600;
    const height = container.clientHeight || 500;

    // WebGL can be missing or exhausted on mobile. Bail out before anything is
    // built so the failure degrades to the static vehicle image instead of
    // throwing out of the effect and unmounting the whole site.
    try {
      const probe = document.createElement("canvas");
      const supported = probe.getContext("webgl2") || probe.getContext("webgl");
      if (!supported) {
        setWebglFailed(true);
        return undefined;
      }
    } catch (error) {
      setWebglFailed(true);
      return undefined;
    }

    // Scene
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(mode === "hero" ? 0x070908 : 0x0f1110);
    scene.fog = new THREE.FogExp2(scene.background, 0.035);
    sceneRef.current = scene;

    // Camera
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 1000);
    camera.position.set(0, 1.8, 6.2);
    camera.lookAt(0, 0.4, 0);

    // Renderer
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    } catch (error) {
      console.error("MECHNIDO: WebGL unavailable, showing static vehicle image.", error);
      sceneRef.current = null;
      setWebglFailed(true);
      return undefined;
    }
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.innerHTML = "";
    container.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.2);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 2.2);
    dirLight.position.set(5, 8, 4);
    dirLight.castShadow = true;
    dirLight.shadow.mapSize.width = 1024;
    dirLight.shadow.mapSize.height = 1024;
    scene.add(dirLight);

    const rimLight = new THREE.DirectionalLight(accentColor, 1.8);
    rimLight.position.set(-5, 4, -4);
    scene.add(rimLight);

    const platformGroup = new THREE.Group();
    scene.add(platformGroup);
    platformGroupRef.current = platformGroup;

    // Circular Rotating Platform (Showroom Podium)
    const podiumGeo = new THREE.CylinderGeometry(2.4, 2.6, 0.18, 64);
    const podiumMat = new THREE.MeshStandardMaterial({
      color: 0x181a19,
      metalness: 0.85,
      roughness: 0.25,
    });
    const podium = new THREE.Mesh(podiumGeo, podiumMat);
    podium.position.y = -0.1;
    podium.receiveShadow = true;
    platformGroup.add(podium);

    // Glowing Neon Ring
    const ringGeo = new THREE.TorusGeometry(2.45, 0.04, 16, 100);
    const ringMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(accentColor) });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = -0.01;
    platformGroup.add(ring);

    // Vehicle Billboard Plane textured with approved image
    const textureLoader = new THREE.TextureLoader();
    textureLoader.load(asset(src), (texture) => {
      texture.generateMipmaps = true;
      texture.minFilter = THREE.LinearMipmapLinearFilter;
      const aspect = texture.image ? texture.image.width / texture.image.height : 1.6;
      const planeHeight = 2.4;
      const planeWidth = planeHeight * aspect;

      const vehicleGeo = new THREE.PlaneGeometry(planeWidth, planeHeight, 32, 32);
      const vehicleMat = new THREE.MeshStandardMaterial({
        map: texture,
        transparent: true,
        roughness: 0.4,
        metalness: 0.1,
        side: THREE.DoubleSide,
      });
      const vehicleMesh = new THREE.Mesh(vehicleGeo, vehicleMat);
      vehicleMesh.position.set(0, planeHeight / 2 - 0.1, 0);
      vehicleMesh.castShadow = true;
      platformGroup.add(vehicleMesh);
      vehicleMeshRef.current = vehicleMesh;
    });

    // Interaction handlers
    const state = controlsRef.current;
    const onMouseDown = (e) => {
      state.isDragging = true;
      state.previousMousePosition = { x: e.clientX, y: e.clientY };
    };
    const onMouseMove = (e) => {
      if (!state.isDragging) return;
      const deltaX = e.clientX - state.previousMousePosition.x;
      state.rotationY += deltaX * 0.008;
      platformGroup.rotation.y = state.rotationY;
      state.previousMousePosition = { x: e.clientX, y: e.clientY };
    };
    const onMouseUp = () => {
      state.isDragging = false;
    };

    const domElement = renderer.domElement;
    domElement.addEventListener("pointerdown", onMouseDown);
    window.addEventListener("pointermove", onMouseMove);
    window.addEventListener("pointerup", onMouseUp);

    // Animation Loop
    let animationFrameId;
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const delta = clock.getDelta();

      if (!pausedRef.current && !state.isDragging) {
        state.rotationY += delta * 0.25; // slow continuous rotation
        platformGroup.rotation.y = state.rotationY;
      }

      renderer.render(scene, camera);
    };
    animate();

    // Resize handler
    const handleResize = () => {
      if (!container || !renderer) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
      domElement.removeEventListener("pointerdown", onMouseDown);
      window.removeEventListener("pointermove", onMouseMove);
      window.removeEventListener("pointerup", onMouseUp);
      renderer.dispose();
      container.innerHTML = "";
    };
  }, [src, mode, accentColor, reduced, webglFailed]);

  const handleRotate = (dir) => {
    if (controlsRef.current) {
      controlsRef.current.rotationY += dir * 0.785; // 45 degrees
      if (platformGroupRef.current) {
        platformGroupRef.current.rotation.y = controlsRef.current.rotationY;
      }
    }
    if (dir < 0 && onRotateLeft) onRotateLeft();
    if (dir > 0 && onRotateRight) onRotateRight();
  };

  const resetView = () => {
    if (controlsRef.current && platformGroupRef.current) {
      controlsRef.current.rotationY = 0;
      platformGroupRef.current.rotation.y = 0;
      setZoomLevel(1);
    }
  };

  return (
    <div className={`three-vehicle-canvas three-vehicle-canvas--${mode}`}>
      {webglFailed ? (
        <div
          className="three-vehicle-canvas__viewport three-vehicle-canvas__fallback"
          role="img"
          aria-label={alt || "MECHNIDO vehicle"}
        >
          <img src={asset(src)} alt={alt || "MECHNIDO vehicle"} />
        </div>
      ) : (
        <div ref={mountRef} className="three-vehicle-canvas__viewport" />
      )}
      {controls && !webglFailed && (
        <div className="three-vehicle-canvas__hud">
          <div className="vehicle-stage__actions">
            <button type="button" className="viewer-button" onClick={() => handleRotate(-1)} aria-label="Rotate left">
              <Icon name="rotate" size={16} />
            </button>
            <button type="button" className="viewer-button" onClick={() => handleRotate(1)} aria-label="Rotate right">
              <Icon name="rotate" size={16} className="rotate-180" />
            </button>
            <button
              type="button"
              className="viewer-button"
              onClick={() => setIsPaused(!isPaused)}
              aria-label={isPaused ? "Resume rotation" : "Pause rotation"}
            >
              <Icon name={isPaused ? "play" : "pause"} size={15} />
            </button>
            <button type="button" className="viewer-button" onClick={resetView} aria-label="Reset view">
              <Icon name="reset" size={16} />
            </button>
          </div>
          <span className="vehicle-stage__hint">
            <span>Drag to rotate 360°</span>
            <span>Three.js Showroom</span>
          </span>
        </div>
      )}
    </div>
  );
}
