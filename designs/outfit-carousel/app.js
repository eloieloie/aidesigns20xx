/* Try the Look — Runway: standalone recreation */
(function(){
  "use strict";

  var ASSETS = "https://reel-ref-try-the-look.vercel.app/assets/";

  var LOOKS = [
    {
      key: "bndthK", index: 0, name: "The City Edit",
      model640: ASSETS + "model-1-640.webp", model1080: ASSETS + "original-look-1.webp",
      pieces: ["tatum-5-orbit-copy","tshirt","sweatshirt"],
      pins: [
        { product: "Air Jordan 12 Retro", left: 47, top: 27 },
        { product: "Tshirt", left: 48, top: 58 },
        { product: "Sweatshirt", left: 45, top: 96 }
      ],
      tag: null
    },
    {
      key: "XckgG6", index: 1, name: "Gallery Opening",
      model640: ASSETS + "model-5-640.webp", model1080: ASSETS + "original-look-5.webp",
      pieces: ["tatum-5-orbit","hoodie-black","tshirt"],
      pins: [
        { product: "Tatum 5 Orbit", left: 50, top: 28 },
        { product: "Hoodie Black", left: 48, top: 58 },
        { product: "Tshirt", left: 45, top: 88 }
      ],
      tag: "hoodie-black"
    },
    {
      key: "rLfAhC", index: 2, name: "Gallery Opening",
      model640: ASSETS + "model-4-640.webp", model1080: ASSETS + "original-look-4.webp",
      pieces: ["sweatshirt-plus","tatum-5-orbit","tshirt"],
      pins: [
        { product: "Sweatshirt Plus", left: 50, top: 28 },
        { product: "Tatum 5 Orbit", left: 48, top: 58 },
        { product: "Tshirt", left: 45, top: 88 }
      ],
      tag: "tatum-5-orbit"
    },
    {
      key: "FKg67q", index: 3, name: "Studio Day",
      model640: ASSETS + "model-6-640.webp", model1080: ASSETS + "original-look-6.webp",
      pieces: ["hoodie-black","tatum-5-orbit-copy","tshirt"],
      pins: [
        { product: "Hoodie Black", left: 50, top: 28 },
        { product: "Air Jordan 12 Retro", left: 48, top: 58 },
        { product: "Tshirt", left: 45, top: 88 }
      ],
      tag: null
    },
    {
      key: "8KREEE", index: 4, name: "Studio Day",
      model640: ASSETS + "model-3-640.webp", model1080: ASSETS + "original-look-3.webp",
      pieces: ["sweatshirt","tatum-5-orbit","tshirt"],
      pins: [
        { product: "Sweatshirt", left: 50, top: 28 },
        { product: "Tatum 5 Orbit", left: 48, top: 58 },
        { product: "Tshirt", left: 45, top: 88 }
      ],
      tag: null
    },
    {
      key: "N3bfm9", index: 5, name: "Studio Day",
      model640: ASSETS + "model-2-640.webp", model1080: ASSETS + "original-look-2.webp",
      pieces: ["hoodie","air-jordan-12-retro-copy","tshirt"],
      pins: [
        { product: "Hoodie", left: 50, top: 28 },
        { product: "Luka 5", left: 48, top: 58 },
        { product: "Tshirt", left: 45, top: 88 }
      ],
      tag: null
    }
  ];

  var PRODUCTS = {
    "tatum-5-orbit-copy": {
      id: "tatum-5-orbit-copy", name: "Air Jordan 12 Retro", type: "Nikey | Password: 1", price: 149.00,
      image: ASSETS + "source-tatum-5-orbit-copy.webp", imgW: 400, imgH: 400,
      optionName: "Shoe size", sizes: ["40","41","42","43","44","45","46"],
      variants: [
        {id:57015167025457, a:true, o:["40"]}, {id:57015167058225, a:true, o:["41"]},
        {id:57015167090993, a:true, o:["42"]}, {id:57015167123761, a:true, o:["43"]},
        {id:57015167156529, a:true, o:["44"]}, {id:57015167189297, a:true, o:["45"]},
        {id:57015167222065, a:true, o:["46"]}
      ],
      url: "https://nike-makknzjs.myshopify.com/products/tatum-5-orbit-copy"
    },
    "tshirt": {
      id:"tshirt", name:"Tshirt", type:"Nike", price:199.00,
      image: ASSETS + "source-tshirt.webp", imgW:400, imgH:563,
      optionName:"Size", sizes:["S","L","M","XL"],
      variants: [
        {id:56835911582001,a:true,o:["S"]},{id:56835911614769,a:true,o:["L"]},
        {id:56835911647537,a:true,o:["M"]},{id:56835911680305,a:true,o:["XL"]}
      ],
      url:"https://nike-makknzjs.myshopify.com/products/tshirt"
    },
    "sweatshirt": {
      id:"sweatshirt", name:"Sweatshirt", type:"Nike", price:199.00,
      image: ASSETS + "source-sweatshirt.webp", imgW:400, imgH:581,
      optionName:"Size", sizes:["S","L","M","XL"],
      variants: [
        {id:56835806396721,a:true,o:["S"]},{id:56835806429489,a:true,o:["L"]},
        {id:56835806462257,a:true,o:["M"]},{id:56835806495025,a:true,o:["XL"]}
      ],
      url:"https://nike-makknzjs.myshopify.com/products/sweatshirt"
    },
    "tatum-5-orbit": {
      id:"tatum-5-orbit", name:"Tatum 5 Orbit", type:"Nikey | Password: 1", price:149.00,
      image: ASSETS + "source-tatum-5-orbit.webp", imgW:400, imgH:400,
      optionName:"Shoe size", sizes:["40","41","42","43","44","45","46"],
      variants: [
        {id:57015166730545,a:true,o:["40"]},{id:57015166763313,a:true,o:["41"]},
        {id:57015166796081,a:true,o:["42"]},{id:57015166828849,a:true,o:["43"]},
        {id:57015166861617,a:true,o:["44"]},{id:57015166894385,a:true,o:["45"]},
        {id:57015166927153,a:true,o:["46"]}
      ],
      url:"https://nike-makknzjs.myshopify.com/products/tatum-5-orbit"
    },
    "hoodie-black": {
      id:"hoodie-black", name:"Hoodie Black", type:"Nike", price:199.00,
      image: ASSETS + "source-hoodie-black.webp", imgW:400, imgH:536,
      optionName:"Size", sizes:["S","L","M","XL"],
      variants: [
        {id:56836251681073,a:true,o:["S"]},{id:56836251713841,a:true,o:["L"]},
        {id:56836251746609,a:true,o:["M"]},{id:56836251779377,a:true,o:["XL"]}
      ],
      url:"https://nike-makknzjs.myshopify.com/products/hoodie-black"
    },
    "sweatshirt-plus": {
      id:"sweatshirt-plus", name:"Sweatshirt Plus", type:"Nike", price:199.00,
      image: ASSETS + "source-sweatshirt-plus.webp", imgW:400, imgH:610,
      optionName:"Size", sizes:["S","L","M","XL"],
      variants: [
        {id:56836143743281,a:true,o:["S"]},{id:56836143776049,a:true,o:["L"]},
        {id:56836143808817,a:true,o:["M"]},{id:56836143841585,a:true,o:["XL"]}
      ],
      url:"https://nike-makknzjs.myshopify.com/products/sweatshirt-plus"
    },
    "hoodie": {
      id:"hoodie", name:"Hoodie", type:"Nike", price:199.00,
      image: ASSETS + "source-hoodie.webp", imgW:400, imgH:555,
      optionName:"Size", sizes:["S","L","M","XL"],
      variants: [
        {id:56836002185521,a:true,o:["S"]},{id:56836002218289,a:true,o:["L"]},
        {id:56836002251057,a:true,o:["M"]},{id:56836002283825,a:true,o:["XL"]}
      ],
      url:"https://nike-makknzjs.myshopify.com/products/hoodie"
    },
    "air-jordan-12-retro-copy": {
      id:"air-jordan-12-retro-copy", name:"Luka 5", type:"Nikey | Password: 1", price:149.00,
      image: ASSETS + "source-air-jordan-12-retro-copy.webp", imgW:400, imgH:400,
      optionName:"Shoe size", sizes:["40","41","42","43","44","45","46"],
      variants: [
        {id:57015176364337,a:true,o:["40"]},{id:57015176397105,a:true,o:["41"]},
        {id:57015176429873,a:true,o:["42"]},{id:57015176462641,a:true,o:["43"]},
        {id:57015176495409,a:true,o:["44"]},{id:57015176528177,a:true,o:["45"]},
        {id:57015176560945,a:true,o:["46"]}
      ],
      url:"https://nike-makknzjs.myshopify.com/products/air-jordan-12-retro-copy"
    }
  };

  var CATALOG_DESCRIPTIONS = [
    "A charcoal knit and easy denim.",
    "A clean white tee and relaxed denim.",
    "Olive knitwear. A grounded palette.",
    "Black, white and laid-back denim.",
    "Burgundy layers. A tailored perspective.",
    "A grey crew and your favourite denim."
  ];

  function clamp(v,a,b){ return Math.max(a, Math.min(b, v)); }
  function wrapN(v,n){ var r = v % n; return r < 0 ? r + n : r; }
  function wrapPi(a){ a = ((a + Math.PI) % (Math.PI*2) + Math.PI*2) % (Math.PI*2) - Math.PI; return a; }
  var PICKER_ID_PREFIX = "Picker-template--28035983671601__the_runway_wdM8BG-look_";
  var OPT_NAME_PREFIX = "Opt-template--28035983671601__the_runway_wdM8BG-look_";

  function money(n){ return "$" + n.toFixed(2); }

  // ---------- Bag (localStorage) ----------
  var Bag = (function(){
    var KEY = "runway-styling-bag-v3";
    var entries = [];
    function load(){
      try{
        var raw = JSON.parse(localStorage.getItem(KEY) || "[]");
        if (!Array.isArray(raw)) raw = [];
        entries = raw.filter(function(e){
          return e && typeof e.id !== "undefined" && Number.isSafeInteger(e.quantity) && e.quantity >= 1 && e.quantity <= 20;
        }).slice(0,50);
      }catch(e){ entries = []; }
    }
    function save(){
      try{ localStorage.setItem(KEY, JSON.stringify(entries)); }catch(e){}
    }
    function findVariant(variantId){
      for (var pid in PRODUCTS){
        var p = PRODUCTS[pid];
        for (var i=0;i<p.variants.length;i++){
          if (p.variants[i].id === variantId) return { product: p, variant: p.variants[i] };
        }
      }
      return null;
    }
    function count(){
      return entries.reduce(function(s,e){ return s + e.quantity; }, 0);
    }
    function add(items){
      // items: [{id, quantity}]
      items.forEach(function(it){
        var found = findVariant(it.id);
        if (!found) throw new Error("Please choose an available size.");
        var existing = entries.find(function(e){ return e.id === it.id; });
        if (existing) existing.quantity = Math.min(20, existing.quantity + it.quantity);
        else entries.push({ id: it.id, quantity: it.quantity });
      });
      save();
    }
    function remove(id){
      entries = entries.filter(function(e){ return e.id !== id; });
      save();
    }
    function all(){ return entries.slice(); }
    load();
    return { add: add, remove: remove, all: all, count: count, findVariant: findVariant, save: save };
  })();

  function toast(msg){
    var el = document.getElementById("bag-status");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("is-on");
    clearTimeout(el._t);
    el._t = setTimeout(function(){ el.classList.remove("is-on"); }, 2500);
  }

  function updateCartCount(){
    var c = Bag.count();
    document.querySelectorAll("[data-cart-count]").forEach(function(el){ el.textContent = c; });
  }

  function renderBagDialog(){
    var container = document.getElementById("bag-items");
    var totalEl = document.getElementById("bag-total");
    var items = Bag.all();
    if (items.length === 0){
      container.innerHTML = '<p class="bag-note">Your styling bag is empty. Choose a size beside a piece to save it.</p>';
      totalEl.textContent = "";
      document.getElementById("export-bag").disabled = true;
      return;
    }
    var total = 0;
    var html = items.map(function(e){
      var found = Bag.findVariant(e.id);
      if (!found) return "";
      var p = found.product, v = found.variant;
      total += p.price * e.quantity;
      var url = new URL(p.url);
      if (url.hostname !== "nike-makknzjs.myshopify.com") throw new Error("bad host");
      var size = v.o[0];
      return '<div class="bag-row" data-id="' + e.id + '">' +
        '<img src="' + p.image + '" alt="' + p.name + '">' +
        '<div><h3>' + p.name + '</h3>' +
        '<p>Size ' + size + ' · Quantity ' + e.quantity + ' · ' + money(p.price) + '</p>' +
        '<a href="' + p.url + '" target="_blank" rel="noopener noreferrer">View original piece ↗</a></div>' +
        '<button class="bag-remove" data-remove="' + e.id + '" aria-label="Remove ' + p.name + '">×</button>' +
      '</div>';
    }).join("");
    container.innerHTML = html;
    totalEl.textContent = "Reference subtotal " + money(total);
    document.getElementById("export-bag").disabled = false;

    container.querySelectorAll("[data-remove]").forEach(function(btn){
      btn.addEventListener("click", function(){
        Bag.remove(Number(btn.dataset.remove));
        updateCartCount();
        renderBagDialog();
      });
    });
  }

  function exportBag(){
    var items = Bag.all();
    var lines = ["RUNWAY — STYLING SHORTLIST", "Reference prices; no order or payment has been placed.", ""];
    items.forEach(function(e){
      var found = Bag.findVariant(e.id);
      if (!found) return;
      lines.push(found.product.name + " · Size " + found.variant.o[0] + " · Quantity " + e.quantity);
      lines.push(found.product.url);
    });
    var text = lines.join("\n\n");
    var blob = new Blob([text], { type: "text/plain;charset=utf-8" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url; a.download = "runway-outfit-shortlist.txt";
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    setTimeout(function(){ URL.revokeObjectURL(url); }, 1000);
  }

  document.addEventListener("DOMContentLoaded", function(){
    updateCartCount();
    var dialog = document.getElementById("bag-dialog");
    document.getElementById("open-bag").addEventListener("click", function(){
      renderBagDialog();
      dialog.showModal();
    });
    document.getElementById("close-bag").addEventListener("click", function(){ dialog.close(); });
    document.getElementById("export-bag").addEventListener("click", exportBag);
    dialog.addEventListener("click", function(e){
      var r = dialog.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close();
    });
  });

  // =====================================================================
  // RunwaySection custom element
  // =====================================================================

  class RunwaySection extends HTMLElement {
    constructor(){
      super();
      this._index = 0;
      this._target = 0;
      this._cur = 0;
      this._vel = 0;
      this._still = true;
      this._mode = "ring"; // ring | classic
      this._raf = null;
      this._visible = false;
      this._dragging = false;
      this._engaged = false;
      this._panelHover = false;
      this._playing = false;
      this._zoomed = false;
      this._reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      this._classicState = []; // per-body {x,g,from,trip,dir}
      this._timer = null;
      this._cursorPos = { x:0, y:0 };
      this._cursorTarget = { x:0, y:0 };
    }

    connectedCallback(){
      this._build();
      this._wire();
      this.classList.add("rw--js");
      this._measure();
      requestAnimationFrame(() => {
        this._io = new IntersectionObserver((entries) => {
          entries.forEach(e => { this._visible = e.isIntersecting; if (e.isIntersecting) this._kick(); });
        }, { threshold: 0 });
        this._io.observe(this);

        this._revealIo = new IntersectionObserver((entries) => {
          entries.forEach(e => {
            if (e.isIntersecting){
              requestAnimationFrame(() => requestAnimationFrame(() => {
                this.classList.add("is-revealed");
              }));
              this._revealIo.disconnect();
            }
          });
        }, { threshold: 0, rootMargin: "0px 0px -22% 0px" });
        this._revealIo.observe(this);

        if (this._reduced) this.classList.add("is-revealed");
      });

      window.addEventListener("resize", this._onResize = this._debounce(() => this._measure(), 120));
      this._ro = new ResizeObserver(() => this._measure());
      this._ro.observe(this.querySelector(".rw__stage"));

      // first index set — silent
      this._setIndex(0, true);
      this._initCursor();

      if (this.dataset.autoplay === "true" && !this._reduced){
        this._play(true);
      }
      this._kick();
    }

    disconnectedCallback(){
      if (this._raf) cancelAnimationFrame(this._raf);
      window.removeEventListener("resize", this._onResize);
      if (this._ro) this._ro.disconnect();
      if (this._io) this._io.disconnect();
    }

    _debounce(fn, ms){
      var t;
      return function(){ clearTimeout(t); t = setTimeout(fn, ms); };
    }

    // ---------------- Build DOM ----------------
    _build(){
      this.style.setProperty("--rw-ax", "40%");
      var html = '' +
        '<div class="rw__sticky">' +
          '<div class="rw__grid">' +
            '<div class="rw__left">' +
              '<div class="rw__head">' +
                '<div class="rw__intro">' +
                  '<h2 class="rw__title">Try the Look.</h2>' +
                  '<p class="rw__sub">Six looks, styled head to toe. Tap a pin to see the piece.</p>' +
                '</div>' +
                '<span class="rw__sr" aria-live="polite" aria-atomic="true" data-rw-live></span>' +
              '</div>' +
              '<div class="rw__stage" tabindex="0" role="region" aria-roledescription="carousel" aria-label="Try the Look. — use arrow keys or swipe to change look" data-rw-stage>' +
                '<div class="rw__actors" data-rw-actors></div>' +
                '<div class="rw__heroes" data-rw-heroes></div>' +
                '<span class="rw__sweep"></span>' +
                '<span class="rw__cursor" data-rw-cursor><span class="rw__cursor-in"><span class="rw__cursor-label rw__cursor-drag">Drag</span><span class="rw__cursor-label rw__cursor-view">View</span></span></span>' +
                '<span class="rw__walk"><span class="rw__walk-line"></span></span>' +
              '</div>' +
              '<div class="rw__controls">' +
                '<button class="rw__icon" data-rw-prev aria-label="Previous look" type="button">' +
                  '<svg width="26" height="14" viewBox="0 0 26 14" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><path d="M25 7H1M7 1L1 7l6 6"/></svg>' +
                '</button>' +
                '<div class="rw__ticks" data-rw-ticks></div>' +
                '<button class="rw__icon rw__auto" data-rw-auto aria-pressed="false" aria-label="Autoplay" type="button">' +
                  '<svg class="rw__icon-play" width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l12.5-7.5z"/></svg>' +
                  '<svg class="rw__icon-pause" width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M6.5 4.5h3.5v15H6.5zM14 4.5h3.5v15H14z"/></svg>' +
                '</button>' +
                '<button class="rw__icon" data-rw-next aria-label="Next look" type="button">' +
                  '<svg width="26" height="14" viewBox="0 0 26 14" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><path d="M1 7h24M19 1l6 6-6 6"/></svg>' +
                '</button>' +
              '</div>' +
              this._buildLightbox() +
            '</div>' +
            '<div class="rw__panel has-rule">' +
              '<div class="rw__panel-inner">' +
                '<div class="rw__panel-head">' +
                  '<h3 class="rw__panel-title">In this look</h3>' +
                  '<span class="rw__label" data-rw-pieces>3 pieces</span>' +
                '</div>' +
                '<div data-rw-panels></div>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>';
      this.innerHTML = html;

      this._buildActors();
      this._buildHeroes();
      this._buildTicks();
      this._buildPanels();
    }

    _buildLightbox(){
      return '<div class="rw__lb" data-rw-lb data-word="Look" role="region" aria-label="View look" aria-hidden="true">' +
        '<div class="rw__lb-stage" data-rw-lb-stage></div>' +
        '<div class="rw__lb-top">' +
          '<p class="rw__lb-cap"><span class="rw__lb-kicker" data-rw-lb-kicker></span><span class="rw__lb-name" data-rw-lb-name></span></p>' +
          '<button class="rw__lb-close" data-rw-zoom-close aria-label="Close" type="button">' +
            '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M5 5l14 14M19 5L5 19"/></svg>' +
          '</button>' +
        '</div>' +
        '<p class="rw__lb-hint">Tap a dot to shop the piece</p>' +
      '</div>';
    }

    _modelFigure(look, cloneForLazy){
      var loading = cloneForLazy ? "lazy" : "eager";
      return '<span class="rw__shadow"></span>' +
        '<div class="rw__figure" style="--rw-ar:0.5625">' +
          '<div class="rw__art">' +
            '<img src="' + look.model640 + '" srcset="' + look.model640 + ' 640w, ' + look.model1080 + ' 1080w" ' +
              'sizes="(min-width: 1800px) 540px, (min-width: 750px) 420px, 320px" loading="' + loading + '" decoding="async" ' +
              'width="1100" height="1956" draggable="false" data-model-image alt="' + look.name + '">' +
            '<button class="rw__hit" data-rw-go="' + look.index + '" aria-label="Look ' + (look.index+1) + ': ' + look.name + '" tabindex="-1" type="button"></button>' +
          '</div>' +
        '</div>';
    }

    _pinsHtml(look, forcedVisible){
      return look.pins.map(function(pin, n){
        n = n+1;
        return '<button class="rw__pin" data-rw-pin="' + n + '" data-tip="' + pin.product + '" style="left:' + pin.left + '%; top:' + pin.top + '%; --pi:' + n + '" aria-label="' + n + ': ' + pin.product + '" tabindex="-1" type="button">' +
          '<span class="rw__pin-dot">' + n + '</span></button>';
      }).join("");
    }

    _buildActors(){
      var actors = this.querySelector("[data-rw-actors]");
      var html = "";
      LOOKS.forEach((look) => {
        html += '<div class="rw__model" data-rw-model data-index="' + look.index + '" aria-hidden="true">' + this._modelFigure(look,false) + '</div>';
      });
      // clones 6-11
      LOOKS.forEach((look) => {
        html += '<div class="rw__model" data-rw-model data-clone data-index="' + look.index + '" aria-hidden="true">' + this._modelFigure(look,true) + '</div>';
      });
      actors.innerHTML = html;
      this._bodies = Array.from(actors.children).map((el, a) => ({
        el: el, a: a, look: LOOKS[a % 6],
        art: el.querySelector(".rw__art"), fig: el.querySelector(".rw__figure"),
        img: el.querySelector("img"), hit: el.querySelector(".rw__hit"),
        w: 0
      }));

      this._bodies.forEach((b) => {
        var im = b.img;
        var markDecoded = () => im.classList.add("is-decoded");
        if (im.decode){
          im.decode().then(markDecoded).catch(() => { if (im.naturalWidth) markDecoded(); else im.addEventListener("load", markDecoded); });
        } else {
          im.addEventListener("load", markDecoded);
        }
      });

      this._probeFeet();
    }

    _probeFeet(){
      LOOKS.forEach((look) => {
        var img = new Image();
        img.crossOrigin = "anonymous";
        img.onload = () => {
          try{
            var w = 48, h = Math.round(48 * img.naturalHeight / img.naturalWidth);
            var cv = document.createElement("canvas"); cv.width = w; cv.height = h;
            var ctx = cv.getContext("2d");
            ctx.drawImage(img, 0, 0, w, h);
            var data = ctx.getImageData(0,0,w,h).data;
            var lastRow = 0;
            for (var y = h-1; y >= 0; y--){
              var found = false;
              for (var x = 0; x < w; x++){
                var alpha = data[(y*w+x)*4+3];
                if (alpha > 40){ found = true; break; }
              }
              if (found){ lastRow = y; break; }
            }
            var foot = clamp((h - 1 - lastRow)/h, 0, 0.4);
            this.style.setProperty("--rw-foot-" + look.index, foot);
            this._bodies.filter(b => b.look.index === look.index).forEach(b => {
              b.el.style.setProperty("--rw-foot", foot);
            });
            var hero = this._heroes && this._heroes[look.index];
            if (hero) hero.el.style.setProperty("--rw-foot", foot);
          }catch(e){ /* tainted canvas: keep offset 0 */ }
        };
        img.onerror = () => {};
        img.src = look.model640;
      });
    }

    _buildHeroes(){
      var heroes = this.querySelector("[data-rw-heroes]");
      var html = "";
      LOOKS.forEach((look) => {
        html += '<div class="rw__hero' + (look.index===0 ? ' is-on' : '') + '" data-rw-hero data-index="' + look.index + '" data-name="' + look.name + '" data-label="Look ' + (look.index+1) + ': ' + look.name + '" data-probe="' + look.model640 + '">' +
          '<div class="rw__morph">' +
            '<span class="rw__shadow"></span>' +
            '<div class="rw__figure" style="--rw-ar:0.5625">' +
              '<div class="rw__art">' +
                '<img src="' + look.model640 + '" srcset="' + look.model640 + ' 640w, ' + look.model1080 + ' 1080w" ' +
                  'sizes="(min-width: 1800px) 540px, (min-width: 750px) 420px, 320px" loading="eager" decoding="async" ' +
                  'width="1100" height="1956" draggable="false" data-model-image alt="' + look.name + '">' +
                '<button class="rw__zoom" data-rw-zoom aria-label="View look: ' + look.name + '" tabindex="' + (look.index===0?'0':'-1') + '" type="button"></button>' +
                '<div class="rw__pins">' + this._pinsHtml(look) + '</div>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>';
      });
      heroes.innerHTML = html;
      this._heroes = {};
      Array.from(heroes.children).forEach((el) => {
        var idx = Number(el.dataset.index);
        this._heroes[idx] = { el: el, img: el.querySelector("img") };
        var im = el.querySelector("img");
        var markDecoded = () => im.classList.add("is-decoded");
        if (im.decode){ im.decode().then(markDecoded).catch(() => { if (im.naturalWidth) markDecoded(); else im.addEventListener("load", markDecoded); }); }
        else im.addEventListener("load", markDecoded);
      });
    }

    _buildTicks(){
      var wrap = this.querySelector("[data-rw-ticks]");
      var html = "";
      LOOKS.forEach((look, i) => {
        var num = String(i+1).padStart(2,"0");
        html += '<button class="rw__tick" data-rw-tick="' + i + '" aria-current="' + (i===0?'true':'false') + '" aria-label="Look ' + (i+1) + ': ' + look.name + '" type="button">' +
          '<span class="rw__tick-bar"></span>' +
          '<span class="rw__tick-label">' + num + '<span class="rw__tick-name">&nbsp;&nbsp;' + look.name + '</span></span>' +
        '</button>';
      });
      wrap.innerHTML = html;
      this._ticks = Array.from(wrap.children);
    }

    _buildPanels(){
      var wrap = this.querySelector("[data-rw-panels]");
      var html = "";
      LOOKS.forEach((look, i) => {
        html += '<div class="rw__look-panel" data-rw-panel="' + i + '" ' + (i===0 ? 'class="rw__look-panel is-in"' : 'hidden') + '>' +
          '<div class="rw__mhead"><span class="rw__mhead-title">' + look.name + '</span><span class="rw__label">3 pieces</span></div>' +
          '<ul class="rw__items" role="list">' + this._itemsHtml(look) + '</ul>' +
          this._bundleHtml() +
          '<template data-rw-pieces-text>3 pieces</template>' +
        '</div>';
      });
      wrap.innerHTML = html;
      // fix first panel's class+is-in properly (innerHTML duplicate-attr workaround above)
      var panels = wrap.querySelectorAll("[data-rw-panel]");
      panels.forEach((p, i) => { if (i===0){ p.classList.add("is-in"); p.removeAttribute("hidden"); } else { p.setAttribute("hidden",""); } });
      this._panels = Array.from(panels);
    }

    _itemsHtml(look){
      return look.pieces.map((pid, n) => {
        n = n+1;
        var p = PRODUCTS[pid];
        var tagHtml = (look.tag === pid) ? '<span class="rw__tag"><span class="rw__tag-text">New</span></span>' : "";
        var pickerId = PICKER_ID_PREFIX + look.key + "-" + n;
        var optName = OPT_NAME_PREFIX + look.key + "-" + n + "-1";
        return '<li class="rw__item" data-rw-card="' + n + '" style="--i:' + n + '" data-title="' + p.name + '">' +
          tagHtml +
          '<a class="rw__media" href="' + p.url + '" target="_blank" rel="noopener noreferrer" tabindex="-1" aria-hidden="true">' +
            '<img src="' + p.image + '" loading="lazy" decoding="async" alt="" width="' + p.imgW + '" height="' + p.imgH + '">' +
            '<span class="rw__num">' + n + '</span>' +
          '</a>' +
          '<div class="rw__info">' +
            '<span class="rw__type">' + p.type + '</span>' +
            '<a class="rw__name" href="' + p.url + '" target="_blank" rel="noopener noreferrer">' + p.name + '</a>' +
            '<span class="rw__price"><span>' + money(p.price) + '</span></span>' +
          '</div>' +
          '<button class="rw__add" data-rw-add data-product="' + pid + '" aria-expanded="false" aria-controls="' + pickerId + '" aria-label="Add to bag: ' + p.name + '" data-added-label="Added to bag: ' + p.name + '" type="button">' +
            '<svg class="ic-plus" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"><path d="M12 4v16M4 12h16"/></svg>' +
            '<svg class="ic-check" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 12.5l5 5L19.5 7"/></svg>' +
            '<svg class="ic-spin" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M12 3a9 9 0 1 1-9 9"/></svg>' +
          '</button>' +
          '<div class="rw__picker" id="' + pickerId + '" data-rw-picker hidden>' +
            '<div class="rw__picker-head"></div>' +
            '<fieldset class="rw__opt">' +
              '<legend class="rw__opt-name">' + p.optionName + '</legend>' +
              '<div class="rw__opt-values">' +
                p.sizes.map((sz, si) => {
                  return '<label class="rw__pill"><input type="radio" name="' + optName + '" value="' + sz + '" data-rw-option="0" ' + (si===0?'checked':'') + '><span class="rw__pill-label">' + sz + '</span></label>';
                }).join("") +
              '</div>' +
            '</fieldset>' +
            '<script type="application/json" data-rw-variants>' + JSON.stringify(p.variants) + '</script>' +
            '<button class="rw__confirm" data-rw-confirm type="button">' +
              '<span data-rw-confirm-label data-add="Add to bag">Add to bag</span>' +
              '<span class="rw__sr"> — ' + p.name + '</span>' +
            '</button>' +
          '</div>' +
        '</li>';
      }).join("");
    }

    _bundleHtml(){
      return '<div class="rw__bundle has-rule">' +
        '<p class="rw__msg" data-rw-msg role="status" aria-live="polite"></p>' +
        '<div class="rw__bundle-row">' +
          '<div class="rw__bundle-copy"><span class="rw__bundle-title">Complete the look</span><span class="rw__bundle-note">Bundle all 3 and save 10%</span></div>' +
          '<div class="rw__bundle-price"><s>$547.00</s><strong>$492.30</strong></div>' +
        '</div>' +
        '<button class="rw__cta" data-rw-all type="button">' +
          '<span class="rw__cta-add">Add full look to bag</span>' +
          '<span class="rw__cta-m">Add full look — $492.30</span>' +
          '<span class="rw__cta-done">Full look in your bag</span>' +
          '<svg class="rw__cta-arrow" width="22" height="12" viewBox="0 0 26 14" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M1 7h24M19 1l6 6-6 6"/></svg>' +
          '<svg class="rw__cta-spin" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M12 3a9 9 0 1 1-9 9"/></svg>' +
        '</button>' +
      '</div>';
    }

    // ---------------- Measure ----------------
    _measure(){
      var w = window.innerWidth;
      this._mode = w >= 750 ? "ring" : "classic";
      var stage = this.querySelector(".rw__stage");
      var headerH = 88;
      var headerEl = document.querySelector(".shopify-section-group-header-group");
      if (headerEl) headerH = headerEl.offsetHeight;

      var frameH;
      if (this._mode === "ring"){
        frameH = Math.max(380, window.innerHeight - headerH);
      } else {
        frameH = window.innerHeight * clamp(parseFloat(this.dataset.mheightVh || "109"), 50, 120) / 100;
      }
      this.querySelector(".rw__sticky").style.setProperty("--rw-frame-h", frameH + "px");

      var rect = stage.getBoundingClientRect();
      this._W = rect.width; this._H = rect.height;

      var fs = this._mode === "ring" ? 1.08 : 1;
      this.style.setProperty("--rw-fs", fs);

      var modelH;
      if (this._mode === "ring"){
        modelH = Math.max(200, Math.round((this._H - 34 - 18) / 1.08));
      } else {
        modelH = Math.max(200, Math.round(this._H - 24 - 18));
      }
      stage.style.setProperty("--rw-model-h", modelH + "px");

      var hx, hy;
      if (this._mode === "ring"){ hx = 0.5*this._W; hy = 34; }
      else { hx = 0.3*this._W; hy = 22; }
      stage.style.setProperty("--rw-hx", hx + "px");
      stage.style.setProperty("--rw-hy", hy + "px");
      this.style.setProperty("--rw-ax", (hx/this._W*100) + "%");

      this._bodies.forEach(b => { b.w = b.el.offsetWidth || modelH*0.5625; });

      if (this._mode === "classic" && this._classicState.length === 0){
        this._bodies.forEach((b,i) => { this._classicState.push({ x: wrapN(i - this._target, 12), g: wrapN(i-this._target,12), from:0, tripping:false }); });
      }

      this._renderAll();
    }

    // ---------------- Wire interactions ----------------
    _wire(){
      var stage = this.querySelector(".rw__stage");

      // pointer drag
      var startX, startY, startTarget, pid=null, dragging=false, samples=[];
      stage.addEventListener("pointerdown", (e) => {
        if (e.button !== undefined && e.button !== 0 && e.pointerType === "mouse") return;
        startX = e.clientX; startY = e.clientY; startTarget = this._target; pid = e.pointerId;
        samples = [{x:e.clientX, t:performance.now()}];
        dragging = false;
      });
      stage.addEventListener("pointermove", (e) => {
        if (pid === null) { this._onCursorMove(e); return; }
        var dx = e.clientX - startX, dy = e.clientY - startY;
        if (!dragging){
          if (Math.abs(dx) > 8 && Math.abs(dx) > 1.2*Math.abs(dy)){
            dragging = true; this._dragging = true;
            this.classList.add("is-dragging");
            try{ stage.setPointerCapture(pid); }catch(err){}
            this._engage();
          } else if (Math.abs(dy) > 10){
            pid = null; return;
          }
        }
        if (dragging){
          var unit = Math.max(120, 0.3*this._W);
          if (this._mode !== "ring") unit = Math.max(90, this._W*0.32*1.6);
          this._target = startTarget - dx/unit;
          samples.push({x:e.clientX, t:performance.now()});
          if (samples.length > 6) samples.shift();
          this._kick();
        }
        this._onCursorMove(e);
      });
      var endDrag = (e) => {
        if (pid === null) return;
        if (dragging){
          dragging = false; this._dragging = false; this.classList.remove("is-dragging");
          var first = samples[0], last = samples[samples.length-1];
          var vx = last && first && (last.t > first.t) ? (last.x-first.x)/(last.t-first.t) : 0;
          var sign = -1;
          var from = Math.round(startTarget);
          var dxTotal = (last ? last.x : startX) - startX;
          if (this._mode === "classic"){
            if (Math.abs(dxTotal) > 30 || Math.abs(vx) > 0.3){
              this._moveTo(from + sign*(dxTotal>0?1:-1));
            } else {
              this._moveTo(from);
            }
          } else {
            var unit = Math.max(120, 0.3*this._W);
            var i = Math.round(this._target + sign*vx*160/unit);
            if (i === from && Math.abs(vx) > 0.3) i = from + (vx>0?-1:1);
            i = clamp(i, from-2, from+2);
            this._moveTo(i);
          }
          this._suppressClickUntil = performance.now()+60;
        }
        pid = null;
      };
      stage.addEventListener("pointerup", endDrag);
      stage.addEventListener("pointercancel", endDrag);
      stage.addEventListener("pointerleave", () => {
        var cur = this.querySelector("[data-rw-cursor]");
        cur.classList.remove("is-on","is-link","is-view");
      });

      // trackpad horizontal wheel
      var wheelAcc = 0, wheelLocked = false;
      stage.addEventListener("wheel", (e) => {
        if (Math.abs(e.deltaX) > Math.abs(e.deltaY)){
          e.preventDefault();
          if (wheelLocked) return;
          wheelAcc += e.deltaX;
          if (Math.abs(wheelAcc) > 45){
            if (wheelAcc > 0) this._next(); else this._prev();
            wheelAcc = 0; wheelLocked = true;
            setTimeout(() => wheelLocked = false, 520);
          }
        }
      }, { passive:false });

      // keyboard
      stage.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight"){ e.preventDefault(); this._next(); }
        else if (e.key === "ArrowLeft"){ e.preventDefault(); this._prev(); }
      });
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape"){
          if (this._zoomed) this._closePopup();
        }
      });

      // clicks (delegated)
      this.addEventListener("click", (e) => {
        if (performance.now() < (this._suppressClickUntil||0)) return;

        var zoomBtn = e.target.closest("[data-rw-zoom]");
        if (zoomBtn){ this._openPopup(); return; }

        var zoomClose = e.target.closest("[data-rw-zoom-close]");
        if (zoomClose){ this._closePopup(); return; }

        var lb = e.target.closest("[data-rw-lb]");
        if (lb && e.target === lb || (e.target.closest("[data-rw-lb-stage]") && e.target.closest("[data-rw-lb-stage]") === e.target)){
          this._closePopup(); return;
        }

        var prevBtn = e.target.closest("[data-rw-prev]");
        if (prevBtn){ this._engage(); this._prev(); return; }

        var nextBtn = e.target.closest("[data-rw-next]");
        if (nextBtn){ this._engage(); this._next(); return; }

        var tick = e.target.closest("[data-rw-tick]");
        if (tick){ this._engage(); this._go(Number(tick.dataset.rwTick)); return; }

        var auto = e.target.closest("[data-rw-auto]");
        if (auto){
          if (!this._playing) this._engaged = false;
          this._play(!this._playing);
          return;
        }

        var pin = e.target.closest(".rw__pin");
        if (pin){ this._engage(); this._hot(Number(pin.dataset.rwPin), true); return; }

        var go = e.target.closest("[data-rw-go]");
        if (go){
          var k = this._rankOf(Number(go.dataset.rwGo));
          if (k !== 0 && Math.abs(k) < 6){ this._moveTo(Math.round(this._target) + k); }
          else if (k === 0){ this._openPopup(); }
          return;
        }

        var confirm = e.target.closest("[data-rw-confirm]");
        if (confirm){ this._engage(); this._onConfirm(confirm); return; }

        var plus = e.target.closest("[data-rw-add]");
        if (plus){ this._engage(); this._onPlus(plus); return; }

        var allBtn = e.target.closest("[data-rw-all]");
        if (allBtn){ this._engage(); this._onAddFullLook(allBtn); return; }
      });

      // option change (delegated)
      this.addEventListener("change", (e) => {
        if (e.target.matches('input[type="radio"][data-rw-option]')){
          this._engage();
          this._onOptionChange(e.target);
        }
      });

      // panel hover for autoplay hold + row hot
      var panel = this.querySelector(".rw__panel");
      panel.addEventListener("pointerenter", () => { this._panelHover = true; });
      panel.addEventListener("pointerleave", () => { this._panelHover = false; this._restartBar(); });
      panel.addEventListener("pointerover", (e) => {
        var row = e.target.closest(".rw__item");
        if (row) this._hot(Number(row.dataset.rwCard), false);
      });
      panel.addEventListener("pointerout", (e) => {
        var row = e.target.closest(".rw__item");
        var to = e.relatedTarget && e.relatedTarget.closest ? e.relatedTarget.closest(".rw__item") : null;
        if (row && row !== to) this._clearHot();
      });

      // custom cursor move (mouse-only, fine pointer)
      var fineHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
      if (!fineHover){
        var cur = this.querySelector("[data-rw-cursor]");
        if (cur) cur.remove();
      } else {
        this.classList.add("rw--cursor");
      }
    }

    _onCursorMove(e){
      var stage = this.querySelector(".rw__stage");
      var r = stage.getBoundingClientRect();
      this._cursorTarget.x = e.clientX - r.left;
      this._cursorTarget.y = e.clientY - r.top;
      var cur = this.querySelector("[data-rw-cursor]");
      if (!cur) return;
      if (!cur.classList.contains("is-on")){
        this._cursorPos.x = this._cursorTarget.x; this._cursorPos.y = this._cursorTarget.y;
        cur.classList.add("is-on");
      }
      var overZoom = e.target.closest(".rw__zoom");
      var overLink = e.target.closest(".rw__pin") || e.target.closest(".rw__hit");
      cur.classList.toggle("is-view", !!overZoom && !this._dragging);
      cur.classList.toggle("is-link", !!overLink && !this._dragging);
      cur.classList.toggle("is-dragging", !!this._dragging);
    }

    _initCursor(){
      var cur = this.querySelector("[data-rw-cursor]");
      if (!cur) return;
      var step = () => {
        var factor = this._reduced ? 1 : 0.18;
        this._cursorPos.x += (this._cursorTarget.x - this._cursorPos.x) * factor;
        this._cursorPos.y += (this._cursorTarget.y - this._cursorPos.y) * factor;
        cur.style.transform = "translate3d(" + this._cursorPos.x + "px," + this._cursorPos.y + "px,0)";
        requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }

    // ---------------- Engage / autoplay ----------------
    _engage(){
      this._engaged = true;
      this._play(false);
    }

    _play(on){
      this._playing = on;
      var btn = this.querySelector("[data-rw-auto]");
      btn.classList.toggle("is-playing", on);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
      if (on){
        this._restartBar();
        this._restartTimer();
      } else {
        clearTimeout(this._timer);
      }
    }

    _restartTimer(){
      clearTimeout(this._timer);
      if (!this._playing) return;
      var speed = Number(this.dataset.speed || 5000);
      this._timer = setTimeout(() => {
        if (this._playing && this._visible && !this._dragging && !document.hidden && !this._panelHover && !this._zoomed && !this._engaged){
          this._next();
        } else {
          this._restartBar();
          this._restartTimer();
        }
      }, speed);
    }

    _restartBar(){
      this._ticks.forEach(t => t.classList.remove("is-run"));
      // force reflow
      void this.offsetWidth;
      var current = this._ticks[this._index];
      if (current && this._playing) current.classList.add("is-run");
    }

    // ---------------- Navigation ----------------
    _next(){ this._moveTo(Math.round(this._target) + 1); }
    _prev(){ this._moveTo(Math.round(this._target) - 1); }
    _go(i){
      var d = wrapN(i - this._index, 6);
      if (d > 3) d -= 6;
      this._moveTo(Math.round(this._target) + d);
    }
    _moveTo(T){
      this._target = T;
      this._still = false;
      this._setIndex(wrapN(T,6));
      this._kick();
    }

    _rankOf(a){
      // returns ring-signed rank or classic k for body index a (first matching body of that look)
      var i = a; // a is look index 0..5 here from data-rw-go
      var step = Math.PI*2/12;
      if (this._mode === "ring"){
        var phi = wrapPi((i - this._cur) * step);
        return Math.round(phi/step);
      } else {
        return Math.round(wrapN(i - this._target, 12));
      }
    }

    _setIndex(i, silent){
      var changed = i !== this._index;
      this._index = i;
      this.style.setProperty("--rw-progress", ((i+1)/6).toFixed(3));

      if (!silent){
        this._closePopup(true);
        this._closeSheet();
      }

      // heroes
      Object.keys(this._heroes).forEach(k => {
        var hero = this._heroes[k];
        var idx = Number(k);
        hero.el.classList.toggle("is-on", idx === i);
        hero.el.classList.toggle("was", false);
        hero.el.setAttribute("aria-hidden", idx === i ? "false" : "true");
        hero.el.querySelector(".rw__zoom").tabIndex = idx === i ? 0 : -1;
      });

      if (!silent){
        this.querySelector(".rw__stage").classList.remove("is-sweep");
        void this.offsetWidth;
        this.querySelector(".rw__stage").classList.add("is-sweep");

        var live = this.querySelector("[data-rw-live]");
        live.textContent = "Look " + (i+1) + ": " + LOOKS[i].name;
      }

      this._ticks.forEach((t,j) => {
        t.setAttribute("aria-current", j===i ? "true" : "false");
        t.classList.toggle("is-past", j < i);
      });

      this._panels.forEach((p,j) => {
        if (j === i){
          p.removeAttribute("hidden");
          if (!silent){
            p.classList.remove("is-in");
            void p.offsetWidth;
          }
          p.classList.add("is-in");
        } else {
          p.setAttribute("hidden","");
          p.classList.remove("is-in");
        }
      });

      var pieces = this.querySelector("[data-rw-pieces]");
      pieces.textContent = LOOKS[i].pieces.length + " pieces";
      if (!silent){
        pieces.classList.remove("is-swap"); void pieces.offsetWidth; pieces.classList.add("is-swap");
      }

      this._clearHot();
      this._restartBar();
      this._restartTimer();

      // accessibility of bodies
      this._updateBodyA11y();
    }

    _updateBodyA11y(){
      this._bodies.forEach((b) => {
        var k = this._rankOf(b.look.index);
        var within = this._mode === "ring" ? Math.abs(k) <= 2 : k <= 3;
        if (k !== 0 && within){
          b.hit.tabIndex = 0; b.el.setAttribute("aria-hidden","false");
        } else {
          b.hit.tabIndex = -1; b.el.setAttribute("aria-hidden","true");
        }
      });
    }

    // ---------------- Hot linking ----------------
    _hot(n, scroll){
      this._clearHot();
      var pinSelector = this._zoomed ? ".rw__lb-model .rw__pin[data-rw-pin='" + n + "']" : ".rw__hero.is-on .rw__pin[data-rw-pin='" + n + "']";
      var pin = this.querySelector(pinSelector);
      if (pin) pin.classList.add("is-hot");
      var card = this.querySelector(".rw__look-panel:not([hidden]) [data-rw-card='" + n + "']");
      if (card){
        card.classList.add("is-hot");
        if (scroll){
          var list = card.closest(".rw__items");
          if (getComputedStyle(list).flexDirection === "row"){
            list.scrollTo({ left: card.offsetLeft - list.offsetLeft - 20, behavior: this._reduced ? "auto" : "smooth" });
          } else {
            list.scrollTo({ top: card.offsetTop - list.offsetTop - 12, behavior: this._reduced ? "auto" : "smooth" });
          }
        }
      }
    }
    _clearHot(){
      this.querySelectorAll(".is-hot").forEach(el => el.classList.remove("is-hot"));
    }

    // ---------------- Picker / add to bag ----------------
    _onPlus(btn){
      var row = btn.closest(".rw__item");
      var picker = row.querySelector("[data-rw-picker]");
      var isOpen = !picker.hidden;
      if (isOpen){
        picker.hidden = true;
        row.classList.remove("is-picking");
        btn.setAttribute("aria-expanded","false");
      } else {
        picker.hidden = false;
        row.classList.add("is-picking");
        btn.setAttribute("aria-expanded","true");
        var checked = picker.querySelector("input:checked");
        if (checked){
          checked.focus({ preventScroll: true });
          // Seed dataset.selected from the pre-checked default so Confirm
          // works immediately without requiring an explicit option change.
          if (!row.dataset.selected){
            var pid0 = btn.dataset.product;
            var p0 = PRODUCTS[pid0];
            var variant0 = p0.variants.find(v => v.o[0] === checked.value);
            if (variant0){
              row.dataset.selected = variant0.id;
              var confirm0 = picker.querySelector("[data-rw-confirm]");
              if (confirm0) confirm0.disabled = false;
            }
          }
        }
        if (window.innerWidth <= 749){
          this._openSheet(row);
        }
      }
    }

    _onOptionChange(input){
      var row = input.closest(".rw__item");
      row.dataset.touched = "1";
      var picker = row.querySelector("[data-rw-picker]");
      var pid = row.closest(".rw__item").querySelector("[data-rw-add]").dataset.product;
      var p = PRODUCTS[pid];
      var selected = input.value;
      var variant = p.variants.find(v => v.o[0] === selected);
      var confirm = picker.querySelector("[data-rw-confirm]");
      if (variant){ row.dataset.selected = variant.id; confirm.disabled = false; }
      else { confirm.disabled = true; }
    }

    _onConfirm(confirmBtn){
      var row = confirmBtn.closest(".rw__item");
      row.dataset.touched = "1";
      var variantId = Number(row.dataset.selected);
      if (!variantId) return;
      this._addRow(row, variantId);
    }

    _addRow(row, variantId){
      if (row.classList.contains("is-added")) return;
      row.classList.add("is-loading");
      var btn = row.querySelector("[data-rw-add]");
      var picker = row.querySelector("[data-rw-picker]");
      setTimeout(() => {
        try{
          Bag.add([{ id: variantId, quantity: 1 }]);
          row.classList.remove("is-loading");
          row.classList.add("is-added");
          btn.setAttribute("aria-label", btn.dataset.addedLabel);
          btn.removeAttribute("aria-expanded");
          picker.hidden = true;
          row.classList.remove("is-picking");
          this._closeSheet();
          updateCartCount();
          toast("Piece saved to your styling bag");
          if (navigator.vibrate && !this._reduced) navigator.vibrate(12);
          this._checkComplete(row.closest(".rw__look-panel"));
        }catch(e){
          row.classList.remove("is-loading");
          var msg = row.closest(".rw__look-panel").querySelector("[data-rw-msg]");
          msg.textContent = e.message || (this.dataset.msgError || "Couldn’t add to bag. Please try again.");
        }
      }, 360);
    }

    _checkComplete(panel){
      var items = panel.querySelectorAll(".rw__item");
      var allAdded = items.length >= 2 && Array.from(items).every(it => it.classList.contains("is-added"));
      if (allAdded) panel.classList.add("is-complete");
    }

    _onAddFullLook(ctaBtn){
      var panel = ctaBtn.closest(".rw__look-panel");
      if (panel.classList.contains("is-complete") || ctaBtn.classList.contains("is-loading")) return;
      var msg = panel.querySelector("[data-rw-msg]");
      msg.textContent = "";
      var rows = Array.from(panel.querySelectorAll(".rw__item")).filter(r => !r.classList.contains("is-added"));
      var ready = [], pending = [];
      rows.forEach(r => {
        if (r.dataset.touched === "1" && r.dataset.selected){
          ready.push(r);
        } else {
          pending.push(r);
        }
      });

      if (ready.length){
        ctaBtn.classList.add("is-loading");
        ready.forEach(r => r.classList.add("is-loading"));
        var items = ready.map(r => ({ id: Number(r.dataset.selected), quantity: 1 }));
        setTimeout(() => {
          try{
            Bag.add(items);
            ready.forEach(r => {
              r.classList.remove("is-loading"); r.classList.add("is-added");
              var btn = r.querySelector("[data-rw-add]");
              btn.setAttribute("aria-label", btn.dataset.addedLabel);
              btn.removeAttribute("aria-expanded");
            });
            updateCartCount();
            toast(items.length > 1 ? "Look saved to your styling bag" : "Piece saved to your styling bag");
            this._checkComplete(panel);
          }catch(e){
            msg.textContent = e.message || "Couldn’t add to bag. Please try again.";
          }
          ctaBtn.classList.remove("is-loading");
        }, 360);
      }

      if (pending.length){
        var isPhone = window.innerWidth <= 749;
        var toOpen = isPhone ? [pending[0]] : pending;
        toOpen.forEach(r => {
          var picker = r.querySelector("[data-rw-picker]");
          picker.hidden = false;
          r.classList.add("is-picking");
          r.querySelector("[data-rw-add]").setAttribute("aria-expanded","true");
          if (isPhone) this._openSheet(r);
        });
        pending[0].scrollIntoView({ block: "nearest", behavior: this._reduced ? "auto" : "smooth" });
        var titles = pending.map(r => r.dataset.title).join(", ");
        msg.textContent = (this.dataset.msgChoose || "Pick a size for: [items]").replace("[items]", titles);
      }
    }

    // ---------------- Mobile size sheet ----------------
    _openSheet(row){
      var host = this._sheetHost;
      if (!host){
        host = document.createElement("div");
        host.className = "rw-sheet-host";
        host.innerHTML = '<button class="rw__pick-scrim" data-rw-pick-close tabindex="-1" aria-hidden="true"></button>';
        document.body.appendChild(host);
        this._sheetHost = host;
        host.addEventListener("click", (e) => {
          if (e.target.closest("[data-rw-pick-close]")) this._closeSheet();
        });
      }
      var picker = row.querySelector("[data-rw-picker]");
      this._sheetOriginParent = picker.parentNode;
      this._sheetOriginNext = picker.nextSibling;
      host.appendChild(picker);
      picker.hidden = false;
      host.classList.add("is-open");
      this.classList.add("rw--picking");
    }
    _closeSheet(){
      var host = this._sheetHost;
      if (!host || !host.classList.contains("is-open")) return;
      var picker = host.querySelector("[data-rw-picker]");
      if (picker && this._sheetOriginParent){
        if (this._sheetOriginNext) this._sheetOriginParent.insertBefore(picker, this._sheetOriginNext);
        else this._sheetOriginParent.appendChild(picker);
        picker.hidden = true;
        var row = picker.closest(".rw__item");
        if (row){ row.classList.remove("is-picking"); row.querySelector("[data-rw-add]").setAttribute("aria-expanded","false"); }
      }
      host.classList.remove("is-open");
      this.classList.remove("rw--picking");
    }

    // ---------------- Popup ----------------
    _openPopup(){
      this._engage();
      this._clearHot();
      var lb = this.querySelector("[data-rw-lb]");
      var stage = lb.querySelector("[data-rw-lb-stage]");
      var frontHero = this._heroes[this._index].el;
      var figure = frontHero.querySelector(".rw__figure");
      var shadow = frontHero.querySelector(".rw__shadow");

      var a = figure.getBoundingClientRect();

      var clone = document.createElement("div");
      clone.className = "rw__lb-model";
      clone.appendChild(shadow.cloneNode(true));
      var figClone = figure.cloneNode(true);
      var zoomBtn = figClone.querySelector(".rw__zoom");
      if (zoomBtn) zoomBtn.remove();
      figClone.querySelectorAll(".rw__pin").forEach(p => p.tabIndex = 0);
      var img = figClone.querySelector("img");
      img.loading = "eager"; img.classList.add("is-decoded");
      clone.appendChild(figClone);

      var h = Math.max(160, Math.min(stage.clientHeight, stage.clientWidth/0.5625));
      clone.style.setProperty("--rw-model-h", h + "px");
      img.sizes = Math.round(h*0.5625) + "px";

      stage.innerHTML = ""; stage.appendChild(clone);

      lb.querySelector("[data-rw-lb-kicker]").textContent = (lb.dataset.word || "Look") + " " + String(this._index+1).padStart(2,"0");
      lb.querySelector("[data-rw-lb-name]").textContent = LOOKS[this._index].name;
      lb.setAttribute("aria-hidden","false");
      this.classList.add("rw--zoom");
      this._zoomed = true;
      this._play(false);

      if (!this._reduced){
        var b = figClone.getBoundingClientRect();
        clone.style.transition = "none";
        clone.style.transform = "translate3d(" + (a.left-b.left) + "px," + (a.bottom-b.bottom) + "px,0) scale(" + (a.height/b.height) + ")";
        requestAnimationFrame(() => {
          clone.style.transition = "";
          requestAnimationFrame(() => { clone.style.transform = "none"; });
        });
      }

      lb.querySelector("[data-rw-zoom-close]").focus();
    }

    _closePopup(instant){
      var lb = this.querySelector("[data-rw-lb]");
      if (!this._zoomed) return;
      this._zoomed = false;
      this.classList.remove("rw--zoom");
      lb.setAttribute("aria-hidden","true");
      var clone = lb.querySelector(".rw__lb-model");
      var finish = () => { lb.querySelector("[data-rw-lb-stage]").innerHTML = ""; };
      if (instant || this._reduced || !clone){
        finish();
      } else {
        var frontHero = this._heroes[this._index].el;
        var figure = frontHero.querySelector(".rw__figure");
        var a = figure.getBoundingClientRect();
        var b = clone.querySelector(".rw__figure").getBoundingClientRect();
        clone.style.transform = "translate3d(" + (a.left-b.left) + "px," + (a.bottom-b.bottom) + "px,0) scale(" + (a.height/b.height) + ")";
        setTimeout(finish, 950);
      }
      this._restartTimer();
    }

    // ---------------- Render loop ----------------
    _kick(){
      if (this._raf) return;
      this._lastT = null;
      var step = (now) => {
        var settled = this._stepPhysics(now);
        this._renderAll();
        if (!settled){
          this._raf = requestAnimationFrame(step);
        } else {
          this._raf = null;
          this._still = true;
          this._renderAll();
        }
      };
      this._raf = requestAnimationFrame(step);
    }

    _stepPhysics(now){
      if (this._lastT === null) this._lastT = now;
      var dt = Math.min(0.034, (now - this._lastT)/1000) || (1/60);
      this._lastT = now;

      if (this._reduced){
        this._cur = this._target; this._vel = 0;
        if (this._mode === "classic"){
          this._bodies.forEach((b,i) => {
            var cs = this._classicState[i];
            if (cs) cs.x = wrapN(i - this._target, 12);
          });
        }
        return true;
      }

      var K = 95, C = 2*Math.sqrt(K);
      var sub = 3, h = dt/sub;
      var settled = true;

      if (this._mode === "ring"){
        for (var s=0;s<sub;s++){
          var acc = -K*(this._cur-this._target) - C*this._vel;
          this._vel += acc*h;
          this._cur += this._vel*h;
        }
        if (Math.abs(this._cur-this._target) <= 0.0005 && Math.abs(this._vel) <= 0.0005){
          this._cur = this._target; this._vel = 0;
        } else settled = false;
      } else {
        this._bodies.forEach((b,i) => {
          var cs = this._classicState[i];
          if (!cs) return;
          var goal = wrapN(i - this._target, 12);
          var diff = goal - cs.g;
          if (Math.abs(diff) > 6){
            cs.from = cs.x; cs.tripping = true;
          }
          var tau = this._dragging ? 0.016 : (cs.tripping ? 0.1 : (0.03 + 0.04*Math.min(goal,4)));
          cs.g += (goal - cs.g) * (1 - Math.exp(-dt/tau));

          for (var s2=0;s2<sub;s2++){
            var acc2 = -K*(cs.x-cs.g) - C*(cs.vel||0);
            cs.vel = (cs.vel||0) + acc2*h;
            cs.x += cs.vel*h;
          }
          if (Math.abs(cs.x-cs.g) < 0.0006 && Math.abs(cs.vel||0) < 0.0006){ cs.x = cs.g; cs.vel = 0; }
          else settled = false;
          if (cs.tripping && Math.abs(cs.x-cs.from) >= 0.02 - 1e-6 && Math.abs(cs.x-goal) < 0.02){
            cs.tripping = false;
          }
        });
      }

      return settled && !this._dragging;
    }

    _renderAll(){
      if (!this._W) return;
      if (this._mode === "ring") this._renderRing();
      else this._renderClassic();
      this._updateBodyA11y();
    }

    _put(b, x, bottom, scale, opacity, blur, z){
      var w = b.w || 1;
      if (x + w*scale/2 < -4 || x - w*scale/2 > this._W + 4) opacity = 0;
      b.el.style.transform = "translate3d(" + x.toFixed(2) + "px," + (-bottom).toFixed(2) + "px,0) translateX(-50%) scale(" + scale.toFixed(4) + ")";
      opacity = Math.max(0, Math.min(1, opacity));
      b.el.style.opacity = opacity.toFixed(3);
      b.el.style.zIndex = z;
      b.el.style.visibility = opacity < 0.01 ? "hidden" : "visible";
      b.el.style.pointerEvents = opacity < 0.5 ? "none" : "auto";
      var br = Math.round(blur*10)/10;
      if (br > 0.05) b.el.style.filter = "blur(" + br + "px)";
      else b.el.style.filter = "";
    }

    _renderRing(){
      var W = this._W, H = this._H;
      var cx = 0.5*W;
      var mobile = W < 750;
      var R = mobile ? 0.72*W : 0.62*W;
      var P = mobile ? 1.9*W : 1.65*W;
      var floor = H - 34;
      var horizon = 0.36*H;
      var step = Math.PI*2/12;
      var fs = 1.08;

      this._bodies.forEach((b) => {
        var phi = wrapPi((b.a - this._cur) * step);
        var z = R * (1 - Math.cos(phi));
        var persp = P / (P+z);
        var sl = Math.abs(phi)/step;
        var scale = persp * (1 + (fs-1)*clamp(1-sl,0,1));
        var x = cx + R*Math.sin(phi)*persp;
        var feet = horizon + (floor-horizon)*persp;
        var bottom = H - feet;
        var blur = sl <= 1 ? 1.8*sl : Math.min(1.8 + (sl-1)*2, 6.5);
        var opacity = clamp((Math.cos(phi)+0.55)/0.3, 0, 1);
        if (this._still && sl < 0.02) opacity = 0;
        var zi = Math.round(scale*1000);
        this._put(b, x, bottom, scale, opacity, blur, zi);
      });
    }

    _renderClassic(){
      var W = this._W;
      var ax=0.3, ay=22, sx=0.32, sy=22, sr=0.76, ex=0.55, d=4;

      this._bodies.forEach((b,i) => {
        var cs = this._classicState[i];
        if (!cs) return;
        var x = cs.x, from = cs.from, goal = cs.g;
        var e = -1, k = x;

        if (cs.tripping && goal > from){
          var u = Math.abs(goal-from) > 1e-6 ? Math.abs(x-from)/Math.abs(goal-from) : 1;
          if (u < 0.5) e = 2*u*1.4;
          else k = goal + 2*(1-u);
        } else if (cs.tripping && goal < from){
          var u2 = Math.abs(goal-from) > 1e-6 ? Math.abs(x-from)/Math.abs(goal-from) : 1;
          if (u2 < 0.5) k = from + 2*u2;
          else e = 2*(1-u2)*1.4;
        } else if (!cs.tripping && k < 0){
          e = Math.min(-k, 1.4);
        }

        var xx, bottom, scale, opacity, blur, z;
        if (e >= 0){
          xx = W*(ax - ex*e); bottom = ay - 22*e; scale = 1+0.14*e;
          opacity = Math.max(0, 1 - 1.05*e); blur = 4*Math.min(e,1); z = 1100;
        } else {
          xx = W*(ax + sx*k); bottom = ay + sy*k; scale = Math.pow(sr, k);
          opacity = k <= d-1 ? 1 - 0.13*k : Math.max(0, 0.61*(4-k));
          blur = Math.min(0.9*k, 3.2);
          z = 1000 - Math.round(10*k);
          if (this._still && Math.abs(k) < 0.02) opacity = 0;
        }
        this._put(b, xx, bottom, scale, opacity, blur, z);
      });
    }
  }

  customElements.define("runway-section", RunwaySection);

})();
