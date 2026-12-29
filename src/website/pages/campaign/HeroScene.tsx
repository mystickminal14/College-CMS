import { useEffect, useRef } from "react";
import type { ProgrammeKey } from "./programmes";

/** One arrangement of the particles in 3D space, roughly -1 to 1 on each axis. */
interface Stage {
  points: Float32Array;
  /** Lines between points in space, with signals travelling along them. */
  links?: Float32Array[];
  /** Curve the links outwards, as over the surface of a globe. */
  arcs?: boolean;
  /** Turn all the way round instead of swaying. */
  spin?: boolean;
  /** Ripple like a sheet of moving data. */
  wave?: boolean;
  /** Signals start red and turn safe on the way: attacks being caught. */
  threats?: boolean;
  /** Milliseconds the finished shape stays, if not HOLD. */
  hold?: number;
  /** Says what the shape means. Drawn under the scene on wide screens. */
  caption?: string;
}

const MENU = 72; // height of the top bar in px
const HOLD = 4200; // ms a finished shape stays before the next one starts
const STEP = 1000 / 60; // ms per movement step, so speed does not depend on the frame rate
const THREAT = "#FF4D5E";
const FONT = '700 170px "Space Grotesk", Inter, sans-serif';

/** Particles filling a flat drawing (made in a 300 x 300 box), given thickness. */
const solid = (count: number, depth: number, draw: (c: CanvasRenderingContext2D) => void): Stage => {
  const box = document.createElement("canvas");
  box.width = box.height = 300;
  const points = new Float32Array(count * 3);
  const c = box.getContext("2d", { willReadFrequently: true });
  if (!c) return { points };
  draw(c);
  const { data } = c.getImageData(0, 0, 300, 300);
  const filled: number[] = [];
  for (let i = 0; i < 90000; i += 2) if (data[i * 4 + 3] > 128) filled.push(i);
  for (let i = 0; i < count; i++) {
    const at = filled[Math.floor(Math.random() * filled.length)] ?? 0;
    // Mostly on the front and back faces, so the edges read as solid when it turns.
    const z = Math.random() < 0.8 ? Math.sign(Math.random() - 0.5) : Math.random() * 2 - 1;
    points.set([(at % 300) / 150 - 1, Math.floor(at / 300) / 150 - 1, z * depth], i * 3);
  }
  return { points };
};

const word = (count: number, text: string) =>
  solid(count, 0.2, (c) => {
    c.font = FONT;
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillText(text, 150, 155, 300);
  });

const padlock = (count: number) =>
  solid(count, 0.24, (c) => {
    c.lineWidth = 26;
    c.beginPath();
    c.arc(150, 112, 62, Math.PI, 0);
    c.moveTo(88, 110);
    c.lineTo(88, 145);
    c.moveTo(212, 110);
    c.lineTo(212, 145);
    c.stroke();
    c.fillRect(52, 140, 196, 145);
    c.globalCompositeOperation = "destination-out";
    c.beginPath();
    c.arc(150, 200, 20, 0, Math.PI * 2);
    c.fill();
    c.fillRect(141, 205, 18, 42);
  });

const bars = (count: number) =>
  solid(count, 0.16, (c) => [60, 95, 80, 140, 175, 250].forEach((h, i) => c.fillRect(8 + i * 49, 285 - h, 36, h)));

/** Four rings of neurons joined layer to layer. */
const neuralNetwork = (count: number): Stage => {
  const layers = [5, 9, 9, 4].map((size, l) =>
    Array.from({ length: size }, (_, i) => {
      const a = (i / size) * Math.PI * 2 + l * 0.5;
      const r = l === 0 || l === 3 ? 0.55 : 0.85;
      return [-1.05 + l * 0.7, Math.cos(a) * r, Math.sin(a) * r];
    }),
  );
  const nodes = layers.flat();
  const points = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const [x, y, z] = nodes[i % nodes.length];
    const a = Math.random() * Math.PI * 2;
    const up = Math.random() * 2 - 1;
    const r = 0.075;
    const flat = Math.sqrt(1 - up * up) * r;
    points.set([x + Math.cos(a) * flat, y + up * r, z + Math.sin(a) * flat], i * 3);
  }
  const links = layers.slice(1).flatMap((layer, l) =>
    layer.flatMap((to, i) => [0, 1, 2].map((k) => new Float32Array([...layers[l][(i * 2 + k) % layers[l].length], ...to]))),
  );
  return { points, links };
};

/** A globe of devices with connections arching between them. */
const globe = (count: number): Stage => {
  const points = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const y = 1 - (2 * (i + 0.5)) / count;
    const r = Math.sqrt(1 - y * y);
    const a = i * 2.39996;
    points.set([Math.cos(a) * r, y, Math.sin(a) * r], i * 3);
  }
  const at = (i: number) => points.slice(i * 3, i * 3 + 3);
  // Medium-length hops only: short ones look like spikes, long ones cut through the globe.
  const links = Array.from({ length: 48 }, (_, i) => new Float32Array([...at(Math.floor(((i * 0.618) % 0.9) * count) + 20), ...at(Math.floor(((i * 0.414 + 0.25) % 0.9) * count) + 50)])).filter((l) => {
    const far = Math.hypot(l[0] - l[3], l[1] - l[4], l[2] - l[5]);
    return far > 0.7 && far < 1.4;
  });
  return { points, links, arcs: true, spin: true };
};

