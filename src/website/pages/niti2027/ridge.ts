/**
 * The hero drawing: a Himalayan ridge as a triangle mesh. It is an outline on the left
 * (a framework) and becomes solid towards the right (an application), after the theme.
 */
export const WIDTH = 1440;
export const HEIGHT = 420;

const COLS = 30;
const ROWS = 6;
const PEAKS: [x: number, height: number, spread: number][] = [
	[90, 150, 120],
	[330, 215, 130],
	[560, 170, 110],
	[790, 275, 140],
	[1070, 375, 165],
	[1310, 265, 130],
];
export const SUMMIT = { x: 1070, y: 0 };

type Point = [number, number];
export type Facet = { points: string; fill: string; solid: number; line: number; delay: number };

// Fixed pseudo-random numbers, so the drawing is the same on every load.
const noise = (n: number) => {
	const v = Math.sin(n * 127.1 + 311.7) * 43758.5453;
	return v - Math.floor(v);
};
const ridgeAt = (x: number) => HEIGHT - Math.max(40, ...PEAKS.map(([px, h, s]) => h - (Math.abs(x - px) / s) * h * 0.62));

const grid: Point[][] = Array.from({ length: COLS + 1 }, (_, c) => {
	const raw = (c / COLS) * WIDTH;
	const peak = PEAKS.find(([px]) => Math.abs(px - raw) < WIDTH / COLS / 2);
	const x = peak ? peak[0] : raw;
	const top = ridgeAt(x) + (peak ? 0 : noise(c) * 16);
	return Array.from({ length: ROWS + 1 }, (_, r): Point => {
		const edge = c === 0 || c === COLS;
		const dx = r === 0 || edge ? 0 : (noise(c * 31 + r) - 0.5) * 34;
		const dy = r === 0 || r === ROWS ? 0 : (noise(c * 17 + r * 7) - 0.5) * 22;
		return [x + dx, top + ((HEIGHT - top) * r) / ROWS + dy];
	});
});
SUMMIT.y = ridgeAt(SUMMIT.x);

const SHADES = ['#123f8c', '#1a4fa6', '#2a63bd', '#4a80d2', '#7ba4e4'];

const facet = (a: Point, b: Point, c: Point, row: number, seed: number): Facet => {
	const x = (a[0] + b[0] + c[0]) / 3;
	const y = (a[1] + b[1] + c[1]) / 3;
	const t = Math.min(1, Math.max(0, (x / WIDTH - 0.3) / 0.38));
	// Light from the left: slopes that rise to the right are bright, the far side is in shade.
	const lit = ridgeAt(x + 24) < ridgeAt(x - 24);
	const snow = row === 0 && HEIGHT - y > 190;
	const level = Math.min(4, Math.max(0, Math.round((lit ? 2.6 : 0.6) + (noise(seed) - 0.5) * 2)));
	return {
		points: [a, b, c].map((p) => p.map((n) => n.toFixed(1)).join(',')).join(' '),
		fill: snow ? (lit ? '#ffffff' : '#c3d6f3') : SHADES[level],
		solid: t * t * (3 - 2 * t),
		line: 0.5 - t * 0.38,
		delay: Math.round((x / WIDTH) * 900),
	};
};

export const FACETS: Facet[] = grid.slice(0, -1).flatMap((col, c) =>
	col.slice(0, -1).flatMap((a, r) => {
		const b = grid[c + 1][r];
		const d = col[r + 1];
		const e = grid[c + 1][r + 1];
		const seed = c * 53 + r * 11;
		return (c + r) % 2
			? [facet(a, b, d, r, seed), facet(b, e, d, r, seed + 1)]
			: [facet(a, b, e, r, seed), facet(a, e, d, r, seed + 1)];
	}),
);

/** Joints of the outlined part. */
export const JOINTS: Point[] = grid.flatMap((col) => col.slice(0, ROWS)).filter(([x]) => x > 0 && x < WIDTH * 0.52);
