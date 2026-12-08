"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import * as THREE from "three";

interface SignalNodeMeta {
  id: string;
  label: string;
  detail: string;
  href: string;
  pos: [number, number, number];
  color: number;
}

const SIGNAL_NODES: SignalNodeMeta[] = [
  {
    id: "cybersecurity",
    label: "CYBERSECURITY",
    detail: "Exposure graphs, URL triage & defensive telemetry",
    href: "/projects/",
    pos: [1.85, 0.8, 0.45],
    color: 0x10b981,
  },
  {
    id: "ai-systems",
    label: "AI SYSTEMS",
    detail: "Voice AI RAG, clinical ML & evidence gating",
    href: "/research/",
    pos: [-1.75, 0.92, -0.45],
    color: 0x22d3ee,
  },
  {
    id: "software-eng",
    label: "SOFTWARE ENG",
    detail: "Full-stack TypeScript, FastAPI & static architecture",
    href: "#expertise",
    pos: [-1.45, -1.12, 0.8],
    color: 0x10b981,
  },
  {
    id: "research",
    label: "RESEARCH",
    detail: "Engineering notes, calibration & retrieval experiments",
    href: "/writing/",
    pos: [1.65, -0.95, -0.55],
    color: 0x22d3ee,
  },
];

export function SignalCoreCanvas() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const router = useRouter();
  const [hoveredNode, setHoveredNode] = useState<SignalNodeMeta | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 600;
    const height = container.clientHeight || 600;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.15, 6.2);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    const disposables: Array<{ dispose: () => void }> = [];

    // 1. Procedural Icosahedron Wireframe Core
    const coreGeo = new THREE.IcosahedronGeometry(1.12, 1);
    const coreWireGeo = new THREE.WireframeGeometry(coreGeo);
    const coreWireMat = new THREE.LineBasicMaterial({
      color: 0x10b981,
      transparent: true,
      opacity: 0.58,
    });
    const coreWire = new THREE.LineSegments(coreWireGeo, coreWireMat);
    rootGroup.add(coreWire);
    disposables.push(coreGeo, coreWireGeo, coreWireMat);

    // 2. Custom GLSL Fresnel Signal Core Sphere
    const shaderGeo = new THREE.SphereGeometry(0.8, 32, 32);
    const shaderMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: {
        uTime: { value: 0 },
        uColorA: { value: new THREE.Color(0x10b981) },
        uColorB: { value: new THREE.Color(0x22d3ee) },
      },
      vertexShader: `
        varying vec3 vNormal;
        varying vec3 vViewPos;
        void main() {
          vNormal = normalize(normalMatrix * normal);
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          vViewPos = -mvPosition.xyz;
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        uniform float uTime;
        uniform vec3 uColorA;
        uniform vec3 uColorB;
        varying vec3 vNormal;
        varying vec3 vViewPos;
        void main() {
          vec3 viewDir = normalize(vViewPos);
          float fresnel = pow(1.0 - max(dot(vNormal, viewDir), 0.0), 2.3);
          float pulse = 0.5 + 0.5 * sin(uTime * 1.4 + vNormal.y * 3.0);
          vec3 col = mix(uColorA, uColorB, pulse * 0.38);
          gl_FragColor = vec4(col, fresnel * 0.52);
        }
      `,
    });
    const coreGlow = new THREE.Mesh(shaderGeo, shaderMat);
    rootGroup.add(coreGlow);
    disposables.push(shaderGeo, shaderMat);

    // 3. Orbital Rings
    const ringConfigs = [
      { radius: 1.72, tube: 0.008, color: 0x10b981, opacity: 0.5, rx: 1.1, ry: 0.4 },
      { radius: 2.08, tube: 0.007, color: 0x22d3ee, opacity: 0.36, rx: -0.8, ry: 0.9 },
      { radius: 2.42, tube: 0.006, color: 0x2d3832, opacity: 0.72, rx: 0.35, ry: -1.1 },
    ];
    const rings: THREE.Mesh[] = [];
    for (const cfg of ringConfigs) {
      const rGeo = new THREE.TorusGeometry(cfg.radius, cfg.tube, 12, 96);
      const rMat = new THREE.MeshBasicMaterial({
        color: cfg.color,
        transparent: true,
        opacity: cfg.opacity,
      });
      const ring = new THREE.Mesh(rGeo, rMat);
      ring.rotation.set(cfg.rx, cfg.ry, 0);
      rootGroup.add(ring);
      rings.push(ring);
      disposables.push(rGeo, rMat);
    }

    // 4. Interactive Domain Nodes + Data Pulses
    const nodeGeo = new THREE.SphereGeometry(0.085, 20, 20);
    const pulseGeo = new THREE.SphereGeometry(0.032, 12, 12);
    const pulseMat = new THREE.MeshBasicMaterial({ color: 0x22d3ee });
    disposables.push(nodeGeo, pulseGeo, pulseMat);

    const interactiveMeshes: THREE.Mesh[] = [];
    const pulseMeshes: Array<{ mesh: THREE.Mesh; target: THREE.Vector3; offset: number }> = [];
    const linePoints: number[] = [];

    SIGNAL_NODES.forEach((nodeMeta, idx) => {
      const nMat = new THREE.MeshBasicMaterial({ color: nodeMeta.color });
      const mesh = new THREE.Mesh(nodeGeo, nMat);
      mesh.position.set(...nodeMeta.pos);
      mesh.userData = { nodeMeta };
      rootGroup.add(mesh);
      interactiveMeshes.push(mesh);
      disposables.push(nMat);

      linePoints.push(0, 0, 0, ...nodeMeta.pos);

      // Animated data pulse along edge
      const pMesh = new THREE.Mesh(pulseGeo, pulseMat);
      rootGroup.add(pMesh);
      pulseMeshes.push({
        mesh: pMesh,
        target: new THREE.Vector3(...nodeMeta.pos),
        offset: idx * 0.25,
      });
    });

    const linkGeo = new THREE.BufferGeometry();
    linkGeo.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(linePoints, 3)
    );
    const linkMat = new THREE.LineBasicMaterial({
      color: 0x10b981,
      transparent: true,
      opacity: 0.26,
    });
    const linkLines = new THREE.LineSegments(linkGeo, linkMat);
    rootGroup.add(linkLines);
    disposables.push(linkGeo, linkMat);

    // 5. Adaptive Particle Field
    const lowPower =
      typeof navigator !== "undefined" &&
      (navigator.hardwareConcurrency ?? 8) <= 4;
    const particleCount = lowPower ? 90 : 160;
    const pPositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const r = 2.05 + Math.random() * 1.9;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      pPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pPositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pPositions[i * 3 + 2] = r * Math.cos(phi);
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(pPositions, 3));
    const pMat = new THREE.PointsMaterial({
      color: 0x10b981,
      size: 0.028,
      transparent: true,
      opacity: 0.65,
    });
    const particles = new THREE.Points(pGeo, pMat);
    rootGroup.add(particles);
    disposables.push(pGeo, pMat);

    // Raycaster & Interaction State
    const raycaster = new THREE.Raycaster();
    const pointerNDC = new THREE.Vector2(-99, -99);
    const pointer = { x: 0, y: 0 };
    let activeNodeId: string | null = null;
    let isVisible = true;
    let rafId = 0;
    const startTime = performance.now();

    const updatePointer = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.y = (e.clientY / window.innerHeight - 0.5) * 2;
      pointerNDC.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointerNDC.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    };

    const onPointerLeave = () => {
      pointerNDC.set(-99, -99);
      activeNodeId = null;
      setHoveredNode(null);
      renderer.domElement.style.cursor = "default";
    };

    const onClick = () => {
      if (!activeNodeId) return;
      const found = SIGNAL_NODES.find((n) => n.id === activeNodeId);
      if (!found) return;
      if (found.href.startsWith("#")) {
        const el = document.querySelector(found.href);
        el?.scrollIntoView({ behavior: "smooth" });
      } else {
        router.push(found.href);
      }
    };

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 600;
      const h = container.clientHeight || 600;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = Boolean(entries[0]?.isIntersecting);
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      if (!isVisible) return;

      const elapsed = (performance.now() - startTime) * 0.001;
      shaderMat.uniforms.uTime.value = elapsed;

      const scrollFactor = Math.min(window.scrollY / 700, 1);

      coreWire.rotation.y = elapsed * 0.16;
      coreWire.rotation.x = elapsed * 0.09;

      if (rings[0]) rings[0].rotation.z = elapsed * 0.2;
      if (rings[1]) rings[1].rotation.z = -elapsed * 0.15;
      if (rings[2]) rings[2].rotation.x += 0.0018;

      particles.rotation.y = elapsed * 0.035;

      // Update data pulses along edges
      for (const pulse of pulseMeshes) {
        const t = (elapsed * 0.45 + pulse.offset) % 1;
        pulse.mesh.position.copy(pulse.target).multiplyScalar(t);
      }

      // Raycast interactive nodes
      raycaster.setFromCamera(pointerNDC, camera);
      const hits = raycaster.intersectObjects(interactiveMeshes, false);
      const hitNode = hits[0]?.object as THREE.Mesh | undefined;
      const hitMeta = hitNode?.userData?.nodeMeta as SignalNodeMeta | undefined;

      if (hitMeta) {
        if (activeNodeId !== hitMeta.id) {
          activeNodeId = hitMeta.id;
          setHoveredNode(hitMeta);
          renderer.domElement.style.cursor = "pointer";
        }
      } else if (activeNodeId !== null) {
        activeNodeId = null;
        setHoveredNode(null);
        renderer.domElement.style.cursor = "default";
      }

      for (const m of interactiveMeshes) {
        const isHit = m.userData?.nodeMeta?.id === activeNodeId;
        const targetScale = isHit ? 1.55 : 1;
        m.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.15);
      }

      // Subtle pointer & scroll response
      const targetRotY = pointer.x * 0.26 + scrollFactor * 0.42;
      const targetRotX = pointer.y * 0.16 - scrollFactor * 0.22;
      rootGroup.rotation.y += (targetRotY - rootGroup.rotation.y) * 0.05;
      rootGroup.rotation.x += (targetRotX - rootGroup.rotation.x) * 0.05;

      renderer.render(scene, camera);
    };

    renderer.domElement.addEventListener("pointermove", updatePointer, { passive: true });
    renderer.domElement.addEventListener("pointerleave", onPointerLeave);
    renderer.domElement.addEventListener("click", onClick);
    window.addEventListener("resize", onResize);
    animate();

    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
      renderer.domElement.removeEventListener("pointermove", updatePointer);
      renderer.domElement.removeEventListener("pointerleave", onPointerLeave);
      renderer.domElement.removeEventListener("click", onClick);
      window.removeEventListener("resize", onResize);

      for (const item of disposables) {
        item.dispose();
      }
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [router]);

  return (
    <div
      ref={containerRef}
      data-cursor="NODE"
      className="relative h-full w-full"
      aria-hidden="true"
    >
      {hoveredNode ? (
        <div className="pointer-events-none absolute bottom-3 left-3 right-3 z-10 rounded-lg border border-accent/40 bg-surface/95 px-3.5 py-2.5 backdrop-blur-sm">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-accent">
              {hoveredNode.label}
            </span>
            <span className="font-mono text-[10px] text-cyan">
              Click to inspect →
            </span>
          </div>
          <p className="mt-0.5 text-xs text-muted">{hoveredNode.detail}</p>
        </div>
      ) : null}
    </div>
  );
}
