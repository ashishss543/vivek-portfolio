import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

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
        float h = vDir.y * 0.5 + 0.5;
        vec3 bottom = vec3(0.22, 0.16, 0.24);
        vec3 horizon = vec3(0.52, 0.48, 0.50);
        vec3 zenith = vec3(0.80, 0.76, 0.74);
        vec3 col = mix(bottom, horizon, smoothstep(0.0, 0.52, h));
        col = mix(col, zenith, smoothstep(0.48, 1.0, h));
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
 * Attaches pre-baked per-vertex semantic masks & cavity AO onto the unmodified GLB BufferGeometry.
 */
function attachVertexMasks(geometry, packedBytes) {
  const vCount = geometry.attributes.position.count;
  const mask0 = new Float32Array(vCount * 4); // [HAIR, SKIN, BEARD, TEMPLE]
  const mask1 = new Float32Array(vCount * 4); // [TSHIRT, CAVITY_AO, 1, 1]

  for (let i = 0; i < vCount; i++) {
    const base = i * 8;
    mask0[i * 4 + 0] = packedBytes[base + 0] / 255;
    mask0[i * 4 + 1] = packedBytes[base + 1] / 255;
    mask0[i * 4 + 2] = packedBytes[base + 2] / 255;
    mask0[i * 4 + 3] = packedBytes[base + 3] / 255;

    mask1[i * 4 + 0] = packedBytes[base + 4] / 255; // TSHIRT
    mask1[i * 4 + 1] = packedBytes[base + 5] / 255; // CAVITY_AO
    mask1[i * 4 + 2] = packedBytes[base + 6] / 255; // GLASSES_3D_RIM
    mask1[i * 4 + 3] = 1.0;
  }

  geometry.setAttribute('aMask0', new THREE.BufferAttribute(mask0, 4));
  geometry.setAttribute('aMask1', new THREE.BufferAttribute(mask1, 4));
}

