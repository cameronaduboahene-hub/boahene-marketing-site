(() => {
  const doc = document.documentElement;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(pointer: fine)").matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  /* nav */
  const nav = $("[data-nav]");
  const toggle = $(".nav-toggle");
  const mmenu = $("#mmenu");
  const onScroll = () => nav && nav.classList.toggle("is-solid", scrollY > 30);
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  const setMenu = (open) => {
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    mmenu.hidden = !open;
    if (open) mmenu.querySelector("a")?.focus();
  };
  toggle?.addEventListener("click", () => setMenu(mmenu.hidden));
  addEventListener("keydown", (e) => {
    if (e.key === "Escape" && mmenu && !mmenu.hidden) {
      setMenu(false);
      toggle.focus();
    }
  });

  /* hero video: respect reduced motion, offer pause */
  const heroVideo = $(".hero-video");
  const pauseBtn = $("[data-video-toggle]");
  if (heroVideo) {
    if (reduce) {
      heroVideo.removeAttribute("autoplay");
      heroVideo.pause();
      pauseBtn && (pauseBtn.textContent = "Play", pauseBtn.setAttribute("aria-label", "Play background video"));
    }
    pauseBtn?.addEventListener("click", () => {
      if (heroVideo.paused) {
        heroVideo.play();
        pauseBtn.textContent = "Pause";
        pauseBtn.setAttribute("aria-label", "Pause background video");
      } else {
        heroVideo.pause();
        pauseBtn.textContent = "Play";
        pauseBtn.setAttribute("aria-label", "Play background video");
      }
    });
  }

  /* autoplay videos only while visible */
  const autos = $$("video[data-autoplay]");
  if (autos.length && !reduce) {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          const v = e.target;
          if (e.isIntersecting) {
            if (v.preload === "none") v.preload = "auto";
            v.play().catch(() => {});
          } else v.pause();
        }),
      { threshold: 0.35 },
    );
    autos.forEach((v) => io.observe(v));
  }

  /* before / after */
  $$("[data-compare]").forEach((input) => {
    const box = input.closest(".compare");
    input.addEventListener("input", () => box.style.setProperty("--cmp", input.value + "%"));
  });

  /* tilt */
  if (fine && !reduce) {
    $$("[data-tilt] > a, [data-tilt]").forEach((el) => {
      const target = el.matches("[data-tilt]") && el.querySelector("a") ? el.querySelector("a") : el;
      el.addEventListener("pointermove", (e) => {
        const r = target.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width;
        const y = (e.clientY - r.top) / r.height;
        target.style.setProperty("--rx", `${(0.5 - y) * 6}deg`);
        target.style.setProperty("--ry", `${(x - 0.5) * 8}deg`);
        target.style.setProperty("--mx", `${x * 100}%`);
        target.style.setProperty("--my", `${y * 100}%`);
      });
      el.addEventListener("pointerleave", () => {
        target.style.setProperty("--rx", "0deg");
        target.style.setProperty("--ry", "0deg");
      });
    });
  }

  /* cursor + CTA orb */
  if (fine && !reduce) {
    doc.classList.add("has-cursor");
    const ring = $(".cur-ring");
    const dot = $(".cur-dot");
    let x = innerWidth / 2, y = innerHeight / 2, rx = x, ry = y;
    addEventListener("pointermove", (e) => {
      x = e.clientX;
      y = e.clientY;
      dot.style.transform = `translate3d(${x}px,${y}px,0)`;
    }, { passive: true });
    addEventListener("pointerover", (e) => {
      ring.classList.toggle("is-hover", !!e.target.closest("a, button, summary, label, input[type=range]"));
    }, { passive: true });
    const loop = () => {
      rx += (x - rx) * 0.18;
      ry += (y - ry) * 0.18;
      ring.style.transform = `translate3d(${rx}px,${ry}px,0)`;
      requestAnimationFrame(loop);
    };
    loop();
    $$(".cta-band").forEach((band) => {
      const orb = $(".cta-orb", band);
      band.addEventListener("pointermove", (e) => {
        const r = band.getBoundingClientRect();
        orb.style.setProperty("--ox", `${((e.clientX - r.left) / r.width - 0.5) * 30}deg`);
        orb.style.setProperty("--oy", `${-((e.clientY - r.top) / r.height - 0.5) * 30}deg`);
      });
    });
  }

  /* form */
  $$("[data-form]").forEach((form) => {
    const status = $(".form-status", form);
    const btn = $("button[type=submit]", form);
    const label = btn.innerHTML;
    const showErrors = (errors) => {
      $$(".err", form).forEach((p) => (p.textContent = ""));
      $$(".field", form).forEach((f) => f.classList.remove("is-bad"));
      let first;
      for (const [k, msg] of Object.entries(errors)) {
        const p = $(`#e-${k}`, form);
        if (p) {
          p.textContent = msg;
          const field = p.closest(".field");
          field.classList.add("is-bad");
          const input = $(`[name="${k}"]`, form);
          input?.setAttribute("aria-describedby", p.id);
          first ||= input;
        }
      }
      first?.focus();
    };
    const check = (d) => {
      const e = {};
      if ((d.fullName || "").trim().length < 2) e.fullName = "Please enter your full name.";
      if ((d.businessName || "").trim().length < 2) e.businessName = "Please enter your business name.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test((d.email || "").trim())) e.email = "Please enter a valid email address.";
      if (!/^[0-9+().\-\s]{7,25}$/.test((d.phone || "").trim()) || (d.phone || "").replace(/\D/g, "").length < 7) e.phone = "Please enter a valid phone number.";
      if (!d.service) e.service = "Please choose a service.";
      if (d.websiteUrl && !/^(https?:\/\/)?([a-z0-9-]+\.)+[a-z]{2,}(\/\S*)?$/i.test(d.websiteUrl.trim())) e.websiteUrl = "Please enter a valid website address, or leave it blank.";
      if (!d.budget) e.budget = "Please choose a budget range.";
      return e;
    };
    form.addEventListener("submit", async (ev) => {
      ev.preventDefault();
      const data = Object.fromEntries(new FormData(form).entries());
      const errors = check(data);
      status.textContent = "";
      status.classList.remove("is-err");
      if (Object.keys(errors).length) return showErrors(errors);
      showErrors({});
      btn.disabled = true;
      btn.textContent = "Sending request…";
      try {
        const r = await fetch(form.action, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(data) });
        const res = await r.json().catch(() => ({}));
        if (r.ok && res.ok) {
          const first = data.fullName.trim().split(/\s+/)[0];
          form.outerHTML = `<div class="form-done" role="status" tabindex="-1"><svg viewBox="0 0 52 52" aria-hidden="true"><circle cx="26" cy="26" r="24"/><path d="M15 27l7 7 15-16"/></svg><h3>Thank you, ${first.replace(/[<>&"]/g, "")}.</h3><p>Your consultation request has been received. We will reply within one business day.</p>${res.reference ? `<p>Reference ${res.reference}</p>` : ""}</div>`;
          $(".form-done")?.focus();
          window.gtag?.("event", "generate_lead");
          return;
        }
        if (res.errors) showErrors(res.errors);
        throw new Error(res.error || "Something went wrong.");
      } catch (err) {
        status.textContent = /email/i.test(err.message) ? err.message : `${err.message} You can also email us directly.`;
        status.classList.add("is-err");
      } finally {
        if (document.body.contains(btn)) {
          btn.disabled = false;
          btn.innerHTML = label;
        }
      }
    });
  });

  /* motion (GSAP + Lenis), loaded with defer */
  addEventListener("load", () => {
    const { gsap, ScrollTrigger, Lenis } = window;
    if (!gsap || !ScrollTrigger) return;
    gsap.registerPlugin(ScrollTrigger);

    if (!reduce && Lenis) {
      const lenis = new Lenis({ duration: 1.1, smoothWheel: true, autoRaf: false });
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add((t) => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
      $$('a[href^="#"]').forEach((a) =>
        a.addEventListener("click", (e) => {
          const id = a.getAttribute("href");
          const el = id.length > 1 && $(id);
          if (el) {
            e.preventDefault();
            lenis.scrollTo(el, { offset: -20 });
          }
        }),
      );
    }

    /* process progress */
    const steps = $("[data-proc]");
    if (steps) {
      const fill = $("[data-proc-fill]");
      const pct = $("[data-proc-pct]");
      ScrollTrigger.create({
        trigger: steps,
        start: "top 65%",
        end: "bottom 65%",
        scrub: reduce ? false : 0.5,
        onUpdate: (s) => {
          fill.style.transform = `scaleY(${s.progress})`;
          if (pct) pct.textContent = Math.round(s.progress * 100);
        },
      });
      $$(".proc-step", steps).forEach((s) =>
        ScrollTrigger.create({ trigger: s, start: "top 65%", onEnter: () => s.classList.add("is-done"), onLeaveBack: () => s.classList.remove("is-done") }),
      );
    }

    /* counters */
    $$("[data-count]").forEach((el) => {
      const end = +el.dataset.count;
      if (reduce) return;
      const o = { v: 0 };
      ScrollTrigger.create({ trigger: el, start: "top 90%", once: true, onEnter: () => gsap.fromTo(o, { v: 0 }, { v: end, duration: end > 10 ? 1.8 : 1, ease: "power2.out", onUpdate: () => (el.textContent = Math.round(o.v)) }) });
    });

    /* scroll-scrubbed showcase video */
    const sec = $("[data-scrub-section]");
    const vid = sec && $("[data-scrub]", sec);
    if (sec && vid) {
      const items = $$(".showcase-steps li", sec);
      const setStep = (p) => items.forEach((li, i) => li.classList.toggle("is-on", i === Math.min(items.length - 1, Math.floor(p * items.length))));
      setStep(0);
      if (reduce) {
        vid.setAttribute("controls", "");
      } else {
        vid.load();
        let target = 0;
        let ready = false;
        vid.addEventListener("loadedmetadata", () => (ready = true));
        const mm = gsap.matchMedia();
        mm.add("(min-width: 901px)", () => {
          ScrollTrigger.create({
            trigger: sec,
            start: "top top",
            end: "+=160%",
            pin: ".showcase-pin",
            scrub: true,
            onUpdate: (s) => {
              target = s.progress;
              setStep(s.progress);
            },
          });
        });
        mm.add("(max-width: 900px)", () => {
          ScrollTrigger.create({ trigger: sec, start: "top 80%", end: "bottom 20%", scrub: true, onUpdate: (s) => { target = s.progress; setStep(s.progress); } });
        });
        let shown = 0;
        gsap.ticker.add(() => {
          if (!ready || !vid.duration) return;
          shown += (target - shown) * 0.2;
          const t = shown * (vid.duration - 0.05);
          if (Math.abs(vid.currentTime - t) > 0.02) vid.currentTime = t;
        });
      }
    }

    if (reduce) return;
    doc.classList.add("reveal-ready");
    /* hero intro */
    const h = $("[data-hero]");
    if (h) gsap.from([h, ".hero-sub", ".hero .actions", ".hero-points"], { y: 30, autoAlpha: 0, duration: 1.1, ease: "expo.out", stagger: 0.09 });
    /* section heading reveals */
    $$("[data-reveal]").forEach((el) => {
      if (el.closest(".hero")) return;
      gsap.from(el, { y: 40, autoAlpha: 0, duration: 1, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 90%", once: true } });
    });
    $$(".svc-grid, .ind-grid, .why-grid, .inc-grid, .work-grid").forEach((grid) => {
      gsap.from(grid.children, { y: 34, autoAlpha: 0, duration: 0.9, ease: "power3.out", stagger: 0.07, scrollTrigger: { trigger: grid, start: "top 88%", once: true } });
    });
  });
})();
