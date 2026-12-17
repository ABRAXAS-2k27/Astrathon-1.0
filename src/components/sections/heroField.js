import blackHole from "./blackHole";

const INTRO_HOLD_SECONDS = 1.1;
const INTRO_TRANSITION_SECONDS = 0.5;
const INTRO_DURATION_SECONDS = INTRO_HOLD_SECONDS + INTRO_TRANSITION_SECONDS;

// Neural celestial sphere: drawn live, so it never loops like a video. Returns a cleanup function.
export default function heroField(canvas) {
  const g = canvas.getContext("2d");
  if (!g) return () => {};
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  // coarse continent outlines as lon,lat pairs
  const land = ["-168,66 -140,70 -95,72 -60,60 -53,47 -76,35 -81,25 -97,26 -97,18 -83,9 -105,20 -125,40 -130,55 -165,55",
    "-80,9 -60,11 -35,-6 -40,-22 -58,-38 -68,-55 -75,-45 -71,-18 -81,-5",
    "-17,15 -10,35 10,37 32,31 43,12 51,11 40,-15 32,-29 19,-35 12,-17 9,4 -8,5",
    "-10,36 -9,43 -1,49 8,57 5,61 25,71 70,73 110,77 180,68 160,60 140,54 127,35 121,30 108,18 105,9 98,8 92,22 80,13 77,8 72,20 60,25 50,30 40,38 27,37 14,38 3,43",
    "35,30 50,30 59,23 44,12", "114,-22 130,-12 142,-11 153,-26 146,-39 131,-32 115,-34", "-52,60 -20,70 -20,82 -60,82", "-6,50 2,52 -3,59 -8,55"]
    .map((r) => r.split(" ").map((c) => c.split(",").map(Number)));
  const inside = (x, y, v) => v.reduce((hit, [ax, ay], i) => {
    const [bx, by] = v[(i + v.length - 1) % v.length];
    return (ay > y) !== (by > y) && x < ((bx - ax) * (y - ay)) / (by - ay) + ax ? !hit : hit;
  }, false);
  const rad = Math.PI / 180;
  const vec = (lon, lat) => [Math.cos(lat * rad) * Math.sin(lon * rad), -Math.sin(lat * rad), Math.cos(lat * rad) * Math.cos(lon * rad)];
  const N = innerWidth < 700 ? 3000 : 7000;
  const dots = [];
  for (let i = 0; i < N; i++) {
    const lat = Math.asin(1 - (2 * (i + 0.5)) / N) / rad, lon = ((i * 137.508) % 360) - 180;
    if (lat < -70 || land.some((v) => inside(lon, lat, v))) dots.push(vec(lon, lat));
  }
  // city nodes, each linked to its 3 nearest
  const pts = [[77.6,13], [77.2,28.6], [0,51.5], [-74,40.7], [-122,37.8], [139.7,35.7], [151,-33.9], [55,25], [103.8,1.3], [37,-1], [-46.6,-23.5], [18,-34], [37.6,55.7], [116,40], [-99,19], [13,52]].map((c) => vec(...c));
  const gap = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
  const links = pts.flatMap((p, i) => pts.map((q, j) => [gap(p, q), j]).sort((a, b) => a[0] - b[0]).slice(1, 4).map(([, j]) => [i, j]));
  // points along a raised arc between two cities
  const arcs = links.map(([i, j]) => Array.from({ length: 25 }, (_, n) => {
    const k = n / 24, v = pts[i].map((c, m) => c + (pts[j][m] - c) * k);
    const up = (1 + 0.18 * Math.sin(Math.PI * k)) / Math.hypot(...v);
    return v.map((c) => c * up);
  }));
  const pick = () => ({ l: (Math.random() * links.length) | 0, t: 0, s: 0.008 + Math.random() * 0.018 });
  const pulses = Array.from({ length: 16 }, pick);
  // radius, tilt, roll, speed, colour, label
  const orbits = [[1.35, 1.25, -0.3, 0.23, "255,255,255", "ψ(x,t)"], [1.6, 1.4, 0.38, -0.17, "255,255,255", "∇·E = ρ/ε₀"], [1.9, 1.15, 0.08, 0.11, "255,255,255", "E = mc²"]];
  const mouse = { x: -999, y: -999, tx: 0, ty: 0 };
  let raf = 0, w = 0, h = 0, t = 0, last = 0, visible = !("IntersectionObserver" in window);
  // intro: black hole -> Earth. Skipped with reduced motion or when reloading further down the page.
  const sec0 = canvas.closest(".oa");
  const intro = !still && !(sec0 && sec0.getBoundingClientRect().top < -40);
  const hero = canvas.parentElement.querySelector(".oa__hero");
  if (intro && hero) { hero.style.transition = "none"; hero.style.opacity = 0; }
  const revealHero = () => {
    if (!hero) return;
    hero.style.transition = "opacity 0.8s";
    hero.style.opacity = 1;
  };
  let hole = intro ? blackHole(canvas) : null;
  // hold scrolling until the intro has played
  const block = (e) => {
    if (e.type === "keydown" && !/^(Arrow(Up|Down)|Page(Up|Down)|Home|End| )$/.test(e.key)) return;
    e.preventDefault(); e.stopPropagation();
  };
  const lock = (on) => ["wheel", "touchmove", "keydown"].forEach((n) => (on ? addEventListener : removeEventListener)(n, block, { capture: true, passive: false }));
  if (hole) lock(true);
  const finish = () => { hole?.remove(); hole = null; lock(false); };

  const draw = (now) => {
    raf = 0;
    if (!still && (!visible || document.hidden)) return;
    const sec = canvas.closest(".oa");
    const b = sec?.getBoundingClientRect();
    const p = b && !still ? Math.min(1, Math.max(0, -b.top / Math.max(1, b.height - innerHeight) / 0.3)) : 0;
    t += Math.min(50, now - last || 16) / 1000; last = now;
    if (intro && p > 0.02) t = Math.max(t, INTRO_DURATION_SECONDS); // page moved anyway (nav link, scrollbar): go straight to Earth
    g.clearRect(0, 0, w, h);
    if (p >= 1) { finish(); revealHero(); return; }
    const k = intro ? Math.min(1, Math.max(0, (t - INTRO_HOLD_SECONDS) / INTRO_TRANSITION_SECONDS)) : 1;
    const m = k * k * (3 - 2 * k); // 0 = black hole, 1 = Earth
    const fade = (1 - p) * m;
    if (hero && m > 0.8 && hero.style.opacity !== "1") revealHero();
    if (m === 0) {
      const introRadius = Math.min(w, h) * 0.34 * (1 + p * 1.6) * 0.38;
      if (hole) hole.draw(w / 2, h * 0.45, introRadius, t, Math.min(1, t / 0.8));
      scheduleFrame();
      return;
    }
    const R = Math.min(w, h) * 0.34 * (1 + p * 1.6) * (0.38 + 0.62 * m), cx = w / 2, cy = h * 0.45;
    const ay = -1.35 + t * 0.07 + mouse.tx * 0.6, ax = -0.35 + mouse.ty * 0.4; // starts over India
    const turn = ([x, y, z]) => {
      const X = x * Math.cos(ay) + z * Math.sin(ay), Z = z * Math.cos(ay) - x * Math.sin(ay);
      return [X, y * Math.cos(ax) - Z * Math.sin(ax), y * Math.sin(ax) + Z * Math.cos(ax)];
    };
    const calm = (Y) => Math.min(1, 0.3 + Math.abs(Y * R) / (h * 0.16)); // dim behind the title
    const line = (a, c, col, al) => { g.strokeStyle = `rgba(${col},${al})`; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(c[0], c[1]); g.stroke(); };
    const dot = (x, y, r, col, al) => { g.fillStyle = `rgba(${col},${al})`; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
    const disc = (x, y, r0, r1, stops) => {
      const f = g.createRadialGradient(x, y, r0, cx, cy, r1);
      stops.forEach(([o, c]) => f.addColorStop(o, c));
      g.fillStyle = f; g.beginPath(); g.arc(cx, cy, r1, 0, 7); g.fill();
    };
    g.lineWidth = 1;
    g.globalAlpha = fade;
    disc(cx, cy, R * 0.9, R * 1.22, [[0, "rgba(255,255,255,0)"], [0.3, "rgba(255,255,255,.3)"], [1, "rgba(255,255,255,0)"]]);
    disc(cx - R * 0.45, cy - R * 0.4, 0, R, [[0, "#242424"], [0.55, "#0e0e0e"], [1, "#000000"]]);
    g.globalAlpha = 1;
    const brightnessPaths = Array.from({ length: 6 }, () => []);
    dots.forEach((v) => {
      const [X, Y, Z] = turn(v);
      if (Z < 0) return;
      const sun = Math.max(0, -0.6 * X - 0.45 * Y + 0.66 * Z); // lit from the upper left
      const brightness = (0.35 + sun * 0.6) * calm(Y);
      const level = Math.min(5, Math.max(0, Math.round(brightness * 5)));
      brightnessPaths[level].push([cx + X * R - 1, cy + Y * R - 1]);
    });
    g.globalAlpha = fade;
    brightnessPaths.forEach((points, level) => {
      if (!points.length) return;
      g.fillStyle = `rgba(255,255,255,${level / 5})`;
      g.beginPath();
      points.forEach(([x, y]) => g.rect(x, y, 2, 2));
      g.fill();
    });
    g.globalAlpha = 1;
    const screen = (v) => { const [X, Y, Z] = turn(v); return [cx + X * R, cy + Y * R, Z > 0 ? calm(Y) * fade : 0]; };
    const A = arcs.map((a) => a.map(screen));
    A.forEach((a) => a.slice(1).forEach((q, n) => line(a[n], q, "255,255,255", Math.min(a[n][2], q[2]) * 0.3)));
    pts.map(screen).forEach((a) => {
      dot(a[0], a[1], 2.2, "255,255,255", a[2]);
      const m = Math.hypot(a[0] - mouse.x, a[1] - mouse.y);
      if (m < 160 && a[2]) line(a, [mouse.x, mouse.y], "255,255,255", (1 - m / 160) * 0.6 * fade);
    });
    pulses.forEach((u) => {
      u.t += u.s;
      if (u.t > 1) Object.assign(u, pick());
      const q = A[u.l][Math.floor(Math.min(u.t, 1) * 24)];
      dot(q[0], q[1], 2.4, "255,255,255", q[2]);
    });
    g.font = "11px ui-monospace, monospace";
    orbits.forEach(([r, tilt, roll, sp, col, label], k) => {
      const at = (q) => {
        const x = Math.cos(q) * r * R, y = Math.sin(q) * r * R * Math.cos(tilt);
        return [cx + x * Math.cos(roll) - y * Math.sin(roll), cy + x * Math.sin(roll) + y * Math.cos(roll)];
      };
      g.strokeStyle = `rgba(${col},${0.2 * fade})`;
      g.beginPath();
      for (let q = 0; q <= 6.3; q += 0.07) g.lineTo(...at(q));
      g.stroke();
      const q = t * sp + k * 2.1;
      for (let n = 1; n < 24; n++) line(at(q - Math.sign(sp) * n * 0.025), at(q - Math.sign(sp) * (n - 1) * 0.025), col, (1 - n / 24) * fade);
      const [x, y] = at(q);
      dot(x, y, 3, col, fade);
      g.fillText(label, x + 9, y - 7);
    });
    if (hole) {
      if (m < 1) hole.draw(cx, cy, (R / (0.38 + 0.62 * m)) * 0.38 * Math.pow(14, m), t, Math.min(1, t / 0.8) * Math.min(1, (1 - m) / 0.4)); // dive into the hole
      else finish();
    }
    scheduleFrame();
  };
  const scheduleFrame = () => {
    if (!still && visible && !document.hidden && !raf) raf = requestAnimationFrame(draw);
  };
  const stopFrame = () => {
    cancelAnimationFrame(raf);
    raf = 0;
  };
  const updateActivity = () => {
    if (!sec0) return;
    const progress = Math.min(1, Math.max(0, -sec0.getBoundingClientRect().top / Math.max(1, sec0.getBoundingClientRect().height - innerHeight) / 0.3));
    if (progress < 1) scheduleFrame();
    else stopFrame();
  };
  const observer = "IntersectionObserver" in window
    ? new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        if (visible) updateActivity();
        else stopFrame();
      })
    : null;
  const size = () => {
    const d = Math.min(devicePixelRatio || 1, 2);
    w = canvas.clientWidth; h = canvas.clientHeight;
    canvas.width = w * d; canvas.height = h * d;
    g.setTransform(d, 0, 0, d, 0, 0);
    if (still) draw(0);
    else scheduleFrame();
  };
  const move = (e) => {
    const b = canvas.getBoundingClientRect();
    mouse.x = e.clientX - b.left; mouse.y = e.clientY - b.top;
    mouse.tx = mouse.x / w - 0.5; mouse.ty = mouse.y / h - 0.5;
  };
  size();
  addEventListener("resize", size);
  const onScroll = () => updateActivity();
  const onVisibilityChange = () => {
    if (document.hidden) stopFrame();
    else updateActivity();
  };
  observer?.observe(canvas.parentElement);
  addEventListener("scroll", onScroll, { passive: true });
  document.addEventListener("visibilitychange", onVisibilityChange);
  if (!still) { addEventListener("pointermove", move); updateActivity(); }
  return () => {
    finish();
    stopFrame();
    observer?.disconnect();
    removeEventListener("resize", size);
    removeEventListener("scroll", onScroll);
    removeEventListener("pointermove", move);
    document.removeEventListener("visibilitychange", onVisibilityChange);
  };
}
