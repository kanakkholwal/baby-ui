import { GLSL_NOISE, mountShader } from "../lib/shader";

export type DappledLightOptions = {
	/** CSS colour of the light; var() resolves against the root. */
	color: string;
	/** Scene seconds per real second; 0 holds the frame. */
	speed: number;
};

// WebGL 1, one full-screen triangle, opaque: light falling through leaves onto a shaded floor.
const FRAGMENT = `
precision highp float;
uniform vec2 uResolution;
uniform float uTime;
uniform vec3 uColor;
${GLSL_NOISE}

void main() {
	vec2 uv = gl_FragCoord.xy / uResolution;
	float t = uTime;
	vec2 p = mat2(0.82, -0.57, 0.57, 0.82) * vec2(uv.x * uResolution.x / uResolution.y, uv.y);
	vec2 sway = vec2(sin(t * 0.33), cos(t * 0.26)) * 0.14;
	float leaves = noise(p * vec2(4.4, 2.7) + sway + vec2(0.0, t * 0.03));
	float gaps = noise(p * vec2(1.7, 1.2) - sway * 1.6 + 9.1);
	float light = smoothstep(0.44, 0.92, leaves) * (0.3 + 0.7 * smoothstep(0.3, 0.7, gaps + 0.14 * sin(t * 0.4)));
	light = clamp(light, 0.0, 1.0);

	vec3 shade = mix(vec3(0.03, 0.09, 0.12), uColor * 0.22, 0.5);
	vec3 pale = mix(uColor, vec3(0.82, 1.0, 0.72), 0.4);
	vec3 c = mix(shade, uColor * 0.6, smoothstep(0.0, 0.5, light));
	c = mix(c, pale, smoothstep(0.42, 1.0, light));
	gl_FragColor = vec4(clamp(c + grain() * (0.16 + 0.16 * light), 0.0, 1.0), 1.0);
}
`;

const UNIFORMS = ["uColor"] as const;

/** Runs the dappled light on `canvas`; `onReady(false)` means WebGL is missing or lost. */
export function mountDappledLight(
	root: HTMLElement,
	canvas: HTMLCanvasElement,
	initial: DappledLightOptions,
	onReady: (webgl: boolean) => void,
) {
	let opts = initial;
	const shader = mountShader(
		root,
		canvas,
		{
			fragment: FRAGMENT,
			uniforms: UNIFORMS,
			stillTime: 8,
			frameMs: 33,
			colors(u, rgb) {
				const [r, g, b] = rgb(opts.color);
				u.vec3("uColor", r, g, b);
			},
			draw() {},
			step: (dt) => dt * opts.speed,
			moving: () => opts.speed > 0,
		},
		onReady,
	);

	return {
		update(next: DappledLightOptions) {
			const recolor = next.color !== opts.color;
			opts = next;
			shader.refresh(recolor);
		},
		destroy: shader.destroy,
	};
}
