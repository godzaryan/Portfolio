"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export type BlobMode = "liquid" | "spike" | "silk";

interface LiquidBlobSceneProps {
  mode: BlobMode;
  interactive?: boolean;
}

const MODE_PARAMS: Record<
  BlobMode,
  { freq: number; amp: number; speed: number; colorA: string; colorB: string }
> = {
  liquid: { freq: 2.2, amp: 0.28, speed: 0.85, colorA: "#2DD4BF", colorB: "#A78BFA" },
  spike: { freq: 4.6, amp: 0.36, speed: 1.45, colorA: "#FB7185", colorB: "#A78BFA" },
  silk: { freq: 1.35, amp: 0.18, speed: 0.55, colorA: "#38BDF8", colorB: "#2DD4BF" },
};

const VERTEX_SHADER = `
  uniform float uTime;
  uniform float uFreq;
  uniform float uAmp;
  uniform vec2 uPointer;
  varying vec3 vNormal;
  varying vec3 vViewPos;
  varying float vDisp;

  float harmonic(vec3 p, float t) {
    float n1 = sin(p.x * uFreq + t) * cos(p.y * uFreq - t * 0.8) * sin(p.z * uFreq + t * 0.6);
    float n2 = sin((p.x + p.y) * (uFreq * 1.4) - t * 1.2) * 0.45;
    return n1 + n2;
  }

  void main() {
    float disp = harmonic(position, uTime) * uAmp;
    vec3 displaced = position + normal * disp;
    displaced.x += uPointer.x * 0.18;
    displaced.y += uPointer.y * 0.18;

    vDisp = disp;
    vec4 mvPos = modelViewMatrix * vec4(displaced, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vViewPos = -mvPos.xyz;
    gl_Position = projectionMatrix * mvPos;
  }
`;

const FRAGMENT_SHADER = `
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  varying vec3 vNormal;
  varying vec3 vViewPos;
  varying float vDisp;

  void main() {
    vec3 viewDir = normalize(vViewPos);
    float fresnel = pow(1.0 - max(dot(viewDir, normalize(vNormal)), 0.0), 2.4);
    float mixAmt = clamp(vDisp * 2.2 + 0.5, 0.0, 1.0);

    vec3 baseDark = vec3(0.03, 0.04, 0.06);
    vec3 irid = mix(uColorA, uColorB, mixAmt);
    vec3 rim = irid * fresnel * 1.35;
    vec3 spec = irid * pow(max(dot(normalize(vNormal), normalize(vec3(0.5, 0.8, 1.0))), 0.0), 6.0) * 0.42;

    vec3 finalColor = baseDark + rim + spec;
    float alpha = clamp(fresnel * 0.72 + 0.14, 0.14, 0.78);
    gl_FragColor = vec4(finalColor, alpha);
  }
`;

