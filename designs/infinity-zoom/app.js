/* AERIS Sky Homes — single-pass recursive WebGL2 zoom through a ring of 33 photographs */
(function(){
  "use strict";

  var PROXY = "https://images.higgs.ai/?default=1&output=webp&url=";

  var BASE_URLS = [
    "https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261127_103446_39e5a1bc-2fa3-48d5-aca2-a97e1a815f3c.c4e94cc146d2bd7587499732b90e3a48c6e6bf4eda81f4b94c1fbc11d1091133.png",
    "https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261127_103440_b28d0ac0-0910-4f65-b668-d4bead225635.ae3366e27f4bd0f5691e803b2db940b2de607c9ef66debcc00a132d3439c68eb.png",
    "https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261127_103431_99a9afa1-01cb-4840-aad7-826a42cbdca4.8d2575e36404ef67ab4c740df8fab43a4ab592e17fa60c5f0c61754a92151584.png",
    "https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261127_103423_26f27d31-ec6d-43d8-9693-74718fc3dc21.c0e8028a5e1a7932c7d5716afd6e325b214bf37e613ee9d7f902fdcbb1804e27.png",
    "https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261127_103415_609887b7-dde0-4583-a14b-ba58b7be63c7.449711641320bf42bdb79b0f42f47568b22911a3dcf154028de8af86e34eb3ae.png",
    "https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261127_103409_1673393f-ca7b-43a8-9cc5-d94b67b36524.f72ce73207e157336b216f5620f437129ee5502d0bc4f8f82c28ac20f49ba471.png",
    "https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261127_102504_9eb4d1f7-b5ce-4c86-b953-9b9d9f4c1b26.0bdd8a1a3b8a34791211c38c9187ba9813ba6709dd31009cb92053db315871e8.png",
    "https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261127_103401_c60a4fd1-b56c-4e70-b4ec-8f8d10eb5e78.6ba8af55c6b59d1142294bddb1b26efc7ab3b08b08db4339f8a65038553bf88e.png",
    "https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261127_103353_3d928954-7c51-4e5b-b69c-53a088732844.9291bd559803c3f14e9454d749180306ef620f1a8ecdb260d2c3c201a1647d3f.png",
    "https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261127_103346_2f9425fe-8f9f-4fcc-92c8-ff52e32a0fc5.b2d601c7813d50e33abe2983722ed2d3db7855a5495cd29c62c7b30975826580.png",
    "https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261127_103341_d3c9bbae-afb7-4858-9d45-0d2966f5a494.77e889da7fa02ef020ce490799f7c168d77b41a7539742dfbf83355dbeee3329.png",
    "https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261127_103334_00750ec4-99ed-4b5e-a538-550060a67502.041b258acf4a373dfbe53c5ac44a654dcd80383d29c7939abf345519b40901ad.png",
    "https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261127_103328_5a5f7ff9-f244-4e6d-9875-728ec5388c05.0cb20612a8c336cb197200088b1c3589f7fb6b522fa6355201a35a5516983d1f.png",
    "https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261127_103321_c14b5a5c-82b6-48a0-89d6-7f84708e7e04.aa8d0acc27b9dae373c13c542bed30a5aaaa5b69332244d10208d0fc60c47c49.png",
    "https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261127_103315_e3640c3e-4a2e-4e6f-8254-16efdc1ff463.8716d8af271b7f31ae7de1345b2a7df5c90defc08410746e44b3bab85ce1bab1.png",
    "https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261127_103307_a41621af-980c-4180-9232-e2fd9e3119e0.ed3c1bda28948abd99586c0602520bb8ad8cb91ae00aa2bba1f0ee631ba086dd.png",
    "https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261127_103302_3256e3b1-c800-4a6c-95ad-eacaedc5b44b.6156a6d7066f14ce859f11559ab80dda1ee8d3b7ddbda19f96d7a60076e9e765.png",
    "https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261127_103255_4a21f703-5572-4505-aaba-5ab6333c00d9.27ef53e9b4199e349b17d9325b049ee646599e1fd6fa536185a6e09107a7c32a.png",
    "https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261127_103249_5386266d-8f7e-4c97-94fc-b062cefcfa59.8faffc69f496e4debdd710671edc619532e9d0ffcf0af30af5cb6d4527b1ad4f.png",
    "https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261127_103243_ad090375-a654-4851-83b4-b26b90eb27a9.c20bc1fa80f64f1ad336ecccdf5310128a82e4bb437c0e94f17d511bcc4e274f.png",
    "https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261127_103236_99475e3a-d4ab-47ca-9945-f4b21aafe62e.065f0039bffc1ab74730bf462418842af5a34e2fbae61f527a125293107a4569.png",
    "https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261127_103223_6002d5b4-d51c-450c-87c1-44d5090bc5d4.9bc66429a612d621eb0c41221100b8027d8db0231bfbf6056d632f6ca8e9207c.png",
    "https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261127_103216_3b404b5b-581b-417d-a05a-26545aa2f8bb.563cae22dc1bdb146848414e5136f84b815a9878b2091c7c6bc916b8740cb5e0.png",
    "https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261127_103209_4170fd84-8e5c-47c9-b789-1f2d154d103a.f2e0f08b4230f4dbc7b8fc250295c9d88495baaddfd53a725369554cf5bc02b4.png",
    "https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261127_103203_50a076f1-d8f7-40e4-ab36-0eb82f5fdbc9.116cbbde90a17ede5704100456896343237b0cda7696310feb04d9e04f9975c5.png",
    "https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261127_103155_bc51a92b-9f5f-4af0-9fc6-84abfc30e1ca.24a7e1cea248c88bd56419b7619ce1db324349720799128b47a9a1898e0b1fa9.png",
    "https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261127_103149_9c415bc5-709e-42e1-9ad3-5266a1a14cc6.cec9755c9e7b73f9212092dbbc0716c591380b7ea6d1a1d7aed4cff9d0ad6225.png",
    "https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261127_103140_fce451c0-31d1-43c6-899f-b186b84224e3.b6b486a4dd3f5e09b0985d77506799e516b8871ada3a991c752678b0677158b7.png",
    "https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261127_103134_58cdac9d-4ee1-404d-9d77-da1eec44a0b5.cfa4454e6b5afeddc7d0ca0f7b2fd783ac703d8846c7531c5803181ab0788e46.png",
    "https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261127_103127_bb602cee-b9e9-4d89-9923-d93125f25a0b.75fd6e7123b61ba4f43dd4548837cf87a5461c4262b8e910d0c0fc5a32b55060.png",
    "https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261127_103116_5b7a60c4-e3a1-4f13-82fc-37c5a6da17fd.afd28714cdcf654ce94fcc08e1f121975f0492bdcc64ee5e22f49a1d8c8ed594.png",
    "https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261127_103107_57e9046f-b610-4bb7-9c04-b3913e47664c.b7fd69581b6795aa6e08d328111a4aa018e06a529704855abd447603fa5b6a41.png",
    "https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261127_103100_88dafdaa-1c9d-4ecd-a103-c126598e53c1.64513799efced4d90c8377d5a497ba892f84b488a6851ee64127e6a07b6501ae.png"
  ];

  var N = 33;

  var META = [
    {title:"Open Water", line:"The city on the horizon", h:3},
    {title:"The Bay", line:"Skyline at golden hour", h:14},
    {title:"The Waterfront", line:"Riverside promenade", h:46},
    {title:"AERIS Tower", line:"52 floors of sky homes", h:150},
    {title:"The Crown", line:"Rooftop terrace, level 52", h:234},
    {title:"Infinity Pool", line:"Heated, 25 m, level 52", h:212},
    {title:"Pool Pavilion", line:"Sliding glass front", h:212},
    {title:"Sky Lounge", line:"Double-aspect living", h:212},
    {title:"Travertine Portal", line:"Lounge to dining", h:212},
    {title:"Dining Room", line:"A table for twelve", h:212},
    {title:"Bronze Doors", line:"Dining to gallery", h:212},
    {title:"The Gallery", line:"Art corridor", h:212},
    {title:"Library Door", line:"Bronze-edged stone", h:212},
    {title:"The Library", line:"Walnut shelving", h:212},
    {title:"Suite Door", line:"Library to suite", h:212},
    {title:"Primary Suite", line:"West-facing bedroom", h:212},
    {title:"The Balcony", line:"Open to the valley", h:212},
    {title:"The Valley", line:"Hills beyond the river", h:204},
    {title:"The Hills", line:"Vineyards and cypress", h:168},
    {title:"Hilltop Estate", line:"Cypress-lined drive", h:96},
    {title:"Villa Aeris", line:"Stone, oak and olive", h:44},
    {title:"Front Door", line:"Oak, three metres tall", h:42},
    {title:"Entrance Hall", line:"Limestone and iron", h:42},
    {title:"Courtyard Door", line:"Hall to courtyard", h:42},
    {title:"The Courtyard", line:"Reflecting pool", h:42},
    {title:"The Loggia", line:"Jasmine and lantern light", h:42},
    {title:"Garden Salon", line:"Vaulted plaster ceiling", h:42},
    {title:"Garden Doors", line:"Steel and glass", h:42},
    {title:"Terraced Garden", line:"Steps down to the water", h:30},
    {title:"The Jetty", line:"Lantern-lit timber", h:4},
    {title:"Water Pavilion", line:"Glass on the water", h:3},
    {title:"Pavilion Lounge", line:"Timber and linen", h:3},
    {title:"Sea Window", line:"Open to the horizon", h:3}
  ];

  var CHAPTERS = [
    { label:"01 · THE TOWER", h1:"Fall Into", h2:"the Sky", from:1, to:17 },
    { label:"02 · THE HILLS", h1:"Follow", h2:"the Light", from:18, to:21 },
    { label:"03 · THE VILLA", h1:"Every Door", h2:"Stands Open", from:22, to:28 },
    { label:"04 · THE SHORE", h1:"Arrive at", h2:"the Water", from:29, to:33 }
  ];

  var WATER = {
    1: { top:0.59, hw:1.0, widen:0.0 },
    2: { top:0.675, hw:1.0, widen:0.0 },
    3: { top:0.835, hw:1.0, widen:0.0 },
    6: { top:0.735, hw:0.24, widen:1.05 }
  };

  function urlFor(idx, size, q){
    // idx is 1-based picture number
    return PROXY + BASE_URLS[idx-1] + "&w=" + size + "&q=" + q;
  }
  function wrapIdx(i){ return ((i-1) % N + N) % N + 1; }

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---------------- WebGL setup ----------------
  var canvas = document.getElementById("gl");
  var gl = canvas.getContext("webgl2", { antialias:true, alpha:false, powerPreference:"high-performance" });
  if (!gl){
    document.getElementById("loader").innerHTML = '<p style="font-family:sans-serif">WebGL2 is required to view this page.</p>';
    return;
  }

  var VERT = `#version 300 es
  in vec2 aPos;
  out vec2 vUv;
  void main(){
    vUv = aPos * 0.5 + 0.5;
    gl_Position = vec4(aPos, 0.0, 1.0);
  }`;

  var FRAG = `#version 300 es
  precision highp float;
  in vec2 vUv;
  out vec4 outColor;

  uniform sampler2D uTex0;
  uniform sampler2D uTex1;
  uniform sampler2D uTex2;
  uniform float uHasTex1;
  uniform float uHasTex2;
  uniform float uF;          // fractional position 0..1
  uniform vec2 uRes;
  uniform float uBias;       // mip bias

  uniform float uWaterOn0;
  uniform vec4 uWaterRect0; // top, halfw, widen, unused
  uniform float uTime;

  vec2 centeredUV(vec2 uv, float scale){
    // uv in 0..1, centered zoom: picture occupies full square at scale 1, "scale" > 1 means zoomed further in appears bigger
    vec2 c = vec2(0.5);
    return (uv - c) / scale + c;
  }

  float edgeFade(vec2 uv, float margin){
    float dx = min(uv.x, 1.0-uv.x);
    float dy = min(uv.y, 1.0-uv.y);
    float d = min(dx, dy);
    float t = clamp(d / margin, 0.0, 1.0);
    // smooth ease
    return t*t*(3.0-2.0*t);
  }

  void main(){
    vec2 uv = vUv;
    // aspect-correct square mapping is handled by host via uRes/vertex already square-fit

    // Picture k (back), scaled by 2^f ; occupies full frame at f=0 enlarging as f -> 1
    float scale0 = pow(2.0, uF);
    vec2 uv0 = centeredUV(uv, scale0);
    vec3 col = texture(uTex0, uv0).rgb;

    // Picture k+1 drawn over middle quarter-area (half size) of picture k's frame,
    // i.e. at scale0 * 2
    float scale1 = scale0 * 2.0;
    vec2 uv1 = centeredUV(uv, scale1);
    if (uHasTex1 > 0.5 && all(greaterThanEqual(uv1, vec2(0.0))) && all(lessThanEqual(uv1, vec2(1.0)))){
      vec3 c1 = texture(uTex1, uv1).rgb;
      float margin = 0.03;
      float fade = edgeFade(uv1, margin);
      // first overlay's edge closes to nothing as f goes 0.72->1
      float close = clamp((uF - 0.72) / (1.0 - 0.72), 0.0, 1.0);
      close = close*close*(3.0-2.0*close);
      float a = mix(fade, 1.0, close);
      col = mix(col, c1, a);
    }

    // Picture k+2 at quarter size
    float scale2 = scale0 * 4.0;
    vec2 uv2 = centeredUV(uv, scale2);
    if (uHasTex2 > 0.5 && all(greaterThanEqual(uv2, vec2(0.0))) && all(lessThanEqual(uv2, vec2(1.0)))){
      vec3 c2 = texture(uTex2, uv2).rgb;
      float margin2 = 0.03;
      float fade2 = edgeFade(uv2, margin2);
      col = mix(col, c2, fade2);
    }

    outColor = vec4(col, 1.0);
  }`;

  function compile(src, type){
    var s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)){
      console.error(gl.getShaderInfoLog(s));
    }
    return s;
  }
  var prog = gl.createProgram();
  gl.attachShader(prog, compile(VERT, gl.VERTEX_SHADER));
  gl.attachShader(prog, compile(FRAG, gl.FRAGMENT_SHADER));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) console.error(gl.getProgramInfoLog(prog));
  gl.useProgram(prog);

  var quad = new Float32Array([-1,-1, 1,-1, -1,1, 1,1]);
  var vbo = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
  gl.bufferData(gl.ARRAY_BUFFER, quad, gl.STATIC_DRAW);
  var aPos = gl.getAttribLocation(prog, "aPos");
  gl.enableVertexAttribArray(aPos);
  gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

  var U = {
    tex0: gl.getUniformLocation(prog, "uTex0"),
    tex1: gl.getUniformLocation(prog, "uTex1"),
    tex2: gl.getUniformLocation(prog, "uTex2"),
    has1: gl.getUniformLocation(prog, "uHasTex1"),
    has2: gl.getUniformLocation(prog, "uHasTex2"),
    f: gl.getUniformLocation(prog, "uF"),
    res: gl.getUniformLocation(prog, "uRes"),
    bias: gl.getUniformLocation(prog, "uBias"),
    time: gl.getUniformLocation(prog, "uTime")
  };
  gl.uniform1i(U.tex0, 0);
  gl.uniform1i(U.tex1, 1);
  gl.uniform1i(U.tex2, 2);

  // ---------------- Texture management ----------------
  var textures = {}; // idx -> {tex, size, loading, loadedSize}
  var placeholderTex = null;

  function makePlaceholder(){
    var tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([13,20,32,255]));
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    return tex;
  }
  placeholderTex = makePlaceholder();

  function getEntry(idx){
    if (!textures[idx]) textures[idx] = { tex: placeholderTex, size:0, loading:false, img:null };
    return textures[idx];
  }

  function uploadImage(idx, img, size){
    var entry = getEntry(idx);
    if (entry.size >= size) return; // already have equal or better
    var tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    var old = entry.tex;
    entry.tex = tex; entry.size = size;
    if (old && old !== placeholderTex) gl.deleteTexture(old);
  }

  var loadQueue = [];
  var activeLoads = 0;
  var MAX_CONCURRENT_SHARP = 3;

  function requestLoad(idx, size, quality, priority){
    var entry = getEntry(idx);
    if (entry.size >= size) return;
    if (entry.loading === size) return;
    loadQueue.push({ idx:idx, size:size, quality:quality, priority:priority||0 });
  }

  function processQueue(){
    loadQueue.sort(function(a,b){ return b.priority - a.priority; });
    while (activeLoads < MAX_CONCURRENT_SHARP && loadQueue.length){
      var job = loadQueue.shift();
      var entry = getEntry(job.idx);
      if (entry.size >= job.size) continue;
      activeLoads++;
      entry.loading = job.size;
      var img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = function(){
        activeLoads--;
        entry.loading = false;
        uploadImage(job.idx, img, job.size);
        onImageLoaded();
        processQueue();
      };
      img.onerror = function(){
        activeLoads--;
        entry.loading = false;
        processQueue();
      };
      img.src = urlFor(job.idx, job.size, job.quality);
    }
  }

  // ---------------- Loader progress (all 33 at 512px before open) ----------------
  var loaded512 = 0;
  var opened = false;
  function onImageLoaded(){
    updateLoaderUi();
  }
  function updateLoaderUi(){
    var pct = Math.min(100, Math.round(loaded512 / N * 100));
    var fillEl = document.getElementById("loader-fill");
    if (fillEl) fillEl.style.width = pct + "%";
    if (loaded512 >= N && !opened){
      opened = true;
      openPage();
    }
  }

  for (var i=1;i<=N;i++){
    (function(idx){
      var img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = function(){ uploadImage(idx, img, 512); loaded512++; updateLoaderUi(); };
      img.onerror = function(){ loaded512++; updateLoaderUi(); };
      img.src = urlFor(idx, 512, 72);
    })(i);
  }
  // Safety: open after 8s regardless
  setTimeout(function(){ if (!opened){ opened = true; openPage(); } }, 8000);

  function openPage(){
    var loader = document.getElementById("loader");
    loader.classList.add("done");
    setTimeout(function(){ loader.style.display = "none"; }, 1000);
    ["nav-el","wordmark-el","chapter-el","cards-el","ruler-el"].forEach(function(id, i){
      setTimeout(function(){ document.getElementById(id).classList.add("show"); }, 150 + i*90);
    });
  }

  // ---------------- Movement state ----------------
  var T = 4.1;
  var speed = 0;
  var DRIFT = 0.085;
  var driftDir = 1;
  var paused = false;
  var lastPushTime = 0;

  function clamp(v,a,b){ return Math.max(a, Math.min(b, v)); }

  var dismissedHint = false;
  function dismissHint(){
    if (dismissedHint) return;
    dismissedHint = true;
    document.getElementById("scroll-hint").classList.add("hidden");
  }

  window.addEventListener("wheel", function(e){
    dismissHint();
    e.preventDefault();
    var dy = clamp(e.deltaY, -240, 240);
    var mode = e.deltaMode;
    if (mode === 1) dy *= 16; // line mode -> approx px
    else if (mode === 2) dy *= window.innerHeight;
    dy = clamp(dy, -240, 240);
    speed += dy * 0.0022;
    lastPushTime = performance.now();
    if (dy !== 0) driftDir = dy > 0 ? 1 : -1;
  }, { passive:false });

  var dragging = false, lastY = 0;
  function pointerDown(e){
    dismissHint();
    dragging = true;
    lastY = e.touches ? e.touches[0].clientY : e.clientY;
    canvas.style.cursor = "grabbing";
  }
  function pointerMove(e){
    if (!dragging) return;
    var y = e.touches ? e.touches[0].clientY : e.clientY;
    var dy = lastY - y; // dragged upward (y decreases) => positive dy
    lastY = y;
    speed += dy * 0.008;
    lastPushTime = performance.now();
    if (dy !== 0) driftDir = dy > 0 ? 1 : -1;
  }
  function pointerUp(){
    dragging = false;
    canvas.style.cursor = "grab";
  }
  canvas.style.cursor = "grab";
  canvas.addEventListener("mousedown", pointerDown);
  window.addEventListener("mousemove", pointerMove);
  window.addEventListener("mouseup", pointerUp);
  canvas.addEventListener("touchstart", function(e){ pointerDown(e); }, { passive:true });
  window.addEventListener("touchmove", function(e){ pointerMove(e); dismissHint(); }, { passive:true });
  window.addEventListener("touchend", pointerUp);

  window.addEventListener("keydown", function(e){
    if (e.key === "ArrowDown" || e.key === "PageDown"){
      dismissHint(); speed += 0.9; lastPushTime = performance.now(); driftDir = 1; e.preventDefault();
    } else if (e.key === "ArrowUp" || e.key === "PageUp"){
      dismissHint(); speed -= 0.9; lastPushTime = performance.now(); driftDir = -1; e.preventDefault();
    } else if (e.key === " "){
      paused = !paused; e.preventDefault();
    }
  });

  document.getElementById("next-arrow").addEventListener("click", function(){
    dismissHint();
    speed += 1.5; lastPushTime = performance.now(); driftDir = 1;
  });

  // ---------------- UI update ----------------
  var currentChapterIdx = -1;
  function pictureToChapter(pic){
    for (var c=0;c<CHAPTERS.length;c++){
      if (pic >= CHAPTERS[c].from && pic <= CHAPTERS[c].to) return c;
    }
    return 0;
  }

  function updateHeadline(chapterIdx){
    if (chapterIdx === currentChapterIdx) return;
    currentChapterIdx = chapterIdx;
    var ch = CHAPTERS[chapterIdx];
    var label = document.getElementById("chapter-label");
    var hl1 = document.getElementById("hl1"), hl2 = document.getElementById("hl2");
    if (reduced){
      label.textContent = ch.label; hl1.textContent = ch.h1; hl2.textContent = ch.h2;
      return;
    }
    label.style.transition = "opacity .3s";
    label.style.opacity = "0";
    hl1.parentElement.querySelectorAll('span').length; // noop
    [hl1, hl2].forEach(function(s){ s.style.transform = "translateY(100%)"; });
    setTimeout(function(){
      label.textContent = ch.label;
      hl1.textContent = ch.h1; hl2.textContent = ch.h2;
      [hl1, hl2].forEach(function(s){ s.style.transform = "translateY(-100%)"; s.style.transition = "none"; });
      requestAnimationFrame(function(){
        requestAnimationFrame(function(){
          hl1.style.transition = "transform .8s cubic-bezier(.77,0,.18,1)";
          hl2.style.transition = "transform .8s cubic-bezier(.77,0,.18,1) 60ms";
          hl1.style.transform = "translateY(0)";
          hl2.style.transform = "translateY(0)";
          label.style.opacity = "1";
        });
      });
    }, 820);
  }

  var rulerBuilt = false;
  function buildRuler(){
    if (rulerBuilt) return; rulerBuilt = true;
    var ticks = document.getElementById("ruler-ticks");
    var html = "";
    for (var m=0; m<=240; m+=10){
      var isLong = m % 60 === 0;
      var pct = 100 - (m/240*100);
      html += '<div class="tick" style="top:' + pct + '%">';
      if (isLong) html += '<span class="lbl">' + m + ' m</span>';
      html += '<span class="mark" style="width:' + (isLong?12:6) + 'px"></span></div>';
    }
    ticks.innerHTML = html;
  }
  buildRuler();

  function updateRulerDot(heightM){
    var pct = 100 - clamp(heightM/240*100, 0, 100);
    document.getElementById("ruler-dot").style.top = pct + "%";
  }

  var lastNextIdx = -1;
  function updateCards(k, f){
    var nextPic = wrapIdx(k+1);
    if (nextPic !== lastNextIdx){
      lastNextIdx = nextPic;
      var meta = META[nextPic-1];
      document.getElementById("next-thumb").src = urlFor(nextPic, 512, 72);
      document.getElementById("next-thumb").alt = meta.title;
      document.getElementById("next-title").textContent = meta.title;
      document.getElementById("next-line").textContent = meta.line;
    }
    var hCur = META[wrapIdx(k)-1].h;
    var hNext = META[nextPic-1].h;
    var height = hCur + (hNext-hCur)*f;
    var numEl = document.getElementById("height-num");
    numEl.innerHTML = Math.round(height) + "<small>m</small>";
    updateRulerDot(height);
  }

  // ---------------- Resolution management ----------------
  function dpr(){
    var d = Math.min(2, window.devicePixelRatio || 1);
    while ((canvas.clientWidth*d) * (canvas.clientHeight*d) > 9.5e6 && d > 0.5) d -= 0.25;
    return d;
  }
  function resize(){
    var d = dpr();
    var w = Math.round(window.innerWidth * d);
    var h = Math.round(window.innerHeight * d);
    if (canvas.width !== w || canvas.height !== h){
      canvas.width = w; canvas.height = h;
      canvas.style.width = window.innerWidth + "px";
      canvas.style.height = window.innerHeight + "px";
      gl.viewport(0,0,w,h);
    }
  }
  window.addEventListener("resize", resize);
  resize();

  function sharpSizeForViewport(){
    var w = canvas.width;
    var isPhone = window.innerWidth < 760;
    if (isPhone) return 1024;
    if (w > 1100) return 4096;
    if (w > 560) return 2048;
    return 1024;
  }

  // ---------------- Main loop ----------------
  var lastT = null;

  function frame(now){
    if (lastT === null) lastT = now;
    var dt = Math.min(0.05, (now-lastT)/1000);
    lastT = now;

    if (!reduced){
      var targetDrift = (paused ? 0 : DRIFT) * driftDir;
      // ease speed toward (targetDrift + nothing); but pushes already added to `speed`
      var towardDrift = targetDrift;
      var rate = Math.abs(speed) > Math.abs(targetDrift) ? 1.6 : 0.8;
      speed += (towardDrift - speed) * Math.min(1, rate*dt);
      speed = clamp(speed, -3.2, 3.2);
      T += speed * dt;
    } else {
      // no autonomous drift; speed only from discrete pushes, decays quickly
      speed *= Math.max(0, 1 - dt*4);
      T += speed*dt;
    }

    var k = Math.floor(T);
    var f = T - k;
    var pic0 = wrapIdx(k+1); // 1-based picture index for "picture k" (k itself can be any integer, T opens at 4.1 meaning picture index ~5)
    var pic1 = wrapIdx(k+2);
    var pic2 = wrapIdx(k+3);

    // Determine chapter from pic0 (the one filling most of the screen)
    updateHeadline(pictureToChapter(pic0));
    updateCards(k+1, f);

    // ---- texture priority loading ----
    var travelSpeed = Math.abs(speed);
    var dir = speed >= 0 ? 1 : -1;

    // 1024px band: 9 ahead, 5 behind of pic0
    for (var d=-5; d<=9; d++){
      var idx = wrapIdx(k+1+d);
      requestLoad(idx, 1024, 80, 50 - Math.abs(d));
    }

    // Sharp versions: current + next 3 in direction of travel + 1 behind, only if not moving fast
    if (travelSpeed < 1.4){
      var sharpSize = sharpSizeForViewport();
      var sharpQ = sharpSize===4096?74:(sharpSize===2048?78:80);
      var aheadRange = dir >= 0 ? [0,1,2,3] : [0,-1,-2,-3];
      aheadRange.forEach(function(off){
        requestLoad(wrapIdx(k+1+off), sharpSize, sharpQ, 100 - Math.abs(off));
      });
      requestLoad(wrapIdx(k+1-dir), sharpSize, sharpQ, 90);
    }

    processQueue();

    // ---- bind textures ----
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, getEntry(pic0).tex);
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, getEntry(pic1).tex);
    gl.activeTexture(gl.TEXTURE2);
    gl.bindTexture(gl.TEXTURE_2D, getEntry(pic2).tex);

    gl.uniform1f(U.has1, 1.0);
    gl.uniform1f(U.has2, 1.0);
    gl.uniform1f(U.f, f);
    gl.uniform2f(U.res, canvas.width, canvas.height);
    gl.uniform1f(U.bias, -0.5);
    gl.uniform1f(U.time, now/1000);

    gl.clearColor(0.051, 0.078, 0.125, 1);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

})();
