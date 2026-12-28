"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { gsap } from "gsap";

const PLUSHIE_MODEL_URL = "/assets/models/miku-plushie.glb";

// Neck & hairclip pivots in Miku plushie's local mesh space (+X right, -Y front, +Z up)
const NECK_PIVOT = new THREE.Vector3(0, -0.035, 0.275);
const TAIL_PIVOT_R = new THREE.Vector3(0.2, 0, 0.515);
const TAIL_PIVOT_L = new THREE.Vector3(-0.2, 0, 0.515);
const AXIS_X = new THREE.Vector3(1, 0, 0);
const AXIS_Y = new THREE.Vector3(0, 1, 0);
const AXIS_Z = new THREE.Vector3(0, 0, 1);
const IDENTITY_QUAT = new THREE.Quaternion();

interface PlushieDeformTarget {
  geometry: THREE.BufferGeometry;
  basePos: Float32Array;
  baseNorm: Float32Array | null;
  headWeights: Float32Array;
  tailSide: Int8Array; // 1 = +X twintail, -1 = -X twintail, 0 = other
  eyeCenterZ: Float32Array; // > 0 for eye vertices, 0 otherwise
}

function clamp(v: number, min: number, max: number) {
  return v < min ? min : v > max ? max : v;
}

function smoothstep(edge0: number, edge1: number, x: number) {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

/**
 * Analyzes connected triangle islands in Miku plushie's low-poly meshes (2,956 tris)
 * so her head, hair, headphones, face, eyes, and twintails articulate cleanly around
 * her neck without detaching or tearing at the collar.
 */
function buildPlushieRig(root: THREE.Object3D): PlushieDeformTarget[] {
  const targets: PlushieDeformTarget[] = [];

  root.traverse((obj) => {
    if (!(obj instanceof THREE.Mesh)) return;
    const geometry = obj.geometry as THREE.BufferGeometry;
    const posAttr = geometry.attributes.position;
    if (!posAttr) return;

    const count = posAttr.count;
    const basePos = Float32Array.from(posAttr.array as ArrayLike<number>);
    const normAttr = geometry.attributes.normal;
    const baseNorm = normAttr
      ? Float32Array.from(normAttr.array as ArrayLike<number>)
      : null;

    // Weld vertices by rounded coordinates to detect connected geometric islands
    const keyToCanon = new Map<string, number>();
    const vertCanon = new Int32Array(count);
    let canonCount = 0;
    for (let v = 0; v < count; v++) {
      const x = basePos[v * 3];
      const y = basePos[v * 3 + 1];
      const z = basePos[v * 3 + 2];
      const key = `${Math.round(x * 10000)},${Math.round(y * 10000)},${Math.round(z * 10000)}`;
      let id = keyToCanon.get(key);
      if (id === undefined) {
        id = canonCount++;
        keyToCanon.set(key, id);
      }
      vertCanon[v] = id;
    }

    const parent = new Int32Array(canonCount);
    for (let i = 0; i < canonCount; i++) parent[i] = i;
    const find = (a: number): number => {
      let r = a;
      while (parent[r] !== r) r = parent[r];
      while (parent[a] !== r) {
        const next = parent[a];
        parent[a] = r;
        a = next;
      }
      return r;
    };
    const union = (x: number, y: number) => {
      const rx = find(x);
      const ry = find(y);
      if (rx !== ry) parent[rx] = ry;
    };
    const index = geometry.index;
    if (index) {
      const idxArr = index.array;
      for (let t = 0; t < idxArr.length; t += 3) {
        const v0 = vertCanon[idxArr[t]];
        const v1 = vertCanon[idxArr[t + 1]];
        const v2 = vertCanon[idxArr[t + 2]];
        union(v0, v1);
        union(v1, v2);
      }
    }

    const bounds = new Map<
      number,
      { minX: number; maxX: number; minZ: number; maxZ: number }
    >();
    for (let v = 0; v < count; v++) {
      const rootId = find(vertCanon[v]);
      const x = basePos[v * 3];
      const z = basePos[v * 3 + 2];
      let b = bounds.get(rootId);
      if (!b) {
        b = { minX: x, maxX: x, minZ: z, maxZ: z };
        bounds.set(rootId, b);
      } else {
        if (x < b.minX) b.minX = x;
        if (x > b.maxX) b.maxX = x;
        if (z < b.minZ) b.minZ = z;
        if (z > b.maxZ) b.maxZ = z;
      }
    }

    const mat = Array.isArray(obj.material) ? obj.material[0] : obj.material;
    const color =
      mat && "color" in mat && mat.color instanceof THREE.Color
        ? mat.color
        : null;
    const isBlackMat =
      !!color && color.r < 0.06 && color.g < 0.06 && color.b < 0.06;

    const headWeights = new Float32Array(count);
    const tailSide = new Int8Array(count);
    const eyeCenterZ = new Float32Array(count);

    for (let v = 0; v < count; v++) {
      const b = bounds.get(find(vertCanon[v]))!;
      const z = basePos[v * 3 + 2];

      // Sculpted skin base mesh spans torso + head -> blend smoothly inside shirt collar
      if (b.maxZ > 0.6 && b.minZ < 0.12) {
        headWeights[v] = smoothstep(0.245, 0.288, z);
      } else if (b.maxZ > 0.31) {
        headWeights[v] = 1;
      } else {
        headWeights[v] = 0;
      }

      if (b.maxX > 0.4 && b.maxZ > 0.5) {
        tailSide[v] = 1;
      } else if (b.minX < -0.4 && b.maxZ > 0.5) {
        tailSide[v] = -1;
      }

      if (isBlackMat && b.minZ > 0.35 && b.maxZ < 0.46) {
        eyeCenterZ[v] = (b.minZ + b.maxZ) * 0.5;
      }
    }

    targets.push({
      geometry,
      basePos,
      baseNorm,
      headWeights,
      tailSide,
      eyeCenterZ,
    });
  });

  return targets;
}

const tmpVec = new THREE.Vector3();
const tmpNorm = new THREE.Vector3();
const qYaw = new THREE.Quaternion();
const qPitch = new THREE.Quaternion();
const qRoll = new THREE.Quaternion();
const qHead = new THREE.Quaternion();
const qPartial = new THREE.Quaternion();
const qTailR = new THREE.Quaternion();
const qTailL = new THREE.Quaternion();

function applyPlushieDeformation(
  targets: PlushieDeformTarget[],
  yaw: number,
  pitch: number,
  roll: number,
  blink: number,
  tailFlare: number,
  tailSway: number,
) {
  qYaw.setFromAxisAngle(AXIS_Z, yaw);
  qPitch.setFromAxisAngle(AXIS_X, pitch);
  qRoll.setFromAxisAngle(AXIS_Y, roll);
  qHead.copy(qYaw).multiply(qPitch).multiply(qRoll);

  // Twintails flare slightly outward on bounce and sway with inertia
  qTailR
    .setFromAxisAngle(AXIS_Y, -tailFlare - tailSway * 0.7)
    .multiply(tmpQuatA.setFromAxisAngle(AXIS_X, Math.abs(tailFlare) * 0.35));
  qTailL
    .setFromAxisAngle(AXIS_Y, tailFlare - tailSway * 0.7)
    .multiply(tmpQuatA.setFromAxisAngle(AXIS_X, Math.abs(tailFlare) * 0.35));

  const eyeScaleZ = 1 - 0.88 * clamp(blink, 0, 1);

  for (const target of targets) {
    const posAttr = target.geometry.attributes.position as THREE.BufferAttribute;
    const posOut = posAttr.array as Float32Array;
    const normAttr = target.geometry.attributes.normal as
      | THREE.BufferAttribute
      | undefined;
    const normOut = normAttr ? (normAttr.array as Float32Array) : null;
    const { basePos, baseNorm, headWeights, tailSide, eyeCenterZ } = target;
    const count = posAttr.count;

    for (let v = 0; v < count; v++) {
      const i3 = v * 3;
      const w = headWeights[v];
      let x = basePos[i3];
      let y = basePos[i3 + 1];
      let z = basePos[i3 + 2];

      const ez = eyeCenterZ[v];
      if (ez > 0 && blink > 0.001) {
        z = ez + (z - ez) * eyeScaleZ;
      }

      if (w <= 0.0001) {
        posOut[i3] = x;
        posOut[i3 + 1] = y;
        posOut[i3 + 2] = z;
        if (normOut && baseNorm) {
          normOut[i3] = baseNorm[i3];
          normOut[i3 + 1] = baseNorm[i3 + 1];
          normOut[i3 + 2] = baseNorm[i3 + 2];
        }
        continue;
      }

      tmpVec.set(x, y, z);
      if (normOut && baseNorm) {
        tmpNorm.set(baseNorm[i3], baseNorm[i3 + 1], baseNorm[i3 + 2]);
      }

      const side = tailSide[v];
      if (side !== 0) {
        const pivot = side === 1 ? TAIL_PIVOT_R : TAIL_PIVOT_L;
        const qTail = side === 1 ? qTailR : qTailL;
        tmpVec.sub(pivot).applyQuaternion(qTail).add(pivot);
        if (normOut && baseNorm) tmpNorm.applyQuaternion(qTail);
      }

      const rot =
        w >= 0.9999 ? qHead : qPartial.slerpQuaternions(IDENTITY_QUAT, qHead, w);
      tmpVec.sub(NECK_PIVOT).applyQuaternion(rot).add(NECK_PIVOT);
      posOut[i3] = tmpVec.x;
      posOut[i3 + 1] = tmpVec.y;
      posOut[i3 + 2] = tmpVec.z;

      if (normOut && baseNorm) {
        tmpNorm.applyQuaternion(rot);
        normOut[i3] = tmpNorm.x;
        normOut[i3 + 1] = tmpNorm.y;
        normOut[i3 + 2] = tmpNorm.z;
      }
    }

    posAttr.needsUpdate = true;
    if (normAttr) normAttr.needsUpdate = true;
  }
}

const tmpQuatA = new THREE.Quaternion();

function disposeScene(root: THREE.Object3D) {
  root.traverse((obj) => {
    if (!(obj instanceof THREE.Mesh)) return;
    obj.geometry?.dispose();
    const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
    for (const mat of mats) {
      if (!mat) continue;
      for (const value of Object.values(mat)) {
        if (value instanceof THREE.Texture) value.dispose();
      }
      mat.dispose();
    }
  });
}

interface Spark {
  id: number;
  x: number;
  drift: number;
  glyph: "♪" | "✦";
  accent: boolean;
}

function MarqueePlushie() {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const canvasHostRef = useRef<HTMLDivElement>(null);
  const shadowRef = useRef<HTMLSpanElement>(null);
  const bounceTriggerRef = useRef<() => void>(() => {});
  const [sparks, setSparks] = useState<Spark[]>([]);
  const sparkCounter = useRef(0);

  useEffect(() => {
    const button = buttonRef.current;
    const host = canvasHostRef.current;
    if (!button || !host) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const hemi = new THREE.HemisphereLight(0xf8f8ff, 0x262244, 1.55);
    scene.add(hemi);

    const key = new THREE.DirectionalLight(0xffffff, 1.9);
    key.position.set(-2.2, 3.8, 3.6);
    scene.add(key);

    const lavenderRim = new THREE.DirectionalLight(0x9890ff, 2.3);
    lavenderRim.position.set(3.2, 2.4, -2.0);
    scene.add(lavenderRim);

    const camera = new THREE.PerspectiveCamera(30, 1, 0.01, 100);

    // Seat group sits right at y = 0 (anchored onto the top border of .marquee)
    const seatGroup = new THREE.Group();
    scene.add(seatGroup);

    // Pose group angled left (-24 deg) & subtly leaning toward the right screen edge
    const poseGroup = new THREE.Group();
    const BASE_YAW = -0.42;
    const BASE_LEAN_Z = -0.052;
    poseGroup.rotation.set(0.03, BASE_YAW, BASE_LEAN_Z);
    seatGroup.add(poseGroup);

    let disposed = false;
    let modelRoot: THREE.Object3D | null = null;
    let rigTargets: PlushieDeformTarget[] = [];
    let plushieHeight = 1;
    let heroVisible = true;
    let loaded = false;

    const updateSeatAlignment = () => {
      if (!loaded || disposed) return;
      // Project world (0, 0, 0) — her sitting base — to normalized canvas height so it lands flush on .marquee
      const seatPoint = new THREE.Vector3(0, plushieHeight * 0.03, 0).project(
        camera,
      );
      const bottomFraction = (seatPoint.y + 1) * 0.5;
      button.style.setProperty(
        "--seat-shift",
        `${(bottomFraction * 100).toFixed(2)}%`,
      );
    };

    const syncSize = () => {
      if (disposed) return;
      const w = Math.max(1, host.clientWidth);
      const h = Math.max(1, host.clientHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      updateSeatAlignment();
      if (loaded) renderer.render(scene, camera);
    };
    syncSize();

    const ro = new ResizeObserver(syncSize);
    ro.observe(host);

    const heroEl = button.closest(".hero") ?? button;
    const io = new IntersectionObserver(([entry]) => {
      heroVisible = entry.isIntersecting;
    });
    io.observe(heroEl);

    // Cursor tracking state
    const pointer = {
      x: window.innerWidth * 0.5,
      y: window.innerHeight * 0.45,
      active: false,
    };
    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    // Animation state for bounce, blink, breathing, and twintail physics
    const anim = {
      squashY: 1,
      squashXZ: 1,
      hopY: 0,
      wiggle: 0,
      happyBlink: 0,
      tailPop: 0,
    };

    let bounceTl: gsap.core.Timeline | null = null;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );

    bounceTriggerRef.current = () => {
      if (disposed || !loaded) return;
      bounceTl?.kill();
      if (reducedMotion.matches) {
        // Gentle single frame feedback even with reduced motion
        applyPlushieDeformation(rigTargets, 0.08, -0.08, -0.03, 0.9, 0.08, 0);
        renderer.render(scene, camera);
        window.setTimeout(() => {
          if (disposed) return;
          applyPlushieDeformation(rigTargets, 0, 0, 0, 0, 0, 0);
          renderer.render(scene, camera);
        }, 180);
        return;
      }

      const dir = Math.random() > 0.5 ? 1 : -1;
      bounceTl = gsap
        .timeline()
        // 1. Soft plushie squish onto the marquee rail
        .to(anim, {
          squashY: 0.78,
          squashXZ: 1.16,
          hopY: 0,
          happyBlink: 1,
          tailPop: 0.22,
          wiggle: 0.14 * dir,
          duration: 0.085,
          ease: "power2.out",
        })
        // 2. Cheerful upward pop
        .to(anim, {
          squashY: 1.13,
          squashXZ: 0.91,
          hopY: plushieHeight * 0.115,
          tailPop: -0.18,
          wiggle: -0.16 * dir,
          duration: 0.17,
          ease: "power2.out",
        })
        // 3. Elastic settle back onto the marquee rail
        .to(
          anim,
          {
            hopY: 0,
            duration: 0.24,
            ease: "bounce.out",
          },
          ">",
        )
        .to(
          anim,
          {
            squashY: 1,
            squashXZ: 1,
            tailPop: 0,
            wiggle: 0,
            duration: 0.58,
            ease: "elastic.out(1.05, 0.42)",
          },
          "<",
        )
        .to(
          anim,
          {
            happyBlink: 0,
            duration: 0.18,
            ease: "power1.inOut",
          },
          "-=0.42",
        );
    };

    const loader = new GLTFLoader();
    loader.load(
      PLUSHIE_MODEL_URL,
      (gltf) => {
        if (disposed) {
          disposeScene(gltf.scene);
          return;
        }
        modelRoot = gltf.scene;
        rigTargets = buildPlushieRig(modelRoot);

        const box = new THREE.Box3().setFromObject(modelRoot);
        const size = box.getSize(new THREE.Vector3());
        const center = box.getCenter(new THREE.Vector3());

        // Anchor bottom of plushie (min.y) right to y = 0 so scale & bounce pivot from the marquee border
        modelRoot.position.set(-center.x, -box.min.y, -center.z);
        poseGroup.add(modelRoot);

        plushieHeight = size.y || 1;
        const maxSpan = Math.max(size.x, size.y, size.z) || 1;
        const dist =
          (maxSpan / 2 / Math.tan(THREE.MathUtils.degToRad(15))) * 1.34;
        camera.near = maxSpan * 0.02;
        camera.far = maxSpan * 40;
        camera.position.set(0, plushieHeight * 0.48, dist);
        camera.lookAt(0, plushieHeight * 0.47, 0);
        camera.updateProjectionMatrix();

        loaded = true;
        updateSeatAlignment();
        button.dataset.ready = "true";
        renderer.render(scene, camera);
      },
      undefined,
      () => {},
    );

    let curYaw = 0;
    let curPitch = 0;
    let curRoll = 0;
    let prevYaw = 0;
    let tailSway = 0;
    let tailVel = 0;
    let clock = 0;
    let nextBlinkAt = 2.8;
    let blinkClock = -1;
    let prevScrollY = window.scrollY;

    const tick = (_time: number, deltaMs: number) => {
      if (
        disposed ||
        !loaded ||
        !heroVisible ||
        reducedMotion.matches ||
        document.documentElement.classList.contains("starting")
      )
        return;
      const dt = Math.max(0.001, Math.min(deltaMs / 1000, 0.05));
      clock += dt;

      // Head tracking relative to plushie's actual screen position
      const rect = button.getBoundingClientRect();
      const headScreenX = rect.left + rect.width * 0.5;
      const headScreenY = rect.top + rect.height * 0.44;

      let targetYaw = 0.06;
      let targetPitch = -0.05;
      if (pointer.active) {
        const dx =
          (pointer.x - headScreenX) / Math.max(window.innerWidth * 0.58, 320);
        const dy =
          (pointer.y - headScreenY) / Math.max(window.innerHeight * 0.55, 320);
        // Offset +0.20 compensates for her body's -24 deg left-facing angle
        targetYaw = clamp(dx * 0.55 + 0.2, -0.46, 0.5);
        targetPitch = clamp(dy * 0.44, -0.42, 0.3);
      } else {
        // Gentle idle look-around before mouse moves
        targetYaw = Math.sin(clock * 0.65) * 0.12 + 0.08;
        targetPitch = Math.cos(clock * 0.5) * 0.06 - 0.05;
      }
      const targetRoll = -targetYaw * 0.18 + anim.wiggle;

      const follow = 1 - Math.exp(-8.5 * dt);
      prevYaw = curYaw;
      curYaw += (targetYaw + anim.wiggle * 0.7 - curYaw) * follow;
      curPitch += (targetPitch - curPitch) * follow;
      curRoll += (targetRoll - curRoll) * follow;

      // Scroll marquee breeze + head-turn angular velocity drive soft twintail spring sway
      const scrollDelta = window.scrollY - prevScrollY;
      prevScrollY = window.scrollY;
      const scrollBreeze = clamp(scrollDelta / (dt * 2600), -0.22, 0.22);
      const yawVel = (curYaw - prevYaw) / dt;

      const springForce =
        -tailSway * 34 - tailVel * 6.8 + yawVel * 0.35 + scrollBreeze * 1.1;
      tailVel += springForce * dt;
      tailSway = clamp(tailSway + tailVel * dt, -0.32, 0.32);

      // Periodic natural eye blink (matching PeekingCat's playful blink rhythm)
      if (clock >= nextBlinkAt) {
        blinkClock = 0;
        nextBlinkAt = clock + 3.4 + Math.random() * 2.8;
      }
      let autoBlink = 0;
      if (blinkClock >= 0) {
        blinkClock += dt;
        const dur = 0.16;
        if (blinkClock < dur) {
          autoBlink = Math.sin((blinkClock / dur) * Math.PI);
        } else {
          blinkClock = -1;
        }
      }
      const blink = Math.max(autoBlink, anim.happyBlink);

      // Subtle plushie breathing + bounce squash/stretch anchored at y = 0
      const breath = Math.sin(clock * 2.1) * 0.014;
      seatGroup.position.y = anim.hopY;
      seatGroup.scale.set(
        anim.squashXZ * (1 - breath * 0.4),
        anim.squashY * (1 + breath),
        anim.squashXZ * (1 - breath * 0.4),
      );
      poseGroup.rotation.z = BASE_LEAN_Z + Math.sin(clock * 1.05) * 0.012;

      if (shadowRef.current) {
        const lift = clamp(anim.hopY / (plushieHeight * 0.12), 0, 1);
        const sScale = (1 - lift * 0.24) * anim.squashXZ;
        const sAlpha = 1 - lift * 0.45;
        shadowRef.current.style.transform = `translateX(-50%) scaleX(${sScale.toFixed(3)})`;
        shadowRef.current.style.opacity = sAlpha.toFixed(3);
      }

      applyPlushieDeformation(
        rigTargets,
        curYaw,
        curPitch,
        curRoll,
        blink,
        anim.tailPop + Math.abs(breath) * 0.6,
        tailSway,
      );

      renderer.render(scene, camera);
    };

    gsap.ticker.add(tick);

    return () => {
      disposed = true;
      bounceTl?.kill();
      gsap.ticker.remove(tick);
      window.removeEventListener("pointermove", onPointerMove);
      ro.disconnect();
      io.disconnect();
      if (modelRoot) disposeScene(modelRoot);
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  function handlePoke() {
    bounceTriggerRef.current();
    const id = ++sparkCounter.current;
    const nextSpark: Spark = {
      id,
      x: 36 + Math.random() * 28,
      drift: (Math.random() - 0.5) * 26,
      glyph: id % 2 === 0 ? "✦" : "♪",
      accent: id % 2 === 0,
    };
    setSparks((prev) => [...prev.slice(-3), nextSpark]);
    window.setTimeout(() => {
      setSparks((prev) => prev.filter((s) => s.id !== id));
    }, 760);
  }

  return (
    <button
      ref={buttonRef}
      type="button"
      className="hero-plushie"
      aria-label="Bounce Miku plushie"
      onClick={handlePoke}
    >
      <span ref={shadowRef} className="plushie-shadow" aria-hidden="true" />
      <div ref={canvasHostRef} className="plushie-canvas" aria-hidden="true" />
      <span className="plushie-sparks" aria-hidden="true">
        {sparks.map((s) => (
          <i
            key={s.id}
            data-accent={s.accent ? "teal" : "violet"}
            style={
              {
                left: `${s.x}%`,
                "--drift": `${s.drift}px`,
              } as React.CSSProperties
            }
          >
            {s.glyph}
          </i>
        ))}
      </span>
    </button>
  );
}

export function Hero3D() {
  return <MarqueePlushie />;
}
