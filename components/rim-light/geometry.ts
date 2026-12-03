export type RimLightBox = { w: number; h: number };

export type RimLightLayer = {
	key: string;
	width: number;
	/** Blur radius; also names the shared feGaussianBlur filter. */
	blur: number;
	opacity: number;
	dash: string;
	delay: string;
};

export type RimLightBeamOptions = {
	box: RimLightBox;
	rx: number;
	speed: number;
	arc: number;
	line: number;
	bloom: number;
	bloomStrength: number;
	bloomOnly: boolean;
	taper: number;
	offset: number;
	reverse: boolean;
};

// Enough copies for a taper's staircase to melt into a gradient under the blur.
const TAPER_STEPS = 14;
const BLOOM_BLUR = 14;
const GLOW_BLUR = 6;

export const blurId = (base: string, blur: number) =>
	`${base}-b${String(blur).replace(".", "_")}`;

function crispBlur(line: number, taper: number) {
	return taper > 0 ? Math.max(0.5, line * 0.8) : 0.5;
}

export function rimLightBlurs(line: number, taper: number) {
	return [...new Set([BLOOM_BLUR, GLOW_BLUR, crispBlur(line, taper)])];
}

/**
 * Stroke layers for one beam: wide bloom, tight glow, crisp line, each soft head pulled back
 * behind the tip. Dash phases are in pathLength units (perimeter = 100).
 */
export function rimLightLayers(o: RimLightBeamOptions): RimLightLayer[] {
	const band = (o.arc / 360) * 100;
	const corner = Math.min(o.rx, o.box.w / 2, o.box.h / 2);
	const perimeter = Math.max(
		1,
		2 * (o.box.w + o.box.h) - 8 * corner + 2 * Math.PI * corner,
	);
	const units = (px: number) => (px * 100) / perimeter;
	// A larger delay sits further BACK along the lap, so moving forward subtracts.
	const phase = (len: number, backPx: number) =>
		(o.reverse ? units(backPx) : len - band + units(backPx)) - o.offset * 100;
	const copies = o.taper > 0 ? TAPER_STEPS : 1;

	const stroke = (
		name: string,
		width: number,
		blur: number,
		opacity: number,
		dashLen: number,
		backPx: number,
	) =>
		Array.from({ length: copies }, (_, i): RimLightLayer => {
			// Each copy is shorter and centred on the same midpoint, thinning the ends.
			const len = dashLen * (1 - (o.taper * i) / copies);
			const p = phase(dashLen, backPx) - (dashLen - len) / 2;
			return {
				key: `${name}-${i}`,
				width,
				blur,
				opacity: opacity / copies,
				dash: `${len} ${100 - len}`,
				delay: `${(p * o.speed) / 100}s`,
			};
		});

	return [
		...(o.bloom > 0
			? stroke(
					"bloom",
					o.bloom * 2,
					BLOOM_BLUR,
					o.bloomStrength,
					band * 0.9,
					o.bloom + 16,
				)
			: []),
		...(o.bloomOnly
			? []
			: [
					...stroke("glow", o.line * 3.2, GLOW_BLUR, 0.8, band * 0.95, 10),
					...stroke("line", o.line, crispBlur(o.line, o.taper), 1, band, 0),
				]),
	];
}
