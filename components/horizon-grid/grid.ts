import { GLSL_NOISE, mountShader } from "../lib/shader";

export type HorizonGridOptions = {
	/** CSS colour the grid and glow take; var() resolves against the root. */
	color: string;
	/** Scene seconds per real second; 0 holds the frame. */
	speed: number;
	/** Horizon height as a fraction of the field, from the top. */
	horizon: number;
};

// WebGL 1, one full-screen triangle. Output is premultiplied ink, so the page shows through.
const FRAGMENT = `
precision highp float;
uniform vec2 uResolution;
uniform float uTime;
uniform vec3 uColor;
uniform float uHorizon;
${GLSL_NOISE}

// A line of half-width w in grid units, blended to its mean coverage once lines crowd under a pixel.
float gridLine(float offset, float w, float density) {
	float line = 1.0 - smoothstep(0.0, clamp(w, 0.0, 0.5), offset);
	return mix(line, min(1.0, w), smoothstep(0.15, 0.45, density));
}

void main() {
	vec2 uv = gl_FragCoord.xy / uResolution;
	float px = 1.0 / uResolution.y;
	float aspect = uResolution.x / uResolution.y;
	float centre = exp(-pow((uv.x - 0.5) * 2.4, 2.0));
	float ink = exp(-abs(uv.y - uHorizon) * 110.0) * 0.4 * centre;
	ink += exp(-max(uv.y - uHorizon, 0.0) * 9.0) * step(uHorizon, uv.y) * 0.08 * centre;

	float below = uHorizon - uv.y;
	if (below > 0.0) {
		float far = 0.22 / below;
		vec2 grid = vec2((uv.x - 0.5) * aspect * far * 7.0, far * 4.0 + uTime * 0.6);
		vec2 off = abs(fract(grid) - 0.5);
		float across = gridLine(off.x, far * px * 11.2, far * px * 7.0);
		float along = gridLine(off.y, far * far * px * 29.1, far * far * px * 18.2);
		ink += max(across, along) * exp(-far * 0.45) * 0.62;
	}
	ink = clamp(ink + grain() * 0.03 * ink, 0.0, 1.0);
	gl_FragColor = vec4(uColor * ink, ink);
}
`;

const UNIFORMS = ["uColor", "uHorizon"] as const;

/** Runs the receding grid on `canvas`; `onReady(false)` means WebGL is missing or lost. */
export function mountHorizonGrid(
	root: HTMLElement,
	canvas: HTMLCanvasElement,
	initial: HorizonGridOptions,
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
				u.float("uHorizon", 1 - Math.min(0.8, Math.max(0.2, opts.horizon)));
			},
			step: (dt) => dt * opts.speed,
			moving: () => opts.speed > 0,
		},
		onReady,
	);

	return {
		update(next: HorizonGridOptions) {
			const recolor = next.color !== opts.color;
			opts = next;
			shader.refresh(recolor);
		},
		destroy: shader.destroy,
	};
}
