// Valdez Dental — interactions & animations
document.addEventListener("DOMContentLoaded", () => {
  // 1) Hero split-text intro
  requestAnimationFrame(() => document.body.classList.add("loaded"));

  // 2) Scroll reveal
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    });
  }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

  // 3) Count-up stats
  const counter = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target, end = parseFloat(el.dataset.count), suffix = el.dataset.suffix || "";
      const t0 = performance.now(), dur = 1800;
      const tick = (t) => {
        const p = Math.min((t - t0) / dur, 1), eased = 1 - Math.pow(1 - p, 3);
        const v = Math.round(end * eased); el.textContent = (el.hasAttribute("data-plain") ? v : v.toLocaleString()) + suffix;
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      counter.unobserve(el);
    });
  }, { threshold: 0.6 });
  document.querySelectorAll("[data-count]").forEach((el) => counter.observe(el));

  // 4) Header shrink + shadow on scroll, scroll progress bar
  const header = document.getElementById("site-header");
  const bar = document.getElementById("progress");
  const onScroll = () => {
    const y = window.scrollY;
    header?.classList.toggle("is-scrolled", y > 30);
    header?.querySelector(".nav-shell")?.classList.toggle("shadow-xl", y > 30);
    if (bar) {
      const h = document.documentElement.scrollHeight - innerHeight;
      bar.style.transform = `scaleX(${h > 0 ? y / h : 0})`;
    }
    document.querySelectorAll("[data-parallax]").forEach((el) => {
      el.style.transform = `translateY(${y * parseFloat(el.dataset.parallax)}px)`;
    });
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // 5) Mobile menu
  const menuBtn = document.getElementById("menu-btn");
  const menu = document.getElementById("mobile-menu");
  menuBtn?.addEventListener("click", () => {
    const open = menu.classList.toggle("hidden") === false;
    menuBtn.setAttribute("aria-expanded", open);
    menuBtn.querySelector("[data-open]").classList.toggle("hidden", open);
    menuBtn.querySelector("[data-close]").classList.toggle("hidden", !open);
  });

  // 6) Magnetic buttons (subtle)
  document.querySelectorAll(".magnetic").forEach((b) => {
    b.addEventListener("mousemove", (e) => {
      const r = b.getBoundingClientRect();
      b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.15}px, ${(e.clientY - r.top - r.height / 2) * 0.25}px)`;
    });
    b.addEventListener("mouseleave", () => (b.style.transform = ""));
  });

  // 7) Testimonial slider
  const track = document.getElementById("t-track");
  if (track) {
    const step = () => track.firstElementChild.getBoundingClientRect().width + 24;
    document.getElementById("t-prev")?.addEventListener("click", () => track.scrollBy({ left: -step(), behavior: "smooth" }));
    document.getElementById("t-next")?.addEventListener("click", () => track.scrollBy({ left: step(), behavior: "smooth" }));
  }

  // 8) FAQ accordion
  document.querySelectorAll("[data-acc]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const panel = btn.nextElementSibling, icon = btn.querySelector("[data-icon]");
      const open = panel.style.maxHeight && panel.style.maxHeight !== "0px";
      panel.style.maxHeight = open ? "0px" : panel.scrollHeight + "px";
      icon.style.transform = open ? "" : "rotate(45deg)";
    });
  });

  // 8b) FAQ tabs
  document.querySelectorAll("[data-tab]").forEach((t) => {
    t.addEventListener("click", () => {
      document.querySelectorAll("[data-tab]").forEach((x) => x.classList.toggle("is-active", x === t));
      document.querySelectorAll("[data-pane]").forEach((p) => {
        const show = p.dataset.pane === t.dataset.tab;
        p.classList.toggle("hidden", !show);
        if (show) p.animate([{ opacity: 0, transform: "translateY(12px)" }, { opacity: 1, transform: "none" }], { duration: 450, easing: "ease-out" });
      });
    });
  });

  // 8c) Clip-path image reveals
  document.querySelectorAll(".clip-reveal").forEach((el) => io.observe(el));

  // 8d) Spotlight glow that follows the cursor on cards
  document.querySelectorAll(".spot").forEach((c) => {
    c.addEventListener("pointermove", (e) => {
      const r = c.getBoundingClientRect();
      c.style.setProperty("--mx", `${e.clientX - r.left}px`);
      c.style.setProperty("--my", `${e.clientY - r.top}px`);
    });
  });

  // 8e) 3D tilt on doctor / hero cards
  document.querySelectorAll(".tilt").forEach((c) => {
    c.addEventListener("pointermove", (e) => {
      const r = c.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      c.style.transform = `perspective(900px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
    });
    c.addEventListener("pointerleave", () => (c.style.transform = ""));
  });

  // 8h) Hero crossfade slideshow (old site's slider photos)
  document.querySelectorAll("[data-slides]").forEach((box) => {
    const slides = [...box.querySelectorAll("[data-slide]")];
    const dots = [...document.querySelectorAll("[data-dot]")];
    let i = 0;
    const show = (n) => {
      slides.forEach((s, k) => s.classList.toggle("is-on", k === n));
      dots.forEach((d, k) => d.classList.toggle("is-on", k === n));
      i = n;
    };
    dots.forEach((d, k) => d.addEventListener("click", () => show(k)));
    show(0);
    setInterval(() => show((i + 1) % slides.length), 5000);
  });

  // 8i) Service list hover preview (LabPro "popular tests" style)
  document.querySelectorAll("[data-preview-list]").forEach((list) => {
    const img = document.querySelector(list.dataset.previewList);
    list.querySelectorAll("[data-img]").forEach((row) => {
      row.addEventListener("mouseenter", () => {
        list.querySelectorAll("[data-img]").forEach((r) => r.classList.toggle("is-on", r === row));
        if (img && img.src !== row.dataset.img) {
          img.animate([{ opacity: 0.2, transform: "scale(1.06)" }, { opacity: 1, transform: "scale(1)" }], { duration: 600, easing: "ease-out" });
          img.src = row.dataset.img;
        }
      });
    });
  });

  // 8j) Click-to-play YouTube (loads the video only when clicked)
  document.querySelectorAll("[data-yt]").forEach((box) => {
    box.addEventListener("click", () => {
      box.innerHTML = `<iframe class="absolute inset-0 h-full w-full" src="https://www.youtube-nocookie.com/embed/${box.dataset.yt}?autoplay=1&rel=0" title="Chugachmiut video" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
    }, { once: true });
  });

  // 8k) Cursor-follow ring (desktop only)
  if (matchMedia("(pointer:fine)").matches) {
    const ring = document.createElement("div");
    ring.className = "cursor-ring";
    document.body.appendChild(ring);
    let x = innerWidth / 2, y = innerHeight / 2, rx = x, ry = y;
    addEventListener("pointermove", (e) => { x = e.clientX; y = e.clientY; });
    document.querySelectorAll("a, button").forEach((el) => {
      el.addEventListener("pointerenter", () => ring.classList.add("is-big"));
      el.addEventListener("pointerleave", () => ring.classList.remove("is-big"));
    });
    (function loop() { rx += (x - rx) * 0.18; ry += (y - ry) * 0.18; ring.style.transform = `translate(${rx}px, ${ry}px)`; requestAnimationFrame(loop); })();
  }

  // 8l) Mouse parallax for floating hero photos
  const stage = document.querySelector("[data-stage]");
  if (stage && matchMedia("(pointer:fine)").matches) {
    stage.addEventListener("pointermove", (e) => {
      const r = stage.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      stage.querySelectorAll("[data-depth]").forEach((el) => {
        const d = parseFloat(el.dataset.depth);
        el.style.translate = `${x * d}px ${y * d}px`;
      });
    });
  }

  // 8m) Photo fan opens when it scrolls into view
  const fanIO = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-open"); fanIO.unobserve(e.target); } });
  }, { threshold: 0.3 });
  document.querySelectorAll("[data-fan]").forEach((f) => fanIO.observe(f));

  // 8n) FAQ live search
  const q = document.getElementById("faq-search");
  if (q) {
    q.addEventListener("input", () => {
      const term = q.value.trim().toLowerCase();
      let shown = 0;
      document.querySelectorAll("[data-faq]").forEach((item) => {
        const hit = !term || item.textContent.toLowerCase().includes(term);
        item.classList.toggle("hidden", !hit);
        if (hit) shown++;
      });
      document.querySelectorAll("[data-pane]").forEach((p) => term ? p.classList.remove("hidden") : null);
      if (!term) document.querySelector("[data-tab].is-active")?.click();
      document.getElementById("faq-empty")?.classList.toggle("hidden", shown > 0);
    });
  }

  // 8o) Scroll-scrub text: words light up as you scroll past
  const scrubs = [...document.querySelectorAll("[data-scrub]")];
  scrubs.forEach((el) => {
    el.innerHTML = el.textContent.trim().split(/\s+/).map((w) => `<span class="scrub-w">${w}</span>`).join(" ");
  });
  const scrubTick = () => {
    scrubs.forEach((el) => {
      const r = el.getBoundingClientRect();
      const p = Math.min(Math.max((innerHeight * 0.85 - r.top) / (r.height + innerHeight * 0.4), 0), 1);
      const ws = el.querySelectorAll(".scrub-w");
      const lit = Math.round(p * ws.length);
      ws.forEach((w, i) => w.classList.toggle("is-lit", i < lit));
    });
  };
  if (scrubs.length) { addEventListener("scroll", scrubTick, { passive: true }); scrubTick(); }

  // 8p) Gentle snowfall in [data-snow] sections (canvas)
  document.querySelectorAll("[data-snow]").forEach((box) => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const c = document.createElement("canvas");
    c.className = "pointer-events-none absolute inset-0 h-full w-full";
    box.appendChild(c);
    const ctx = c.getContext("2d");
    let W, H, flakes = [];
    const size = () => {
      W = c.width = box.clientWidth; H = c.height = box.clientHeight;
      flakes = Array.from({ length: Math.round(W / 14) }, () => ({ x: Math.random() * W, y: Math.random() * H, r: 0.6 + Math.random() * 2.2, s: 0.3 + Math.random() * 0.9, d: Math.random() * 6 }));
    };
    size(); addEventListener("resize", size);
    (function tick(t) {
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = "rgba(255,255,255,.75)";
      flakes.forEach((f) => {
        f.y += f.s; f.x += Math.sin(t / 1400 + f.d) * 0.35;
        if (f.y > H) { f.y = -5; f.x = Math.random() * W; }
        ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.283); ctx.fill();
      });
      requestAnimationFrame(tick);
    })(0);
  });

  // 8q) Hero image expands from a rounded card to full width as you scroll
  document.querySelectorAll("[data-expand]").forEach((el) => {
    const run = () => {
      const r = el.getBoundingClientRect();
      const p = Math.min(Math.max(1 - r.top / (innerHeight * 0.7), 0), 1);
      el.style.setProperty("--inset", `${(1 - p) * 4}%`);
      el.style.setProperty("--round", `${(1 - p) * 40 + 0}px`);
    };
    addEventListener("scroll", run, { passive: true }); run();
  });

  // 8r) Quick booking in hero: carry choices into the contact form
  const quick = document.getElementById("quick-book");
  quick?.addEventListener("submit", (e) => {
    e.preventDefault();
    const d = new FormData(quick);
    location.href = `contact.html?service=${encodeURIComponent(d.get("service") || "")}&date=${encodeURIComponent(d.get("date") || "")}#appointment`;
  });
  const qs = new URLSearchParams(location.search);
  if (qs.get("service") && document.getElementById("service")) document.getElementById("service").value = qs.get("service");
  if (qs.get("date") && document.getElementById("appt-date")) {
    const di = document.getElementById("appt-date");
    setTimeout(() => { di.value = qs.get("date"); di.dispatchEvent(new Event("change")); }, 50);
  }

  // 9) Appointment form: date <-> day sync
  const form = document.getElementById("appt-form");
  if (form) initAppointment(form);

  // footer year
  document.querySelectorAll("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));
});

function initAppointment(form) {
  const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const OPEN = [1, 2, 3, 4]; // Mon–Thu 9:00–5:00
  const dateIn = form.querySelector("#appt-date");
  const dayIn = form.querySelector("#appt-day");
  const chips = form.querySelectorAll(".day-chip");
  const note = form.querySelector("#date-note");
  const slots = form.querySelector("#appt-time");

  const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const today = new Date(); today.setHours(0, 0, 0, 0);
  dateIn.min = iso(today);

  // time slots: Mon–Thu 9:00 AM – 4:30 PM
  const buildSlots = (dayIdx) => {
    const keep = slots.value;
    slots.innerHTML = '<option value="">Select time…</option>';
    for (let h = 9; h < 17; h++) {
      for (const m of [0, 30]) {
        const label = `${((h + 11) % 12) + 1}:${m ? "30" : "00"} ${h < 12 ? "AM" : "PM"}`;
        slots.insertAdjacentHTML("beforeend", `<option value="${label}">${label}</option>`);
      }
    }
    if ([...slots.options].some((o) => o.value === keep)) slots.value = keep;
  };
  buildSlots(2);

  const setActiveChip = (dayIdx) => chips.forEach((c) => c.classList.toggle("is-active", +c.dataset.day === dayIdx));

  const fromDate = () => {
    if (!dateIn.value) return;
    const d = new Date(dateIn.value + "T00:00:00");
    const idx = d.getDay();
    dayIn.value = DAYS[idx];
    buildSlots(idx);
    setActiveChip(idx);
    const closed = !OPEN.includes(idx);
    note.textContent = closed
      ? `We're closed on ${DAYS[idx]}s — please pick Monday to Thursday.`
      : `${DAYS[idx]}, ${d.toLocaleDateString(undefined, { month: "long", day: "numeric", year: "numeric" })} — great choice!`;
    note.className = "mt-2 text-xs font-medium " + (closed ? "text-red-500" : "text-mint-dark");
    dateIn.setCustomValidity(closed ? "Closed on weekends" : "");
  };

  // Pick a day chip -> jump to the next date that falls on that day
  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const target = +chip.dataset.day;
      const d = new Date(today);
      d.setDate(d.getDate() + ((target - d.getDay() + 7) % 7 || 0));
      dateIn.value = iso(d);
      fromDate();
    });
  });
  dateIn.addEventListener("change", fromDate);
  dayIn.addEventListener("change", () => {
    const target = DAYS.indexOf(dayIn.value);
    if (target < 0) return;
    const d = new Date(today);
    d.setDate(d.getDate() + ((target - d.getDay() + 7) % 7));
    dateIn.value = iso(d);
    fromDate();
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    const data = Object.fromEntries(new FormData(form));
    const ok = document.getElementById("appt-success");
    ok.querySelector("[data-summary]").textContent =
      `${data.name}, we've received your request for ${data.service} on ${data.day}, ${data.date} at ${data.time}. We'll call you at ${data.phone} to confirm.`;
    ok.classList.remove("hidden");
    ok.animate([{ opacity: 0, transform: "scale(.95)" }, { opacity: 1, transform: "none" }], { duration: 450, easing: "ease-out" });
    form.reset(); setActiveChip(-1); note.textContent = "";
  });
}