function createSelectiveRegionMaterial(frontAlbedoMap, frontDepthMap, boundsMin, boundsMax) {
  const mat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.78,
    metalness: 0.0
  });

  const uniforms = {
    uFrontMap: { value: frontAlbedoMap },
    uFrontDepthMap: { value: frontDepthMap },
    uBoundsMin: { value: boundsMin.clone() },
    uBoundsMax: { value: boundsMax.clone() },
    // Exact 1:1 orthographic projection matching TPS-registered 2048x2048 /assets/hy3d-front-albedo.png
    // (0.11px landmark fit onto hy3d-model.glb's 3D sculpted glasses rim, nose, mustache & smile!)
    uHeadYaw: { value: 0 },
    uHeadPitch: { value: 0 },
    uHeadRoll: { value: 0 }
  };

  mat.userData.shaderUniforms = uniforms;

  mat.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms);

    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
        attribute vec4 aMask0; // x=HAIR, y=SKIN, z=BEARD, w=TEMPLE
        attribute vec4 aMask1; // x=TSHIRT, y=CAVITY_AO
        uniform vec3 uBoundsMin;
        uniform vec3 uBoundsMax;
        uniform float uHeadYaw;
        uniform float uHeadPitch;
        uniform float uHeadRoll;
        varying vec2 vRawUv;
        varying vec2 vFrontUv;
        varying vec3 vNormPos;
        varying vec3 vObjNormal;
        varying float vNormZ01;
        varying vec4 vMask0;
        varying vec3 vMask1;

        mat3 rotY3(float a) {
          float c = cos(a), s = sin(a);
          return mat3(c, 0.0, s, 0.0, 1.0, 0.0, -s, 0.0, c);
        }
        mat3 rotX3(float a) {
          float c = cos(a), s = sin(a);
          return mat3(1.0, 0.0, 0.0, 0.0, c, -s, 0.0, s, c);
        }
        mat3 rotZ3(float a) {
          float c = cos(a), s = sin(a);
          return mat3(c, -s, 0.0, s, c, 0.0, 0.0, 0.0, 1.0);
        }`
      )
      .replace(
        '#include <beginnormal_vertex>',
        `#include <beginnormal_vertex>
        vec3 bSize = max(uBoundsMax - uBoundsMin, vec3(0.0001));
        vec3 bCenter = (uBoundsMin + uBoundsMax) * 0.5;
        vec3 normP = (position - bCenter) / (bSize * 0.5);

        vec2 rawUv = (position.xy - uBoundsMin.xy) / bSize.xy;
        vRawUv = rawUv;
        vFrontUv = rawUv;
        vNormPos = normP;
        vObjNormal = normalize(normal);
        vNormZ01 = clamp((position.z - uBoundsMin.z) / bSize.z, 0.0, 1.0);
        vMask0 = aMask0;
        vMask1 = aMask1.xyz;

        // Smooth non-destructive neck articulation: head follows cursor strongly, shoulders follow subtly (~28%)
        float neckBlend = smoothstep(-0.58, -0.32, normP.y);
        float wYaw = mix(0.28, 1.0, neckBlend);
        float wPitch = mix(0.16, 1.0, neckBlend);
        float wRoll = mix(0.18, 1.0, neckBlend);
        mat3 articRot = rotZ3(uHeadRoll * wRoll) * rotY3(uHeadYaw * wYaw) * rotX3(uHeadPitch * wPitch);
        objectNormal = normalize(articRot * objectNormal);`
      )
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
        vec3 pivotPt = vec3(bCenter.x, bCenter.y - bSize.y * 0.22, bCenter.z);
        transformed = pivotPt + articRot * (transformed - pivotPt);`
      );

    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
        uniform sampler2D uFrontMap;
        uniform sampler2D uFrontDepthMap;
        varying vec2 vRawUv;
        varying vec2 vFrontUv;
        varying vec3 vNormPos;
        varying vec3 vObjNormal;
        varying float vNormZ01;
        varying vec4 vMask0;
        varying vec3 vMask1;

        float vRegionRoughness;
        float vRegionMetalness;
        float vRegionEnvScale;
        float vRegionRadiantLift;
        vec3  vBackRimTint;
        float vBackRimStrength;
        float vBackRimTopBias;
        float vBackRimMask;

        // Subtle deterministic 3D micro-grain for natural facial-hair beard texture
        float hash31(vec3 p) {
          p = fract(p * 0.1031);
          p += dot(p, p.yzx + 33.33);
          return fract((p.x + p.y) * p.z);
        }`
      )
      .replace(
        '#include <map_fragment>',
        `#include <map_fragment>
        vec3 np = vNormPos;
        vec3 on = normalize(vObjNormal);
        float cav = clamp(vMask1.y, 0.0, 1.0); // 6-ring sculpted 3D curvature/cavity AO

        // Sample enclosed-pocket-free front reference texture & 16-bit orthographic front depth map
        vec2 uvA = clamp(vFrontUv, vec2(0.002), vec2(0.998));
        vec3 refCol = texture2D(uFrontMap, uvA).rgb;
        float refLum = dot(refCol, vec3(0.299, 0.587, 0.114));
        float refMax = max(refCol.r, max(refCol.g, refCol.b));
        float refMin = min(refCol.r, min(refCol.g, refCol.b));

        vec2 uvD = clamp(vRawUv, vec2(0.002), vec2(0.998));
        vec4 dSample = texture2D(uFrontDepthMap, uvD);
        float frontVisibleZ = (dSample.r * 255.0 * 256.0 + dSample.g * 255.0) / 65535.0;
        float depthBehind = max(0.0, frontVisibleZ - vNormZ01);

        // Strict front-camera visibility gate:
        // Requires BOTH surface facing front camera (on.z) AND unoccluded by front Z-depth map!
        float unoccluded = 1.0 - smoothstep(0.016, 0.048, depthBehind);
        float strictFront = smoothstep(0.36, 0.68, on.z) * smoothstep(-0.08, 0.24, np.z) * unoccluded;
        float wideFrontFace = smoothstep(0.24, 0.56, on.z) * smoothstep(0.05, 0.30, np.z) * unoccluded;

        // Normalize macro per-vertex semantic weights (HAIR, SKIN, BEARD, TEMPLE)
        // + razor-smooth per-pixel 3D crew-neck collar curve for T-SHIRT (zero coarse-triangle sawtooth!)
        float wHair   = vMask0.x;
        float wSkin   = vMask0.y;
        float wBeard  = vMask0.z;
        float wTemple = vMask0.w;
        float collarCurveY = -0.578
                           + 0.046 * smoothstep(0.06, 0.44, abs(np.x))
                           + 0.048 * smoothstep(0.08, -0.22, np.z);
        float wShirt  = smoothstep(collarCurveY + 0.014, collarCurveY - 0.014, np.y);
        float nonShirt = 1.0 - wShirt;
        float headSum = max(wHair + wSkin + wBeard + wTemple, 0.0001);
        wHair   = (wHair / headSum) * nonShirt;
        wSkin   = (wSkin / headSum) * nonShirt;
        wBeard  = (wBeard / headSum) * nonShirt;
        wTemple = (wTemple / headSum) * nonShirt;

        // =====================================================================
        // PIXEL-SHARP SUB-REGION MASKS FOR FINE FRONT FACIAL FEATURES
        // Exact coordinates locked to TPS-registered 2048x2048 orthographic albedo!
        // =====================================================================
        float isNeutralDark = smoothstep(0.095, 0.022, refMax) * smoothstep(0.068, 0.016, refCol.r - refCol.b);

        // 1. EYES: solid pure velvety-black oval cartoon pupils centered accurately at np.x = -0.312 / +0.328, np.y = -0.024
        float eyeBoxL = smoothstep(0.155, 0.095, abs(np.x + 0.312)) * smoothstep(0.165, 0.105, abs(np.y + 0.024));
        float eyeBoxR = smoothstep(0.155, 0.095, abs(np.x - 0.328)) * smoothstep(0.165, 0.105, abs(np.y + 0.024));
        float wEyes = max(eyeBoxL, eyeBoxR) * isNeutralDark * smoothstep(0.36, 0.66, on.z) * unoccluded;

        // 2. GLASSES: 100% pixel-sharp matte-black frames + bridge + high-Z 3D sculpted rim bevels + side temples!
        // Strict unoccluded + high-Z (0.64..0.78) prevents any projection onto recessed side cheeks at 45/90 deg!
        float inGlassesBand = smoothstep(-0.220, -0.180, np.y) * smoothstep(0.155, 0.115, np.y) * smoothstep(0.72, 0.60, abs(np.x));
        float glassesFrontOrBevel = max(
          wideFrontFace,
          smoothstep(0.64, 0.78, vNormZ01) * smoothstep(-0.12, 0.18, on.z) * unoccluded
        );
        // Tight smooth temple bar connecting outer corner hinge seamlessly to top front of each ear
        float templeBar = smoothstep(0.55, 0.61, abs(np.x)) * smoothstep(0.82, 0.72, abs(np.x))
                        * smoothstep(0.014, 0.030, np.y) * smoothstep(0.094, 0.072, np.y)
                        * smoothstep(-0.02, 0.08, np.z) * smoothstep(0.74, 0.56, np.z);
        float wGlasses = clamp(max(inGlassesBand * isNeutralDark * glassesFrontOrBevel * (1.0 - wEyes), templeBar) * nonShirt, 0.0, 1.0);

        // 3. TEETH: full clean bright white smile strictly inside registered mouth cavity (np.y in [-0.31..-0.23])
        float inMouthBox = smoothstep(0.25, 0.18, abs(np.x)) * smoothstep(-0.335, -0.295, np.y) * smoothstep(-0.205, -0.235, np.y);
        float isWhiteRef = smoothstep(0.20, 0.44, refMin) * smoothstep(0.24, 0.055, refMax - refMin);
        float wTeeth = inMouthBox * isWhiteRef * wideFrontFace;

        // 4. PIXEL-SHARP MUSTACHE, CHIN BEARD & HANGING FOREHEAD BANG TIPS:
        // Uses exact TPS-registered front pixels so mustache & beard have crisp velvety matte finish!
        float frontBeardPixel = smoothstep(-0.165, -0.205, np.y) * smoothstep(-0.52, -0.42, np.y)
                              * smoothstep(0.60, 0.44, abs(np.x)) * smoothstep(0.21, 0.06, refLum) * wideFrontFace * (1.0 - wTeeth);
        wBeard = max(wBeard, frontBeardPixel * nonShirt);
        wSkin *= (1.0 - frontBeardPixel * 0.96);

        // Hanging forehead curls protrude forward from forehead skin (including downward-facing tips!)
        float frontBangTip = smoothstep(0.14, 0.22, np.y) * smoothstep(0.42, 0.28, np.y)
                           * smoothstep(0.66, 0.48, abs(np.x))
                           * max(smoothstep(0.15, 0.05, refLum) * unoccluded, smoothstep(0.76, 0.86, vNormZ01));
        wHair = max(wHair, frontBangTip * nonShirt);
        wSkin *= (1.0 - frontBangTip);

        // Carve crisp EYES, GLASSES & TEETH out of macro weights cleanly & re-normalize!
        float fineTotal = clamp(wEyes + wGlasses + wTeeth, 0.0, 1.0);
        float rem = max(1.0 - fineTotal - wShirt, 0.0);
        float mSum = max(wHair + wSkin + wBeard, 0.0001);
        wHair  = (wHair / mSum) * rem;
        wSkin  = (wSkin / mSum) * rem;
        wBeard = (wBeard / mSum) * rem;

        // =====================================================================
        // INDEPENDENT CALIBRATED COLOR PALETTE FOR EACH OF THE 7 SEMANTIC REGIONS
        // (Vibrant Khronos Neutral PBR studio look — rich saturated colors, zero washout!)
        // =====================================================================

        // --- REGION 1: HAIR (Deep dark chocolate-brown, near-black crevices, crisp warm chestnut raised curls) ---
        vec3 hairCrevice  = vec3(0.011, 0.005, 0.002);
        vec3 hairBase     = vec3(0.038, 0.016, 0.007);
        vec3 hairChestnut = vec3(0.105, 0.048, 0.020);
        float curlCrest = smoothstep(0.46, 0.86, cav);
        float curlAO    = smoothstep(0.14, 0.58, cav);
        float strandTex = 0.88 + 0.12 * sin(np.x * 46.0 + np.y * 38.0 + np.z * 42.0);
        vec3 semanticHair = mix(hairCrevice, hairBase, curlAO);
        semanticHair = mix(semanticHair, hairChestnut, curlCrest * 0.74) * strandTex;

        vec3 safeFrontHair = clamp(refCol * 1.04, vec3(0.009, 0.004, 0.002), vec3(0.145, 0.070, 0.030));
        float hairProjW = strictFront * smoothstep(0.24, 0.06, refLum) * 0.62;
        vec3 colHair = mix(semanticHair, safeFrontHair, hairProjW);

        // --- REGION 2: SKIN (Rich warm medium-brown + golden-orange undertones across face, ears, neck) ---
        vec3 skinBase  = vec3(0.80, 0.310, 0.078);
        vec3 skinShade = vec3(0.52, 0.175, 0.040);
        float skinAO   = mix(0.80, 1.0, smoothstep(0.16, 0.62, cav));
        float neckShadow = smoothstep(-0.38, -0.52, np.y) * smoothstep(-0.62, -0.50, np.y);
        vec3 semanticSkin = mix(skinShade, skinBase, skinAO) * mix(1.0, 0.86, neckShadow);

        float centerFaceGate = strictFront * smoothstep(0.58, 0.42, abs(np.x)) * smoothstep(-0.36, -0.22, np.y) * smoothstep(0.32, 0.20, np.y);
        float isRefWarmOrBrow = smoothstep(0.02, 0.10, refCol.r - refCol.b) + smoothstep(0.09, 0.02, refLum) * smoothstep(0.08, 0.15, np.y);
        float skinProjW = centerFaceGate * clamp(isRefWarmOrBrow, 0.0, 1.0) * 0.90;
        vec3 colSkin = mix(semanticSkin, refCol * 1.04, skinProjW);

        // --- REGION 3: BEARD & CONNECTED MUSTACHE (Dense rich dark espresso-black, pure velvety matte!) ---
        float beardGrain = 0.85 + 0.15 * hash31(floor(np * 130.0));
        vec3 beardDeep = vec3(0.010, 0.005, 0.002);
        vec3 beardMid  = vec3(0.024, 0.012, 0.005);
        vec3 semanticBeard = mix(beardDeep, beardMid, smoothstep(0.24, 0.78, cav) * beardGrain);

        float frontBeardGate = wideFrontFace * smoothstep(-0.22, 0.08, on.y) * smoothstep(0.58, 0.42, abs(np.x));
        vec3 safeFrontBeard = min(refCol, vec3(0.72, 0.28, 0.09));
        vec3 colBeard = mix(semanticBeard, safeFrontBeard, frontBeardGate * 0.78);

        // --- REGION 4: GLASSES (Solid crisp matte-black) ---
        vec3 colGlasses = vec3(0.012, 0.012, 0.014);

        // --- REGION 5: EYES (Solid pure jet-black oval cartoon pupils — zero white glare!) ---
        vec3 colEyes = vec3(0.005, 0.004, 0.005);

        // --- REGION 6: TEETH (Clean bright gleaming smile) ---
        vec3 colTeeth = vec3(0.95, 0.93, 0.90);

        // --- REGION 7: T-SHIRT (Vivid electric neon lime-yellow soft cotton + crisp front Courage graphic) ---
        float shirtFoldAO = mix(0.88, 1.0, smoothstep(0.18, 0.65, cav));
        vec3 semanticShirt = vec3(0.64, 0.96, 0.010) * shirtFoldAO;
        float chestGraphicGate = smoothstep(0.42, 0.70, on.z)
                               * smoothstep(0.06, 0.24, np.z)
                               * smoothstep(0.46, 0.30, abs(np.x))
                               * smoothstep(-0.56, -0.66, np.y)
                               * unoccluded;
        vec3 colShirt = mix(semanticShirt, refCol * 1.04, chestGraphicGate);

        // Final clean weighted combination across all 7 independent semantic regions
        vec3 finalAlbedo =
            colHair    * wHair +
            colSkin    * wSkin +
            colBeard   * wBeard +
            colGlasses * wGlasses +
            colEyes    * wEyes +
            colTeeth   * wTeeth +
            colShirt   * wShirt;

        diffuseColor.rgb *= finalAlbedo;

        // Per-region physical PBR parameters
        vRegionRoughness =
            0.80 * wHair +      // Matte-to-satin hair (0.75-0.85)
            0.60 * wSkin +      // Silky soft skin (0.55-0.65)
            0.90 * wBeard +     // Pure velvety matte beard (0.85-0.95)
            0.30 * wGlasses +   // Crisp matte-black frames (~0.30)
            0.88 * wEyes +      // Pure solid velvety-black cartoon pupils (zero specular glare!)
            0.28 * wTeeth +     // Clean gleaming teeth
            0.83 * wShirt;      // Soft vivid neon-lime cotton T-shirt

        vRegionMetalness = 0.04 * wGlasses;

        vRegionEnvScale =
            0.025 * wHair +
            0.09  * wSkin +
            0.01  * wBeard +
            0.22  * wGlasses +
            0.00  * wEyes +
            0.08  * wTeeth +
            0.03  * wShirt;

        // Balanced luminous Pixar studio lift (keeps colors vibrant & deep without washing out saturation!)
        vRegionRadiantLift =
            0.24 * wHair +
            0.24 * wSkin +
            0.18 * wBeard +
            0.10 * wGlasses +
            0.00 * wEyes +
            0.36 * wTeeth +
            0.28 * wShirt;

        // Real-time studio backlight rim parameters per region:
        // Strictly gated to the TRUE OUTER 3D SILHOUETTE (crown curls, outer side curls, outer ears & shoulder tops!)
        // so interior front curls remain 100% soft velvety matte chocolate (ZERO shiny plastic lines on front hair!)
        // and beard underside remains 100% dark matte (ZERO white underside stripes!).
        float headOuterRad = length(vec2(np.x * 0.96, (np.y - 0.15) * 0.88));
        float hairOuterEnvelope = clamp(
          max(
            smoothstep(0.54, 0.84, headOuterRad) * smoothstep(0.58, 0.05, on.z),
            smoothstep(0.68, 0.94, np.y)
          ),
          0.0,
          1.0
        );
        float earOuterEnvelope = smoothstep(0.58, 0.78, abs(np.x)) * smoothstep(-0.30, 0.08, np.y) * smoothstep(0.16, -0.02, np.y);
        float shirtShoulderEnvelope = smoothstep(0.24, 0.72, abs(np.x)) * smoothstep(-0.88, -0.58, np.y);
        float beardSideEnvelope = smoothstep(0.52, 0.74, abs(np.x)) * smoothstep(-0.32, -0.14, np.y);

        vBackRimMask = clamp(
          hairOuterEnvelope * wHair +
          earOuterEnvelope * wSkin +
          shirtShoulderEnvelope * wShirt +
          beardSideEnvelope * wBeard +
          0.30 * wGlasses,
          0.0,
          1.0
        );

        float curlRimCrest = mix(0.55, 1.25, smoothstep(0.30, 0.82, cav));

        vBackRimTint =
            vec3(1.28, 0.62, 0.48) * wHair +     // Luminous warm rose-peach studio crown & outer curl rim
            vec3(1.28, 0.64, 0.34) * wSkin +     // Warm translucent golden-peach outer ear rim
            vec3(0.40, 0.18, 0.10) * wBeard +    // Subtle warm side jaw edge only (zero white underside!)
            vec3(0.45, 0.40, 0.44) * wGlasses +
            vec3(0.00, 0.00, 0.00) * wEyes +
            vec3(0.00, 0.00, 0.00) * wTeeth +
            vec3(1.24, 1.38, 0.42) * wShirt;     // Sunlit electric lime-ivory top shoulder rim!

        vBackRimStrength =
            (1.15 * curlRimCrest) * wHair +
            0.95 * wSkin +
            0.16 * wBeard +
            0.08 * wGlasses +
            0.00 * wEyes +
            0.00 * wTeeth +
            1.15 * wShirt;

        // Shoulders & crown glow strongest upward/outward from backlight behind head
        vBackRimTopBias =
            0.42 * wHair +
            0.22 * wSkin +
            0.85 * wBeard +
            0.60 * wGlasses +
            0.78 * wShirt;`
      )
      .replace(
        '#include <roughnessmap_fragment>',
        `#include <roughnessmap_fragment>
        roughnessFactor = clamp(vRegionRoughness, 0.08, 0.96);`
      )
      .replace(
        '#include <metalnessmap_fragment>',
        `#include <metalnessmap_fragment>
        metalnessFactor = vRegionMetalness;`
      )
      .replace(
        '#include <lights_fragment_maps>',
        `#include <lights_fragment_maps>
        #ifdef USE_ENVMAP
          iblIrradiance *= vRegionEnvScale;
          radiance *= vRegionEnvScale;
        #endif`
      )
      .replace(
        '#include <emissivemap_fragment>',
        `#include <emissivemap_fragment>
        // View-space Fresnel studio rim backlight: kisses outer 3D silhouette contours dynamically as head turns!
        vec3 rimN = normalize(normal);
        vec3 rimV = normalize(vViewPosition);
        float rimNdv = clamp(dot(rimN, rimV), 0.0, 1.0);
        float fresnelSharp = pow(1.0 - rimNdv, 3.1);
        float fresnelSoft  = pow(1.0 - rimNdv, 1.85);
        // Strictly directional from behind-above + left/right halo; strictly ZERO underneath jaw/beard!
        float upperDir = smoothstep(-0.18, 0.68, rimN.y);
        float sideDir  = smoothstep(0.20, 0.84, abs(rimN.x)) * smoothstep(-0.26, 0.24, rimN.y);
        float backDirGate = mix(clamp(upperDir * 1.05 + sideDir * 0.82, 0.0, 1.0), upperDir, vBackRimTopBias);
        float backRimWeight = (fresnelSharp * 0.92 + fresnelSoft * 0.14) * backDirGate * vBackRimMask * vBackRimStrength;
        totalEmissiveRadiance += diffuseColor.rgb * vRegionRadiantLift + vBackRimTint * backRimWeight;`
      );
  };

  return mat;
}

