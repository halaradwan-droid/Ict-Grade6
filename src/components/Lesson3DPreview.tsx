import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import type { LessonRecord } from '../types';

interface Lesson3DPreviewProps {
  modelType: LessonRecord['modelType'];
  ariaLabel: string;
}

export const Lesson3DPreview: React.FC<Lesson3DPreviewProps> = ({ modelType, ariaLabel }) => {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const width = mount.clientWidth || 340;
    const height = mount.clientHeight || 250;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x1b102d);

    const camera = new THREE.PerspectiveCamera(45, width / Math.max(height, 1), 0.1, 100);
    camera.position.set(0, 2.2, 6);

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.cursor = 'grab';
    mount.innerHTML = '';
    mount.appendChild(renderer.domElement);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    pmrem.dispose();

    scene.add(new THREE.HemisphereLight(0xf8d8ff, 0x22153c, 0.9));
    const dl = new THREE.DirectionalLight(0xfff0f8, 1.3);
    dl.position.set(4, 6, 4);
    scene.add(dl);

    const root = new THREE.Group();
    const pinkMat = new THREE.MeshStandardMaterial({ color: 0xc2207f, roughness: 0.3, metalness: 0.3 });
    const skyMat = new THREE.MeshStandardMaterial({ color: 0x0096cc, roughness: 0.25, metalness: 0.35 });
    const grapeMat = new THREE.MeshStandardMaterial({ color: 0x7c52aa, roughness: 0.35, metalness: 0.3 });
    const goldMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.75, roughness: 0.2 });

    if (modelType === 'network' || modelType === 'search') {
      const core = new THREE.Mesh(new THREE.IcosahedronGeometry(0.85, 0), pinkMat);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(1.75, 0.07, 10, 32), grapeMat);
      ring.rotation.x = Math.PI / 2.2;
      root.add(core, ring);
      for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2;
        const sat = new THREE.Mesh(new THREE.SphereGeometry(0.3, 14, 14), skyMat);
        sat.position.set(Math.cos(a) * 1.8, Math.sin(a * 2) * 0.35, Math.sin(a) * 1.8);
        root.add(sat);
      }
    } else if (modelType === 'vr' || modelType === 'gaming') {
      const visor = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.0, 1.1), skyMat);
      const lens = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.6, 0.15), pinkMat);
      lens.position.z = 0.56;
      const strap = new THREE.Mesh(new THREE.TorusGeometry(1.0, 0.13, 10, 24), grapeMat);
      strap.rotation.x = Math.PI / 2;
      root.add(visor, lens, strap);
    } else if (modelType === 'security' || modelType === 'shield') {
      const lockBody = new THREE.Mesh(new THREE.BoxGeometry(1.6, 1.45, 0.7), grapeMat);
      lockBody.position.y = -0.3;
      const keyPlate = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.14, 14), pinkMat);
      keyPlate.rotation.x = Math.PI / 2;
      keyPlate.position.set(0, -0.3, 0.38);
      const shackle = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.14, 10, 24, Math.PI), goldMat);
      shackle.position.y = 0.45;
      root.add(lockBody, keyPlate, shackle);
    } else if (modelType === 'cloud' || modelType === 'drive') {
      [
        [-0.8, 0, 0.68],
        [0, 0.35, 0.92],
        [0.85, 0, 0.72],
      ].forEach((p) => {
        const puff = new THREE.Mesh(new THREE.SphereGeometry(p[2], 16, 16), skyMat);
        puff.position.set(p[0], p[1], 0);
        root.add(puff);
      });
      const base = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.62, 0.95), pinkMat);
      base.position.y = -0.32;
      root.add(base);
    } else if (modelType === 'stocks') {
      [0.8, 1.4, 1.1, 2.0].forEach((bh, i) => {
        const bar = new THREE.Mesh(new THREE.BoxGeometry(0.45, bh, 0.45), i === 3 ? goldMat : skyMat);
        bar.position.set(-1.0 + i * 0.65, bh / 2 - 0.9, 0);
        root.add(bar);
      });
      const base = new THREE.Mesh(new THREE.BoxGeometry(2.9, 0.18, 0.9), grapeMat);
      base.position.y = -1.0;
      root.add(base);
    } else {
      const cube = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.4, 1.4), pinkMat);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(1.5, 0.12, 12, 30), skyMat);
      const orb = new THREE.Mesh(new THREE.SphereGeometry(0.32, 12, 12), goldMat);
      orb.position.set(1.5, 0, 0);
      root.add(cube, ring, orb);
    }
    scene.add(root);

    let drag = false;
    let px = 0;
    const onDown = (e: PointerEvent) => {
      drag = true;
      px = e.clientX;
      renderer.domElement.style.cursor = 'grabbing';
    };
    const onMove = (e: PointerEvent) => {
      if (drag) {
        root.rotation.y += (e.clientX - px) * 0.015;
        px = e.clientX;
      }
    };
    const onUp = () => {
      drag = false;
      renderer.domElement.style.cursor = 'grab';
    };

    renderer.domElement.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);

    let animId = 0;
    const loop = () => {
      animId = requestAnimationFrame(loop);
      if (!drag) root.rotation.y += 0.01;
      camera.lookAt(0, 0, 0);
      renderer.render(scene, camera);
    };
    loop();

    return () => {
      cancelAnimationFrame(animId);
      renderer.domElement.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      scene.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh) {
          const m = obj as THREE.Mesh;
          m.geometry.dispose();
          if (Array.isArray(m.material)) m.material.forEach((mat) => mat.dispose());
          else m.material.dispose();
        }
      });
      envTex.dispose();
      renderer.dispose();
    };
  }, [modelType]);

  return (
    <div
      ref={mountRef}
      className="w-full h-[250px] rounded-2xl overflow-hidden bg-[#1b102d]"
      style={{ boxShadow: 'var(--shadow-sky)' }}
      aria-label={ariaLabel}
    />
  );
};
