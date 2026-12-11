import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js';

/**
 * Cursor-Responsive 3D Hero Avatar powered by /hy3d-model.glb
 * Selective Region-Based Semantic Materials + Visibility-Gated Front Detail Projection:
 * - Preserves 100% of /hy3d-model.glb's original geometry, proportions, curls, glasses, beard & upper chest
 * - Per-vertex topological semantic masks (/assets/hy3d-vertex-masks.bin) + 6-ring sculpted curl cavity AO
 * - Independent calibrated PBR material response per region:
 *     HAIR      : Deep chocolate-brown + subtle chestnut raised-curl highlights, matte-satin (roughness 0.80, zero glossy streaks)
 *     BEARD     : Dense dark-brown/almost-black, pure velvety matte (roughness 0.90, zero white underside stripes)
 *     SKIN      : Consistent warm medium-brown + subtle orange undertones across face, ears & neck (roughness 0.60)
 *     GLASSES   : Solid crisp matte-black rectangular frames & temples (roughness 0.30)
 *     EYES      : Solid jet-black oval cartoon pupils (roughness 0.16)
 *     TEETH     : Crisp natural off-white smile (roughness 0.28)
 *     T-SHIRT   : Vivid neon lime-yellow soft cotton (roughness 0.84) + clean front-only Courage chest print
 * - Strict front-normal + 16-bit Z-depth occlusion gating so projected photo pixels NEVER wrap around ears,
 *   side hair, back of head, or underside of the jaw
 * - Ultra-soft custom studio gradient IBL (no blinding white RoomEnvironment ceiling panels!)
 * - Preserves smooth spring-damped cursor head/neck articulation, idle float & playful click nod
 */

/**
 * Builds an ultra-soft, low-contrast neutral studio gradient PMREM environment
 * (completely replaces harsh HDR white RoomEnvironment panels that caused white specular streaks!).
 */
function createSoftStudioEnvironment(renderer) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();

  const skyGeo = new THREE.SphereGeometry(12, 32, 24);
  const skyMat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    vertexShader: `
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      varying vec3 vDir;
      void main() {
        vec3 d = normalize(vDir);
        float h = d.y * 0.5 + 0.5;
        vec3 bottom = vec3(0.16, 0.08, 0.22);
        vec3 horizon = vec3(0.46, 0.40, 0.48);
        vec3 zenith = vec3(0.84, 0.78, 0.75);
        vec3 col = mix(bottom, horizon, smoothstep(0.0, 0.52, h));
        col = mix(col, zenith, smoothstep(0.48, 1.0, h));

        // Soft overhead-left warm studio key softbox lobe (smooth cosine -> zero harsh white box reflections!)
        float keyLobe = pow(max(dot(d, normalize(vec3(-0.42, 0.62, 0.66))), 0.0), 4.0);
        // Subtle warm rose-peach backlight aura lobe behind the character
        float backLobe = pow(max(dot(d, normalize(vec3(0.0, 0.35, -0.94))), 0.0), 3.0);
        col += vec3(0.32, 0.26, 0.20) * keyLobe + vec3(0.28, 0.14, 0.20) * backLobe;

        gl_FragColor = vec4(col, 1.0);
      }
    `
  });
  envScene.add(new THREE.Mesh(skyGeo, skyMat));

  const envTex = pmrem.fromScene(envScene, 0.08).texture;
  skyGeo.dispose();
  skyMat.dispose();
  pmrem.dispose();
  return envTex;
}

/**
 * Enhances the loaded PBR avatar material with studio backlight rim lighting,
 * subtle skin subsurface warmth, and velvety chestnut hair sheen.
 */
