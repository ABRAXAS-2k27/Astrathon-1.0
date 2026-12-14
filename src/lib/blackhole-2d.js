
/**
 * Canvas 2D fallback for browsers without WebGL.
 * Renders a Keplerian accretion disk, Doppler-shifted particles,
 * photon ring, gravitational-lensing halo and explosion animation.
 */

const PARTICLE_COUNT = 400;
const EXPLOSION_PARTICLE_COUNT = 200;
const EXPLOSION_MS = 800;
const RESORT_EVERY = 10;
const MAX_DPR = 2;

const REFERENCE_SIZE = 300;
const EVENT_HORIZON = 34;
const INNER_DISK = 50;
const OUTER_DISK = 130;

function createDiskParticle(inner, outer) {
  const radius = inner + Math.random() ** 0.6 * (outer - inner);
  const angle = Math.random() * Math.PI * 2;
  const temp = 1 - (radius - inner) / (outer - inner);
  const doppler = Math.cos(angle);

  const [r, g, b] =
    doppler > 0
      ? [200 + temp * 55, 150 + temp * 80, 100 + doppler * 100]
      : [255, 100 + temp * 100, 50 - doppler * 30];

  return {
    radius,
    angle,
    speed: 0.8 / Math.sqrt(radius),
    brightness: 0.3 + temp * 0.7,
    r,
    g,
    b,
    verticalOffset: Math.sin(angle) * radius * 0.15,
  };
}

const projectY = (p, centerY) =>
  centerY + Math.sin(p.angle) * p.radius * 0.3 + p.verticalOffset;

export function createBlackHole2D(canvas, size) {
  const ctx = canvas.getContext("2d");

  if (!ctx) throw new Error("BlackHole: 2D context unavailable");
const center = REFERENCE_SIZE / 2
const scale = 1

let viewportWidth = window.innerWidth
let viewportHeight = window.innerHeight
let dpr = 1
let viewScale = 1

const resize = () => {
  viewportWidth = window.innerWidth
  viewportHeight = window.innerHeight

  dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR)

  viewScale = Math.min(viewportWidth / REFERENCE_SIZE, viewportHeight / REFERENCE_SIZE, 2)

  canvas.width = Math.round(viewportWidth * dpr)
  canvas.height = Math.round(viewportHeight * dpr)

  canvas.style.width = "100vw"
  canvas.style.height = "100vh"
}

resize()

