import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import type { Language, LessonProgressEntry, QuizQuestion } from '../types';
import { LESSONS } from '../data/curriculum';
import { UI_STRINGS } from '../data/i18n';

interface World3DViewProps {
  lang: Language;
  lessonProgress: Record<number, LessonProgressEntry>;
  onOpenLesson: (lessonId: number) => void;
  onOpenGames: () => void;
  onReward: (stars: number, xp: number) => void;
  onPlaySfx: (type: 'ok' | 'bad' | 'win' | 'click') => void;
}

interface TreasureChallenge {
  lessonTitle: string;
  question: QuizQuestion;
  shuffledOpts: string[];
  correctIdx: number;
}

function detectSoftwareGl(): boolean {
  try {
    const c = document.createElement('canvas');
    const gl = c.getContext('webgl2') || c.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return false;
  }
}

export const World3DView: React.FC<World3DViewProps> = ({
  lang,
  lessonProgress,
  onOpenLesson,
  onOpenGames,
  onReward,
  onPlaySfx,
}) => {
  const ui = UI_STRINGS[lang].world;
  const canvasMountRef = useRef<HTMLDivElement | null>(null);

  const [zoneBadge, setZoneBadge] = useState<'central' | 'unit1' | 'unit2' | 'games'>('central');
  const [robotCustomMsg, setRobotCustomMsg] = useState<string | null>(null);
  const [treasureChallenge, setTreasureChallenge] = useState<TreasureChallenge | null>(null);
  const [treasureChosen, setTreasureChosen] = useState<number | null>(null);

  // Refs so Three.js scene never tears down on language or callback updates
  const langRef = useRef<Language>(lang);
  langRef.current = lang;
  const onOpenLessonRef = useRef(onOpenLesson);
  onOpenLessonRef.current = onOpenLesson;
  const onOpenGamesRef = useRef(onOpenGames);
  onOpenGamesRef.current = onOpenGames;
  const onPlaySfxRef = useRef(onPlaySfx);
  onPlaySfxRef.current = onPlaySfx;
  const openRandomTreasureRef = useRef<() => void>(() => {});

  const cameraStateRef = useRef({
    targetLookAt: { x: 0, y: 2, z: 0 },
    currentLookAt: { x: 0, y: 2, z: 0 },
    targetAngle: 0.25,
    angle: 0.25,
    targetRadius: 26,
    radius: 26,
    targetHeight: 14,
    height: 14,
  });

  const getLessonPct = (id: number) => {
    const p = lessonProgress[id];
    if (!p) return 0;
    let sum = 0;
    if (p.explained) sum += 20;
    if (p.read) sum += 20;
    if (p.mindmap) sum += 20;
    if (p.activity) sum += 20;
    if (p.quiz) sum += 20;
    return sum;
  };

  const openRandomTreasure = () => {
    onPlaySfxRef.current('click');
    const l = LESSONS[Math.floor(Math.random() * LESSONS.length)];
    const localized = l[langRef.current];
    const item = localized.quiz[Math.floor(Math.random() * localized.quiz.length)];
    const pairs = item.opts.map((text, idx) => ({ text, isCorrect: idx === item.ans }));
    for (let i = pairs.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pairs[i], pairs[j]] = [pairs[j], pairs[i]];
    }
    setTreasureChosen(null);
    setTreasureChallenge({
      lessonTitle: localized.title,
      question: item,
      shuffledOpts: pairs.map((p) => p.text),
      correctIdx: pairs.findIndex((p) => p.isCorrect),
    });
  };
  openRandomTreasureRef.current = openRandomTreasure;

  const focusZone = (zone: 'central' | 'unit1' | 'unit2' | 'games') => {
    onPlaySfx('click');
    setZoneBadge(zone);
    setRobotCustomMsg(null);
    const cam = cameraStateRef.current;
    if (zone === 'unit1') {
      cam.targetLookAt = { x: -10, y: 3, z: -2 };
      cam.targetRadius = 18;
      cam.targetAngle = -0.3;
      cam.targetHeight = 11;
    } else if (zone === 'unit2') {
      cam.targetLookAt = { x: 10, y: 3, z: -2 };
      cam.targetRadius = 18;
      cam.targetAngle = 0.3;
      cam.targetHeight = 11;
    } else if (zone === 'games') {
      cam.targetLookAt = { x: 0, y: 2, z: -13 };
      cam.targetRadius = 15;
      cam.targetAngle = 0;
      cam.targetHeight = 10;
    } else {
      cam.targetLookAt = { x: 0, y: 2, z: 0 };
      cam.targetRadius = 26;
      cam.targetAngle = 0.25;
      cam.targetHeight = 14;
    }
  };

  useEffect(() => {
    const mount = canvasMountRef.current;
    if (!mount) return;

    const isSoftwareGl = detectSoftwareGl();
    const width = mount.clientWidth || 720;
    const height = mount.clientHeight || 500;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x160f29);
    scene.fog = new THREE.FogExp2(0x160f29, 0.013);

    const camera = new THREE.PerspectiveCamera(48, width / Math.max(height, 1), 0.1, 200);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.cursor = 'grab';
    mount.innerHTML = '';
    mount.appendChild(renderer.domElement);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTexture = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTexture;
    pmrem.dispose();

    // Warm/cool balanced lighting rig
    const hemi = new THREE.HemisphereLight(0xf0c8ff, 0x1d1433, 0.9);
    scene.add(hemi);
    const dirLight = new THREE.DirectionalLight(0xfff4e8, 1.35);
    dirLight.position.set(18, 28, 16);
    dirLight.castShadow = !isSoftwareGl;
    dirLight.shadow.mapSize.set(1024, 1024);
    dirLight.shadow.bias = -0.0005;
    scene.add(dirLight);

    const pinkPoint = new THREE.PointLight(0xc2207f, 2.2, 35);
    pinkPoint.position.set(-10, 7, 0);
    scene.add(pinkPoint);

    const skyPoint = new THREE.PointLight(0x0096cc, 2.2, 35);
    skyPoint.position.set(10, 7, 0);
    scene.add(skyPoint);

    // Terrain & Futuristic Plaza
    const outerTerrain = new THREE.Mesh(
      new THREE.CylinderGeometry(75, 75, 0.6, 48),
      new THREE.MeshStandardMaterial({ color: 0x1a1030, roughness: 0.85, metalness: 0.1 }),
    );
    outerTerrain.position.y = -0.7;
    outerTerrain.receiveShadow = true;
    scene.add(outerTerrain);

    const plaza = new THREE.Mesh(
      new THREE.CylinderGeometry(28, 28, 0.7, 48),
      new THREE.MeshStandardMaterial({ color: 0x261844, roughness: 0.7, metalness: 0.2 }),
    );
    plaza.position.y = -0.35;
    plaza.receiveShadow = true;
    scene.add(plaza);

    const grid = new THREE.GridHelper(52, 26, 0xc2207f, 0x3b255e);
    grid.position.y = 0.03;
    const gridMat = grid.material as THREE.Material;
    gridMat.polygonOffset = true;
    gridMat.polygonOffsetFactor = -1;
    gridMat.polygonOffsetUnits = -1;
    scene.add(grid);

    // Stars (InstancedMesh for performance)
    const starGeo = new THREE.OctahedronGeometry(0.18, 0);
    const starMat = new THREE.MeshBasicMaterial({ color: 0xf8d8ff });
    const starCount = 160;
    const starsMesh = new THREE.InstancedMesh(starGeo, starMat, starCount);
    const dummy = new THREE.Object3D();
    for (let i = 0; i < starCount; i++) {
      dummy.position.set(
        (Math.random() - 0.5) * 110,
        Math.random() * 40 + 12,
        (Math.random() - 0.5) * 110,
      );
      const s = 0.7 + Math.random() * 0.9;
      dummy.scale.set(s, s, s);
      dummy.updateMatrix();
      starsMesh.setMatrixAt(i, dummy.matrix);
    }
    starsMesh.computeBoundingSphere();
    scene.add(starsMesh);

    const interactiveObjects: THREE.Object3D[] = [];

    // Unit 1 Tower (Composite multi-part group grounded at y=0)
    const u1Group = new THREE.Group();
    u1Group.position.set(-10, 0, -4);
    const u1Plinth = new THREE.Mesh(
      new THREE.CylinderGeometry(4.4, 4.8, 0.7, 8),
      new THREE.MeshStandardMaterial({ color: 0x3a2055, roughness: 0.75, metalness: 0.15 }),
    );
    u1Plinth.position.y = 0.35;
    const u1Core = new THREE.Mesh(
      new THREE.BoxGeometry(5.6, 8.2, 5.6),
      new THREE.MeshStandardMaterial({ color: 0xc2207f, roughness: 0.35, metalness: 0.4 }),
    );
    u1Core.position.y = 4.4;
    u1Core.castShadow = true;
    const u1Collar = new THREE.Mesh(
      new THREE.BoxGeometry(6.1, 0.6, 6.1),
      new THREE.MeshStandardMaterial({ color: 0xf7c6e4, roughness: 0.25, metalness: 0.6 }),
    );
    u1Collar.position.y = 8.6;
    const u1Crystal = new THREE.Mesh(
      new THREE.OctahedronGeometry(2.1, 0),
      new THREE.MeshStandardMaterial({ color: 0xf080c0, emissive: 0x601040, metalness: 0.65, roughness: 0.2 }),
    );
    u1Crystal.position.y = 11.2;
    u1Group.add(u1Plinth, u1Core, u1Collar, u1Crystal);
    u1Group.userData = { type: 'unit', unit: 1 };
    scene.add(u1Group);
    interactiveObjects.push(u1Group);

    // Unit 2 Fortress (Composite multi-part group grounded at y=0)
    const u2Group = new THREE.Group();
    u2Group.position.set(10, 0, -4);
    const u2Plinth = new THREE.Mesh(
      new THREE.CylinderGeometry(4.5, 5.0, 0.7, 6),
      new THREE.MeshStandardMaterial({ color: 0x1a3355, roughness: 0.75, metalness: 0.2 }),
    );
    u2Plinth.position.y = 0.35;
    const u2Base = new THREE.Mesh(
      new THREE.CylinderGeometry(3.2, 3.8, 8.0, 6),
      new THREE.MeshStandardMaterial({ color: 0x007ea8, roughness: 0.35, metalness: 0.45 }),
    );
    u2Base.position.y = 4.35;
    u2Base.castShadow = true;
    const u2Crown = new THREE.Mesh(
      new THREE.CylinderGeometry(3.6, 3.3, 0.7, 6),
      new THREE.MeshStandardMaterial({ color: 0x7c52aa, roughness: 0.25, metalness: 0.65 }),
    );
    u2Crown.position.y = 8.5;
    const u2Shield = new THREE.Mesh(
      new THREE.TorusGeometry(2.0, 0.35, 12, 28),
      new THREE.MeshStandardMaterial({ color: 0x7c52aa, emissive: 0x2a1450, metalness: 0.55, roughness: 0.25 }),
    );
    u2Shield.position.y = 10.6;
    u2Group.add(u2Plinth, u2Base, u2Crown, u2Shield);
    u2Group.userData = { type: 'unit', unit: 2 };
    scene.add(u2Group);
    interactiveObjects.push(u2Group);

    // Game Island (Composite)
    const gameIsland = new THREE.Group();
    gameIsland.position.set(0, 0, -13);
    const pad = new THREE.Mesh(
      new THREE.CylinderGeometry(4.5, 5.2, 1.1, 16),
      new THREE.MeshStandardMaterial({ color: 0x7c52aa, roughness: 0.5, metalness: 0.25 }),
    );
    pad.position.y = 0.55;
    const ringTrim = new THREE.Mesh(
      new THREE.TorusGeometry(4.4, 0.16, 10, 32),
      new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.75, roughness: 0.2 }),
    );
    ringTrim.rotation.x = Math.PI / 2;
    ringTrim.position.y = 1.12;
    const trophyCup = new THREE.Mesh(
      new THREE.CylinderGeometry(1.5, 0.8, 2.6, 8),
      new THREE.MeshStandardMaterial({ color: 0xf59e0b, emissive: 0x78350f, metalness: 0.8, roughness: 0.2 }),
    );
    trophyCup.position.y = 2.8;
    const trophyBase = new THREE.Mesh(
      new THREE.CylinderGeometry(1.1, 1.3, 0.6, 12),
      new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.35 }),
    );
    trophyBase.position.y = 1.4;
    gameIsland.add(pad, ringTrim, trophyBase, trophyCup);
    gameIsland.userData = { type: 'games' };
    scene.add(gameIsland);
    interactiveObjects.push(gameIsland);

    // 12 Lesson Portals
    LESSONS.forEach((lesson, idx) => {
      const isU1 = lesson.unit === 1;
      const localIdx = isU1 ? idx : idx - 6;
      const angle = (localIdx / 5) * Math.PI * 0.9 - Math.PI * 0.45;
      const cx = isU1 ? -10 : 10;
      const cz = -2;
      const r = 6.8;
      const px = cx + Math.sin(angle) * r;
      const pz = cz + Math.cos(angle) * r + 3.5;

      const pGroup = new THREE.Group();
      pGroup.position.set(px, 0, pz);
      const ped = new THREE.Mesh(
        new THREE.CylinderGeometry(0.75, 0.95, 0.42, 16),
        new THREE.MeshStandardMaterial({ color: 0xf8eef8, roughness: 0.55 }),
      );
      ped.position.y = 0.21;
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(0.95, 0.16, 12, 28),
        new THREE.MeshStandardMaterial({
          color: isU1 ? 0xf080c0 : 0x38bdf8,
          emissive: isU1 ? 0x701045 : 0x004466,
          metalness: 0.5,
          roughness: 0.25,
        }),
      );
      ring.position.y = 1.6;
      const orb = new THREE.Mesh(
        new THREE.SphereGeometry(0.28, 12, 12),
        new THREE.MeshStandardMaterial({
          color: 0xffffff,
          emissive: isU1 ? 0xc2207f : 0x007ea8,
          roughness: 0.2,
        }),
      );
      orb.position.y = 1.6;
      pGroup.add(ped, ring, orb);
      pGroup.userData = { type: 'lesson', lessonId: lesson.id };
      scene.add(pGroup);
      interactiveObjects.push(pGroup);
    });

    // 3 Treasure Chests
    const chestCoords: Array<[number, number]> = [[-3, 7], [4, 8], [0, 2]];
    chestCoords.forEach((c, idx) => {
      const chest = new THREE.Group();
      chest.position.set(c[0], 0, c[1]);
      const box = new THREE.Mesh(
        new THREE.BoxGeometry(1.4, 0.85, 1.0),
        new THREE.MeshStandardMaterial({ color: 0xb45309, metalness: 0.4, roughness: 0.45 }),
      );
      box.position.y = 0.425;
      const lid = new THREE.Mesh(
        new THREE.CylinderGeometry(0.5, 0.5, 1.4, 12, 1, false, 0, Math.PI),
        new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.5, roughness: 0.35 }),
      );
      lid.rotation.z = Math.PI / 2;
      lid.position.y = 0.85;
      const band = new THREE.Mesh(
        new THREE.BoxGeometry(0.25, 0.9, 1.06),
        new THREE.MeshStandardMaterial({ color: 0xfef08a, emissive: 0x713f12, metalness: 0.8, roughness: 0.2 }),
      );
      band.position.y = 0.55;
      chest.add(box, lid, band);
      chest.userData = { type: 'treasure', chestIdx: idx };
      scene.add(chest);
      interactiveObjects.push(chest);
    });

    // Robot Guide Bito (Composite 6-part group)
    const robotGroup = new THREE.Group();
    robotGroup.position.set(-2.5, 0, 5);
    const rHoverBase = new THREE.Mesh(
      new THREE.CylinderGeometry(0.75, 0.55, 0.25, 16),
      new THREE.MeshStandardMaterial({ color: 0x7c52aa, metalness: 0.6, roughness: 0.3 }),
    );
    rHoverBase.position.y = 0.4;
    const rBody = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.6, 0.75, 8, 16),
      new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.25, metalness: 0.1 }),
    );
    rBody.position.y = 1.3;
    const rHead = new THREE.Mesh(
      new THREE.BoxGeometry(1.1, 0.8, 0.85),
      new THREE.MeshStandardMaterial({ color: 0x007ea8, roughness: 0.2, metalness: 0.35 }),
    );
    rHead.position.y = 2.35;
    const rEyeL = new THREE.Mesh(
      new THREE.SphereGeometry(0.13),
      new THREE.MeshStandardMaterial({ color: 0xfef08a, emissive: 0xfacc15 }),
    );
    rEyeL.position.set(-0.24, 2.37, 0.44);
    const rEyeR = rEyeL.clone();
    rEyeR.position.x = 0.24;
    const rAnt = new THREE.Mesh(
      new THREE.CylinderGeometry(0.04, 0.04, 0.45),
      new THREE.MeshStandardMaterial({ color: 0xc2207f, metalness: 0.5 }),
    );
    rAnt.position.y = 2.95;
    robotGroup.add(rHoverBase, rBody, rHead, rEyeL, rEyeR, rAnt);
    scene.add(robotGroup);

    // Student Hero Avatar
    const playerGroup = new THREE.Group();
    playerGroup.position.set(2.5, 0, 5);
    const pBoots = new THREE.Mesh(
      new THREE.CylinderGeometry(0.55, 0.65, 0.28, 14),
      new THREE.MeshStandardMaterial({ color: 0x2e1a28, roughness: 0.7 }),
    );
    pBoots.position.y = 0.14;
    const pTorso = new THREE.Mesh(
      new THREE.CylinderGeometry(0.48, 0.62, 1.15, 14),
      new THREE.MeshStandardMaterial({ color: 0xc2207f, roughness: 0.45 }),
    );
    pTorso.position.y = 0.86;
    const pHead = new THREE.Mesh(
      new THREE.SphereGeometry(0.46, 16, 16),
      new THREE.MeshStandardMaterial({ color: 0xfde68a, roughness: 0.5 }),
    );
    pHead.position.y = 1.82;
    const pCap = new THREE.Mesh(
      new THREE.CylinderGeometry(0.45, 0.5, 0.24, 14),
      new THREE.MeshStandardMaterial({ color: 0x007ea8, roughness: 0.35 }),
    );
    pCap.position.y = 2.18;
    playerGroup.add(pBoots, pTorso, pHead, pCap);
    scene.add(playerGroup);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Pointer Interaction
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let isDragging = false;
    let prevPointer = { x: 0, y: 0 };
    let dragDist = 0;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      dragDist = 0;
      prevPointer = { x: e.clientX, y: e.clientY };
      renderer.domElement.style.cursor = 'grabbing';
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - prevPointer.x;
      const dy = e.clientY - prevPointer.y;
      dragDist += Math.hypot(dx, dy);
      const cam = cameraStateRef.current;
      cam.targetAngle -= dx * 0.007;
      cam.targetHeight = Math.max(5, Math.min(24, cam.targetHeight + dy * 0.06));
      prevPointer = { x: e.clientX, y: e.clientY };
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!isDragging) return;
      isDragging = false;
      renderer.domElement.style.cursor = 'grab';
      if (dragDist < 8) {
        const rect = renderer.domElement.getBoundingClientRect();
        pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(pointer, camera);
        const hits = raycaster.intersectObjects(interactiveObjects, true);
        if (hits.length > 0) {
          let obj: THREE.Object3D | null = hits[0].object;
          while (obj && !obj.userData?.type) obj = obj.parent;
          if (obj && obj.userData) {
            const data = obj.userData;
            if (data.type === 'lesson') {
              const l = LESSONS[data.lessonId];
              const title = l ? l[langRef.current].title : '';
              setRobotCustomMsg(`${UI_STRINGS[langRef.current].world.openedPortalMsg} ${title}`);
              onOpenLessonRef.current(data.lessonId);
            } else if (data.type === 'unit') {
              focusZone(data.unit === 1 ? 'unit1' : 'unit2');
            } else if (data.type === 'games') {
              onOpenGamesRef.current();
            } else if (data.type === 'treasure') {
              openRandomTreasureRef.current();
            }
          }
        }
      }
    };

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const cam = cameraStateRef.current;
      cam.targetRadius = Math.max(12, Math.min(38, cam.targetRadius + e.deltaY * 0.02));
    };

    const onResize = () => {
      if (!mount) return;
      const w = mount.clientWidth || 720;
      const h = mount.clientHeight || 500;
      camera.aspect = w / Math.max(h, 1);
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    renderer.domElement.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('resize', onResize);

    // Frame Loop with exponential damping & software-WebGL pacing
    let frameId = 0;
    let disposed = false;
    const clock = new THREE.Clock();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function tick() {
      if (disposed) return;
      const dt = Math.min(clock.getDelta(), 0.1);
      const elapsed = clock.getElapsedTime();

      robotGroup.position.y = Math.sin(elapsed * 2.5) * 0.22;
      robotGroup.rotation.y = Math.sin(elapsed * 1.1) * 0.35;
      playerGroup.rotation.y = elapsed * 0.45;
      u1Crystal.rotation.y = elapsed * 0.6;
      u2Shield.rotation.y = -elapsed * 0.5;
      trophyCup.rotation.y = elapsed * 0.7;

      interactiveObjects.forEach((o, i) => {
        if (o.userData?.type === 'lesson' && o.children[1]) {
          o.children[1].rotation.y = elapsed + i * 0.4;
        }
        if (o.userData?.type === 'treasure') {
          o.rotation.y = Math.sin(elapsed + i) * 0.25;
        }
      });

      const cam = cameraStateRef.current;
      cam.angle = THREE.MathUtils.damp(cam.angle, cam.targetAngle, 6, dt);
      cam.radius = THREE.MathUtils.damp(cam.radius, cam.targetRadius, 6, dt);
      cam.height = THREE.MathUtils.damp(cam.height, cam.targetHeight, 6, dt);
      cam.currentLookAt.x = THREE.MathUtils.damp(cam.currentLookAt.x, cam.targetLookAt.x, 6, dt);
      cam.currentLookAt.y = THREE.MathUtils.damp(cam.currentLookAt.y, cam.targetLookAt.y, 6, dt);
      cam.currentLookAt.z = THREE.MathUtils.damp(cam.currentLookAt.z, cam.targetLookAt.z, 6, dt);

      camera.position.set(
        cam.currentLookAt.x + Math.sin(cam.angle) * cam.radius,
        cam.height,
        cam.currentLookAt.z + Math.cos(cam.angle) * cam.radius,
      );
      camera.lookAt(cam.currentLookAt.x, cam.currentLookAt.y, cam.currentLookAt.z);

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('wheel', onWheel);
      window.removeEventListener('resize', onResize);
      scene.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh) {
          const m = obj as THREE.Mesh;
          m.geometry.dispose();
          if (Array.isArray(m.material)) m.material.forEach((mat) => mat.dispose());
          else m.material.dispose();
        }
      });
      envTexture.dispose();
      renderer.dispose();
    };
  }, []);

  const currentZoneText =
    zoneBadge === 'unit1'
      ? ui.zoneUnit1
      : zoneBadge === 'unit2'
        ? ui.zoneUnit2
        : zoneBadge === 'games'
          ? ui.zoneGames
          : ui.zoneCentral;

  const currentRobotSpeech =
    robotCustomMsg ??
    (zoneBadge === 'unit1'
      ? ui.zoneUnit1Msg
      : zoneBadge === 'unit2'
        ? ui.zoneUnit2Msg
        : zoneBadge === 'games'
          ? ui.zoneGamesMsg
          : ui.welcomeMsg);

  const handleAnswerTreasure = (idx: number) => {
    if (!treasureChallenge || treasureChosen !== null) return;
    setTreasureChosen(idx);
    if (idx === treasureChallenge.correctIdx) {
      onPlaySfx('win');
      onReward(3, 40);
    } else {
      onPlaySfx('bad');
    }
  };

  return (
    <div className="grid gap-6">
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,2fr)_minmax(290px,1fr)] gap-6 items-start">
        <div
          className="relative rounded-3xl overflow-hidden bg-[#160f29] min-h-[380px] h-[460px] lg:h-[520px]"
          style={{ boxShadow: 'var(--shadow-pink-deep)' }}
        >
          <div ref={canvasMountRef} className="w-full h-full" aria-label={ui.zoneCentral} />

          {/* Top HUD Overlay (solid surfaces, no backdrop-filter over WebGL) */}
          <div className="absolute top-4 inset-x-4 flex flex-wrap justify-between items-start gap-2 pointer-events-none">
            <div
              className="pointer-events-auto bg-white text-[#2e1a28] rounded-2xl px-4 py-2.5 max-w-sm flex items-center gap-3 text-sm font-semibold"
              style={{ boxShadow: 'var(--shadow-sky)' }}
            >
              <span className="shrink-0 bg-[#f7c6e4] text-[#2e1a28] rounded-full px-2.5 py-0.5 text-xs font-extrabold">
                {ui.robotName}
              </span>
              <span>{currentRobotSpeech}</span>
            </div>
            <span className="pointer-events-auto bg-[#dcfce7] text-[#15803d] rounded-full px-3 py-1 text-xs font-extrabold">
              {currentZoneText}
            </span>
          </div>

          {/* Camera Zone Controls */}
          <div className="absolute bottom-4 inset-x-4 flex flex-wrap gap-2 justify-start pointer-events-auto">
            <button
              type="button"
              onClick={() => focusZone('unit1')}
              className="sticker-btn rounded-full bg-[#c2207f] text-white px-4 py-1.5 text-xs font-bold cursor-pointer"
            >
              {ui.btnUnit1}
            </button>
            <button
              type="button"
              onClick={() => focusZone('unit2')}
              className="sticker-btn rounded-full bg-[#7c52aa] text-white px-4 py-1.5 text-xs font-bold cursor-pointer"
            >
              {ui.btnUnit2}
            </button>
            <button
              type="button"
              onClick={() => focusZone('games')}
              className="sticker-btn rounded-full bg-[#007ea8] text-white px-4 py-1.5 text-xs font-bold cursor-pointer"
            >
              {ui.btnGames}
            </button>
            <button
              type="button"
              onClick={() => focusZone('central')}
              className="sticker-btn rounded-full bg-[#f8eef8] text-[#2e1a28] px-4 py-1.5 text-xs font-bold cursor-pointer"
            >
              {ui.btnOverview}
            </button>
          </div>
        </div>

        {/* Sidebar: 12 Portals & Treasure Mission */}
        <aside className="grid gap-4">
          <div className="sticker-card-sky p-5">
            <h2 className="text-xl font-extrabold m-0 text-[#2e1a28]">{ui.portalsTitle}</h2>
            <p className="text-sm text-[#604868] mt-1 mb-3">{ui.portalsDesc}</p>
            <div className="grid gap-1.5 max-h-[340px] overflow-y-auto pe-1">
              {LESSONS.map((l) => {
                const pct = getLessonPct(l.id);
                const loc = l[lang];
                return (
                  <button
                    key={l.id}
                    type="button"
                    onClick={() => onOpenLesson(l.id)}
                    className="sticker-btn w-full flex items-center justify-between gap-2 bg-[#f8eef8] hover:bg-[#f2e8f2] text-[#2e1a28] rounded-xl px-3.5 py-2 text-sm font-bold cursor-pointer text-start"
                  >
                    <span className="truncate">
                      {ui.unitShort}
                      {l.unit} · {ui.lessonShort}
                      {l.num}: {loc.title}
                    </span>
                    <span
                      className={`shrink-0 text-xs font-extrabold tabular-nums px-2 py-0.5 rounded-full ${
                        pct === 100
                          ? 'bg-[#dcfce7] text-[#15803d]'
                          : 'bg-[#f7c6e4] text-[#2e1a28]'
                      }`}
                    >
                      {pct}%
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="sticker-card-grape p-5">
            <h3 className="text-lg font-extrabold m-0 text-[#2e1a28]">{ui.treasureTitle}</h3>
            <p className="text-sm text-[#604868] mt-1 mb-3">{ui.treasureDesc}</p>
            <button
              type="button"
              onClick={openRandomTreasure}
              className="sticker-btn rounded-full bg-[#c2207f] text-white px-5 py-2 text-sm font-bold cursor-pointer"
            >
              {ui.treasureBtn}
            </button>
          </div>
        </aside>
      </div>

      {/* Inline Treasure Trivia */}
      {treasureChallenge && (
        <div className="sticker-card p-5 grid gap-3">
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <h3 className="text-lg font-extrabold m-0 text-[#2e1a28]">
              {ui.treasureChallengePrefix} ({treasureChallenge.lessonTitle})
            </h3>
            <button
              type="button"
              onClick={() => setTreasureChallenge(null)}
              className="sticker-btn rounded-full bg-[#f8eef8] text-[#2e1a28] px-4 py-1.5 text-xs font-bold cursor-pointer"
            >
              {ui.close}
            </button>
          </div>
          <p className="font-bold text-[#2e1a28] m-0">{treasureChallenge.question.q}</p>
          <div className="grid gap-2">
            {treasureChallenge.shuffledOpts.map((opt, idx) => {
              const isChosen = treasureChosen === idx;
              const isCorrect = idx === treasureChallenge.correctIdx;
              let cls = 'bg-[#f8eef8] text-[#2e1a28]';
              if (treasureChosen !== null) {
                if (isCorrect) cls = 'bg-[#dcfce7] text-[#15803d]';
                else if (isChosen) cls = 'bg-[#fee2e2] text-[#c53030]';
              }
              return (
                <button
                  key={idx}
                  type="button"
                  disabled={treasureChosen !== null}
                  onClick={() => handleAnswerTreasure(idx)}
                  className={`sticker-btn w-full text-start rounded-xl px-4 py-3 font-bold text-sm cursor-pointer ${cls}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
          {treasureChosen !== null && (
            <div
              className={`rounded-xl px-4 py-3 font-bold text-sm ${
                treasureChosen === treasureChallenge.correctIdx
                  ? 'bg-[#dcfce7] text-[#15803d]'
                  : 'bg-[#fee2e2] text-[#c53030]'
              }`}
            >
              {treasureChosen === treasureChallenge.correctIdx
                ? `${ui.treasureWin} ${treasureChallenge.question.exp}`
                : `${ui.treasureLose} ${treasureChallenge.question.exp}`}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