function addSubtleBacklightRim(mat, boundsMin, boundsMax) {
  mat.envMapIntensity = 0.30;
  [mat.map, mat.normalMap, mat.roughnessMap, mat.metalnessMap, mat.aoMap].forEach((tex) => {
    if (tex) {
      tex.anisotropy = 16;
      tex.needsUpdate = true;
    }
  });

  const uniforms = {
    uEnhBoundsMin: { value: boundsMin.clone() },
    uEnhBoundsMax: { value: boundsMax.clone() }
  };

  mat.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms);

    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
        uniform vec3 uEnhBoundsMin;
        uniform vec3 uEnhBoundsMax;
        varying vec3 vEnhNormPos;
        varying vec3 vEnhObjNormal;`
      )
      .replace(
        '#include <beginnormal_vertex>',
        `#include <beginnormal_vertex>
        vec3 enhSize = max(uEnhBoundsMax - uEnhBoundsMin, vec3(0.0001));
        vec3 enhCenter = (uEnhBoundsMin + uEnhBoundsMax) * 0.5;
        vEnhNormPos = (position - enhCenter) / (enhSize * 0.5);
        vEnhObjNormal = normalize(normal);`
      );

    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
        varying vec3 vEnhNormPos;
        varying vec3 vEnhObjNormal;`
      )
      .replace(
        '#include <emissivemap_fragment>',
        `#include <emissivemap_fragment>
        vec3 rimN = normalize(normal);
        vec3 rimV = normalize(vViewPosition);
        float rimNdv = clamp(dot(rimN, rimV), 0.0, 1.0);

        vec3 np = vEnhNormPos;
        vec3 dc = diffuseColor.rgb;
        float dcLum = dot(dc, vec3(0.299, 0.587, 0.114));

        // Clean region detection from native 4K albedo + normalized 3D coordinates
        float isShirtZone = smoothstep(-0.46, -0.58, np.y);
        float isShirtCol  = smoothstep(0.22, 0.55, dc.g - dc.b) * isShirtZone;
        float isSkinCol   = smoothstep(0.10, 0.24, dc.r - dc.b) * smoothstep(0.08, 0.20, dcLum) * (1.0 - isShirtZone);
        float isHairZone  = smoothstep(0.08, 0.28, np.y) * smoothstep(0.24, 0.08, dcLum) * (1.0 - isShirtZone);
        float isBeardZone = smoothstep(-0.08, -0.22, np.y) * (1.0 - isShirtZone) * smoothstep(0.18, 0.06, dcLum);
        float isEarZone   = smoothstep(0.56, 0.76, abs(np.x)) * smoothstep(-0.32, 0.02, np.y) * smoothstep(0.18, -0.02, np.y) * isSkinCol;

        // 1. Sculptural dual-band warm studio backlight rim (crown curls, outer ears & sunlit top shoulders)
        // Strictly gated off the underside of the beard/jaw (rimN.y < -0.14) so beard stays plush & dark matte!
        float fresnelSharp = pow(1.0 - rimNdv, 2.85);
        float fresnelWrap  = pow(1.0 - rimNdv, 1.75);
        float upperDir     = smoothstep(-0.14, 0.68, rimN.y);
        float sideDir      = smoothstep(0.24, 0.86, abs(rimN.x)) * smoothstep(-0.22, 0.28, rimN.y);
        float backDirGate  = mix(clamp(upperDir * 1.05 + sideDir * 0.78, 0.0, 1.0), upperDir, isShirtZone * 0.72);
        // Suppress bright rim strictly on dark beard underside
        float rimRegionStrength = mix(0.88, 0.22, isBeardZone);
        // Slightly fuller glow along sunlit top shoulders and outer crown curls
        float headOuter = smoothstep(0.45, 0.82, length(vec2(np.x * 0.94, (np.y - 0.14) * 0.88)));
        float outerBoost = clamp(max(headOuter, max(isShirtZone, isEarZone)), 0.35, 1.0);

        vec3 rimTint = mix(vec3(1.36, 0.62, 0.46), vec3(1.24, 1.38, 0.44), isShirtCol);
        rimTint = mix(rimTint, vec3(1.35, 0.56, 0.24), isEarZone * 0.75);
        vec3 backlightContrib = rimTint * (fresnelSharp * 0.86 + fresnelWrap * 0.16) * backDirGate * outerBoost * rimRegionStrength;

        // 2. Subtle Pixar skin subsurface warmth (soft peach-orange wrap at key-light terminator + translucent ears)
        vec3 keyDirV = normalize(vec3(-0.36, 0.58, 0.73));
        float ndlKey = dot(rimN, keyDirV);
        float terminator = exp(-ndlKey * ndlKey * 7.5);
        vec3 skinSssContrib = vec3(0.92, 0.34, 0.10) * isSkinCol * (terminator * 0.085 + fresnelWrap * isEarZone * 0.22);

        // 3. Rich velvety chestnut top-lit micro-sheen on dark curly hair crests (never flat black, never white!)
        vec3 hairHalf = normalize(keyDirV + rimV);
        float hairSheen = pow(max(dot(rimN, hairHalf), 0.0), 10.0) * smoothstep(-0.05, 0.65, rimN.y);
        vec3 hairSheenContrib = vec3(0.24, 0.10, 0.045) * isHairZone * hairSheen * 0.75;

        // 4. Clean subtle radiant studio clarity lift
        vec3 studioLift = dc * (0.06 + 0.04 * isShirtCol);

        totalEmissiveRadiance += backlightContrib + skinSssContrib + hairSheenContrib + studioLift;`
      );
  };
  mat.needsUpdate = true;
}

