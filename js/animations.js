/* =========================================================
   Sri Muneeswaran Temple — animations.js
   GSAP + ScrollTrigger (CDN). Every animation has a static
   fallback when GSAP is missing or reduced motion is requested.
   ========================================================= */
(function () {
  "use strict";

  const hasGSAP = typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined";
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const page = document.body.dataset.page || "home";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  // Static fallback: reveal everything that would normally animate in
  function staticFallback() {
    $$(".reveal-img").forEach(el => el.classList.add("in"));
    $$(".title-big,.title-en,.history-card,.reveal-text").forEach(el => {
      el.style.opacity = 1; el.style.transform = "none";
    });
  }

  // IntersectionObserver reveal for generic [data-in] elements (works without GSAP)
  function observeReveals() {
    const els = $$("[data-in]");
    if (!("IntersectionObserver" in window)) { els.forEach(e => e.classList.add("in")); return; }
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.18 });
    els.forEach(el => io.observe(el));
  }

  // Remove lazy-loaded image placeholder background once loaded
  function imageFades() {
    $$(".frame img").forEach(img => {
      const done = () => img.closest(".frame") && img.closest(".frame").classList.add("loaded");
      if (img.complete) done(); else img.addEventListener("load", done);
    });
  }

  if (!hasGSAP || reduce) {
    staticFallback();
    observeReveals();
    imageFades();
    if (!hasGSAP) {
      // make folding leaves readable without 3D
      $$(".leaf").forEach(l => l.style.transform = "none");
    }
    return;
  }

  gsap.registerPlugin(ScrollTrigger);
  imageFades();

  /* ---------- Shared: parallax on framed images ---------- */
  function parallax() {
    $$("[data-parallax] img").forEach(img => {
      gsap.fromTo(img, { yPercent: -6, scale: 1.12 }, {
        yPercent: 6, ease: "none",
        scrollTrigger: { trigger: img.closest("[data-parallax]"), start: "top bottom", end: "bottom top", scrub: true }
      });
    });
  }

  /* ---------- Shared: image clip reveals ---------- */
  function clipReveals() {
    $$(".reveal-img").forEach(el => {
      ScrollTrigger.create({ trigger: el, start: "top 82%", once: true, onEnter: () => el.classList.add("in") });
    });
  }

  /* ---------- Shared: fade-up for generic elements ---------- */
  function fadeUps() {
    $$("[data-fade]").forEach(el => {
      gsap.fromTo(el, { opacity: 0, y: 40 }, {
        opacity: 1, y: 0, duration: 1.1, ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 88%", once: true }
      });
    });
  }

  /* ---------- HOME ---------- */
  function heroIntro() {
    const banner = $(".temple-banner");
    const delay = banner ? parseFloat(getComputedStyle(banner).animationDuration) : 0;
    const tl = gsap.timeline({ delay, defaults: { ease: "power3.out" } });
    tl.fromTo("#heroDeity", { opacity: 0, y: 30, scale: 1.05 }, { opacity: 1, y: 0, scale: 1, duration: 1.6 })
      .fromTo(".title-big", { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 1.1 }, "-=0.9")
      .fromTo(".title-en", { opacity: 0 }, { opacity: 1, duration: 1 }, "-=0.6")
      .fromTo(".history-card", { rotateX: -82, opacity: 0, transformOrigin: "top center" },
                               { rotateX: 0, opacity: 1, duration: 1.5, ease: "power2.out" }, "-=0.9")
      .fromTo(".history-card .tiny-corner", { opacity: 0 }, { opacity: 1, stagger: 0.08, duration: 0.6 }, "-=0.6");
  }

  function historyEntrance() {
    const card = $(".history-card");
    if (card) {
      gsap.fromTo(card, { rotateX: 0 }, {
        rotateX: 0,
        scrollTrigger: { trigger: card, start: "top 88%", once: true }
      });
    }
  }

  function specialitiesPin() {
    const section = $(".spec-section");
    const track = $("#spec-track");
    const bar = $(".spec-progress i");
    if (!section || !track) return;

    track.classList.add("spec-track--pinned");
    const distance = () => track.scrollWidth - track.clientWidth + 120;
    const tween = gsap.to(track, {
      x: () => -distance(),
      ease: "none",
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: () => "+=" + distance(),
        pin: true,
        scrub: 0.6,
        invalidateOnRefresh: true,
        onUpdate: self => { if (bar) bar.style.width = (self.progress * 100) + "%"; }
      }
    });
    $$(".spec-item", track).forEach(item => {
      gsap.fromTo(item, { opacity: 0.25, y: 60 }, {
        opacity: 1, y: 0, ease: "power2.out",
        scrollTrigger: { trigger: item, containerAnimation: tween, start: "left 90%", end: "left 55%", scrub: true }
      });
    });
  }

  /* ---------- DEIVANGAL: manuscript fold ---------- */
  function manuscriptFolds() {
    $$("[data-manuscript]").forEach(block => {
      const leaf = $("[data-leaf]", block);
      const shade = $("[data-shade]", block);
      const deco = $("[data-deco]", block);
      const sec = block.closest(".deity-scene");
      const hint = $("[data-hint]", sec);
      if (!leaf) return;

      // Stage 1 (closed) → Stage 4 (open) — scrubbed to scroll position
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: block,
          start: "top 88%",
          end: "top 22%",
          scrub: 0.9
        }
      });

      tl.fromTo(leaf,
        { rotateX: -88, transformOrigin: "top center", y: -24, filter: "brightness(.78)" },
        { rotateX: 0, y: 0, filter: "brightness(1)", duration: 1 }, 0)
        .fromTo(shade, { opacity: 0.85 }, { opacity: 0, duration: 0.7 }, 0.1)
        .fromTo(deco ? $$("span", deco) : [], { scaleX: 0 }, { scaleX: 1, stagger: 0.04, duration: 0.5 }, 0.35)
        .fromTo($(".leaf-body p", block), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.5 }, 0.45)
        .fromTo($(".leaf-title", block), { opacity: 0 }, { opacity: 1, duration: 0.4 }, 0.3);

      // Fold shadow sweep along the crease
      tl.to(shade, { opacity: 0, duration: 0.2 }, 0.9);

      // Hint fades out once opened
      if (hint) {
        ScrollTrigger.create({
          trigger: block, start: "top 40%", onEnter: () => gsap.to(hint, { opacity: 0, duration: 0.4 }),
          onLeaveBack: () => gsap.to(hint, { opacity: 1, duration: 0.4 })
        });
      }
    });
  }

  function deityTransitions() {
    // Gentle entrance + parallax number per shrine as the visitor moves through
    $$(".deity-scene").forEach(sec => {
      const num = $(".deity-num", sec);
      const img = $(".deity-img .frame", sec);
      if (img) {
        const direction = $(".deity-row", sec).classList.contains("flip") ? 1 : -1;
        gsap.fromTo(img, { opacity: 0.4, x: () => direction * Math.min(60, window.innerWidth * .035) }, {
          opacity: 1, x: 0, ease: "none",
          scrollTrigger: { trigger: sec, start: "top 80%", end: "top 20%", scrub: true, invalidateOnRefresh: true }
        });
      }
      if (num) {
        gsap.fromTo(num, { yPercent: 25 }, {
          yPercent: -25, ease: "none",
          scrollTrigger: { trigger: sec, start: "top bottom", end: "bottom top", scrub: true }
        });
      }
    });

    // Side index rail follows the active shrine
    const rail = $("#index-rail");
    if (rail) {
      $$(".deity-scene").forEach((sec, i) => {
        ScrollTrigger.create({
          trigger: sec, start: "top 50%", end: "bottom 50%",
          onToggle: self => {
            const a = rail.children[i];
            if (a) a.classList.toggle("on", self.isActive);
          }
        });
      });
    }
  }

  /* ---------- POOJAS ---------- */
  function poojaHero() {
    const hero = $(".pooja-hero-full");
    if (!hero) return;
    gsap.fromTo(".pooja-hero-full .frame img", { scale: 1.25 }, { scale: 1.05, duration: 2.4, ease: "power2.out" });
    gsap.fromTo(".pooja-hero-copy > *", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 1.2, stagger: 0.15, ease: "power3.out", delay: 0.2 });
    gsap.to(".pooja-hero-full .frame", {
      yPercent: 18, ease: "none",
      scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true }
    });
  }

  function poojaChapters() {
    $$("[data-pooja]").forEach(ch => {
      const img = $("[data-pooja-img]", ch);
      const copy = $("[data-pooja-copy]", ch);
      gsap.fromTo(img, { clipPath: "inset(0 0 100% 0)" }, {
        clipPath: "inset(0 0 0% 0)", duration: 1.2, ease: "power3.inOut",
        scrollTrigger: { trigger: ch, start: "top 75%", once: true }
      });
      gsap.fromTo($$(".eyebrow,h2,p,.p-meta", copy), { opacity: 0, y: 30 }, {
        opacity: 1, y: 0, duration: 0.9, stagger: 0.1, ease: "power3.out",
        scrollTrigger: { trigger: ch, start: "top 70%", once: true }
      });
      gsap.fromTo($(".pooja-num", ch), { yPercent: 15 }, {
        yPercent: -15, ease: "none", scrollTrigger: { trigger: ch, start: "top bottom", end: "bottom top", scrub: true }
      });
    });
    const stamps = $$(".p-stamp");
    stamps.forEach(s => gsap.fromTo(s, { rotate: -30, scale: 0.6, opacity: 0 }, {
      rotate: -12, scale: 1, opacity: 1, duration: 1, ease: "back.out(1.6)",
      scrollTrigger: { trigger: s, start: "top 85%", once: true }
    }));
  }

  function poojaCalendar() {
    const rows = $$("#cal-body tr");
    if (!rows.length) return;
    gsap.fromTo(rows, { opacity: 0, x: -20 }, {
      opacity: 1, x: 0, stagger: 0.12, duration: 0.7, ease: "power2.out",
      scrollTrigger: { trigger: "#cal-body", start: "top 85%", once: true }
    });
  }

  /* ---------- CONTACT ---------- */
  function contactEntrance() {
    const stage = $(".contact-stage");
    if (!stage) return;
    gsap.fromTo(".contact-stage .bg .frame img", { scale: 1.2 }, { scale: 1.06, duration: 3, ease: "power2.out" });
    gsap.fromTo(".contact-intro > *", { opacity: 0, y: 26 }, { opacity: 1, y: 0, stagger: 0.14, duration: 1, ease: "power3.out", delay: 0.2 });
    gsap.fromTo(".contact-panel", { opacity: 0, y: 40, rotateX: -10, transformOrigin: "top center" }, {
      opacity: 1, y: 0, rotateX: 0, duration: 1.3, ease: "power3.out", delay: 0.4
    });
    gsap.fromTo(".info-list li", { opacity: 0, x: 14 }, {
      opacity: 1, x: 0, stagger: 0.1, duration: 0.7, ease: "power2.out", delay: 0.8
    });
    gsap.to(".contact-stage .bg .frame", {
      yPercent: 12, ease: "none",
      scrollTrigger: { trigger: stage, start: "top top", end: "bottom top", scrub: true }
    });
  }

  /* ---------- Run per page ---------- */
  function init() {
    clipReveals();
    fadeUps();
    parallax();
    observeReveals();

    switch (page) {
      case "home":
        if (!document.documentElement.classList.contains("has-temple-entrance")) {
          heroIntro();
        }
        historyEntrance();
        gsap.matchMedia().add("(width > 860px)", () => {
          specialitiesPin();
          return () => {
            $("#spec-track")?.classList.remove("spec-track--pinned");
            $(".spec-progress i")?.style.removeProperty("width");
          };
        });
        break;
      case "deivangal":
        manuscriptFolds();
        deityTransitions();
        break;
      case "poojas":
        poojaHero();
        poojaChapters();
        poojaCalendar();
        break;
      case "contact":
        contactEntrance();
        break;
    }
    // Recalculate after images/fonts settle
    window.addEventListener("load", () => ScrollTrigger.refresh());
  }

  // Wait for content rendered by main.js
  document.addEventListener("content:ready", init);
})();
