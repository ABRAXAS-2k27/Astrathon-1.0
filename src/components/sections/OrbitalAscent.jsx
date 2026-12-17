import { useEffect, useMemo, useRef } from "react";
import AbraxasLogo from "@/assets/brand-marks/AbraxasMark.png";
import NimbusLogo from "@/assets/brand-marks/NimbusMark.png";
import HeroField from "./HeroField.jsx";
import "./OrbitalAscent.css";

const clamp01 = (x) => Math.min(1, Math.max(0, x));
const seg = (p, a, b) => clamp01((p - a) / (b - a));
const ease = (t) => 1 - Math.pow(1 - t, 3);
const hash = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const reducedMotion = () => !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

/**
 * Hero -> About: "orbital descent". Nothing zooms. The title dissolves into
 * stardust, a planet rises from below (atmosphere, city lights, aurora,
 * orbital sunrise) and the About headline arrives on the horizon.
 * Put your About section directly after this component.
 */
export default function OrbitalAscent({
  title = "ASTRATHON 2027",
  subtitle = "Beyond the Boundaries of Possibility",
  kicker = "01 / ABOUT ASTRATHON",
  headline = "Physics, put to work.",
  cue = "SCROLL TO ENTER THE UNIVERSE ↓",
}) {
  const secRef = useRef(null);
  const stageRef = useRef(null);
  const starsRef = useRef(null);
  const lightsRef = useRef(null);
  const altRef = useRef(null);
  const letterRefs = useRef([]);
  const state = useRef({ p: 0, v: 0 });

  const letters = useMemo(
    () => Array.from(title).map((ch, i) => ({ ch, a: hash(i), b: hash(i + 31), c: hash(i + 77) })),
    [title]
  );

  const enterUniverse = () => {
    const section = secRef.current;
    if (!section) return;

    const destination = section.getBoundingClientRect().top + window.scrollY + section.offsetHeight - window.innerHeight;
    const behavior = reducedMotion() ? "auto" : "smooth";

    window.scrollTo({ top: Math.max(0, destination), behavior });
  };

  /* scroll progress -> CSS variables + per-letter dissolve */
  useEffect(() => {
    const sec = secRef.current, stage = stageRef.current;
    if (!sec || !stage) return undefined;
    if (reducedMotion()) {
      sec.classList.add("is-static");
      stage.classList.add("is-static");
      return () => { sec.classList.remove("is-static"); stage.classList.remove("is-static"); };
    }
    let raf = 0;
    const set = (k, v) => stage.style.setProperty(k, v);
    const update = () => {
      raf = 0;
      const r = sec.getBoundingClientRect();
      const p = clamp01(-r.top / Math.max(1, r.height - window.innerHeight));
      state.current.p = p;
      const t = seg(p, 0.02, 0.36);
      const sunT = seg(p, 0.35, 0.9);
      set("--cue", (1 - seg(p, 0, 0.08)).toFixed(3));
      set("--sub", (1 - seg(p, 0, 0.2)).toFixed(3));
      set("--rise", (1 - ease(seg(p, 0.12, 0.8))).toFixed(4));
      set("--sun", Math.sin(Math.PI * sunT).toFixed(3));
      set("--sunx", (12 + sunT * 24).toFixed(2) + "%");
      set("--haze", seg(p, 0.25, 0.8).toFixed(3));
      set("--aurora", seg(p, 0.5, 0.9).toFixed(3));
      set("--arrive", seg(p, 0.52, 0.86).toFixed(3));
      set("--scene-fade", seg(p, 0.68, 1).toFixed(3));
      letterRefs.current.forEach((el, i) => {
        const L = letters[i];
        if (!el || !L) return;
        const u = clamp01(t * 1.5 - i * 0.035); // staggered per letter
        el.style.opacity = String((1 - u).toFixed(3));
        el.style.transform = `translate3d(${((L.b - 0.5) * 90 * u).toFixed(1)}px, ${(-(50 + L.a * 150) * u).toFixed(1)}px, 0) rotate(${((L.c - 0.5) * 40 * u).toFixed(1)}deg)`;
        el.style.filter = u > 0.01 ? `blur(${(u * 9).toFixed(1)}px)` : "none";
      });
      if (altRef.current) altRef.current.textContent = String(Math.round(408 - 396 * ease(seg(p, 0.05, 0.95))));
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, [letters]);

  /* parallax star field: 3 depth layers drift as you descend, streak with scroll speed */
  useEffect(() => {
    const canvas = starsRef.current;
    const ctx = canvas && canvas.getContext("2d");
    if (!canvas || !ctx) return undefined;
    const reduce = reducedMotion();
    const small = window.innerWidth < 700;
    const mk = (n) => Array.from({ length: small ? Math.round(n * 0.55) : n }, () => ({ x: Math.random(), y: Math.random(), ph: Math.random() * 6.28 }));
    const layers = [
      { sp: 0.12, sz: 0.7, al: 0.55, stars: mk(150) },
      { sp: 0.35, sz: 1.1, al: 0.75, stars: mk(90) },
      { sp: 0.8, sz: 1.7, al: 0.95, stars: mk(45) },
    ];
    let w = 0, h = 0, raf = 0, visible = !("IntersectionObserver" in window), lastP = state.current.p;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = Math.max(1, Math.round(w * dpr));
      canvas.height = Math.max(1, Math.round(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);
    const scheduleFrame = () => {
      if (visible && !document.hidden && !raf) raf = requestAnimationFrame(frame);
    };
    const io = "IntersectionObserver" in window ? new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) scheduleFrame();
      else {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    }) : null;
    io?.observe(canvas);
    const frame = (now) => {
      raf = 0;
      if (!visible || document.hidden) return;
      const s = state.current;
      s.v = s.v * 0.88 + Math.abs(s.p - lastP) * 12; // smoothed scroll speed
      lastP = s.p;
      ctx.clearRect(0, 0, w, h);
      for (const L of layers) {
        const len = reduce ? 0 : Math.min(40, s.v * h * L.sp * 0.06);
        for (const st of L.stars) {
          const y = ((((st.y - s.p * L.sp * 1.6) % 1) + 1) % 1) * h;
          const x = st.x * w;
          const a = L.al * (reduce ? 1 : 0.7 + 0.3 * Math.sin(now / 900 + st.ph));
          if (len > 2) {
            ctx.strokeStyle = `rgba(255,255,255,${a})`;
            ctx.lineWidth = L.sz;
            ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + len); ctx.stroke();
          } else {
            ctx.fillStyle = `rgba(255,255,255,${a})`;
            ctx.fillRect(x - L.sz / 2, y - L.sz / 2, L.sz, L.sz);
          }
        }
      }
      scheduleFrame();
    };
    const onVisibilityChange = () => {
      if (document.hidden) {
        cancelAnimationFrame(raf);
        raf = 0;
      } else {
        scheduleFrame();
      }
    };
    document.addEventListener("visibilitychange", onVisibilityChange);
    scheduleFrame();
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("resize", resize);
      io?.disconnect();
    };
  }, []);

  /* procedural night-side city lights, drawn once */
  useEffect(() => {
    const c = lightsRef.current;
    const ctx = c && c.getContext("2d");
    if (!c || !ctx) return;
    c.width = 1400; c.height = 520;
    const rnd = Math.random;
    ctx.shadowBlur = 4;
    for (let k = 0; k < 16; k++) {
      const cx = rnd() * 1400, cy = 110 + rnd() * 360, n = 50 + rnd() * 90, spread = 20 + rnd() * 50;
      for (let j = 0; j < n; j++) {
        const x = cx + (rnd() + rnd() + rnd() - 1.5) * spread * 2;
        const y = cy + (rnd() + rnd() + rnd() - 1.5) * spread * 1.2;
        const cool = rnd() < 0.12;
        ctx.shadowColor = cool ? "rgba(170,210,255,.8)" : "rgba(255,190,100,.8)";
        ctx.fillStyle = cool ? "rgba(200,225,255,1)" : "rgba(255,205,130,1)";
        ctx.globalAlpha = (0.3 + rnd() * 0.65) * Math.min(1, y / 160);
        const s = 0.6 + rnd() * 1.3;
        ctx.fillRect(x, y, s, s);
      }
    }
  }, []);

  return (
    <section className="oa" ref={secRef} aria-label="Introduction">
      <div className="oa__stage" ref={stageRef}>
        <canvas className="oa__stars" ref={starsRef} aria-hidden="true" />
        <div className="oa__logos" aria-label="Astrathon partners">
          <img src={AbraxasLogo} alt="Team Abraxas logo" />
          <img src={NimbusLogo} alt="Nimbus 2027 logo" />
        </div>
        <div className="oa__haze" aria-hidden="true" />
        <div className="oa__planet" aria-hidden="true">
          <div className="oa__body"><canvas className="oa__lights" ref={lightsRef} /></div>
          <div className="oa__aurora" />
          <div className="oa__sun" />
        </div>

        <HeroField />
        <div className="oa__hero">
          <h1 className="oa__title" aria-label={title}>
            {letters.map((L, i) => (
              <span key={i} aria-hidden="true" ref={(el) => { letterRefs.current[i] = el; }}>
                {L.ch === " " ? "\u00A0" : L.ch}
              </span>
            ))}
          </h1>
          <p className="oa__sub">{subtitle}</p>
        </div>

        <div className="oa__arrive">
          <div className="oa__kicker">{kicker}</div>
          <h2 aria-label={headline}>
            {headline.split(" ").map((word, i) => (
              <span key={i} aria-hidden="true" style={{ "--i": i }}>{word}&nbsp;</span>
            ))}
          </h2>
        </div>

        <button type="button" className="oa__cue" onClick={enterUniverse} aria-label="Scroll to enter the universe">
          {cue}
        </button>
        <div className="oa__hud" aria-hidden="true">ALT <b ref={altRef}>408</b> KM · V 7.66 KM/S</div>
      </div>
    </section>
  );
}