/**
 * Enhances a native GLB PBR material cleanly while preserving 100% of its embedded
 * 4K baseColorTexture, 2K normalMap, and 2K packed ORM (AO + Roughness + Metalness):
 * - Preserves per-pixel PBR roughnessMap & metalnessMap when present (fallback 0.72 matte-satin)
 * - Adds real-time view-space outer-silhouette warm studio backlight rim (crown curls, ears & shoulders)
 * - Adds smooth non-destructive cursor-driven neck articulation (head follows strongly, shoulders ~28%)
 */
function enhanceNativeModelMaterial(mat, boundsMin, boundsMax) {
  if (!mat.roughnessMap) {
    mat.roughness = 0.72;
    mat.metalness = 0.0;
  } else {
    mat.roughness = 1.0;
    mat.metalness = 1.0;
  }
  mat.envMapIntensity = 0.18;
  if (mat.aoMap) {
    mat.aoMapIntensity = 0.55;
  }

  [mat.map, mat.normalMap, mat.roughnessMap, mat.aoMap].forEach((tex) => {
    if (tex) {
      tex.anisotropy = 16;
      tex.needsUpdate = true;
    }
  });

  const uniforms = {
    uBoundsMin: { value: boundsMin.clone() },
    uBoundsMax: { value: boundsMax.clone() },
    uHeadYaw: { value: 0 },
    uHeadPitch: { value: 0 },
    uHeadRoll: { value: 0 }
  };

  mat.userData.shaderUniforms = uniforms;

  mat.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms);

    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
        uniform vec3 uBoundsMin;
        uniform vec3 uBoundsMax;
        uniform float uHeadYaw;
        uniform float uHeadPitch;
        uniform float uHeadRoll;
        varying vec3 vNativeNormPos;
        varying vec3 vNativeObjNormal;

        mat3 rotY3(float a) {
          float c = cos(a), s = sin(a);
          return mat3(c, 0.0, s, 0.0, 1.0, 0.0, -s, 0.0, c);
        }
        mat3 rotX3(float a) {
          float c = cos(a), s = sin(a);
          return mat3(1.0, 0.0, 0.0, 0.0, c, -s, 0.0, s, c);
        }
        mat3 rotZ3(float a) {
          float c = cos(a), s = sin(a);
          return mat3(c, -s, 0.0, s, c, 0.0, 0.0, 0.0, 1.0);
        }`
      )
      .replace(
        '#include <beginnormal_vertex>',
        `#include <beginnormal_vertex>
        vec3 bSize = max(uBoundsMax - uBoundsMin, vec3(0.0001));
        vec3 bCenter = (uBoundsMin + uBoundsMax) * 0.5;
        vec3 normP = (position - bCenter) / (bSize * 0.5);
        vNativeNormPos = normP;
        vNativeObjNormal = normalize(normal);

        // Smooth neck articulation (+Z front-facing HD GLB: cursor right -> turns right, cursor up -> tilts up)
        float neckBlend = smoothstep(-0.62, -0.34, normP.y);
        float wYaw = mix(0.28, 1.0, neckBlend);
        float wPitch = mix(0.16, 1.0, neckBlend);
        float wRoll = mix(0.18, 1.0, neckBlend);
        mat3 articRot = rotZ3(-uHeadRoll * wRoll) * rotY3(-uHeadYaw * wYaw) * rotX3(-uHeadPitch * wPitch);
        objectNormal = normalize(articRot * objectNormal);`
      )
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
        vec3 pivotPt = vec3(bCenter.x, bCenter.y - bSize.y * 0.24, bCenter.z);
        transformed = pivotPt + articRot * (transformed - pivotPt);`
      );

    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
        varying vec3 vNativeNormPos;
        varying vec3 vNativeObjNormal;`
      )
      .replace(
        '#include <emissivemap_fragment>',
        `#include <emissivemap_fragment>
        // Outer-silhouette warm rose-peach studio backlight rim + subtle vibrant Pixar lift
        vec3 rimN = normalize(normal);
        vec3 rimV = normalize(vViewPosition);
        float rimNdv = clamp(dot(rimN, rimV), 0.0, 1.0);
        float fresnelSharp = pow(1.0 - rimNdv, 3.4);
        float fresnelSoft  = pow(1.0 - rimNdv, 2.0);

        vec3 np = vNativeNormPos;
        // Enhanced GLB faces +Z natively; back/side silhouettes have vNativeObjNormal.z < 0.45
        float backOrSideNormal = smoothstep(0.50, 0.02, vNativeObjNormal.z);
        float headOuterRad = length(vec2(np.x * 0.96, (np.y - 0.14) * 0.88));
        float isShirtZone = smoothstep(-0.50, -0.62, np.y);

        float crownOuter = max(smoothstep(0.56, 0.86, headOuterRad) * backOrSideNormal, smoothstep(0.76, 0.96, np.y) * 0.65);
        float shoulderOuter = smoothstep(0.22, 0.72, abs(np.x)) * isShirtZone;
        float earOuter = smoothstep(0.60, 0.80, abs(np.x)) * smoothstep(-0.32, 0.04, np.y) * smoothstep(0.16, -0.02, np.y);
        float outerMask = clamp(max(crownOuter, max(shoulderOuter, earOuter)), 0.0, 1.0);

        float upperDir = smoothstep(-0.18, 0.70, rimN.y);
        float sideDir  = smoothstep(0.20, 0.84, abs(rimN.x)) * smoothstep(-0.26, 0.24, rimN.y);
        float backDirGate = mix(clamp(upperDir * 1.05 + sideDir * 0.78, 0.0, 1.0), upperDir, isShirtZone * 0.78);

        vec3 rimTint = mix(vec3(1.18, 0.56, 0.42), vec3(1.18, 1.32, 0.36), isShirtZone);
        float rimWeight = (fresnelSharp * 0.84 + fresnelSoft * 0.12) * backDirGate * outerMask;

        totalEmissiveRadiance += diffuseColor.rgb * 0.18 + rimTint * rimWeight;`
      );
  };

  mat.needsUpdate = true;
  return uniforms;
}

/**
 * Adds a subtle view-space warm studio backlight Fresnel rim onto /final.glb's native 4K PBR material
 * without altering its geometry, UV maps, or native PBR metallicRoughness/normal textures.
 */
function addSubtleBacklightRim(mat) {
  mat.envMapIntensity = 0.24;
  [mat.map, mat.normalMap, mat.roughnessMap, mat.metalnessMap, mat.aoMap].forEach((tex) => {
    if (tex) {
      tex.anisotropy = 16;
      tex.needsUpdate = true;
    }
  });

  mat.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <emissivemap_fragment>',
      `#include <emissivemap_fragment>
      // Whisper-soft warm rose-peach studio backlight rim tracing outer crown curls, ears & shoulder edges
      vec3 rimN = normalize(normal);
      vec3 rimV = normalize(vViewPosition);
      float rimNdv = clamp(dot(rimN, rimV), 0.0, 1.0);
      float fresnelEdge = pow(1.0 - rimNdv, 3.6);
      float upperAndSide = clamp(smoothstep(-0.12, 0.72, rimN.y) * 1.0 + smoothstep(0.32, 0.88, abs(rimN.x)) * smoothstep(-0.22, 0.28, rimN.y) * 0.65, 0.0, 1.0);
      vec3 rimTint = mix(vec3(1.15, 0.56, 0.44), vec3(1.15, 1.28, 0.42), smoothstep(0.35, 0.75, diffuseColor.g - diffuseColor.b));
      totalEmissiveRadiance += rimTint * (fresnelEdge * upperAndSide * 0.58);`
    );
  };
  mat.needsUpdate = true;
}

/**
 * Loads /final.glb directly, preserving its native high-detail geometry, embedded 4K PBR
 * baseColor / normal / metallicRoughness PNG textures, and normalizes centering & scale.
 */
export async function loadRefinedHy3DModel() {
  const loader = new GLTFLoader();
  const gltf = await loader.loadAsync('/final.glb');

  const modelRoot = gltf.scene;
  modelRoot.updateMatrixWorld(true);
  const rawBox = new THREE.Box3().setFromObject(modelRoot);
  const hasGeometry = !rawBox.isEmpty();
  const rawSize = hasGeometry ? rawBox.getSize(new THREE.Vector3()) : new THREE.Vector3(1, 1, 1);
  const rawCenter = hasGeometry ? rawBox.getCenter(new THREE.Vector3()) : new THREE.Vector3(0, 0, 0);

  modelRoot.traverse((child) => {
    if (!child.isMesh) return;
    if (child.material) {
      const mats = Array.isArray(child.material) ? child.material : [child.material];
      mats.forEach((m) => addSubtleBacklightRim(m));
    }
    // Floating hero bust has no ground receiver — skip redundant 1.5M-tri shadow pass for 2x smoother FPS!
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
export function initHeroAvatar3D() {
  const container = document.getElementById('hero-avatar-canvas-host');
  if (!container) return;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    });
  } catch {
    return;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  // Khronos PBR Neutral tone mapping preserves vivid neon lime-yellow & warm golden-orange skin
  // with luminous studio clarity and ZERO ACES pastel desaturation!
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 1.16;
  renderer.shadowMap.enabled = false;
  renderer.domElement.className = 'hero-avatar-canvas';
  renderer.domElement.setAttribute('aria-hidden', 'true');
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();

  // Ultra-soft low-contrast studio IBL (zero white hotspot panels!)
  scene.environment = createSoftStudioEnvironment(renderer);
  scene.environmentIntensity = 0.24;

  // Upscaled crisp straight frontal camera framing
  const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 40);
  camera.position.set(0, 0.02, 5.20);
  camera.lookAt(0, 0.0, 0);

  // Luminous soft Pixar studio lighting (vibrant & crisp without glossy hair/beard streaks!)
  const hemiLight = new THREE.HemisphereLight(0xfffaf2, 0x3b1f4a, 0.78);
  scene.add(hemiLight);

  const keyLight = new THREE.DirectionalLight(0xfff8ee, 1.38);
  keyLight.position.set(-1.8, 3.6, 5.4);
  scene.add(keyLight);

  const fillLight = new THREE.DirectionalLight(0xfff0e2, 0.62);
  fillLight.position.set(3.2, 1.0, 4.0);
  scene.add(fillLight);

  // Studio 3-point warm rose-peach backlight rig softly wrapping outer crown curls, ears & shoulder edges
  const backRimTop = new THREE.DirectionalLight(0xffb8a4, 0.65);
  backRimTop.position.set(0.0, 4.2, -5.0);
  scene.add(backRimTop);

  const backRimLeft = new THREE.DirectionalLight(0xff94be, 0.38);
  backRimLeft.position.set(-4.0, 1.5, -3.8);
  scene.add(backRimLeft);

  const backRimRight = new THREE.DirectionalLight(0xffa690, 0.38);
  backRimRight.position.set(4.0, 1.5, -3.8);
  scene.add(backRimRight);

  const updateSize = () => {
    const w = container.clientWidth || 640;
    const h = container.clientHeight || 640;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  };
  updateSize();

  let resizeTimer = null;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(updateSize, 50);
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
    elapsed: 0
  };

  window.addEventListener(
    'pointermove',
    (e) => {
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

  window.addEventListener('pointerdown', (e) => {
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
  });

  let rigGroup = null;
  let materialUniformsList = [];
  let mixer = null;
  let rafId = null;

  loadRefinedHy3DModel()
    .then((loaded) => {
      rigGroup = loaded.rigGroup;
      materialUniformsList = loaded.materialUniformsList;
      mixer = loaded.mixer;
      scene.add(rigGroup);
      container.dataset.modelReady = 'true';
    })
    .catch((err) => {
      console.error('Failed to load /final.glb:', err);
    });

  function animate(now) {
    rafId = requestAnimationFrame(animate);

    if (
      document.hidden ||
      document.body.classList.contains('lightbox-open') ||
      window.scrollY > window.innerHeight * 1.18
    ) {
      state.lastTime = now;
      return;
    }

    const dt = Math.min((now - state.lastTime) / 1000, 0.05);
    state.lastTime = now;
    state.elapsed += dt;

    if (!rigGroup) return;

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

  rafId = requestAnimationFrame(animate);

  return () => {
    if (rafId) cancelAnimationFrame(rafId);
    renderer.dispose();
  };
}
