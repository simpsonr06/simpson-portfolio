"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export function SignalCoreCanvas() {
  const containerRef = useRef<HTMLDivElement | null>(null);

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

    // 1. Procedural Icosahedron Wireframe Core
    const coreGeo = new THREE.IcosahedronGeometry(1.15, 1);
    const coreWireGeo = new THREE.WireframeGeometry(coreGeo);
    const coreWireMat = new THREE.LineBasicMaterial({
      color: 0x10b981,
      transparent: true,
      opacity: 0.55,
    });
    const coreWire = new THREE.LineSegments(coreWireGeo, coreWireMat);
    rootGroup.add(coreWire);

    // 2. Custom GLSL Fresnel Signal Core Sphere
    const shaderGeo = new THREE.SphereGeometry(0.82, 32, 32);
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
          float fresnel = pow(1.0 - max(dot(vNormal, viewDir), 0.0), 2.4);
          float pulse = 0.5 + 0.5 * sin(uTime * 1.4 + vNormal.y * 3.0);
          vec3 col = mix(uColorA, uColorB, pulse * 0.35);
          gl_FragColor = vec4(col, fresnel * 0.48);
        }
      `,
    });
    const coreGlow = new THREE.Mesh(shaderGeo, shaderMat);
    rootGroup.add(coreGlow);

    // 3. Orbital Rings
    const ringConfigs = [
      { radius: 1.75, tube: 0.008, color: 0x10b981, opacity: 0.5, rx: 1.1, ry: 0.4 },
      { radius: 2.1, tube: 0.007, color: 0x22d3ee, opacity: 0.35, rx: -0.8, ry: 0.9 },
      { radius: 2.45, tube: 0.006, color: 0x2d3832, opacity: 0.7, rx: 0.35, ry: -1.1 },
    ];
    const rings: THREE.Mesh[] = [];
    const disposables: Array<{ dispose: () => void }> = [
      coreGeo,
      coreWireGeo,
      coreWireMat,
      shaderGeo,
      shaderMat,
    ];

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

    // 4. Connected Domain Nodes (Cybersecurity, AI, Software Eng, Research)
    const nodePositions = [
      new THREE.Vector3(1.85, 0.75, 0.4),
      new THREE.Vector3(-1.75, 0.9, -0.5),
      new THREE.Vector3(-1.5, -1.1, 0.8),
      new THREE.Vector3(1.65, -0.95, -0.6),
      new THREE.Vector3(0.0, 2.0, 0.2),
      new THREE.Vector3(0.2, -1.95, -0.3),
    ];
    const nodeGeo = new THREE.SphereGeometry(0.055, 16, 16);
    const nodeMatEmerald = new THREE.MeshBasicMaterial({ color: 0x10b981 });
    const nodeMatCyan = new THREE.MeshBasicMaterial({ color: 0x22d3ee });
    disposables.push(nodeGeo, nodeMatEmerald, nodeMatCyan);

    const linePoints: number[] = [];
    nodePositions.forEach((pos, idx) => {
      const node = new THREE.Mesh(
        nodeGeo,
        idx % 2 === 0 ? nodeMatEmerald : nodeMatCyan
      );
      node.position.copy(pos);
      rootGroup.add(node);
      linePoints.push(0, 0, 0, pos.x, pos.y, pos.z);
    });

    const linkGeo = new THREE.BufferGeometry();
    linkGeo.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(linePoints, 3)
    );
    const linkMat = new THREE.LineBasicMaterial({
      color: 0x10b981,
      transparent: true,
      opacity: 0.22,
    });
    const linkLines = new THREE.LineSegments(linkGeo, linkMat);
    rootGroup.add(linkLines);
    disposables.push(linkGeo, linkMat);

    // 5. Particle Field
    const particleCount = 160;
    const pPositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const r = 2.1 + Math.random() * 1.9;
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

    // Pointer, Scroll & Visibility State
    const pointer = { x: 0, y: 0 };
    let isVisible = true;
    let rafId = 0;
    const clock = new THREE.Clock();

    const onPointerMove = (e: PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.y = (e.clientY / window.innerHeight - 0.5) * 2;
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

      const elapsed = clock.getElapsedTime();
      shaderMat.uniforms.uTime.value = elapsed;

      const scrollFactor = Math.min(window.scrollY / 700, 1);

      coreWire.rotation.y = elapsed * 0.18;
      coreWire.rotation.x = elapsed * 0.1;

      if (rings[0]) rings[0].rotation.z = elapsed * 0.22;
      if (rings[1]) rings[1].rotation.z = -elapsed * 0.16;
      if (rings[2]) rings[2].rotation.x += 0.002;

      particles.rotation.y = elapsed * 0.04;

      // Subtle pointer & scroll response
      const targetRotY = pointer.x * 0.28 + scrollFactor * 0.45;
      const targetRotX = pointer.y * 0.18 - scrollFactor * 0.25;
      rootGroup.rotation.y += (targetRotY - rootGroup.rotation.y) * 0.05;
      rootGroup.rotation.x += (targetRotX - rootGroup.rotation.x) * 0.05;

      renderer.render(scene, camera);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("resize", onResize);
    animate();

    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);

      for (const item of disposables) {
        item.dispose();
      }
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={containerRef} className="h-full w-full" aria-hidden="true" />;
}