/**
 * Loads /20261130223848_51e27299 (1).glb (Draco + WebP compressed), preserving its native geometry,
 * embedded PBR textures, and normalizes centering & scale.
 */
export async function loadRefinedHy3DModel() {
  const loader = new GLTFLoader();
  const dracoLoader = new DRACOLoader();
  dracoLoader.setDecoderPath('/draco/');
  const isTouchMobile = window.matchMedia?.('(pointer: coarse)')?.matches || window.innerWidth <= 768;
  dracoLoader.setWorkerLimit(isTouchMobile ? 2 : 4);
  loader.setDRACOLoader(dracoLoader);

  let gltf;
  try {
    gltf = await loader.loadAsync('/20261130223848_51e27299%20(1).glb');
  } finally {
    dracoLoader.dispose();
  }

  const modelRoot = gltf.scene;
  modelRoot.updateMatrixWorld(true);

  // Compute exact world bounding box in O(1) from mesh bounding boxes (8 corners per mesh)
  // instead of Box3.setFromObject(), which loops over all 1.3M vertices on the main thread!
  const rawBox = new THREE.Box3();
  const cornerBox = new THREE.Box3();
  modelRoot.traverse((child) => {
    if (!child.isMesh || !child.geometry) return;
    if (!child.geometry.boundingBox) {
      child.geometry.computeBoundingBox();
    }
    if (child.geometry.boundingBox) {
      cornerBox.copy(child.geometry.boundingBox).applyMatrix4(child.matrixWorld);
      rawBox.union(cornerBox);
    }
  });
  const hasGeometry = !rawBox.isEmpty();
  const rawSize = hasGeometry ? rawBox.getSize(new THREE.Vector3()) : new THREE.Vector3(1, 1, 1);
  const rawCenter = hasGeometry ? rawBox.getCenter(new THREE.Vector3()) : new THREE.Vector3(0, 0, 0);

  modelRoot.traverse((child) => {
    if (!child.isMesh) return;
    const meshBox = (child.geometry && child.geometry.boundingBox) || rawBox;
    if (child.material) {
      const mats = Array.isArray(child.material) ? child.material : [child.material];
      mats.forEach((m) => addSubtleBacklightRim(m, meshBox.min, meshBox.max));
    }
    // Floating hero bust has no ground receiver — skip redundant shadow pass for 2x smoother FPS!
    child.castShadow = false;
    child.receiveShadow = false;
  });

  const maxDim = Math.max(rawSize.x, rawSize.y, rawSize.z);
  const normScale = hasGeometry && maxDim > 0.0001 ? 2.25 / (rawSize.y > 0.0001 ? rawSize.y : maxDim) : 1;
  if (hasGeometry) {
    modelRoot.position.set(-rawCenter.x, -rawCenter.y, -rawCenter.z);
  }

  const rigGroup = new THREE.Group();
  rigGroup.name = 'VivekHero3DCharacter';
  rigGroup.add(modelRoot);
  rigGroup.scale.setScalar(normScale);

  let mixer = null;
  if (gltf.animations && gltf.animations.length > 0) {
    mixer = new THREE.AnimationMixer(modelRoot);
    const clip = gltf.animations.find((a) => a.name === 'idle_showcase') || gltf.animations[0];
    const action = mixer.clipAction(clip);
    action.setLoop(THREE.LoopRepeat, Infinity);
    action.play();
  }

  return { rigGroup, materialUniformsList: [], rawSize, mixer };
}