const sheet = (count: number): Stage => {
  const side = Math.floor(Math.sqrt(count));
  const points = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) points.set([((i % side) / side) * 2.3 - 1.1, 0.1, ((Math.floor(i / side) % side) / side) * 2.6 - 1.3], i * 3);
  return { points, wave: true };
};

/** Raw data: points with no order at all. */
const noise = (count: number): Stage => ({ points: new Float32Array(count * 3).map(() => (Math.random() - 0.5) * 2.3), hold: 700 });

const STAGES: Record<ProgrammeKey, ((count: number) => Stage)[]> = {
  ai: [
    (n) => ({ ...neuralNetwork(n), caption: "A neural network, learning" }),
    (n) => ({ ...word(n, "AI"), caption: "What everyone uses" }),
    (n) => ({ ...word(n, "YOU"), caption: "Who builds it next" }),
  ],
  cyber: [
    (n) => ({ ...globe(n), threats: true, caption: "Attacks, caught on the way" }),
    (n) => ({ ...padlock(n), caption: "What a defender builds" }),
  ],
  data: [
    (n) => ({ ...noise(n), caption: "Raw data" }),
    (n) => ({ ...sheet(n), caption: "A pattern" }),
    (n) => ({ ...bars(n), caption: "An answer" }),
  ],
};

interface Props {
  programme: ProgrammeKey;
  colours: [string, string];
  /** Open on the last stage, for the end of the page. */
  fromEnd?: boolean;
}