export function LiquidBlobScene({ mode, interactive = true }: LiquidBlobSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const modeRef = useRef<BlobMode>(mode);

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let rafId = 0;
    let renderer: THREE.WebGLRenderer | null = null;
    let fallbackCanvas: HTMLCanvasElement | null = null;

    const pointerTarget = new THREE.Vector2(0, 0);
    const pointerCurrent = new THREE.Vector2(0, 0);
    let scrollRatio = 0;

    const handlePointerMove = (e: PointerEvent) => {
      if (!interactive) return;
      pointerTarget.x = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
      pointerTarget.y = -(e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
    };

    const handleScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      scrollRatio = window.scrollY / maxScroll;
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });

    try {
      const isNarrowViewport = container.clientWidth < 768;
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "high-performance" });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isNarrowViewport ? 1.75 : 2));
      renderer.setSize(container.clientWidth, container.clientHeight);
      renderer.domElement.style.width = "100%";
      renderer.domElement.style.height = "100%";
      renderer.domElement.style.display = "block";
      container.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(
        45,
        Math.max(1, container.clientWidth) / Math.max(1, container.clientHeight),
        0.1,
        100
      );
      camera.position.set(0, 0, 5.2);

      const geometry = new THREE.IcosahedronGeometry(1.55, isNarrowViewport ? 26 : 36);
      const initial = MODE_PARAMS[modeRef.current];

      const targetColorA = new THREE.Color(initial.colorA);
      const targetColorB = new THREE.Color(initial.colorB);
      let syncedMode: BlobMode = modeRef.current;

      const uniforms = {
        uTime: { value: 0 },
        uFreq: { value: initial.freq },
        uAmp: { value: initial.amp },
        uPointer: { value: new THREE.Vector2(0, 0) },
        uColorA: { value: new THREE.Color(initial.colorA) },
        uColorB: { value: new THREE.Color(initial.colorB) },
      };

      const material = new THREE.ShaderMaterial({
        vertexShader: VERTEX_SHADER,
        fragmentShader: FRAGMENT_SHADER,
        uniforms,
        transparent: true,
      });

      const blobMesh = new THREE.Mesh(geometry, material);
      scene.add(blobMesh);

      const wireMat = new THREE.MeshBasicMaterial({
        color: 0xffffff,
        wireframe: true,
        transparent: true,
        opacity: 0.045,
      });
      const wireMesh = new THREE.Mesh(new THREE.IcosahedronGeometry(1.62, 5), wireMat);
      scene.add(wireMesh);

      const handleResize = () => {
        if (!renderer || !container) return;
        const w = Math.max(1, container.clientWidth);
        const h = Math.max(1, container.clientHeight);
        camera.aspect = w / h;
        camera.position.z = w < 640 ? 6.2 : 5.2;
        camera.updateProjectionMatrix();
        blobMesh.position.x = w >= 768 ? 1.15 : 0;
        wireMesh.position.x = blobMesh.position.x;
        renderer.setSize(w, h);
      };
      window.addEventListener("resize", handleResize);
      handleResize();

      const clock = new THREE.Clock();
      let paused = document.hidden;

      const animate = () => {
        if (paused) return;
        const dt = Math.min(0.05, clock.getDelta());
        const cfg = MODE_PARAMS[modeRef.current];

        if (syncedMode !== modeRef.current) {
          syncedMode = modeRef.current;
          targetColorA.set(cfg.colorA);
          targetColorB.set(cfg.colorB);
        }

        if (!prefersReducedMotion) {
          uniforms.uTime.value += dt * cfg.speed;
        }
        uniforms.uFreq.value += (cfg.freq - uniforms.uFreq.value) * 0.06;
        uniforms.uAmp.value += (cfg.amp - uniforms.uAmp.value) * 0.06;
        uniforms.uColorA.value.lerp(targetColorA, 0.06);
        uniforms.uColorB.value.lerp(targetColorB, 0.06);

        pointerCurrent.lerp(pointerTarget, 0.07);
        uniforms.uPointer.value.copy(pointerCurrent);

        const offsetX = container.clientWidth >= 768 ? 1.15 : 0;
        blobMesh.rotation.y += dt * (prefersReducedMotion ? 0 : 0.22);
        blobMesh.rotation.x = pointerCurrent.y * 0.25 + scrollRatio * 0.8;
        blobMesh.position.x += (offsetX - blobMesh.position.x) * 0.08;
        blobMesh.position.y = Math.sin(uniforms.uTime.value * 0.6) * 0.06 - scrollRatio * 0.5;

        wireMesh.rotation.y = blobMesh.rotation.y * 0.7;
        wireMesh.rotation.x = -blobMesh.rotation.x * 0.6;
        wireMesh.position.x = blobMesh.position.x;
        wireMesh.position.y = blobMesh.position.y;

        renderer?.render(scene, camera);
        rafId = requestAnimationFrame(animate);
      };

      const handleVisibility = () => {
        if (document.hidden) {
          paused = true;
          cancelAnimationFrame(rafId);
        } else {
          paused = false;
          clock.getDelta();
          rafId = requestAnimationFrame(animate);
        }
      };
      document.addEventListener("visibilitychange", handleVisibility);

      if (!paused) {
        rafId = requestAnimationFrame(animate);
      }

      return () => {
        cancelAnimationFrame(rafId);
        document.removeEventListener("visibilitychange", handleVisibility);
        window.removeEventListener("pointermove", handlePointerMove);
        window.removeEventListener("scroll", handleScroll);
        window.removeEventListener("resize", handleResize);
        geometry.dispose();
        material.dispose();
        wireMesh.geometry.dispose();
        wireMat.dispose();
        renderer?.dispose();
        if (renderer?.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      };
    } catch {
      // Fallback 2D organic contour wave renderer when WebGL context is unavailable
      fallbackCanvas = document.createElement("canvas");
      fallbackCanvas.style.width = "100%";
      fallbackCanvas.style.height = "100%";
      fallbackCanvas.style.display = "block";
      container.appendChild(fallbackCanvas);
      const ctx = fallbackCanvas.getContext("2d");

      const resize2D = () => {
        if (!fallbackCanvas || !ctx) return;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        fallbackCanvas.width = container.clientWidth * dpr;
        fallbackCanvas.height = container.clientHeight * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      };
      window.addEventListener("resize", resize2D);
      resize2D();

      let t = 0;
      const draw2D = () => {
        if (!ctx || !container) return;
        const cw = container.clientWidth;
        const ch = container.clientHeight;
        const cfg = MODE_PARAMS[modeRef.current];
        if (!prefersReducedMotion) t += 0.02 * cfg.speed;

        ctx.clearRect(0, 0, cw, ch);
        pointerCurrent.lerp(pointerTarget, 0.07);
        const cx = cw * (0.5 + pointerCurrent.x * 0.07);
        const cy = ch * (0.46 - pointerCurrent.y * 0.07);
        const baseR = Math.min(cw, ch) * 0.26;

        for (let r = 16; r >= 1; r--) {
          const ratio = r / 16;
          ctx.beginPath();
          for (let i = 0; i <= 72; i++) {
            const a = (i / 72) * Math.PI * 2;
            const disp =
              Math.sin(a * cfg.freq * 2 + t + ratio * 3) *
              Math.cos(a * cfg.freq - t * 0.8) *
              (cfg.amp * 65) *
              ratio;
            const rad = baseR * ratio + disp;
            const x = cx + Math.cos(a) * rad;
            const y = cy + Math.sin(a) * rad;
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.closePath();
          ctx.strokeStyle = `hsla(${170 + ratio * 95}, 82%, 68%, ${0.08 + (1 - ratio) * 0.3})`;
          ctx.lineWidth = 1.4;
          ctx.stroke();
        }
        rafId = requestAnimationFrame(draw2D);
      };
      rafId = requestAnimationFrame(draw2D);

      return () => {
        cancelAnimationFrame(rafId);
        window.removeEventListener("pointermove", handlePointerMove);
        window.removeEventListener("scroll", handleScroll);
        window.removeEventListener("resize", resize2D);
        if (fallbackCanvas?.parentNode === container) {
          container.removeChild(fallbackCanvas);
        }
      };
    }
  }, [interactive]);

  return <div ref={containerRef} className="fixed inset-0 pointer-events-none z-0 opacity-80" aria-hidden="true" />;
}
