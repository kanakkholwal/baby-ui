import { GLSL_NOISE, mountShader } from "../lib/shader";

export type HalftoneFieldOptions = {
	/** CSS colour the ink takes; var() resolves against the root. */
	color: string;
	/** Scene seconds per real second; 0 holds the frame. */
	speed: number;
	/** 0 ripple, 1 drift, 2 dither. */
	mode: number;
	/** Cells across the field's height. */
	cells: number;
};

// WebGL 1, one full-screen triangle. Output is premultiplied ink, so the page shows through.
const FRAGMENT = `
precision highp float;
uniform vec2 uResolution;
uniform float uTime;
uniform vec3 uColor;
uniform float uMode;
uniform float uCells;
${GLSL_NOISE}

float dot2(vec2 grid, float radius, float px) {
	float soft = uCells * px * 1.2;
	return 1.0 - smoothstep(radius - soft, radius + soft, length(fract(grid) - 0.5));
}

// Two travelling ripples interfere; each dot's size and strength follow the sum.
float ripple(vec2 p, float px, float t) {
	vec2 grid = p * uCells;
	vec2 centre = (floor(grid) + 0.5) / uCells;
	float aspect = uResolution.x / uResolution.y;
	vec2 a = vec2(aspect * 0.5 + sin(t * 0.21) * 0.35, 0.5 + cos(t * 0.17) * 0.2);
	vec2 b = vec2(aspect * 0.5 - cos(t * 0.13) * 0.5, 0.45 + sin(t * 0.19) * 0.25);
	float wave = sin(length(centre - a) * 24.0 - t * 1.7) + sin(length(centre - b) * 19.0 - t * 1.3 + 1.0);
	wave = wave * 0.25 + 0.5;
	return dot2(grid, mix(0.05, 0.24, wave * wave), px) * mix(0.16, 0.8, wave);
}

// A 30-degree screen of dots sized by two drifting noise layers, like printed halftone.
float drift(vec2 p, float px, float t) {
	vec2 grid = mat2(0.866, -0.5, 0.5, 0.866) * p * uCells;
	vec2 centre = (floor(grid) + 0.5) / uCells;
	float tone = noise(centre * 1.7 + vec2(t * 0.07, 0.0)) * 0.6 + noise(centre * 3.3 - vec2(0.0, t * 0.05)) * 0.4;
	tone = smoothstep(0.28, 0.8, tone);
	return dot2(grid, tone * 0.52, px) * step(0.02, tone) * 0.62;
}

float bayer2(vec2 a) {
	a = mod(a, 2.0);
	return 2.0 * a.x + 3.0 * a.y - 4.0 * a.x * a.y;
}
float bayer4(vec2 a) {
	return (4.0 * bayer2(a) + bayer2(floor(a / 2.0)) + 0.5) / 16.0;
}

// Square cells switched on against a 4x4 Bayer threshold.
float dither(vec2 p, float t) {
	vec2 cell = floor(p * uCells);
	vec2 centre = cell / uCells;
	float tone = noise(centre * 1.4 + vec2(t * 0.06, 0.0)) * 0.6 + noise(centre * 3.0 - vec2(0.0, t * 0.05)) * 0.4;
	return step(bayer4(cell), smoothstep(0.3, 0.74, tone)) * 0.62;
}

void main() {
	float px = 1.0 / uResolution.y;
	vec2 p = gl_FragCoord.xy * px;
	float ink = uMode < 0.5 ? ripple(p, px, uTime) : uMode < 1.5 ? drift(p, px, uTime) : dither(p, uTime);
	ink = clamp(ink, 0.0, 1.0);
	gl_FragColor = vec4(uColor * ink, ink);
}
`;

const UNIFORMS = ["uColor", "uMode", "uCells"] as const;

/** Runs the halftone field on `canvas`; `onReady(false)` means WebGL is missing or lost. */
export function mountHalftoneField(
	root: HTMLElement,
	canvas: HTMLCanvasElement,
	initial: HalftoneFieldOptions,
	onReady: (webgl: boolean) => void,
) {
	let opts = initial;
	const shader = mountShader(
		root,
		canvas,
		{
			fragment: FRAGMENT,
			uniforms: UNIFORMS,
			context: {
				alpha: true,
				premultipliedAlpha: true,
				antialias: false,
				depth: false,
				powerPreference: "low-power",
			},
			stillTime: 8,
			frameMs: 33,
			colors(u, rgb) {
				const [r, g, b] = rgb(opts.color);
				u.vec3("uColor", r, g, b);
			},
			draw(u) {
				u.float("uMode", opts.mode);
				u.float("uCells", Math.min(240, Math.max(8, opts.cells)));
			},
			step: (dt) => dt * opts.speed,
			moving: () => opts.speed > 0,
		},
		onReady,
	);

	return {
		update(next: HalftoneFieldOptions) {
			const recolor = next.color !== opts.color;
			opts = next;
			shader.refresh(recolor);
		},
		destroy: shader.destroy,
	};
}
