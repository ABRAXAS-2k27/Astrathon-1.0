import { useEffect, useMemo, useRef } from "react";
import "./MissionTimeline.css";

/* Default data = the supplied PDF. Pass your own via the `events` prop. */
const DEFAULT_EVENTS = [
  {
    title: "Registrations Open",
    date: "2026-12-20",
    time: null,
    description:
      "Registration is free. Open to B.Tech, B.Sc, M.Tech, M.Sc and integrated students from any college.",
  },
  {
    title: "Registrations Close",
    date: "2027-01-24",
    time: null,
    description: "Registrations close.",
  },
  {
    title: "Day 1: Opening Ceremony and Hacking Begins",
    date: "2027-01-30",
    time: null,
    description: "The 24-hour hackathon begins with the opening ceremony.",
  },
  {
    title: "Day 2: Final Demos, Judging and Awards",
    date: "2027-01-31",
    time: null,
    description:
      "Teams present final demos to the expert jury, followed by judging and the awards.",
  },
];

/* One look per planet: hue + whether it gets a ring (Saturn style). */
const PLANETS = [
  { hue: 190, secondaryHue: 220, ring: false },
  { hue: 32, secondaryHue: 18, ring: true },
  { hue: 265, secondaryHue: 315, ring: false },
  { hue: 340, secondaryHue: 280, ring: true },
  { hue: 150, secondaryHue: 185, ring: false },
  { hue: 55, secondaryHue: 20, ring: false },
]

/* "YYYY-MM-DD" -> LOCAL date (avoids the UTC off-by-one bug). */
const parseLocal = (s) => {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y, m - 1, d);
};
const startOfToday = () => {
  const n = new Date();
  return new Date(n.getFullYear(), n.getMonth(), n.getDate());
};
const fmt = (d) =>
  d.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });

function describe(date, today) {
  const diff = Math.round((date - today) / 86400000);
  if (diff < 0) return { status: "past", label: "Completed" };
  if (diff === 0) return { status: "current", label: "Happening today" };
  return { status: "upcoming", label: diff === 1 ? "Tomorrow" : `In ${diff} days` };
}

export default function MissionTimeline({ events = DEFAULT_EVENTS, sunLabel = "ASTRATHON 2027" }) {
  const rootRef = useRef(null);

  const items = useMemo(() => {
    const today = startOfToday();
    return [...events]
      .map((e) => ({ ...e, _d: parseLocal(e.date) }))
      .sort((a, b) => a._d - b._d)
      .map((e) => ({ ...e, ...describe(e._d, today) }));
  }, [events]);

  /* Scroll progress -> --p (0..1) drives the glowing line + traveller. */
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return undefined;
    let raf = 0;
    let tracking = false;
    const update = () => {
      raf = 0;
      if (!tracking) return;
      const r = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (window.innerHeight * 0.55 - r.top) / Math.max(r.height, 1)));
      el.style.setProperty("--p", p.toFixed(4));
      /* Light each planet once the travelling dot has passed its centre. */
      const headY = r.top + p * r.height;
      el.querySelectorAll(".mt__item").forEach((item) => {
        const n = item.querySelector(".mt__node");
        if (!n) return;
        const nr = n.getBoundingClientRect();
        item.dataset.lit = nr.top + nr.height / 2 <= headY ? "1" : "0";
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    const startTracking = () => {
      if (tracking) return;
      tracking = true;
      el.classList.remove("is-offscreen");
      el.classList.add("is-tracking");
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll);
      update();
    };
    const stopTracking = () => {
      if (!tracking) return;
      tracking = false;
      el.classList.add("is-offscreen");
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
      raf = 0;
    };
    el.classList.add("is-offscreen");
    const observer = "IntersectionObserver" in window
      ? new IntersectionObserver(([entry]) => {
          if (entry.isIntersecting) startTracking();
          else stopTracking();
        })
      : null;
    observer?.observe(el);
    if (!observer) startTracking();
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      observer?.disconnect();
      el.classList.remove("is-tracking");
      el.classList.remove("is-offscreen");
    };
  }, [items]);

  /* Reveal cards on scroll. Content is visible by default: it is only
     hidden AFTER this effect arms it, and a timer force-reveals everything,
     so the section can never stay blank. */
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return undefined;
    const cards = el.querySelectorAll("[data-reveal]");
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) return undefined;
    el.classList.add("is-armed");
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("is-in");
            io.unobserve(en.target);
          }
        }),
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    cards.forEach((c) => io.observe(c));
    const t = setTimeout(() => cards.forEach((c) => c.classList.add("is-in")), 2500);
    return () => {
      io.disconnect();
      clearTimeout(t);
      el.classList.remove("is-armed");
    };
  }, [items]);

  if (!items.length) return <p className="mt__empty">No events yet.</p>;

  return (
    <div className="mt" ref={rootRef}>
      <div className="mt__rail" aria-hidden="true">
        <span className="mt__fill" />
        <span className="mt__head" />
      </div>

      <div className="mt__sun" aria-hidden="true">
        <span className="mt__sun-core" />
        <span className="mt__sun-label">{sunLabel}</span>
      </div>

      <ol className="mt__list">
        {items.map((e, i) => {
          const p = PLANETS[i % PLANETS.length];
          return (
            <li
              key={`${e.date}-${e.title}`}
              className={`mt__item ${i % 2 ? "mt__item--r" : "mt__item--l"} is-${e.status}`}
              style={{ "--hue": p.hue, "--secondary-hue": p.secondaryHue }}
            >
              <span className="mt__node" aria-hidden="true">
                <span className="mt__orbit" />
                <span className={`mt__planet${p.ring ? " has-ring" : ""}`} />
              </span>

              <article className="mt__card" data-reveal>
                <header className="mt__meta">
                  <span className="mt__phase">PHASE {String(i + 1).padStart(2, "0")}</span>
                  <time className="mt__date" dateTime={e.date}>
                    {fmt(e._d)}
                  </time>
                </header>
                <h3 className="mt__title">{e.title}</h3>
                {e.time ? <p className="mt__time">{e.time}</p> : null}
                {e.description ? <p className="mt__desc">{e.description}</p> : null}
                <span className="mt__status">
                  <i /> {e.label}
                </span>
              </article>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
