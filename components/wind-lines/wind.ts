import { GLSL_NOISE, mountShader } from "../lib/shader";

export type WindLinesOptions = {
	/** CSS colour the lines take; var() resolves against the root. */
	color: string;
	/** Scene seconds per real second; 0 holds the frame. */
	speed: number;
	/** Streamlines across the field's height. */
	lanes: number;
};

// WebGL 1, one full-screen triangle. Output is premultiplied ink, so the page shows through.
const FRAGMENT = `
precision highp float;
uniform vec2 uResolution;
uniform float uTime;
uniform vec3 uColor;
uniform float uLanes;
${GLSL_NOISE}

// Lane index as a smooth field: horizontal bands bent by slowly warped noise.
float lanes(vec2 p, float t) {
	vec2 bend = vec2(noise(p * 1.1 + t * 0.04), noise(p * 1.1 + 7.0 - t * 0.03));
	return p.y * uLanes + (noise((p + bend * 0.4) * 1.3) - 0.5) * uLanes * 0.6;
}

void main() {
	float px = 1.0 / uResolution.y;
	vec2 p = gl_FragCoord.xy * px;
	float t = uTime;
	float lane = lanes(p, t);
	// Field change per pixel keeps every line about one pixel wide however the lanes bunch.
	float slope = length(vec2(lanes(p + vec2(px, 0.0), t), lanes(p + vec2(0.0, px), t)) - lane);
	float line = 1.0 - smoothstep(0.5, 1.5, abs(fract(lane) - 0.5) / max(slope, 0.0001));
	float which = floor(lane);
	float gust = noise(vec2(p.x * 2.2 - t * (0.25 + 0.5 * hash(vec2(which, 3.0))), which * 7.3));
	float ink = clamp(line * (0.1 + 0.7 * smoothstep(0.42, 0.75, gust)), 0.0, 1.0);
	gl_FragColor = vec4(uColor * ink, ink);
}
`;

const UNIFORMS = ["uColor", "uLanes"] as const;

/** Runs the wind streamlines on `canvas`; `onReady(false)` means WebGL is missing or lost. */
export function mountWindLines(
	root: HTMLElement,
	canvas: HTMLCanvasElement,
	initial: WindLinesOptions,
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
				u.float("uLanes", Math.min(48, Math.max(4, opts.lanes)));
			},
			step: (dt) => dt * opts.speed,
			moving: () => opts.speed > 0,
		},
		onReady,
	);

	return {
		update(next: WindLinesOptions) {
			const recolor = next.color !== opts.color;
			opts = next;
			shader.refresh(recolor);
		},
		destroy: shader.destroy,
	};
}
