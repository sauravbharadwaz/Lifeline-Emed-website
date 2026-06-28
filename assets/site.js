/* Lifeline Emed — shared site script: nav, footer, scroll reveals, counters, 3D globe, shader. */
(function () {
  "use strict";

  const PAGES = [
    ["About Us", "about.html"],
    ["Journals", "journals.html"],
    ["Conferences", "conferences.html"],
    ["Publications", "publications.html"],
    ["Editorial Board", "editorial-board.html"],
    ["Research Areas", "research-areas.html"],
    ["Contact", "contact.html"]
  ];

  const current = (location.pathname.split("/").pop() || "index.html").toLowerCase() || "index.html";
  const REDUCE = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Navigation ---------- */
  function buildNav() {
    const mount = document.getElementById("site-nav");
    if (!mount) return;

    const links = PAGES.map(([label, href]) => {
      const active = href.toLowerCase() === current;
      return `<a href="${href}" class="whitespace-nowrap font-body-md text-[15px] ${active ? "text-accent" : "text-on-surface/70"} hover:text-accent transition-all duration-300">${label}</a>`;
    }).join("");

    const mobileLinks = PAGES.map(([label, href]) => {
      const active = href.toLowerCase() === current;
      return `<a href="${href}" class="block px-margin-mobile py-3 font-body-md ${active ? "text-accent" : "text-on-surface/80"} hover:text-accent hover:bg-white/5 transition-all">${label}</a>`;
    }).join("");

    mount.innerHTML = `
    <nav class="fixed top-0 w-full z-50 bg-surface/10 backdrop-blur-3xl border-b border-white/5">
      <div class="flex justify-between items-center px-margin-mobile md:px-margin-desktop py-4 max-w-container-max mx-auto">
        <a href="index.html" class="font-headline-md text-headline-md font-extrabold text-on-surface tracking-tighter flex items-center shrink-0">
          <span class="w-2.5 h-2.5 rounded-full bg-accent mr-3 shrink-0"></span>
          <span class="whitespace-nowrap">Lifeline Emed</span>
        </a>
        <div class="hidden xl:flex items-center gap-7">${links}</div>
        <div class="flex items-center gap-3">
          <a href="contact.html" class="hidden sm:inline-flex px-5 py-2.5 bg-accent/10 border border-accent/20 text-accent rounded-full font-label-md text-label-md font-bold hover:bg-accent/20 transition-all whitespace-nowrap">Submit Manuscript</a>
          <button id="nav-toggle" aria-label="Toggle menu" class="xl:hidden w-11 h-11 flex items-center justify-center rounded-full border border-white/10 text-on-surface hover:bg-white/5 transition-all">
            <span class="material-symbols-outlined" id="nav-toggle-icon">menu</span>
          </button>
        </div>
      </div>
      <div id="mobile-menu" class="xl:hidden bg-surface-container/95 backdrop-blur-3xl border-b border-white/5">
        <div class="max-w-container-max mx-auto py-2">${mobileLinks}
          <a href="contact.html" class="block sm:hidden px-margin-mobile py-3 text-accent font-bold">Submit Manuscript</a>
        </div>
      </div>
    </nav>`;

    const toggle = document.getElementById("nav-toggle");
    const menu = document.getElementById("mobile-menu");
    const icon = document.getElementById("nav-toggle-icon");
    if (toggle && menu) {
      toggle.addEventListener("click", () => {
        const open = menu.classList.toggle("open");
        icon.textContent = open ? "close" : "menu";
      });
    }

    // Solid nav background after scrolling
    const navEl = mount.querySelector("nav");
    if (navEl) {
      const onScroll = () => navEl.classList.toggle("nav-scrolled", window.scrollY > 24);
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
    }
  }

  /* ---------- Breadcrumb (inner pages) ---------- */
  function buildBreadcrumb() {
    if (current === "index.html") return;
    const banner = document.querySelector(".page-banner .max-w-container-max");
    if (!banner) return;
    const match = PAGES.find(([, href]) => href.toLowerCase() === current);
    const label = match ? match[0] : (document.title.split("|")[0].trim());
    const bc = document.createElement("nav");
    bc.className = "breadcrumb";
    bc.setAttribute("aria-label", "Breadcrumb");
    bc.innerHTML = `<a href="index.html">Home</a><span class="sep material-symbols-outlined" style="font-size:16px;">chevron_right</span><span class="current">${label}</span>`;
    banner.insertBefore(bc, banner.firstChild);
  }

  /* ---------- Scroll progress bar ---------- */
  function initProgressBar() {
    const bar = document.createElement("div");
    bar.id = "scroll-progress";
    bar.setAttribute("aria-hidden", "true");
    document.body.appendChild(bar);
    const update = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      bar.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + "%";
    };
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
  }

  /* ---------- Back to top ---------- */
  function initBackToTop() {
    const btn = document.createElement("button");
    btn.id = "to-top";
    btn.setAttribute("aria-label", "Back to top");
    btn.innerHTML = '<span class="material-symbols-outlined">arrow_upward</span>';
    document.body.appendChild(btn);
    btn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: REDUCE ? "auto" : "smooth" }));
    const onScroll = () => btn.classList.toggle("show", window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ---------- Page transition (exit fade on internal nav) ---------- */
  function initPageTransitions() {
    if (REDUCE) return;
    const fade = document.createElement("div");
    fade.id = "page-fade";
    fade.setAttribute("aria-hidden", "true");
    document.body.appendChild(fade);
    document.addEventListener("click", (e) => {
      const a = e.target.closest("a");
      if (!a) return;
      const href = a.getAttribute("href");
      if (!href || !href.toLowerCase().endsWith(".html")) return;
      if (a.target === "_blank" || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      fade.classList.add("show");
      setTimeout(() => { window.location.href = href; }, 320);
    });
    // Reset overlay if user returns via back/forward cache
    window.addEventListener("pageshow", () => fade.classList.remove("show"));
  }

  /* ---------- Footer ---------- */
  function buildFooter() {
    const mount = document.getElementById("site-footer");
    if (!mount) return;

    const col = (title, items) =>
      `<div class="lg:col-span-2 space-y-6">
        <h4 class="font-label-md font-bold text-on-surface uppercase tracking-widest">${title}</h4>
        <ul class="space-y-3">${items.map(([l, h]) => `<li><a class="text-caption text-on-surface-variant hover:text-accent transition-colors" href="${h}">${l}</a></li>`).join("")}</ul>
      </div>`;

    mount.innerHTML = `
    <footer class="bg-[#060B14] py-stack-xl border-t border-white/5">
      <div class="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16">
        <div class="lg:col-span-4 space-y-8">
          <div class="font-headline-md text-headline-md font-extrabold text-on-surface tracking-tighter flex items-center">
            <span class="w-2.5 h-2.5 rounded-full bg-accent mr-3"></span>Lifeline Emed
          </div>
          <p class="font-body-md text-on-surface-variant max-w-sm leading-relaxed">Elevating global research standards through innovation, collaboration, and academic integrity. Based in the United States, serving the global academic community.</p>
          <div class="space-y-4">
            <div class="flex items-center space-x-3 text-on-surface-variant"><span class="material-symbols-outlined text-accent text-xl">mail</span><a class="hover:text-accent transition-colors" href="mailto:info@lifelineemed.com">info@lifelineemed.com</a></div>
            <div class="flex items-center space-x-3 text-on-surface-variant"><span class="material-symbols-outlined text-accent text-xl">description</span><a class="hover:text-accent transition-colors" href="mailto:editor@ajri.org">editor@ajri.org</a></div>
            <div class="flex items-center space-x-3 text-on-surface-variant"><span class="material-symbols-outlined text-accent text-xl">send</span><a class="hover:text-accent transition-colors" href="mailto:submissions@ajri.org">submissions@ajri.org</a></div>
          </div>
        </div>
        ${col("Explore", [["About Us", "about.html"], ["Journals", "journals.html"], ["Conferences", "conferences.html"], ["Publications", "publications.html"]])}
        ${col("Company", [["Editorial Board", "editorial-board.html"], ["Research Areas", "research-areas.html"], ["Contact", "contact.html"], ["Submit Manuscript", "contact.html"]])}
        <div class="lg:col-span-4 space-y-6">
          <h4 class="font-label-md font-bold text-on-surface uppercase tracking-widest">Newsletter</h4>
          <p class="text-caption text-on-surface-variant">Subscribe for the latest research updates and conference announcements.</p>
          <form class="flex gap-2" onsubmit="return false;">
            <input class="bg-white/5 border border-white/10 rounded-full px-5 py-2.5 flex-grow focus:outline-none focus:border-accent text-sm" placeholder="Email address" type="email"/>
            <button class="bg-accent text-on-secondary rounded-full px-6 py-2.5 text-xs font-bold">Join</button>
          </form>
        </div>
      </div>
      <div class="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
        <div class="font-caption text-caption text-on-surface-variant">© 2026 Lifeline Emed Companies LLC. All Rights Reserved.</div>
        <div class="flex space-x-6 text-caption text-on-surface-variant">
          <a class="hover:text-accent transition-colors" href="#">Privacy Policy</a>
          <a class="hover:text-accent transition-colors" href="#">Terms of Service</a>
          <a class="hover:text-accent transition-colors" href="#">Cookie Settings</a>
        </div>
      </div>
    </footer>`;
  }

  /* ---------- Scroll reveals (IntersectionObserver + GSAP) ---------- */
  function initReveals() {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const hasGSAP = !!window.gsap;

    if (!hasGSAP || reduceMotion) {
      document.querySelectorAll(".fade-in-up").forEach((el) => el.classList.add("visible"));
      return;
    }
    gsap.registerPlugin(ScrollTrigger);

    // Hero intro for elements already marked .visible
    const heroEls = gsap.utils.toArray(".fade-in-up.visible");
    if (heroEls.length) {
      gsap.fromTo(heroEls, { y: 32, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: "power3.out", stagger: 0.12, delay: 0.15 });
    }

    const revealItems = [];
    gsap.utils.toArray(".fade-in-up:not(.visible)").forEach((el) => { el.dataset.anim = "fade"; revealItems.push(el); });
    gsap.utils.toArray(".glass-surface:not(.fade-in-up)").filter((c) => c.closest(".grid")).forEach((el) => { el.dataset.anim = "fade"; revealItems.push(el); });
    gsap.utils.toArray(".research-chip").forEach((el) => { el.dataset.anim = "chip"; revealItems.push(el); });

    revealItems.forEach((el) => gsap.set(el, el.dataset.anim === "chip" ? { scale: 0.8, opacity: 0 } : { y: 44, opacity: 0 }));

    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const el = e.target;
        const sibs = [...el.parentElement.children].filter((c) => revealItems.includes(c));
        const delay = Math.min(Math.max(0, sibs.indexOf(el)) * 0.07, 0.5);
        if (el.dataset.anim === "chip") {
          gsap.to(el, { scale: 1, opacity: 1, duration: 0.5, delay, ease: "back.out(1.7)", overwrite: true });
        } else {
          gsap.to(el, { y: 0, opacity: 1, duration: 0.85, delay, ease: "power3.out", overwrite: true });
        }
        io.unobserve(el);
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -6% 0px" });
    revealItems.forEach((el) => io.observe(el));

    // Hero background parallax
    if (document.querySelector(".hero-bg")) {
      gsap.to(".hero-bg", { yPercent: 14, ease: "none", scrollTrigger: { trigger: ".hero-bg", start: "top top", end: "bottom top", scrub: true } });
    }
  }

  /* ---------- Number counters ---------- */
  function initCounters() {
    const counters = document.querySelectorAll(".counter");
    if (!counters.length) return;
    const animate = (counter) => {
      const target = +counter.getAttribute("data-target");
      if (REDUCE) { counter.innerText = target + "+"; return; }
      counter.innerText = "0+";
      const inc = Math.max(1, target / 120);
      const update = () => {
        const count = +counter.innerText.replace("+", "");
        if (count < target) {
          counter.innerText = Math.min(target, Math.ceil(count + inc)) + "+";
          setTimeout(update, 16);
        } else {
          counter.innerText = target + "+";
        }
      };
      update();
    };
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { animate(entry.target); obs.unobserve(entry.target); }
      });
    }, { threshold: 0.5 });
    counters.forEach((c) => obs.observe(c));
  }

  /* ---------- Three.js globe (only where #globe-container exists) ---------- */
  function initGlobe() {
    const container = document.getElementById("globe-container");
    if (!container || !window.THREE) return;
    let width = container.clientWidth || 1, height = container.clientHeight || 1;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 1000);
    camera.position.z = 6;
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const R = 2;
    const group = new THREE.Group();
    const spin = new THREE.Group();
    group.add(spin);
    group.rotation.z = 0.35;
    scene.add(group);

    spin.add(new THREE.Mesh(
      new THREE.SphereGeometry(R, 38, 38),
      new THREE.MeshBasicMaterial({ color: 0x0F4C81, wireframe: true, transparent: true, opacity: 0.12 })
    ));

    const glow = new THREE.Mesh(
      new THREE.SphereGeometry(R * 1.2, 48, 48),
      new THREE.ShaderMaterial({
        transparent: true, blending: THREE.AdditiveBlending, side: THREE.BackSide, depthWrite: false,
        uniforms: { glowColor: { value: new THREE.Color(0x00C2D1) }, c: { value: 0.55 }, p: { value: 4.2 } },
        vertexShader: "varying float i; uniform float c; uniform float p;" +
          "void main(){ vec3 n=normalize(normalMatrix*normal); vec3 v=normalize(normalMatrix*vec3(0.,0.,1.));" +
          "i=pow(c-dot(n,v),p); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",
        fragmentShader: "varying float i; uniform vec3 glowColor;" +
          "void main(){ gl_FragColor=vec4(glowColor,1.)*clamp(i,0.,1.); }"
      })
    );
    group.add(glow);

    const N = 1400, sp = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
      const phi = Math.acos(-1 + (2 * i) / N);
      const theta = Math.sqrt(N * Math.PI) * phi, r = R * 1.01;
      sp[i * 3] = r * Math.cos(theta) * Math.sin(phi);
      sp[i * 3 + 1] = r * Math.sin(theta) * Math.sin(phi);
      sp[i * 3 + 2] = r * Math.cos(phi);
    }
    const sg = new THREE.BufferGeometry();
    sg.setAttribute("position", new THREE.BufferAttribute(sp, 3));
    spin.add(new THREE.Points(sg, new THREE.PointsMaterial({ color: 0x42dceb, size: 0.032, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false })));

    const M = 320, dp = new Float32Array(M * 3);
    for (let i = 0; i < M; i++) {
      const r = R * (1.6 + Math.random() * 1.9), t = Math.random() * Math.PI * 2, ph = Math.acos(2 * Math.random() - 1);
      dp[i * 3] = r * Math.sin(ph) * Math.cos(t);
      dp[i * 3 + 1] = r * Math.sin(ph) * Math.sin(t);
      dp[i * 3 + 2] = r * Math.cos(ph);
    }
    const dg = new THREE.BufferGeometry();
    dg.setAttribute("position", new THREE.BufferAttribute(dp, 3));
    const dust = new THREE.Points(dg, new THREE.PointsMaterial({ color: 0x00C2D1, size: 0.022, transparent: true, opacity: 0.5, blending: THREE.AdditiveBlending, depthWrite: false }));
    scene.add(dust);

    const randPt = () => {
      const t = Math.random() * Math.PI * 2, ph = Math.acos(2 * Math.random() - 1);
      return new THREE.Vector3(R * Math.sin(ph) * Math.cos(t), R * Math.sin(ph) * Math.sin(t), R * Math.cos(ph));
    };
    const arcMats = [];
    for (let i = 0; i < 9; i++) {
      const a = randPt(), b = randPt();
      const mid = a.clone().add(b).multiplyScalar(0.5).setLength(R * 1.5);
      const curve = new THREE.QuadraticBezierCurve3(a, mid, b);
      const m = new THREE.LineBasicMaterial({ color: 0x00C2D1, transparent: true, opacity: 0.4, blending: THREE.AdditiveBlending });
      spin.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(curve.getPoints(48)), m));
      arcMats.push(m);
    }

    let mx = 0, my = 0, tx = 0, ty = 0;
    window.addEventListener("pointermove", (e) => { mx = (e.clientX / window.innerWidth - 0.5); my = (e.clientY / window.innerHeight - 0.5); });

    const clock = new THREE.Clock();
    function animate() {
      requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      spin.rotation.y += 0.0016;
      dust.rotation.y -= 0.0009;
      dust.rotation.x = Math.sin(t * 0.1) * 0.12;
      for (let i = 0; i < arcMats.length; i++) arcMats[i].opacity = 0.2 + Math.abs(Math.sin(t * 0.6 + i)) * 0.4;
      tx += (mx * 0.5 - tx) * 0.05;
      ty += (my * 0.5 - ty) * 0.05;
      group.rotation.x = -ty;
      group.position.x = tx * 0.3;
      renderer.render(scene, camera);
    }
    if (REDUCE) {
      renderer.render(scene, camera);
    } else {
      animate();
      if (window.gsap && window.ScrollTrigger) {
        gsap.to(group.rotation, { y: "+=2.4", ease: "none", scrollTrigger: { trigger: "body", start: "top top", end: "60% top", scrub: 1 } });
        gsap.to(group.scale, { x: 1.3, y: 1.3, z: 1.3, ease: "none", scrollTrigger: { trigger: "body", start: "top top", end: "55% top", scrub: 1 } });
      }
    }

    window.addEventListener("resize", () => {
      width = container.clientWidth || 1; height = container.clientHeight || 1;
      camera.aspect = width / height; camera.updateProjectionMatrix(); renderer.setSize(width, height);
    });
  }

  /* ---------- WebGL ribbon shader (only where #shader-canvas exists) ---------- */
  function initShader() {
    const canvas = document.getElementById("shader-canvas");
    if (!canvas) return;
    const gl = canvas.getContext("webgl");
    if (!gl) return;

    const vs = "attribute vec4 a_position; varying vec2 v; void main(){ gl_Position=a_position; v=a_position.xy*0.5+0.5; }";
    const fs = "precision highp float; varying vec2 v; uniform float u_time;" +
      "void main(){ vec3 c=vec3(0.06,0.11,0.20);" +
      "float y=sin(v.x*5.0+u_time)*0.2+0.5;" +
      "float p=smoothstep(y-0.02,y,v.y)-smoothstep(y,y+0.02,v.y);" +
      "c=mix(c,vec3(0.0,0.76,0.82),p*0.3);" +
      "float y2=sin(v.x*7.0-u_time*1.3)*0.15+0.5;" +
      "float p2=smoothstep(y2-0.015,y2,v.y)-smoothstep(y2,y2+0.015,v.y);" +
      "c=mix(c,vec3(0.26,0.86,0.92),p2*0.25);" +
      "gl_FragColor=vec4(c,1.0); }";

    const mk = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
    const prog = gl.createProgram();
    gl.attachShader(prog, mk(gl.VERTEX_SHADER, vs));
    gl.attachShader(prog, mk(gl.FRAGMENT_SHADER, fs));
    gl.linkProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "a_position");
    const tLoc = gl.getUniformLocation(prog, "u_time");

    function render(time) {
      time *= 0.001;
      canvas.width = canvas.clientWidth; canvas.height = canvas.clientHeight;
      gl.viewport(0, 0, gl.canvas.width, gl.canvas.height);
      gl.useProgram(prog);
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
      gl.uniform1f(tLoc, time);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
      if (!REDUCE) requestAnimationFrame(render);
    }
    requestAnimationFrame(render);
  }

  function refreshTriggers() {
    if (!window.ScrollTrigger) return;
    window.addEventListener("load", () => ScrollTrigger.refresh());
    setTimeout(() => ScrollTrigger.refresh(), 400);
    setTimeout(() => ScrollTrigger.refresh(), 1200);
    document.querySelectorAll("img").forEach((img) => {
      if (!img.complete) img.addEventListener("load", () => ScrollTrigger.refresh(), { once: true });
    });
  }

  /* ---------- Card hover lift tagging ---------- */
  function initCardLift() {
    // Small content cards (exclude the stats bar, which is a .glass-surface.grid container)
    document.querySelectorAll(".glass-surface.rounded-2xl:not(.grid)").forEach((el) => el.classList.add("lift"));
  }

  function init() {
    buildNav();
    buildFooter();
    buildBreadcrumb();
    initCardLift();
    initReveals();
    initCounters();
    initGlobe();
    initShader();
    initProgressBar();
    initBackToTop();
    initPageTransitions();
    refreshTriggers();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
