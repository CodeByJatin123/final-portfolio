/* ==========================================================================
   JATIN — PORTFOLIO SCRIPT
   Sections: Preloader, Cursor, Nav, Reveal/GSAP, Skill bars, Counters,
   Magnetic buttons, 3D tilt cards, Three.js hero scene, Contact form
   ========================================================================== */

(() => {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isTouch = window.matchMedia("(hover: none) and (pointer: coarse)").matches;

  document.getElementById("year").textContent = new Date().getFullYear();

  /* ---------------- Preloader ---------------- */
  window.addEventListener("load", () => {
    const fill = document.getElementById("preloaderFill");
    const preloader = document.getElementById("preloader");
    requestAnimationFrame(() => { fill.style.transition = "width 0.6s ease"; fill.style.width = "100%"; });
    setTimeout(() => {
      preloader.classList.add("hidden");
      document.body.style.overflow = "auto";
      playHeroIntro();
    }, 700);
  });
  document.body.style.overflow = "hidden";
  setTimeout(() => { document.body.style.overflow = "auto"; }, 2200); // safety fallback

  /* ---------------- Custom cursor ---------------- */
  if (!isTouch) {
    const dot = document.getElementById("cursorDot");
    const glow = document.getElementById("cursorGlow");
    let mx = 0, my = 0, gx = 0, gy = 0;

    window.addEventListener("mousemove", (e) => {
      mx = e.clientX; my = e.clientY;
      dot.style.left = mx + "px";
      dot.style.top = my + "px";
    });

    const animateGlow = () => {
      gx += (mx - gx) * 0.14;
      gy += (my - gy) * 0.14;
      glow.style.left = gx + "px";
      glow.style.top = gy + "px";
      requestAnimationFrame(animateGlow);
    };
    animateGlow();

    document.querySelectorAll("a, button, .tilt-card, input, textarea").forEach((el) => {
      el.addEventListener("mouseenter", () => glow.classList.add("hover"));
      el.addEventListener("mouseleave", () => glow.classList.remove("hover"));
    });
  }

  /* ---------------- Navbar ---------------- */
  const navbar = document.getElementById("navbar");
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");
  const backToTop = document.querySelector(".back-to-top");

  window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 40);
    backToTop.classList.toggle("visible", window.scrollY > 600);
  }, { passive: true });

  navToggle.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.classList.toggle("active", open);
  });
  navLinks.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => {
    navLinks.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  }));

  /* ---------------- Build skill bar DOM (track + fill) ---------------- */
  document.querySelectorAll(".skill-bar").forEach((bar) => {
    const value = bar.getAttribute("data-value") || "0";
    const track = document.createElement("div");
    track.className = "skill-bar-track";
    const fillEl = document.createElement("div");
    fillEl.className = "skill-bar-fill";
    fillEl.dataset.fill = value;
    track.appendChild(fillEl);
    bar.appendChild(track);
  });

  /* ---------------- GSAP: scroll reveals, stats counter, skill bars ---------------- */
  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);

    gsap.utils.toArray(".reveal-up").forEach((el) => {
      ScrollTrigger.create({
        trigger: el,
        start: "top 88%",
        once: true,
        onEnter: () => el.classList.add("is-visible"),
      });
    });

    // Skill bar fill animation
    gsap.utils.toArray(".skill-bar-fill").forEach((el) => {
      ScrollTrigger.create({
        trigger: el,
        start: "top 90%",
        once: true,
        onEnter: () => { el.style.width = el.dataset.fill + "%"; },
      });
    });

    // Stat counters
    gsap.utils.toArray(".stat-num").forEach((el) => {
      const target = parseInt(el.getAttribute("data-count"), 10) || 0;
      ScrollTrigger.create({
        trigger: el,
        start: "top 90%",
        once: true,
        onEnter: () => {
          const obj = { val: 0 };
          gsap.to(obj, {
            val: target,
            duration: 1.6,
            ease: "power2.out",
            onUpdate: () => { el.textContent = Math.round(obj.val); },
          });
        },
      });
    });

    // Parallax on hero content
    if (!prefersReducedMotion) {
      gsap.to(".hero-canvas", {
        yPercent: 18,
        ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
      });
    }
  } else {
    // Fallback: reveal everything immediately if GSAP failed to load
    document.querySelectorAll(".reveal-up").forEach((el) => el.classList.add("is-visible"));
    document.querySelectorAll(".skill-bar-fill").forEach((el) => { el.style.width = el.dataset.fill + "%"; });
  }

  function playHeroIntro() {
    document.querySelectorAll(".hero .reveal-up").forEach((el) => el.classList.add("is-visible"));
  }

  /* ---------------- Magnetic buttons ---------------- */
  if (!isTouch && !prefersReducedMotion) {
    document.querySelectorAll(".magnetic").forEach((btn) => {
      btn.addEventListener("mousemove", (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        btn.style.transform = `translate(${x * 0.25}px, ${y * 0.3}px)`;
      });
      btn.addEventListener("mouseleave", () => { btn.style.transform = "translate(0, 0)"; });
    });
  }

  /* ---------------- 3D tilt project cards ---------------- */
  if (!isTouch && !prefersReducedMotion) {
    document.querySelectorAll(".tilt-card").forEach((card) => {
      const inner = card.querySelector(".project-card-inner");
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        inner.style.transform = `rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateZ(10px)`;
      });
      card.addEventListener("mouseleave", () => { inner.style.transform = "rotateY(0) rotateX(0) translateZ(0)"; });
    });
  }

  /* ---------------- Contact form (client-side demo submit) ---------------- */
  const form = document.getElementById("contactForm");
  const submitBtn = document.getElementById("submitBtn");
  const statusEl = document.getElementById("formStatus");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!form.checkValidity()) {
      statusEl.textContent = "Please fill in all fields correctly.";
      statusEl.style.color = "#f87171";
      return;
    }
    submitBtn.classList.add("sending");
    submitBtn.querySelector(".btn-submit-text").textContent = "Sending...";
    statusEl.textContent = "";

    setTimeout(() => {
      submitBtn.classList.remove("sending");
      submitBtn.querySelector(".btn-submit-text").textContent = "Send Message";
      statusEl.style.color = "var(--purple-2)";
      statusEl.textContent = "Message sent! I'll get back to you soon.";
      form.reset();
    }, 1400);
  });

  /* ==========================================================================
     THREE.JS — Hero holographic scene
     Wireframe icosahedron core + orbiting rings + particle field, parallax on
     mouse movement. Degrades gracefully if Three.js fails to load.
     ========================================================================== */
  function initHeroScene() {
    const canvas = document.getElementById("heroCanvas");
    if (!canvas || !window.THREE) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(55, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.set(0, 0, 9);

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);

    // --- Core wireframe geometry (icosahedron = "holographic core") ---
    const coreGeo = new THREE.IcosahedronGeometry(2.1, 1);
    const coreMat = new THREE.MeshBasicMaterial({ color: 0x00d4ff, wireframe: true, transparent: true, opacity: 0.55 });
    const core = new THREE.Mesh(coreGeo, coreMat);
    scene.add(core);

    const innerGeo = new THREE.IcosahedronGeometry(1.35, 0);
    const innerMat = new THREE.MeshBasicMaterial({ color: 0x8b5cf6, wireframe: true, transparent: true, opacity: 0.5 });
    const innerCore = new THREE.Mesh(innerGeo, innerMat);
    scene.add(innerCore);

    // --- Orbiting rings ---
    const ringGroup = new THREE.Group();
    [2.8, 3.4].forEach((radius, i) => {
      const ringGeo = new THREE.TorusGeometry(radius, 0.01, 8, 120);
      const ringMat = new THREE.MeshBasicMaterial({ color: i === 0 ? 0x00d4ff : 0xa855f7, transparent: true, opacity: 0.35 });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.rotation.x = Math.PI / 2 + i * 0.4;
      ring.rotation.y = i * 0.6;
      ringGroup.add(ring);
    });
    scene.add(ringGroup);

    // --- Particle field ---
    const particleCount = window.innerWidth < 768 ? 500 : 1400;
    const particleGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 26;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 16;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 18 - 4;
    }
    particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const particleMat = new THREE.PointsMaterial({ color: 0x8ecdf6, size: 0.028, transparent: true, opacity: 0.7 });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // --- Mouse parallax ---
    let targetX = 0, targetY = 0;
    window.addEventListener("mousemove", (e) => {
      targetX = (e.clientX / window.innerWidth - 0.5) * 0.6;
      targetY = (e.clientY / window.innerHeight - 0.5) * 0.6;
    });

    window.addEventListener("resize", () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    });

    const clock = new THREE.Clock();
    let rafId;

    function animate() {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      core.rotation.y = t * 0.18;
      core.rotation.x = t * 0.08;
      innerCore.rotation.y = -t * 0.25;
      innerCore.rotation.x = t * 0.12;
      ringGroup.rotation.z = t * 0.06;
      particles.rotation.y = t * 0.015;

      // camera parallax, eased toward target
      camera.position.x += (targetX * 3 - camera.position.x) * 0.04;
      camera.position.y += (-targetY * 2 - camera.position.y) * 0.04;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    }

    if (prefersReducedMotion) {
      // Render a single static frame, skip continuous animation loop
      renderer.render(scene, camera);
    } else {
      animate();
    }

    // Pause rendering when hero is off-screen to save performance
    const heroEl = document.getElementById("hero");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting && rafId) {
          cancelAnimationFrame(rafId);
          rafId = null;
        } else if (entry.isIntersecting && !rafId && !prefersReducedMotion) {
          animate();
        }
      });
    }, { threshold: 0.05 });
    observer.observe(heroEl);
  }

  initHeroScene();
})();