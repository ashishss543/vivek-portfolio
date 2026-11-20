import * as THREE from 'three';

/**
 * FisheyeLensTypography
 * Renders oversized typography and applies a custom GLSL spherical
 * fisheye magnification lens shader mimicking a 35mm cinema camera lens.
 */
export class FisheyeLensTypography {
  constructor(canvasElement, fallbackElement) {
    this.canvas = canvasElement;
    this.fallback = fallbackElement;
    this.isWebGLSupported = this.checkWebGLSupport();

    if (!this.isWebGLSupported) {
      console.warn('WebGL not supported or disabled. Falling back to CSS typography.');
      document.body.classList.add('body-no-webgl');
      return;
    }

    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);

    // Mouse coordinates in UV space [0 to 1]
    this.targetMouse = { x: 0.5, y: 0.5 };
    this.currentMouse = { x: 0.5, y: 0.5 };

    // Offscreen Canvas for typography
    this.textCanvas = document.createElement('canvas');
    this.textCtx = this.textCanvas.getContext('2d', { alpha: true });

    // Animation progress (for vertical reveal)
    this.progress = 0.0;
    this.time = 0.0;
    this.isHovering = false;

    this.initThree();
    this.renderTypographyTexture();
    this.bindEvents();
    this.animate = this.animate.bind(this);
    this.rafId = requestAnimationFrame(this.animate);
  }

  checkWebGLSupport() {
    try {
      const testCanvas = document.createElement('canvas');
      return !!(
        window.WebGLRenderingContext &&
        (testCanvas.getContext('webgl') || testCanvas.getContext('experimental-webgl'))
      );
    } catch (e) {
      return false;
    }
  }

  initThree() {
    // Scene & Orthographic Camera
    this.scene = new THREE.Scene();
    this.camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    // WebGL Renderer
    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
      premultipliedAlpha: false
    });
    this.renderer.setSize(this.width, this.height);
    this.renderer.setPixelRatio(this.dpr);
    this.renderer.setClearColor(0x000000, 0);

    // Initial canvas texture
    this.texture = new THREE.CanvasTexture(this.textCanvas);
    this.texture.minFilter = THREE.LinearFilter;
    this.texture.magFilter = THREE.LinearFilter;
    this.texture.generateMipmaps = false;

    // Custom GLSL Fisheye Fragment Shader
    const vertexShader = `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position, 1.0);
      }
    `;

    const fragmentShader = `
      precision highp float;

      uniform sampler2D uTexture;
      uniform vec2 uResolution;
      uniform vec2 uMouse;
      uniform float uRadius;
      uniform float uStrength;
      uniform float uAberration;
      uniform float uProgress;
      uniform float uTime;

      varying vec2 vUv;

      void main() {
        vec2 uv = vUv;
        
        // Aspect ratio correction for circular lens
        float aspect = uResolution.x / uResolution.y;
        vec2 aspectVec = vec2(aspect, 1.0);

        // Vector from mouse center to current UV in aspect-corrected coordinates
        vec2 toCenter = (uv - uMouse) * aspectVec;
        float dist = length(toCenter);

        vec2 sampleUv = uv;
        vec4 color = vec4(0.0);

        // Spherical Fisheye Magnification within radius
        if (dist < uRadius) {
          float normDist = dist / uRadius;
          
          // Smooth spherical lens curvature profile
          float curvature = cos(normDist * 1.57079632679);
          float lensWeight = pow(curvature, 1.4);
          
          // Lens pull (magnification: UVs displaced inward toward mouse center)
          vec2 displacement = (uv - uMouse) * (uStrength * lensWeight);

          // Chromatic aberration at lens periphery
          float aberDist = pow(normDist, 2.0) * uAberration;
          
          vec2 uvR = uv - displacement * (1.0 + aberDist);
          vec2 uvG = uv - displacement;
          vec2 uvB = uv - displacement * (1.0 - aberDist);

          float r = texture2D(uTexture, uvR).r;
          float g = texture2D(uTexture, uvG).g;
          float b = texture2D(uTexture, uvB).b;
          float a = texture2D(uTexture, uvG).a;

          // Subtle physical lens ring highlight & optical glass warmth
          float ring = smoothstep(0.88, 0.98, normDist) * smoothstep(1.0, 0.98, normDist);
          vec3 lensHighlight = vec3(0.9, 0.65, 0.4) * (ring * 0.28);

          // Subtle internal glass glare / flare warmth in center
          float centerGlow = (1.0 - normDist) * 0.04;
          vec3 glassTint = vec3(0.85, 0.45, 0.25) * centerGlow;

          vec3 finalColor = vec3(r, g, b) + lensHighlight * a + glassTint * a;
          color = vec4(finalColor, a);
        } else {
          // Undistorted text outside lens radius
          color = texture2D(uTexture, uv);
        }

        // Vertical Reveal Mask (controlled by uProgress from 0.0 to 1.0)
        float revealEdge = smoothstep(0.0, 0.12, (1.0 - uv.y) - (1.0 - uProgress) + 0.08);
        color.a *= clamp(revealEdge, 0.0, 1.0);

        gl_FragColor = color;
      }
    `;

    const isMobile = this.width < 768;
    const initialRadius = isMobile ? 0.36 : 0.32;
    const initialStrength = isMobile ? 0.28 : 0.38;

    this.material = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms: {
        uTexture: { value: this.texture },
        uResolution: { value: new THREE.Vector2(this.width, this.height) },
        uMouse: { value: new THREE.Vector2(0.5, 0.5) },
        uRadius: { value: initialRadius },
        uStrength: { value: initialStrength },
        uAberration: { value: 0.035 },
        uProgress: { value: 0.0 },
        uTime: { value: 0.0 }
      },
      transparent: true,
      depthTest: false,
      depthWrite: false
    });

    // Fullscreen quad
    const geometry = new THREE.PlaneGeometry(2, 2);
    this.mesh = new THREE.Mesh(geometry, this.material);
    this.scene.add(this.mesh);
  }

  /**
   * Helper to compute fitted font size for exact width constraints
   */
  fitFontSize(ctx, text, targetWidth, baseSize, letterSpacingPx, fontFamily) {
    let size = baseSize;
    ctx.font = `900 ${size}px ${fontFamily}`;
    ctx.letterSpacing = `${letterSpacingPx}px`;
    const measured = ctx.measureText(text).width;
    if (measured > targetWidth) {
      size = Math.floor(size * (targetWidth / measured));
    }
    return Math.max(16, size);
  }

  /**
   * Renders high-resolution crisp typography to offscreen 2D canvas
   */
  renderTypographyTexture() {
    const w = this.width * this.dpr;
    const h = this.height * this.dpr;

    this.textCanvas.width = w;
    this.textCanvas.height = h;

    const ctx = this.textCtx;
    ctx.clearRect(0, 0, w, h);

    // Warm ivory typography color
    const textColor = '#F4EFEA';
    ctx.fillStyle = textColor;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    const isMobile = this.width < 768;
    const isTablet = this.width >= 768 && this.width < 1024;

    const fontFamily = "'Barlow Condensed', 'Bebas Neue', sans-serif";

    let vTargetW, cTargetW, pTargetW, vBase, cBase, pBase, lineGap;
    let vSpacing, cSpacing, pSpacing;

    if (isMobile) {
      // Recompose for mobile screens: ensure luxurious editorial margins even under lens magnification
      vTargetW = w * 0.56;
      cTargetW = w * 0.60;
      pTargetW = w * 0.56;

      vBase = h * 0.14;
      cBase = h * 0.075;
      pBase = h * 0.095;

      vSpacing = 4 * this.dpr;
      cSpacing = 1 * this.dpr;
      pSpacing = 3 * this.dpr;

      lineGap = h * 0.075;
    } else if (isTablet) {
      vTargetW = w * 0.78;
      cTargetW = w * 0.84;
      pTargetW = w * 0.80;

      vBase = h * 0.22;
      cBase = h * 0.135;
      pBase = h * 0.155;

      vSpacing = 10 * this.dpr;
      cSpacing = 4 * this.dpr;
      pSpacing = 7 * this.dpr;

      lineGap = h * 0.125;
    } else {
      // Desktop: Oversized, condensed, commanding presence
      vTargetW = w * 0.80;
      cTargetW = w * 0.88;
      pTargetW = w * 0.82;

      vBase = h * 0.28;
      cBase = h * 0.17;
      pBase = h * 0.20;

      vSpacing = 16 * this.dpr;
      cSpacing = 6 * this.dpr;
      pSpacing = 12 * this.dpr;

      lineGap = h * 0.152;
    }

    const vFinalSize = this.fitFontSize(ctx, 'VIVEK', vTargetW, vBase, vSpacing, fontFamily);
    const cFinalSize = this.fitFontSize(ctx, 'CINEMATOGRAPHY', cTargetW, cBase, cSpacing, fontFamily);
    const pFinalSize = this.fitFontSize(ctx, 'PORTFOLIO', pTargetW, pBase, pSpacing, fontFamily);

    const centerY = h * 0.49;

    // Line 1: VIVEK
    ctx.font = `900 ${vFinalSize}px ${fontFamily}`;
    ctx.letterSpacing = `${vSpacing}px`;
    const y1 = centerY - lineGap * 1.05;
    ctx.fillText('VIVEK', w * 0.5, y1);

    // Line 2: CINEMATOGRAPHY
    ctx.font = `900 ${cFinalSize}px ${fontFamily}`;
    ctx.letterSpacing = `${cSpacing}px`;
    const y2 = centerY;
    ctx.fillText('CINEMATOGRAPHY', w * 0.5, y2);

    // Line 3: PORTFOLIO
    ctx.font = `900 ${pFinalSize}px ${fontFamily}`;
    ctx.letterSpacing = `${pSpacing}px`;
    const y3 = centerY + lineGap * 1.05;
    ctx.fillText('PORTFOLIO', w * 0.5, y3);

    if (this.texture) {
      this.texture.needsUpdate = true;
    }
  }

  bindEvents() {
    this.onPointerMove = this.onPointerMove.bind(this);
    this.onPointerLeave = this.onPointerLeave.bind(this);
    this.onResize = this.onResize.bind(this);

    window.addEventListener('mousemove', this.onPointerMove, { passive: true });
    window.addEventListener('touchmove', this.onPointerMove, { passive: true });
    window.addEventListener('mouseleave', this.onPointerLeave);
    window.addEventListener('resize', this.onResize);

    // Font loading observer to re-render once custom fonts arrive
    if (document.fonts) {
      document.fonts.ready.then(() => {
        this.renderTypographyTexture();
      });
    }
  }

  onPointerMove(e) {
    this.isHovering = true;
    let clientX, clientY;
    if (e.touches && e.touches.length > 0) {
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else {
      clientX = e.clientX;
      clientY = e.clientY;
    }

    // Convert to UV coordinates (0,0 bottom-left, 1,1 top-right)
    this.targetMouse.x = clientX / this.width;
    this.targetMouse.y = 1.0 - (clientY / this.height);
  }

  onPointerLeave() {
    this.isHovering = false;
    // Return lens gently toward center
    this.targetMouse.x = 0.5;
    this.targetMouse.y = 0.5;
  }

  onResize() {
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);

    const isMobile = this.width < 768;

    if (this.renderer) {
      this.renderer.setSize(this.width, this.height);
      this.renderer.setPixelRatio(this.dpr);
    }

    if (this.material) {
      this.material.uniforms.uResolution.value.set(this.width, this.height);
      this.material.uniforms.uRadius.value = isMobile ? 0.36 : 0.32;
      this.material.uniforms.uStrength.value = isMobile ? 0.28 : 0.38;
    }

    this.renderTypographyTexture();
  }

  /**
   * Called by GSAP to animate entrance reveal
   */
  setProgress(val) {
    this.progress = val;
    if (this.material) {
      this.material.uniforms.uProgress.value = val;
    }
  }

  animate() {
    this.rafId = requestAnimationFrame(this.animate);

    this.time += 0.015;

    // Organic idle drift when not actively interacting
    let targetX = this.targetMouse.x;
    let targetY = this.targetMouse.y;

    if (!this.isHovering) {
      targetX += Math.sin(this.time * 0.9) * 0.022;
      targetY += Math.cos(this.time * 0.7) * 0.015;
    }

    // Smooth inertia / lerp for mouse coordinates
    const lerpFactor = 0.065;
    this.currentMouse.x += (targetX - this.currentMouse.x) * lerpFactor;
    this.currentMouse.y += (targetY - this.currentMouse.y) * lerpFactor;

    if (this.material) {
      this.material.uniforms.uMouse.value.set(this.currentMouse.x, this.currentMouse.y);
      this.material.uniforms.uTime.value = this.time;
    }

    if (this.renderer && this.scene && this.camera) {
      this.renderer.render(this.scene, this.camera);
    }
  }

  destroy() {
    cancelAnimationFrame(this.rafId);
    window.removeEventListener('mousemove', this.onPointerMove);
    window.removeEventListener('touchmove', this.onPointerMove);
    window.removeEventListener('mouseleave', this.onPointerLeave);
    window.removeEventListener('resize', this.onResize);
    if (this.renderer) {
      this.renderer.dispose();
    }
  }
}
