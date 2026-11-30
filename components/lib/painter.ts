import { watchSurface } from "./surface";

/** A 2D scene that `mountPainter` redraws every frame in CSS pixels. */
export type Painter = {
	/** Scene time of the first frame and of the reduced-motion still frame. */
	stillTime: number;
	/** Scene seconds per real second; 0 holds the current frame. */
	speed(): number;
	/** Re-reads token colours; runs on mount and on theme change. */
	colors(): void;
	paint(ctx: CanvasRenderingContext2D, width: number, height: number, time: number): void;
};

export type PainterHandle = {
	/** Redraw after an options change; `recolor` re-reads the colours first. */
	refresh(recolor: boolean): void;
	destroy(): void;
};

/** Runs `painter` sized to `root`: loops only on screen with motion allowed and speed above
 * zero, else holds one frame (the still frame under reduced motion). */
export function mountPainter(
	root: HTMLElement,
	canvas: HTMLCanvasElement,
	painter: Painter,
): PainterHandle {
	const ctx = canvas.getContext("2d");
	let dpr = 1;
	let width = 0;
	let height = 0;
	let frame = 0;
	let last = 0;
	let time = painter.stillTime;

	const draw = () => {
		if (!ctx || !width || !height) return;
		ctx.setTransform(1, 0, 0, 1, 0, 0);
		ctx.clearRect(0, 0, canvas.width, canvas.height);
		ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
		ctx.globalAlpha = 1;
		ctx.globalCompositeOperation = "source-over";
		painter.paint(ctx, width, height, time);
	};

	const live = () => surface.live() && painter.speed() > 0;
	const tick = (now: number) => {
		time += (Math.min(now - last, 50) / 1000) * painter.speed();
		last = now;
		draw();
		frame = live() ? requestAnimationFrame(tick) : 0;
	};
	const sync = () => {
		if (live()) {
			if (!frame) {
				last = performance.now();
				frame = requestAnimationFrame(tick);
			}
			return;
		}
		cancelAnimationFrame(frame);
		frame = 0;
		if (surface.reducedMotion()) time = painter.stillTime;
		draw();
	};

	const resize = () => {
		dpr = Math.min(window.devicePixelRatio || 1, 2);
		width = root.clientWidth;
		height = root.clientHeight;
		canvas.width = Math.max(1, Math.round(width * dpr));
		canvas.height = Math.max(1, Math.round(height * dpr));
		draw();
	};

	const surface = watchSurface(root, {
		resize,
		theme() {
			painter.colors();
			draw();
		},
		wake: sync,
	});
	painter.colors();
	resize();
	sync();

	return {
		refresh(recolor) {
			if (recolor) painter.colors();
			draw();
			sync();
		},
		destroy() {
			cancelAnimationFrame(frame);
			frame = 0;
			surface.destroy();
		},
	};
}