/** Decorative 3D scene: particles that move between the programme's shapes. Turns slightly towards the pointer. */
const HeroScene = ({ programme, colours, fromEnd = false }: Props) => {
  const ref = useRef<HTMLCanvasElement>(null);
  const [main, second] = colours;

  useEffect(() => {
    const canvas = ref.current;
    const c = canvas?.getContext("2d");
    if (!canvas || !c) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const count = window.innerWidth < 768 ? 720 : 1700;
    const now = new Float32Array(count * 3).map(() => (Math.random() - 0.5) * 5);
    const speed = new Float32Array(count * 3);
    const aim = { x: 0, y: 0 };
    const view = { yaw: 0, pitch: 0 };
    const out = [0, 0, 0];
    let stages: Stage[] = [];
    let w = 0;
    let h = 0;
    /** On phones the scene sits between the menu and the headline. */
    let headline = 0;
    let frame = 0;
    let time = 0;
    let last = 0;
    let shown = -1;
    let linkFade = 0;
    let stageTime = 0;
    /** Time since the points arrived. The next stage waits for this, so no shape is cut short. */
    let formedTime = 0;
    let owed = 0;

    /** Puts a point on screen: [x, y, nearness]. */
    const project = (x: number, y: number, z: number, cy: number, sy: number, cp: number, sp: number) => {
      const wide = w >= 1024;
      const size = wide ? Math.min(w * 0.165, h * 0.33) : Math.min(w * 0.27, (headline - MENU) * 0.42);
      const x1 = x * cy + z * sy;
      const z1 = z * cy - x * sy;
      const y1 = y * cp - z1 * sp;
      const z2 = z1 * cp + y * sp;
      const near = 3.6 / (3.6 - z2);
      out[0] = (wide ? w * 0.78 : w * 0.5) + x1 * size * near;
      out[1] = (wide ? h * 0.47 : (MENU + headline) / 2) + y1 * size * near;
      out[2] = z2;
      return out;
    };

    const paint = () => {
      const stage = stages[shown];
      if (!stage) return;
      const turn = stage.spin ? time * 0.00022 : 0;
      const yaw = view.yaw + turn + (stage.spin ? 0 : Math.sin(time * 0.00055) * 0.42);
      const pitch = view.pitch + (stage.wave ? 0.5 : stage.spin ? 0.25 : 0.08);
      const cy = Math.cos(yaw);
      const sy = Math.sin(yaw);
      const cp = Math.cos(pitch);
      const sp = Math.sin(pitch);
      c.clearRect(0, 0, w, h);

      if (stage.links && linkFade > 0.02) {
        stage.links.forEach((l, i) => {
          const [ax, ay, az] = project(l[0], l[1], l[2], cy, sy, cp, sp);
          const [bx, by, bz] = project(l[3], l[4], l[5], cy, sy, cp, sp);
          const lift = stage.arcs ? 1.5 : 1;
          const [mx, my] = project(((l[0] + l[3]) / 2) * lift, ((l[1] + l[4]) / 2) * lift, ((l[2] + l[5]) / 2) * lift, cy, sy, cp, sp);
          const depth = Math.max(0.15, 0.55 + (az + bz) * 0.25);
          c.globalAlpha = linkFade * depth * 0.5;
          c.strokeStyle = main;
          c.lineWidth = 1;
          c.beginPath();
          c.moveTo(ax, ay);
          c.quadraticCurveTo(mx, my, bx, by);
          c.stroke();
          const t = (time * 0.00035 + i * 0.37) % 1.6;
          if (t < 1) {
            const u = 1 - t;
            const danger = stage.threats && t < 0.6;
            c.globalAlpha = danger ? linkFade : linkFade * depth;
            c.fillStyle = danger ? THREAT : second;
            c.beginPath();
            c.arc(u * u * ax + 2 * u * t * mx + t * t * bx, u * u * ay + 2 * u * t * my + t * t * by, danger ? 4 : 2.6, 0, Math.PI * 2);
            c.fill();
          }
        });
      }

      for (let i = 0; i < count; i++) {
        const k = i * 3;
        const [x, y, z] = project(now[k], now[k + 1], now[k + 2], cy, sy, cp, sp);
        c.globalAlpha = Math.min(1, Math.max(0.16, 0.62 + z * 0.42));
        c.fillStyle = i % 6 === 0 ? second : main;
        const s = Math.max(1.1, 2.1 + z * 0.9);
        c.fillRect(x, y, s, s);
      }
      if (stage.caption && w >= 1024) {
        c.globalAlpha = still ? 1 : Math.min(1, stageTime / 500);
        c.fillStyle = main;
        c.font = '600 19px "Space Grotesk", Inter, sans-serif';
        c.textAlign = "center";
        c.fillText(stage.caption, w * 0.78, h * 0.47 + Math.min(w * 0.165, h * 0.33) * 1.42);
      }
      c.globalAlpha = 1;
    };

    const target = (stage: Stage, k: number) => {
      const p = stage.points;
      if (!stage.wave || k % 3 !== 1) return p[k];
      return p[k] + Math.sin(p[k - 1] * 3 + time * 0.0013) * 0.2 + Math.cos(p[k + 1] * 4 + time * 0.0009) * 0.14;
    };

    const settle = () => {
      shown = fromEnd ? stages.length - 1 : 1;
      linkFade = 1;
      for (let k = 0; k < count * 3; k++) now[k] = target(stages[shown], k);
      paint();
    };

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      const title = canvas.parentElement?.querySelector("h1, h2");
      headline = title ? title.getBoundingClientRect().top - canvas.getBoundingClientRect().top : h * 0.45;
      canvas.width = w * ratio;
      canvas.height = h * ratio;
      c.setTransform(ratio, 0, 0, ratio, 0, 0);
      if (still && stages.length) settle();
    };

    const tick = (stamp: number) => {
      const dt = Math.min(stamp - (last || stamp), 250);
      time += dt;
      last = stamp;
      stageTime += dt;
      if (shown < 0 || formedTime > (stages[shown].hold ?? HOLD)) {
        shown = shown < 0 ? (fromEnd ? stages.length - 1 : 0) : (shown + 1) % stages.length;
        stageTime = 0;
        formedTime = 0;
        linkFade = 0;
      }
      const stage = stages[shown];
      for (owed += dt; owed >= STEP; owed -= STEP) {
        view.yaw += (aim.x * 0.35 - view.yaw) * 0.05;
        view.pitch += (aim.y * 0.2 - view.pitch) * 0.05;
        // Connections light up once the points have arrived.
        if (formedTime > 0) linkFade += (1 - linkFade) * 0.04;
        let away = 0;
        for (let k = 0; k < count * 3; k++) {
          const gap = target(stage, k) - now[k];
          speed[k] = (speed[k] + gap * 0.014) * 0.85;
          now[k] += speed[k];
          away += Math.abs(gap);
        }
        away /= count * 3;
        // A moving shape is never reached exactly, hence the time limit.
        if (formedTime > 0 || away < 0.02 || stageTime > 2500) formedTime += STEP;
      }
      paint();
      frame = requestAnimationFrame(tick);
    };

    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      aim.x = (e.clientX / window.innerWidth) * 2 - 1;
      aim.y = (e.clientY / window.innerHeight) * 2 - 1;
    };

    const sizes = new ResizeObserver(resize);
    // Only animate while the scene is on screen.
    const visible = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      last = 0;
      if (entry.isIntersecting) frame = requestAnimationFrame(tick);
    });
    let gone = false;
    // The words are drawn with the headline font, so wait for it, but not for long.
    const font = Promise.race([document.fonts.load(FONT, "AIYOU"), new Promise((done) => setTimeout(done, 1500))]).catch(() => undefined);
    font.then(() => {
      if (gone) return;
      stages = STAGES[programme].map((make) => make(count));
      sizes.observe(canvas);
      if (still) return;
      visible.observe(canvas);
      window.addEventListener("pointermove", move, { passive: true });
    });
    return () => {
      gone = true;
      cancelAnimationFrame(frame);
      sizes.disconnect();
      visible.disconnect();
      window.removeEventListener("pointermove", move);
    };
  }, [programme, main, second, fromEnd]);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" />;
};

export default HeroScene;
