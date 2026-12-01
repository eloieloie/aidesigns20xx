// Night flower valley: point-sprite flowers/leaves on a closed camera path, with bloom, RGB split and vignette.
(function () {
  const THREE = window.THREE;
  const TAU = Math.PI * 2;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  function rng(seed) {
    let s = seed >>> 0;
    return () => (s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296;
  }

  const POINT_VERT = /* glsl */ `
    attribute vec3 aColor;
    attribute vec4 aInfo; // type (0 flower, 1 leaf), size, phase, rotation
    uniform float uTime, uScale, uAspect, uDisperse, uIntro, uMouseAmt;
    uniform vec2 uMouse;
    varying vec3 vColor;
    varying float vAlpha, vType, vRot, vDisp;

    float hash(float n){ return fract(sin(n) * 43758.5453); }

    void main(){
      float type = aInfo.x;
      float ph = aInfo.z;
      vec3 p = position;

      float sway = type < 0.5 ? 0.2 : 0.09;
      p.x += sin(uTime * 1.1 + ph * 6.2831 + p.z * 0.07) * sway;
      p.z += cos(uTime * 0.9 + ph * 6.2831 + p.x * 0.05) * sway * 0.7;

      vec3 dir = vec3(hash(ph * 91.7) - 0.5, hash(ph * 37.3) * 0.7 + 0.1, hash(ph * 53.1) - 0.5);
      p += dir * uDisperse * (8.0 + hash(ph * 13.0) * 16.0);
      p += vec3(sin(uTime * 0.6 + ph * 40.0), cos(uTime * 0.5 + ph * 30.0) * 0.8, sin(uTime * 0.4 + ph * 20.0)) * uDisperse * 1.8;

      vec4 mv = modelViewMatrix * vec4(p, 1.0);
      float d = -mv.z;

      float bloom = type < 0.5 ? smoothstep(85.0, 16.0, d) : smoothstep(210.0, 70.0, d);
      float grow = type < 0.5 ? mix(0.1, 1.0, bloom) : bloom;
      float wave = clamp(uIntro * 1.9 - d / 140.0, 0.0, 1.0);
      float orb = 0.45 + 0.4 * hash(ph * 7.7);
      float size = mix(aInfo.y * grow, aInfo.y * orb, uDisperse) * wave;

      vec4 clip = projectionMatrix * mv;
      vec2 ndc = clip.xy / clip.w;
      vec2 dv = (ndc - uMouse) * vec2(uAspect, 1.0);
      float r = length(dv);
      vec2 nd = r > 1e-4 ? dv / r : vec2(0.0, 1.0);
      float fall = exp(-r * r * 7.0) * uMouseAmt;
      ndc += nd * fall * 0.42 * vec2(1.0 / uAspect, 1.0);
      float glow = exp(-r * r * 40.0) * uMouseAmt;
      clip.xy = ndc * clip.w;
      gl_Position = clip;

      float fog = exp(-d * 0.0105);
      float near = smoothstep(1.2, 4.5, d);
      float tw = 0.8 + 0.2 * sin(uTime * 2.0 + ph * 50.0);
      vColor = aColor * (1.0 + glow * 2.4) * tw;
      vAlpha = fog * near * (0.55 + glow * 0.6);
      vType = type;
      vRot = aInfo.w + (type > 0.5 ? sin(uTime * 0.6 + ph * 20.0) * 0.15 : uTime * 0.05);
      vDisp = uDisperse;
      gl_PointSize = clamp(size * uScale / d, 0.0, 200.0);
    }
  `;

  const POINT_FRAG = /* glsl */ `
    varying vec3 vColor;
    varying float vAlpha, vType, vRot, vDisp;

    void main(){
      vec2 p = gl_PointCoord * 2.0 - 1.0;
      float c = cos(vRot), s = sin(vRot);
      p = mat2(c, -s, s, c) * p;
      float r = length(p);
      float a;
      vec3 col = vColor;
      float orb = exp(-r * r * 5.0);
      if (vType < 0.5) {
        float ang = atan(p.y, p.x);
        float petal = 0.5 + 0.5 * cos(ang * 5.0);
        float edge = mix(0.4, 1.0, pow(petal, 0.8));
        float body = smoothstep(edge, edge - 0.28, r);
        float core = exp(-r * r * 14.0);
        a = body * 0.85 + core * 0.7;
        col = mix(col, vec3(1.0, 0.94, 0.82), core * 0.7);
        a = mix(a, orb, vDisp);
      } else {
        vec2 q = vec2(p.x * 2.4, p.y);
        float blade = smoothstep(1.0, 0.15, length(q));
        a = blade * 0.8;
        a = mix(a, orb, vDisp);
      }
      a *= vAlpha;
      if (a < 0.004) discard;
      gl_FragColor = vec4(col, a);
    }
  `;

  const DUST_VERT = /* glsl */ `
    attribute vec3 aSeed;
    uniform vec3 uCam;
    uniform float uTime, uScale, uDisperse;
    varying float vAlpha;
    void main(){
      vec3 B = vec3(70.0, 36.0, 70.0);
      vec3 w = uCam + (fract(aSeed - uCam / B + vec3(0.006, 0.012, 0.004) * uTime * (1.0 + uDisperse * 3.0)) - 0.5) * B;
      w.y = uCam.y + (fract(aSeed.y - uCam.y / B.y + uTime * 0.012) - 0.3) * B.y;
      vec4 mv = viewMatrix * vec4(w, 1.0);
      float d = -mv.z;
      gl_Position = projectionMatrix * mv;
      gl_PointSize = clamp(0.16 * uScale / max(d, 0.1), 1.4, 9.0);
      vAlpha = smoothstep(1.5, 5.0, d) * exp(-d * 0.03) * (0.5 + 0.5 * sin(uTime * 1.5 + aSeed.x * 60.0)) * (0.35 + uDisperse * 0.5);
    }
  `;

  const DUST_FRAG = /* glsl */ `
    varying float vAlpha;
    void main(){
      float r = length(gl_PointCoord * 2.0 - 1.0);
      float a = smoothstep(1.0, 0.0, r) * vAlpha;
      gl_FragColor = vec4(vec3(0.75, 0.85, 1.0), a);
    }
  `;

  const RAY_VERT = /* glsl */ `
    uniform vec3 uCenter;
    uniform vec2 uSize;
    uniform float uSlant;
    varying vec2 vUv;
    varying float vFade;
    void main(){
      vUv = uv;
      vec3 toCam = cameraPosition - uCenter;
      float len = length(toCam);
      toCam.y = 0.0;
      vec3 right = normalize(cross(vec3(0.0, 1.0, 0.0), toCam));
      vec3 wp = uCenter + right * (position.x * uSize.x + position.y * uSlant) + vec3(0.0, position.y * uSize.y, 0.0);
      vFade = smoothstep(8.0, 40.0, len) * exp(-len * 0.012);
      gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
    }
  `;

  const RAY_FRAG = /* glsl */ `
    uniform float uTime, uPhase;
    varying vec2 vUv;
    varying float vFade;
    void main(){
      float x = abs(vUv.x - 0.5) * 2.0;
      float side = pow(1.0 - x, 2.0);
      float top = pow(vUv.y, 1.3) * (1.0 - pow(vUv.y, 6.0) * 0.0);
      float flick = 0.75 + 0.25 * sin(uTime * 0.5 + uPhase);
      float a = side * top * vFade * flick * 0.085;
      gl_FragColor = vec4(0.55, 0.72, 1.0, a);
    }
  `;

  const FULL_VERT = `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`;

  const THRESH_FRAG = `
    uniform sampler2D tMap; varying vec2 vUv;
    void main(){
      vec3 c = texture2D(tMap, vUv).rgb;
      float l = max(max(c.r, c.g), c.b);
      gl_FragColor = vec4(c * smoothstep(0.28, 0.85, l), 1.0);
    }
  `;

  const COPY_FRAG = `uniform sampler2D tMap; varying vec2 vUv; void main(){ gl_FragColor = texture2D(tMap, vUv); }`;

  const BLUR_FRAG = `
    uniform sampler2D tMap; uniform vec2 uDir; varying vec2 vUv;
    void main(){
      vec3 s = texture2D(tMap, vUv).rgb * 0.227027;
      s += (texture2D(tMap, vUv + uDir * 1.0).rgb + texture2D(tMap, vUv - uDir * 1.0).rgb) * 0.1945946;
      s += (texture2D(tMap, vUv + uDir * 2.0).rgb + texture2D(tMap, vUv - uDir * 2.0).rgb) * 0.1216216;
      s += (texture2D(tMap, vUv + uDir * 3.0).rgb + texture2D(tMap, vUv - uDir * 3.0).rgb) * 0.054054;
      s += (texture2D(tMap, vUv + uDir * 4.0).rgb + texture2D(tMap, vUv - uDir * 4.0).rgb) * 0.016216;
      gl_FragColor = vec4(s, 1.0);
    }
  `;

  const COMP_FRAG = `
    uniform sampler2D tScene, tB1, tB2, tB3;
    uniform vec2 uRes;
    uniform float uTime, uSplit, uVig, uBloom, uFade;
    varying vec2 vUv;
    float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
    void main(){
      vec2 uv = vUv;
      vec2 c = uv - 0.5;
      float row = h21(vec2(floor(uv.y * uRes.y / 3.0), floor(uTime * 24.0)));
      vec2 o = c * uSplit + vec2((row - 0.5) * uSplit * 0.35, 0.0);
      vec3 col;
      col.r = texture2D(tScene, uv + o).r;
      col.g = texture2D(tScene, uv).g;
      col.b = texture2D(tScene, uv - o).b;
      vec3 bl = texture2D(tB1, uv).rgb * 0.55 + texture2D(tB2, uv).rgb * 0.7 + texture2D(tB3, uv).rgb * 0.9;
      col += bl * uBloom;
      col += mix(vec3(0.004, 0.006, 0.016), vec3(0.02, 0.035, 0.085), smoothstep(0.1, 1.0, uv.y)) * (1.0 - clamp(dot(col, vec3(0.5)), 0.0, 1.0));
      float len = length(c) * 1.414;
      col *= mix(0.12, 1.0, smoothstep(uVig, uVig - 0.6, len));
      col *= 1.0 - 0.28 * exp(-dot(c, c) * 7.0);
      col += (h21(uv * uRes + uTime) - 0.5) * 0.022;
      col = 1.0 - exp(-col * 1.35);
      gl_FragColor = vec4(col * uFade, 1.0);
    }
  `;

  class Valley {
    constructor(root, onLoaded, onIntroDone) {
      this.onLoaded = onLoaded;
      this.onIntroDone = onIntroDone;
      this.mount = root.querySelector('.js-canvas-container') || root;
      this.reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
      this.small = matchMedia('(max-width: 820px)').matches;

      const r = (this.renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: 'high-performance' }));
      r.setPixelRatio(Math.min(window.devicePixelRatio || 1, this.small ? 1.5 : 1.75));
      r.setClearColor(0x02040c, 1);
      this.mount.appendChild(r.domElement);

      this.scene = new THREE.Scene();
      this.camera = new THREE.PerspectiveCamera(58, 1, 0.1, 600);

      this.time = 0;
      this.u = 0.02;
      this.sv = 0;
      this.disperse = 0;
      this.dTarget = 0;
      this.intro = 0;
      this.introDone = false;
      this.frames = 0;
      this.mouse = new THREE.Vector2(0, 0);
      this.mouseS = new THREE.Vector2(0, 0);
      this.mouseAmt = 0;
      this.mouseAmtT = 0;
      this.speedNorm = 0;
      this.tmpA = new THREE.Vector3();
      this.tmpB = new THREE.Vector3();

      this.uniforms = {
        uTime: { value: 0 },
        uScale: { value: 800 },
        uAspect: { value: 1 },
        uDisperse: { value: 0 },
        uIntro: { value: 0 },
        uMouse: { value: new THREE.Vector2(10, 10) },
        uMouseAmt: { value: 0 },
        uCam: { value: new THREE.Vector3() },
      };

      this._buildPath();
      this._buildFlora();
      this._buildDust();
      this._buildRays();
      this._buildPost();
      this._bind();
      this._resize();

      this._last = performance.now();
      this._raf = requestAnimationFrame(this._tick);
    }

    _buildPath() {
      const pts = [];
      const N = 26;
      for (let i = 0; i < N; i++) {
        const th = (i / N) * TAU;
        const R = 170 * (1 + 0.16 * Math.sin(3 * th + 1) + 0.09 * Math.sin(5 * th + 2));
        const y = 7 * Math.sin(2 * th + 0.5) + 4 * Math.cos(3 * th + 1.3);
        pts.push(new THREE.Vector3(R * Math.cos(th), y, R * Math.sin(th)));
      }
      this.curve = new THREE.CatmullRomCurve3(pts, true);
      this.length = this.curve.getLength();
      this.S = 2400;
      this.samples = this.curve.getSpacedPoints(this.S);
    }

    _at(u, out) {
      u = ((u % 1) + 1) % 1;
      const f = u * this.S;
      const i = Math.floor(f);
      out.lerpVectors(this.samples[i], this.samples[i + 1], f - i);
      return out;
    }

    _buildFlora() {
      const rand = rng(20240611);
      const nFlower = this.small ? 11000 : 20000;
      const nLeaf = this.small ? 18000 : 38000;
      const n = nFlower + nLeaf;
      const pos = new Float32Array(n * 3);
      const col = new Float32Array(n * 3);
      const info = new Float32Array(n * 4);

      const petals = ['#ff4fa3', '#8a63ff', '#3fe0ff', '#ffb04a', '#ff6f6f', '#e9f2ff'].map((h) => new THREE.Color(h));
      const leaves = ['#0f8a6c', '#1cb88a', '#0d5d70', '#2a9d8f', '#176b4f'].map((h) => new THREE.Color(h));
      const p = new THREE.Vector3();
      const q = new THREE.Vector3();

      for (let i = 0; i < n; i++) {
        const leaf = i >= nFlower;
        const u = rand();
        this._at(u, p);
        this._at(u + 0.0012, q);
        let tx = q.x - p.x;
        let tz = q.z - p.z;
        const tl = Math.hypot(tx, tz) || 1;
        tx /= tl;
        tz /= tl;
        const side = rand() < 0.5 ? -1 : 1;
        const l = side * (1.1 + Math.pow(rand(), leaf ? 1.35 : 1.7) * (leaf ? 85 : 76));
        const x = p.x - tz * l;
        const z = p.z + tx * l;
        const ground = p.y + 0.0034 * l * l + 0.8 * Math.sin(x * 0.13) * Math.cos(z * 0.11) + 0.5 * Math.sin(x * 0.31 + z * 0.27);
        const h = leaf ? rand() * 0.55 : 0.5 + rand() * 1.8;
        pos.set([x, ground + h, z], i * 3);

        let c;
        if (leaf) {
          c = leaves[(rand() * leaves.length) | 0];
          const b = 0.35 + rand() * 0.5;
          col.set([c.r * b, c.g * b, c.b * b], i * 3);
        } else {
          const patch = Math.sin(u * 70 + l * 0.04) * 0.5 + 0.5;
          c = petals[Math.floor((patch + rand() * 0.4) * petals.length) % petals.length];
          const b = 0.75 + rand() * 0.55;
          col.set([c.r * b, c.g * b, c.b * b], i * 3);
        }
        info.set([leaf ? 1 : 0, leaf ? 0.5 + rand() * 0.6 : 0.55 + rand() * 0.75, rand(), rand() * TAU], i * 4);
      }

      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      g.setAttribute('aColor', new THREE.BufferAttribute(col, 3));
      g.setAttribute('aInfo', new THREE.BufferAttribute(info, 4));
      const m = new THREE.ShaderMaterial({
        uniforms: this.uniforms,
        vertexShader: POINT_VERT,
        fragmentShader: POINT_FRAG,
        transparent: true,
        depthWrite: false,
        depthTest: false,
        blending: THREE.AdditiveBlending,
      });
      this.flora = new THREE.Points(g, m);
      this.flora.frustumCulled = false;
      this.scene.add(this.flora);
    }

    _buildDust() {
      const rand = rng(77);
      const n = this.small ? 700 : 1500;
      const seed = new Float32Array(n * 3);
      for (let i = 0; i < n * 3; i++) seed[i] = rand();
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3));
      g.setAttribute('aSeed', new THREE.BufferAttribute(seed, 3));
      const m = new THREE.ShaderMaterial({
        uniforms: this.uniforms,
        vertexShader: DUST_VERT,
        fragmentShader: DUST_FRAG,
        transparent: true,
        depthWrite: false,
        depthTest: false,
        blending: THREE.AdditiveBlending,
      });
      this.dust = new THREE.Points(g, m);
      this.dust.frustumCulled = false;
      this.scene.add(this.dust);
    }

    _buildRays() {
      const rand = rng(5150);
      const geo = new THREE.PlaneGeometry(1, 1);
      geo.translate(0, 0.5, 0);
      const p = new THREE.Vector3();
      const q = new THREE.Vector3();
      const count = 22;
      for (let i = 0; i < count; i++) {
        const u = (i + rand() * 0.6) / count;
        this._at(u, p);
        this._at(u + 0.0012, q);
        let tx = q.x - p.x;
        let tz = q.z - p.z;
        const tl = Math.hypot(tx, tz) || 1;
        tx /= tl;
        tz /= tl;
        const l = (rand() < 0.5 ? -1 : 1) * (6 + rand() * 30);
        const x = p.x - tz * l;
        const z = p.z + tx * l;
        const base = p.y + 0.0034 * l * l;
        const m = new THREE.ShaderMaterial({
          uniforms: {
            uTime: this.uniforms.uTime,
            uPhase: { value: rand() * TAU },
            uCenter: { value: new THREE.Vector3(x, base - 2, z) },
            uSize: { value: new THREE.Vector2(5 + rand() * 7, 45 + rand() * 25) },
            uSlant: { value: (rand() - 0.5) * 30 },
          },
          vertexShader: RAY_VERT,
          fragmentShader: RAY_FRAG,
          transparent: true,
          depthWrite: false,
          depthTest: false,
          side: THREE.DoubleSide,
          blending: THREE.AdditiveBlending,
        });
        const mesh = new THREE.Mesh(geo, m);
        mesh.frustumCulled = false;
        this.scene.add(mesh);
      }
    }

    _buildPost() {
      this.quadCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
      this.quadScene = new THREE.Scene();
      this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2));
      this.quad.frustumCulled = false;
      this.quadScene.add(this.quad);

      const mk = (frag, uniforms) =>
        new THREE.ShaderMaterial({ vertexShader: FULL_VERT, fragmentShader: frag, uniforms, depthTest: false, depthWrite: false });
      this.mThresh = mk(THRESH_FRAG, { tMap: { value: null } });
      this.mCopy = mk(COPY_FRAG, { tMap: { value: null } });
      this.mBlur = mk(BLUR_FRAG, { tMap: { value: null }, uDir: { value: new THREE.Vector2() } });
      this.mComp = mk(COMP_FRAG, {
        tScene: { value: null },
        tB1: { value: null },
        tB2: { value: null },
        tB3: { value: null },
        uRes: { value: new THREE.Vector2(1, 1) },
        uTime: this.uniforms.uTime,
        uSplit: { value: 0.0015 },
        uVig: { value: 1.1 },
        uBloom: { value: 1.0 },
        uFade: { value: 0 },
      });
    }

    _makeTargets(w, h) {
      const opts = { minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, format: THREE.RGBAFormat, depthBuffer: false };
      if (this.rts) Object.values(this.rts).forEach((t) => t.dispose());
      const t = (div) => new THREE.WebGLRenderTarget(Math.max(2, (w / div) | 0), Math.max(2, (h / div) | 0), opts);
      this.rts = { scene: t(1), a1: t(2), b1: t(2), a2: t(4), b2: t(4), a3: t(8), b3: t(8) };
    }

    _bind() {
      this._tick = this._tick.bind(this);

      this._onResize = () => this._resize();
      window.addEventListener('resize', this._onResize);

      this._onMove = (e) => {
        this.mouse.set((e.clientX / innerWidth) * 2 - 1, -((e.clientY / innerHeight) * 2 - 1));
        this.mouseAmtT = 1;
      };
      this._onLeave = (e) => {
        if (!e.relatedTarget) this.mouseAmtT = 0;
      };
      window.addEventListener('pointermove', this._onMove, { passive: true });
      document.addEventListener('mouseout', this._onLeave);

      const WHEEL = 0.00012;
      this._onWheel = (e) => {
        const dy = e.deltaMode === 1 ? e.deltaY * 33 : e.deltaY;
        this.sv = clamp(this.sv + dy * WHEEL, -0.07, 0.07);
      };
      window.addEventListener('wheel', this._onWheel, { passive: true });

      this._touchY = null;
      window.addEventListener(
        'touchstart',
        (e) => {
          this._touchY = e.touches[0].clientY;
        },
        { passive: true }
      );
      window.addEventListener(
        'touchmove',
        (e) => {
          const y = e.touches[0].clientY;
          if (this._touchY != null) this.sv = clamp(this.sv + (this._touchY - y) * WHEEL * 20, -0.07, 0.07);
          this._touchY = y;
        },
        { passive: true }
      );
      window.addEventListener('touchend', () => (this._touchY = null), { passive: true });
    }

    _resize() {
      const w = innerWidth;
      const h = innerHeight;
      this.renderer.setSize(w, h);
      this.camera.aspect = w / h;
      this.camera.fov = w / h < 0.8 ? 70 : 58;
      this.camera.updateProjectionMatrix();
      const buf = this.renderer.getDrawingBufferSize(new THREE.Vector2());
      this._makeTargets(buf.x, buf.y);
      this.uniforms.uScale.value = buf.y / (2 * Math.tan((this.camera.fov * Math.PI) / 360));
      this.uniforms.uAspect.value = w / h;
      this.mComp.uniforms.uRes.value.copy(buf);
    }

    startHoverTransition() {
      this.dTarget = 1;
      if (window.FernAudio) window.FernAudio.setMuffled(true);
    }

    stopHoverTransition() {
      this.dTarget = 0;
      if (window.FernAudio) window.FernAudio.setMuffled(false);
    }

    _pass(mat, target) {
      this.quad.material = mat;
      this.renderer.setRenderTarget(target);
      this.renderer.render(this.quadScene, this.quadCam);
    }

    _blur(level) {
      const a = this.rts['a' + level];
      const b = this.rts['b' + level];
      const m = this.mBlur;
      m.uniforms.tMap.value = a.texture;
      m.uniforms.uDir.value.set(1 / a.width, 0);
      this._pass(m, b);
      m.uniforms.tMap.value = b.texture;
      m.uniforms.uDir.value.set(0, 1 / a.height);
      this._pass(m, a);
    }

    _tick() {
      this._raf = requestAnimationFrame(this._tick);
      const now = performance.now();
      const dt = Math.min(0.05, (now - this._last) / 1000);
      this._last = now;
      this.time += dt;
      this.frames++;

      if (this.frames > 2 && this.onLoaded) {
        const cb = this.onLoaded;
        this.onLoaded = null;
        setTimeout(cb, 400);
        this._loadedAt = this.time;
      }
      if (this._loadedAt != null) this.intro = clamp((this.time - this._loadedAt) / 3.4, 0, 1);

      const U = this.uniforms;
      this.disperse += (this.dTarget - this.disperse) * (1 - Math.exp(-dt * 1.7));
      const stop = 1 - this.disperse;
      this.sv *= Math.exp(-dt / 0.6);
      const idle = this.reduced ? 0.0022 : 0.0056;
      const v = (idle + this.sv) * stop;
      this.u = (((this.u + v * dt) % 1) + 1) % 1;
      this.speedNorm += (clamp((Math.abs(v) * this.length) / 40, 0, 1) - this.speedNorm) * (1 - Math.exp(-dt * 3));

      this.mouseS.lerp(this.mouse, 1 - Math.exp(-dt * 6));
      this.mouseAmt += (this.mouseAmtT - this.mouseAmt) * (1 - Math.exp(-dt * 4));

      const cam = this.camera;
      this._at(this.u, this.tmpA);
      this._at(this.u + 0.014, this.tmpB);
      cam.position.copy(this.tmpA);
      cam.position.y += 2.9 + Math.sin(this.time * 0.7) * 0.12;
      this.tmpB.y += 1.0;
      cam.lookAt(this.tmpB);
      cam.rotateY(-this.mouseS.x * 0.1);
      cam.rotateX(this.mouseS.y * 0.06);
      cam.updateMatrixWorld();

      U.uTime.value = this.time;
      U.uDisperse.value = this.disperse;
      U.uIntro.value = this.intro;
      U.uMouse.value.copy(this.mouseS);
      U.uMouseAmt.value = this.mouseAmt;
      U.uCam.value.copy(cam.position);

      const r = this.renderer;
      r.setRenderTarget(this.rts.scene);
      r.clear();
      r.render(this.scene, cam);

      const T = this.rts;
      this.mThresh.uniforms.tMap.value = T.scene.texture;
      this._pass(this.mThresh, T.a1);
      this._blur(1);
      this.mCopy.uniforms.tMap.value = T.a1.texture;
      this._pass(this.mCopy, T.a2);
      this._blur(2);
      this.mCopy.uniforms.tMap.value = T.a2.texture;
      this._pass(this.mCopy, T.a3);
      this._blur(3);

      const c = this.mComp.uniforms;
      c.tScene.value = T.scene.texture;
      c.tB1.value = T.a1.texture;
      c.tB2.value = T.a2.texture;
      c.tB3.value = T.a3.texture;
      c.uSplit.value = 0.0012 + this.speedNorm * 0.0035 + this.disperse * 0.0015;
      c.uVig.value = 1.15 - this.speedNorm * 0.32;
      c.uBloom.value = 1.0 + this.disperse * 0.5;
      c.uFade.value = clamp(this.intro * 3, 0, 1);
      this._pass(this.mComp, null);

      if (this.intro >= 1) {
        if (!this.introDone) this.introDone = true;
        if (this.onIntroDone) this.onIntroDone();
      }
    }
  }

  window.FernValley = Valley;
})();
