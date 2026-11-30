import { GLSL_NOISE, mountShader, uploadInvertible } from "../lib/shader";

export type GrainCloudOptions = {
	/** Surface, cloud and highlight CSS colours; var() resolves against the root. */
	colors: readonly [string, string, string];
	/** Scene seconds per real second; 0 holds the frame. */
	speed: number;
	/** Composition rotation in degrees. */
	angle: number;
};

// Domain-warped noise as a glowing cloud. Tuned on a dark surface; light themes flip via uInvert.
const FRAGMENT = `
precision highp float;
uniform vec2 uResolution;
uniform float uTime;
uniform float uInvert;
uniform float uAngle;
uniform vec3 uNight;
uniform vec3 uCloud;
uniform vec3 uPale;
${GLSL_NOISE}

void main() {
	vec2 uv = gl_FragCoord.xy / uResolution;
	float t = uTime;
	float c = cos(uAngle);
	float s = sin(uAngle);
	vec2 p = mat2(c, s, -s, c) * ((uv - 0.5) * vec2(uResolution.x / uResolution.y, 1.0)) + 0.5;
	vec2 bend = vec2(noise(p * 0.7 + vec2(t * 0.05, 0.0)), noise(p * 0.7 + vec2(4.7, t * 0.04)));
	float cloud = noise(p * 0.95 + bend * 1.9 + vec2(-t * 0.03, t * 0.02)) * 0.75 + noise(p * 1.7 - bend + 3.0) * 0.25;
	cloud = smoothstep(0.36, 0.72, cloud);

	vec3 col = mix(uNight, uCloud, smoothstep(0.0, 0.5, cloud));
	col = mix(col, uPale, smoothstep(0.45, 1.0, cloud));
	col = mix(col, 1.0 - col, uInvert);
	gl_FragColor = vec4(pow(clamp(col, 0.0, 1.0), vec3(1.0 / 2.2)), 1.0);
}
`;

const UNIFORMS = ["uInvert", "uAngle"] as const;
const COLORS = ["uNight", "uCloud", "uPale"] as const;

/** Runs the grain cloud on `canvas`; `onReady(false)` means WebGL is missing or lost. */
export function mountGrainCloud(
	root: HTMLElement,
	canvas: HTMLCanvasElement,
	initial: GrainCloudOptions,
	onReady: (webgl: boolean) => void,
) {
	let opts = initial;
	const shader = mountShader(
		root,
		canvas,
		{
			fragment: FRAGMENT,
			uniforms: [...UNIFORMS, ...COLORS],
			stillTime: 8,
			frameMs: 33,
			colors: (u, rgb) => uploadInvertible(u, rgb, COLORS, opts.colors),
			draw(u) {
				u.float("uAngle", (opts.angle * Math.PI) / 180);
			},
			step: (dt) => dt * opts.speed,
			moving: () => opts.speed > 0,
		},
		onReady,
	);

	return {
		update(next: GrainCloudOptions) {
			const recolor = next.colors.join() !== opts.colors.join();
			opts = next;
			shader.refresh(recolor);
		},
		destroy: shader.destroy,
	};
}
