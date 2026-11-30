import { mountPainter } from "../lib/painter";
import { readColors } from "../lib/surface";

export type ConstellationOptions = {
	/** CSS custom property the drawing takes its colour from. */
	token: string;
	/** Scene seconds per real second; 0 holds the frame. */
	speed: number;
	/** How many stars drift across the field. */
	count: number;
	/** Longest link drawn between two stars, in CSS px. */
	reach: number;
};

const LINK_ALPHA = 0.45;
const STAR_ALPHA = 0.7;
const STAR_RADIUS = 1.8;

const rnd = (i: number) => {
	const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
	return x - Math.floor(x);
};

/** Stars on slow Lissajous orbits, linked by lines that fade with distance. */
export function mountConstellation(
	root: HTMLElement,
	canvas: HTMLCanvasElement,
	initial: ConstellationOptions,
	onReady: (ready: boolean) => void,
) {
	let opts = initial;
	let color = "currentColor";
	let xs = new Float32Array(0);
	let ys = new Float32Array(0);
	const probe = document
		.createElement("canvas")
		.getContext("2d", { willReadFrequently: true });

	const painter = mountPainter(root, canvas, {
		stillTime: 8,
		speed: () => opts.speed,
		colors() {
			const [rgb] = probe ? readColors(root, [opts.token], probe) : [];
			color = rgb ? `rgb(${rgb.join(" ")})` : "currentColor";
		},
		paint(ctx, w, h, t) {
			const n = Math.max(2, Math.round(opts.count));
			if (xs.length !== n) {
				xs = new Float32Array(n);
				ys = new Float32Array(n);
			}
			for (let i = 0; i < n; i++) {
				xs[i] =
					w * (0.5 + 0.48 * Math.sin(t * (0.05 + rnd(i) * 0.08) + rnd(i + 1) * 6.283));
				ys[i] =
					h *
					(0.5 + 0.46 * Math.cos(t * (0.04 + rnd(i + 2) * 0.08) + rnd(i + 3) * 6.283));
			}
			const reach = Math.max(1, opts.reach);
			ctx.strokeStyle = color;
			ctx.fillStyle = color;
			ctx.lineWidth = 1;
			for (let a = 0; a < n; a++) {
				const ax = xs[a] ?? 0;
				const ay = ys[a] ?? 0;
				for (let b = a + 1; b < n; b++) {
					const d = Math.hypot(ax - (xs[b] ?? 0), ay - (ys[b] ?? 0));
					if (d > reach) continue;
					ctx.globalAlpha = (1 - d / reach) * LINK_ALPHA;
					ctx.beginPath();
					ctx.moveTo(ax, ay);
					ctx.lineTo(xs[b] ?? 0, ys[b] ?? 0);
					ctx.stroke();
				}
			}
			ctx.globalAlpha = STAR_ALPHA;
			ctx.beginPath();
			for (let i = 0; i < n; i++) {
				const x = xs[i] ?? 0;
				const y = ys[i] ?? 0;
				ctx.moveTo(x + STAR_RADIUS, y);
				ctx.arc(x, y, STAR_RADIUS, 0, Math.PI * 2);
			}
			ctx.fill();
		},
	});
	onReady(true);

	return {
		update(next: ConstellationOptions) {
			const recolor = next.token !== opts.token;
			opts = next;
			painter.refresh(recolor);
		},
		destroy: painter.destroy,
	};
}
