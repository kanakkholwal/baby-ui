import { GLSL_NOISE, mountShader } from "../lib/shader";

export type NightSkyOptions = {
	/** CSS colour that tints the glow; var() resolves against the root. */
	color: string;
	/** Scene seconds per real second; 0 holds the frame. */
	speed: number;
	/** 0 stars, 1 eclipse. */
	mode: number;
};

// WebGL 1, one full-screen triangle, opaque: the sky is always night, whatever the page theme.
const FRAGMENT = `
precision highp float;
uniform vec2 uResolution;
uniform float uTime;
uniform vec3 uColor;
uniform float uMode;
${GLSL_NOISE}

float fbm(vec2 p) {
	float value = 0.0;
	float weight = 0.5;
	for (int i = 0; i < 5; i++) {
		value += weight * noise(p);
		p = p * 2.02 + vec2(17.1, 9.2);
		weight *= 0.5;
	}
	return value;
}

float streak(vec2 p, vec2 head, vec2 tail) {
	vec2 line = tail - head;
	float along = clamp(dot(p - head, line) / dot(line, line), 0.0, 1.0);
	return smoothstep(0.0035, 0.0, length(p - head - line * along)) * (1.0 - along);
}

// Three parallax layers of twinkling stars over a faint nebula; a meteor crosses every 6s.
vec3 stars(vec2 uv, vec2 p, float aspect, float t) {
	float low = 1.0 - uv.y;
	vec3 c = mix(vec3(0.014, 0.018, 0.045), vec3(0.035, 0.05, 0.12), low * low);
	c += uColor * 0.2 * pow(low, 4.0);
	c += uColor * 0.09 * smoothstep(0.42, 0.8, fbm(p * 1.5 + vec2(t * 0.012, 0.0)));
	for (int i = 0; i < 3; i++) {
		float depth = float(i);
		vec2 grid = p * (22.0 + depth * 20.0) + depth * 13.0;
		vec2 cell = floor(grid);
		float chance = hash(cell + depth);
		vec2 at = 0.2 + 0.6 * vec2(hash(cell + 1.3), hash(cell + 2.7));
		float size = (0.05 + 0.1 * hash(cell + 5.0)) * (1.0 - depth * 0.2);
		float twinkle = 0.5 + 0.5 * sin(t * (1.0 + 3.0 * hash(cell + 8.0)) + chance * 30.0);
		float star = step(0.7, chance) * smoothstep(size, 0.0, length(fract(grid) - at)) * twinkle;
		c += mix(vec3(0.92, 0.95, 1.0), uColor, 0.25) * star * (1.0 - depth * 0.25);
	}
	float turn = floor(t / 6.0);
	float flight = fract(t / 6.0) / 0.16;
	if (flight < 1.0) {
		vec2 start = vec2(aspect * (0.35 + 0.55 * hash(vec2(turn, 1.0))), 0.72 + 0.22 * hash(vec2(turn, 2.0)));
		vec2 way = normalize(vec2(-0.85, -0.38));
		vec2 head = start + way * flight * 0.55;
		c += vec3(1.0) * streak(p, head, head - way * 0.16) * sin(flight * 3.1416);
	}
	return c + grain() * 0.035;
}

// A dark disc rising from below the field, its rim lit hottest where the sweep points.
vec3 eclipse(vec2 p, float aspect, float t) {
	vec2 from = p - vec2(aspect * 0.5, -1.2);
	float edge = length(from) - 1.56;
	float around = atan(from.x, from.y);
	float bright = 0.16 + 0.84 * exp(-pow((around - 0.16 * sin(t * 0.3)) * 2.6, 2.0));
	vec3 hot = mix(uColor, vec3(1.0), 0.75);
	vec3 c = vec3(0.018, 0.02, 0.035);
	float outside = step(0.0, edge);
	c += uColor * exp(-max(edge, 0.0) * 4.2) * outside * 0.6 * bright;
	c += uColor * exp(-max(edge, 0.0) * 14.0) * outside * 0.7 * bright;
	c += uColor * exp(edge * 16.0) * (1.0 - outside) * 0.3 * bright;
	c += hot * exp(-abs(edge) * 130.0) * 1.25 * bright;
	return c + grain() * (0.035 + 0.05 * bright * exp(-abs(edge) * 3.0));
}

void main() {
	vec2 uv = gl_FragCoord.xy / uResolution;
	float aspect = uResolution.x / uResolution.y;
	vec2 p = vec2(uv.x * aspect, uv.y);
	vec3 c = uMode < 0.5 ? stars(uv, p, aspect, uTime) : eclipse(p, aspect, uTime);
	gl_FragColor = vec4(clamp(c, 0.0, 1.0), 1.0);
}
`;

const UNIFORMS = ["uColor", "uMode"] as const;

/** Runs the night sky on `canvas`; `onReady(false)` means WebGL is missing or lost. */
export function mountNightSky(
	root: HTMLElement,
	canvas: HTMLCanvasElement,
	initial: NightSkyOptions,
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
			draw(u) {
				u.float("uMode", opts.mode);
			},
			step: (dt) => dt * opts.speed,
			moving: () => opts.speed > 0,
		},
		onReady,
	);

	return {
		update(next: NightSkyOptions) {
			const recolor = next.color !== opts.color;
			opts = next;
			shader.refresh(recolor);
		},
		destroy: shader.destroy,
	};
}
