import { mountPainter } from "../lib/painter";
import { readColors } from "../lib/surface";

export type RidgelinesOptions = {
	/** CSS custom property the lines take their colour from. */
	token: string;
	/** Scene seconds per real second; 0 holds the frame. */
	speed: number;
	/** How many ridges stack down the field. */
	rows: number;
};

const STEP = 6;
const TOP = 0.2;
const SPREAD = 0.81;
const PEAK = 0.17;

/** Stacked ridgelines, each filled with erase so nearer ridges hide the ones behind. */
export function mountRidgelines(
	root: HTMLElement,
	canvas: HTMLCanvasElement,
	initial: RidgelinesOptions,
	onReady: (ready: boolean) => void,
) {
	let opts = initial;
	let color = "currentColor";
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
			const rows = Math.max(2, Math.round(opts.rows));
			ctx.strokeStyle = color;
			ctx.fillStyle = "#000";
			ctx.lineWidth = 1.2;
			ctx.lineJoin = "round";
			const trace = (row: number, base: number) => {
				ctx.beginPath();
				for (let x = 0; x <= w + STEP; x += STEP) {
					const middle = Math.exp(-(((x - w / 2) / (w * 0.2)) ** 2));
					const peak =
						Math.sin(x * 0.021 + row * 1.7 + t * 0.6) +
						Math.sin(x * 0.047 - row * 0.9 - t * 0.9) +
						Math.sin(x * 0.011 + row + t * 0.3);
					const ripple = Math.sin(x * 0.09 + row * 2.1 + t) * 1.5;
					ctx.lineTo(x, base - (Math.abs(peak) / 3) * middle * h * PEAK - ripple);
				}
			};
			for (let row = 0; row < rows; row++) {
				const base = h * (TOP + (row / rows) * SPREAD);
				trace(row, base);
				ctx.lineTo(w, h);
				ctx.lineTo(0, h);
				ctx.globalCompositeOperation = "destination-out";
				ctx.globalAlpha = 1;
				ctx.fill();
				trace(row, base);
				ctx.globalCompositeOperation = "source-over";
				ctx.globalAlpha = 0.2 + 0.5 * (row / rows);
				ctx.stroke();
			}
		},
	});
	onReady(true);

	return {
		update(next: RidgelinesOptions) {
			const recolor = next.token !== opts.token;
			opts = next;
			painter.refresh(recolor);
		},
		destroy: painter.destroy,
	};
}