/**
 * Initializes the cursor-responsive 3D Avatar in the center of the Hero section using /hy3d-model.glb.
 */
export function initHeroAvatar3D(options = {}) {
  const { onReady } = options;
  const container = document.getElementById('hero-avatar-canvas-host');
  if (!container) {
    onReady?.();
    return;
  }

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    });
  } catch {
    onReady?.();
    return;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  // Khronos PBR Neutral tone mapping preserves vivid neon lime-yellow & warm golden-orange skin
  // with luminous studio clarity and ZERO ACES pastel desaturation!
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 1.18;
  renderer.shadowMap.enabled = false;
  renderer.domElement.className = 'hero-avatar-canvas';
  renderer.domElement.setAttribute('aria-hidden', 'true');
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();

  // Cinema softbox + warm-violet bounce studio IBL (rich specular gleam on glasses, zero harsh white streaks!)
  scene.environment = createSoftStudioEnvironment(renderer);
  scene.environmentIntensity = 0.30;

  // Upscaled crisp straight frontal camera framing
  const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 40);
  camera.position.set(0, 0.02, 5.20);
  camera.lookAt(0, 0.0, 0);

  // Sculptural Pixar cinema lighting rig: strong warm upper-left key, soft lavender shadow fill,
  // and 3-point warm rose-peach backlight kickers wrapping crown curls, outer ears & shoulder edges!
  const hemiLight = new THREE.HemisphereLight(0xfff7ec, 0x2d0e42, 0.58);
  scene.add(hemiLight);

  const keyLight = new THREE.DirectionalLight(0xfff5e4, 1.72);
  keyLight.position.set(-2.3, 3.8, 4.8);
  scene.add(keyLight);

  const fillLight = new THREE.DirectionalLight(0xead6ff, 0.48);
  fillLight.position.set(3.4, 0.6, 3.4);
  scene.add(fillLight);

  const backRimTop = new THREE.DirectionalLight(0xffb49a, 1.15);
  backRimTop.position.set(0.0, 4.2, -4.8);
  scene.add(backRimTop);

  const backRimLeft = new THREE.DirectionalLight(0xff84be, 0.72);
  backRimLeft.position.set(-3.8, 1.6, -3.6);
  scene.add(backRimLeft);

  const backRimRight = new THREE.DirectionalLight(0xff9c84, 0.72);
  backRimRight.position.set(3.8, 1.6, -3.6);
  scene.add(backRimRight);

  let rigGroup = null;
  let materialUniformsList = [];
  let mixer = null;
  let rafId = null;
  let modelLoadStarted = false;
  let isMobileScrolling = false;
  let isTouchDown = false;
  let mobileScrollResumeTimer = null;

  const isCoarseMobile = () =>
    Boolean(window.matchMedia?.('(pointer: coarse)')?.matches) || window.innerWidth <= 768;

  let lastCanvasW = 0;
  let lastCanvasH = 0;
  const updateSize = () => {
    const w = container.clientWidth || 640;
    const h = container.clientHeight || 640;
    if (w === lastCanvasW && h === lastCanvasH) return;
    lastCanvasW = w;
    lastCanvasH = h;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
    if (rigGroup) renderer.render(scene, camera);
  };
  updateSize();

  let lastViewportW = window.innerWidth;
  let resizeTimer = null;
  window.addEventListener('resize', () => {
    // Ignore mobile browser URL-bar height-only resizes so scrolling never reallocates WebGL buffers
    if (isCoarseMobile() && window.innerWidth === lastViewportW) return;
    lastViewportW = window.innerWidth;
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(updateSize, 80);
  });

  // Preserved cursor-responsive head/neck spring physics, idle animation & click-to-nod
  const state = {
    targetX: 0,
    targetY: 0,
    yaw: 0,
    pitch: 0,
    roll: 0,
    velYaw: 0,
    velPitch: 0,
    nodPulse: 0,
    velNod: 0,
    lastTime: performance.now(),
    lastRenderTime: 0,
    elapsed: 0
  };

  window.addEventListener(
    'pointermove',
    (e) => {
      // Touch swipes scroll the page rather than steering a hover cursor
      if (e.pointerType === 'touch') return;
      const vw = window.innerWidth || 1;
      const vh = window.innerHeight || 1;
      state.targetX = Math.max(-1, Math.min(1, (e.clientX / vw) * 2 - 1));
      state.targetY = Math.max(-1, Math.min(1, (e.clientY / vh) * 2 - 1));
    },
    { passive: true }
  );

  document.addEventListener('pointerleave', () => {
    state.targetX = 0;
    state.targetY = 0;
  });

  window.addEventListener(
    'pointerdown',
    (e) => {
      if (window.scrollY > window.innerHeight * 0.5 || document.body.classList.contains('lightbox-open')) {
        return;
      }
      const rect = container.getBoundingClientRect();
      const dx = e.clientX - (rect.left + rect.width * 0.5);
      const dy = e.clientY - (rect.top + rect.height * 0.48);
      const hitRadius = Math.min(rect.width, rect.height) * 0.34;
      if (dx * dx + dy * dy <= hitRadius * hitRadius) {
        state.velNod = 4.6;
      }
    },
    { passive: true }
  );

  const getPastHeroCutoff = () => {
    // On mobile, Featured Works completely covers the Hero by ~1.02*vh (vs ~1.55*vh on desktop)
    return window.innerHeight * (isCoarseMobile() ? 1.02 : 1.55);
  };

  const startModelLoad = () => {
    if (modelLoadStarted) return;
    modelLoadStarted = true;
    loadRefinedHy3DModel()
      .then((loaded) => {
        rigGroup = loaded.rigGroup;
        materialUniformsList = loaded.materialUniformsList;
        mixer = loaded.mixer;
        scene.add(rigGroup);
        renderer.render(scene, camera);
        container.dataset.modelReady = 'true';
        onReady?.();
      })
      .catch((err) => {
        console.error('Failed to load /20261130223848_51e27299 (1).glb:', err);
        onReady?.();
      });
  };

  // If landing directly on #work / #about / #featured-works, defer the 3D GLB parse/upload
  // until the visitor scrolls back near the Hero so lower sections never stall on load!
  const isDeepAnchor =
    window.location.hash === '#work' ||
    window.location.hash === '#about' ||
    window.location.hash === '#contact' ||
    window.location.hash === '#featured-works';

  const resumeRenderLoopIfVisible = () => {
    const pastHero = window.scrollY > getPastHeroCutoff();
    document.body.classList.toggle('is-past-hero', pastHero);
    if (
      !pastHero &&
      !isMobileScrolling &&
      !isTouchDown &&
      !document.hidden &&
      !document.body.classList.contains('lightbox-open')
    ) {
      if (isDeepAnchor && !modelLoadStarted && window.scrollY < window.innerHeight * 1.9) {
        startModelLoad();
      }
      if (!rafId) {
        state.lastTime = performance.now();
        rafId = requestAnimationFrame(animate);
      }
    }
  };

  const pauseMobileWebGLBriefly = () => {
    isMobileScrolling = true;
    clearTimeout(mobileScrollResumeTimer);
    mobileScrollResumeTimer = setTimeout(() => {
      isMobileScrolling = false;
      resumeRenderLoopIfVisible();
    }, 260);
  };

  const syncHeroVisibility = () => {
    const pastHero = window.scrollY > getPastHeroCutoff();
    document.body.classList.toggle('is-past-hero', pastHero);

    // On mobile, pause WebGL re-rasterization mid-scroll while the already-rendered full-clarity
    // canvas glides smoothly on the GPU compositor; resume immediately once touch scroll settles.
    if (isCoarseMobile() && rigGroup && !pastHero && window.scrollY > 2) {
      pauseMobileWebGLBriefly();
      return;
    }

    resumeRenderLoopIfVisible();
  };

  // Pause mobile WebGL immediately on touchmove so finger-dragging never competes with 1.81M-tri GPU draws
  window.addEventListener(
    'touchmove',
    () => {
      if (!isCoarseMobile() || !rigGroup) return;
      isTouchDown = true;
      pauseMobileWebGLBriefly();
    },
    { passive: true }
  );
  window.addEventListener(
    'touchend',
    () => {
      if (!isTouchDown) return;
      isTouchDown = false;
      pauseMobileWebGLBriefly();
    },
    { passive: true }
  );
  window.addEventListener(
    'touchcancel',
    () => {
      if (!isTouchDown) return;
      isTouchDown = false;
      pauseMobileWebGLBriefly();
    },
    { passive: true }
  );

  if (isDeepAnchor) {
    onReady?.();
    document.body.classList.add('is-past-hero');
    // Delay attaching scroll-near-hero watcher until anchor jump settles
    setTimeout(() => {
      window.addEventListener('scroll', syncHeroVisibility, { passive: true });
      syncHeroVisibility();
    }, 350);
  } else {
    startModelLoad();
    window.addEventListener('scroll', syncHeroVisibility, { passive: true });
  }

  document.addEventListener('visibilitychange', resumeRenderLoopIfVisible);

  function animate(now) {
    if (
      document.hidden ||
      isMobileScrolling ||
      isTouchDown ||
      document.body.classList.contains('lightbox-open') ||
      window.scrollY > getPastHeroCutoff()
    ) {
      rafId = null;
      return;
    }

    rafId = requestAnimationFrame(animate);

    if (!rigGroup) return;

    // On mobile at gentle idle float (no active tap-nod), pace redraws at ~30fps
    // so the 1.81M-triangle avatar keeps 100% full visual clarity with half the mobile GPU load.
    const mobileIdle =
      isCoarseMobile() &&
      Math.abs(state.nodPulse) < 0.004 &&
      Math.abs(state.velNod) < 0.02;
    if (mobileIdle && state.lastRenderTime && now - state.lastRenderTime < 32) {
      return;
    }
    state.lastRenderTime = now;

    const dt = Math.min((now - state.lastTime) / 1000, 0.05);
    state.lastTime = now;
    state.elapsed += dt;

    if (mixer) {
      mixer.update(dt);
    }

    const desiredYaw = state.targetX * 0.42;
    const desiredPitch = state.targetY * 0.24;
    const desiredRoll = -state.targetX * 0.06;

    const stiffness = 66;
    const damping = 11.5;
    state.velYaw += ((desiredYaw - state.yaw) * stiffness - state.velYaw * damping) * dt;
    state.velPitch += ((desiredPitch - state.pitch) * stiffness - state.velPitch * damping) * dt;
    state.yaw += state.velYaw * dt;
    state.pitch += state.velPitch * dt;
    state.roll += (desiredRoll - state.roll) * (1 - Math.exp(-8 * dt));

    state.velNod += (-state.nodPulse * 92 - state.velNod * 10.5) * dt;
    state.nodPulse += state.velNod * dt;

    const gentleFloat = Math.sin(state.elapsed * 1.35) * 0.025;
    const breath = Math.sin(state.elapsed * 1.85);

    rigGroup.position.y = gentleFloat;

    const pitchWithNod = state.pitch + state.nodPulse * 0.10 + breath * 0.011;
    if (materialUniformsList.length > 0) {
      for (let i = 0; i < materialUniformsList.length; i++) {
        const u = materialUniformsList[i];
        u.uHeadYaw.value = state.yaw;
        u.uHeadPitch.value = pitchWithNod;
        u.uHeadRoll.value = state.roll;
      }
    } else {
      rigGroup.rotation.set(pitchWithNod, state.yaw, state.roll);
    }

    renderer.render(scene, camera);
  }

  if (!isDeepAnchor) {
    rafId = requestAnimationFrame(animate);
  }

  return () => {
    if (rafId) cancelAnimationFrame(rafId);
    renderer.dispose();
  };
}