const resizeObserver = new ResizeObserver(resize)
resizeObserver.observe(document.documentElement)

  const horizonRadius = EVENT_HORIZON * scale;
  const inner = INNER_DISK * scale;
  const outer = OUTER_DISK * scale;

  const particles = Array.from(
    { length: PARTICLE_COUNT },
    () => createDiskParticle(inner, outer)
  );

  const sorted = [...particles].sort(
    (a, b) => projectY(a, center) - projectY(b, center)
  );

  let explosion = [];

  let hovered = false;
  let exploding = false;
  let reducedMotion = false;
  let explosionStart = 0;
  let frame = 0;
  let frameId = null;
  let active = true;

  const horizonGradient = ctx.createRadialGradient(
    center, center, 0,
    center, center, horizonRadius
  );

  horizonGradient.addColorStop(0, "rgba(10,5,5,1)");
  horizonGradient.addColorStop(1, "rgba(0,0,0,1)");

  let cached = null;

  const gradients = () => {
    if (cached) return cached;

    const shimmer = ctx.createRadialGradient(
      center, center, horizonRadius + 14,
      center, center, horizonRadius + 35
    );

    shimmer.addColorStop(
      0,
      `rgba(180,100,30,${hovered ? 0.28 : 0.15})`
    );
    shimmer.addColorStop(1, "rgba(180,100,30,0)");

    const photon = ctx.createRadialGradient(
      center, center, horizonRadius + 2,
      center, center, horizonRadius + 14
    );

    photon.addColorStop(
      0,
      `rgba(255,200,80,${hovered ? 1 : 0.9})`
    );
    photon.addColorStop(1, "rgba(255,80,0,0)");

    const pulse = ctx.createRadialGradient(
      center, center, horizonRadius,
      center, center, outer + 30
    );

    pulse.addColorStop(0, "rgba(255,150,50,0.14)");
    pulse.addColorStop(0.35, "rgba(255,100,0,0.09)");
    pulse.addColorStop(1, "rgba(255,0,0,0)");

    cached = { shimmer, photon, pulse };

    return cached;
  };

  const fillCircle = (fill, radius) => {
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.arc(center, center, radius, 0, Math.PI * 2);
    ctx.fill();
  };

  const drawDisk = () => {
    if (frame % RESORT_EVERY === 0) {
      sorted.sort(
        (a, b) => projectY(a, center) - projectY(b, center)
      );
    }

    const speedMultiplier = hovered ? 1.4 : 1;

    for (const p of sorted) {
      if (!reducedMotion) {
        p.angle += p.speed * 0.01 * speedMultiplier;

        if (p.angle > Math.PI * 2) {
          p.angle -= Math.PI * 2;
        }
      }

      const x = center + Math.cos(p.angle) * p.radius;
      const y = projectY(p, center);

      const particleSize =
        1 + (1 - p.radius / (150 * scale)) * 1.5;

      const alpha =
        p.brightness * (0.4 + 0.6 * Math.abs(Math.cos(p.angle)));

      ctx.fillStyle = `rgba(${p.r}, ${p.g}, ${p.b}, ${alpha})`;

      ctx.beginPath();
      ctx.arc(x, y, particleSize, 0, Math.PI * 2);
      ctx.fill();
    }
  };

  const drawCore = () => {
    const { shimmer, photon } = gradients();

    fillCircle(shimmer, horizonRadius + 35);
    fillCircle(photon, horizonRadius + 14);
    fillCircle(horizonGradient, horizonRadius);
  };

  const drawExplosion = () => {
    const progress = Math.min(
      (Date.now() - explosionStart) / EXPLOSION_MS,
      1
    );

    const eased = 1 - (1 - progress) ** 3;

    for (const p of explosion) {
      p.x += p.vx * (1 + eased * 2);
      p.y += p.vy * (1 + eased * 2);

      ctx.fillStyle = `rgba(${p.r}, ${p.g}, ${p.b}, ${(1 - progress) * 0.8})`;

      ctx.beginPath();
      ctx.arc(
        p.x,
        p.y,
        p.size * (1 + eased * 0.5),
        0,
        Math.PI * 2
      );
      ctx.fill();
    }

    const radius = horizonRadius * (1 + eased * 4);

    const shockwave = ctx.createRadialGradient(
      center, center, 0,
      center, center, radius
    );

    shockwave.addColorStop(0, `rgba(0, 0, 0, ${1 - progress})`);
    shockwave.addColorStop(0.7, `rgba(255, 100, 0, ${(1 - progress) * 0.5})`);
    shockwave.addColorStop(1, "rgba(255, 0, 0, 0)");

    fillCircle(shockwave, radius);
  };

  const draw = () => {
    // Clear the entire viewport.
    ctx.setTransform(1, 0, 0, 1, 0, 0)
    ctx.clearRect(0, 0, canvas.width, canvas.height)

    // Draw the black hole in the center without stretching it.
    ctx.setTransform(dpr * viewScale, 0, 0, dpr * viewScale, dpr * (viewportWidth / 2 - center * viewScale), dpr * (viewportHeight / 2 - center * viewScale))

    if (exploding) {
      drawExplosion()
    } else {
      if (hovered) {
        fillCircle(gradients().pulse, outer + 30)
      }

      drawDisk()
      drawCore()
    }

    frame += 1
  }
  const step = () => {
    draw();
    frameId = requestAnimationFrame(step);
  };

  const play = () => {
    if (frameId !== null || !active) return;

    if (reducedMotion && !exploding) {
      draw();
      return;
    }

    frameId = requestAnimationFrame(step);
  };

  const pause = () => {
    if (frameId === null) return;

    cancelAnimationFrame(frameId);
    frameId = null;
  };

  const restart = () => {
    pause();
    play();
  };

  const seedExplosion = () => {
    explosionStart = Date.now();

    explosion = Array.from(
      { length: EXPLOSION_PARTICLE_COUNT },
      () => {
        const angle = Math.random() * Math.PI * 2;
        const speed = 1 + Math.random() * 2;
        const roll = Math.random();

        const [r, g, b] =
          roll < 0.4
            ? [255, 150 + Math.random() * 100, 50]
            : roll < 0.7
              ? [255, 50 + Math.random() * 100, 50]
              : [255, 200, 100 + Math.random() * 155];

        return {
          x: center,
          y: center,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: 1 + Math.random() * 3,
          r,
          g,
          b,
        };
      }
    );
  };

  const onVisibilityChange = () => {
    if (document.hidden) pause();
    else play();
  };

  play();

  document.addEventListener(
    "visibilitychange",
    onVisibilityChange
  );

  return {
    setHovered(value) {
      if (hovered === value) return;

      hovered = value;
      cached = null;
    },

    setExploding(value) {
      if (exploding === value) return;

      exploding = value;

      if (value) seedExplosion();
      else explosion = [];

      restart();
    },

    setReducedMotion(value) {
      if (reducedMotion === value) return;

      reducedMotion = value;
      restart();
    },

    setActive(value) {
      if (active === value) return;

      active = value;

      if (value) play();
      else pause();
    },

    destroy() {
      pause();
      resizeObserver.disconnect()
      document.removeEventListener(
        "visibilitychange",
        onVisibilityChange
      );
    },
  };
}
