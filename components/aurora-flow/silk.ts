import { mountShader, uploadInvertible } from "../lib/shader";
export type SilkAuroraOptions = {
	/** Base, mid, sheen and accent CSS colours; var() and color-mix() resolve against the root. */
	colors: readonly string[];
	/** Time multiplier. */
	speed: number;
	/** Fold light strength, 0 to 2. */
	intensity: number;
	/** Film grain, 0 to 1. */
	grain: number;
	/** Folds bow toward the pointer. */
	interactive: boolean;
};

// Folded fabric: each fold has a lit lip and a shaded rise, blurring and hazing towards the right.
const FRAGMENT = `
precision highp float;
uniform vec2 uResolution;
uniform vec2 uPointer;
uniform float uTime;
uniform float uIntensity;
uniform float uPointerStrength;
uniform float uGrain;
uniform float uInvert;
uniform vec3 uBase;
uniform vec3 uMid;
uniform vec3 uSheen;
uniform vec3 uAccent;

float hash(vec2 p) {
	vec3 p3 = fract(vec3(p.xyx) * 0.1031);
	p3 += dot(p3, p3.yzx + 33.33);
	return fract((p3.x + p3.y) * p3.z);
}

float noise(vec2 p) {
	vec2 i = floor(p);
	vec2 f = fract(p);
	f = f * f * (3.0 - 2.0 * f);
	return mix(
		mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
		mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
		f.y
	);
}

void main() {
	vec2 uv = gl_FragCoord.xy / uResolution;
	float x = uv.x;
	float y = 1.0 - uv.y;
	float t = uTime;
	vec2 lean = (uv - uPointer) * vec2(uResolution.x / uResolution.y, 1.0);
	float near = exp(-dot(lean, lean) * 6.0) * uPointerStrength;

	float roll = noise(vec2(x * 1.4 + t * 0.05, y * 2.0 - t * 0.04));
	float fold = y * 4.6 - 1.25 * x * x * (0.9 + 0.2 * sin(t * 0.25)) + 0.4 * roll
		+ 0.06 * sin(x * 5.0 + t * 0.5 + y * 4.0) + 0.7 - near * 0.2;
	float along = fract(fold);

	float blur = smoothstep(0.1, 1.0, x);
	float steep = mix(6.5, 1.3, blur);
	float lift = mix(0.25, 1.0, blur);
	float lip = exp(-along * steep);
	float rise = smoothstep(1.0 - mix(0.012, 0.75, blur), 1.0, along);
	float light = lip + rise * lift;
	// The lip is a hard step where folds wrap; blend it over about 1.5px so it never stair-steps.
	float seam = 4.6 * 1.5 / uResolution.y;
	light = mix(lift + exp(-steep), light, smoothstep(0.0, seam, along));
	light = clamp(light * uIntensity, 0.0, 1.0);

	vec3 col = mix(uBase, uMid, smoothstep(0.0, 0.8, light));
	col = mix(col, uSheen, smoothstep(0.75, 1.0, light) * 0.5);
	col = mix(col, uAccent, smoothstep(0.3, 1.05, x) * (0.2 + 0.8 * light));
	col = mix(col, mix(uMid, uAccent, x), smoothstep(0.24, 0.0, y) * 0.85);

	col = clamp(col, 0.0, 1.0);
	col = mix(col, 1.0 - col, uInvert);
	vec3 srgb = pow(col, vec3(1.0 / 2.2));
	srgb += (hash(gl_FragCoord.xy + floor(t * 12.0) * 1.37) - 0.5) * 0.08 * uGrain;
	gl_FragColor = vec4(clamp(srgb, 0.0, 1.0), 1.0);
}`;

const UNIFORMS = [
	"uResolution",
	"uPointer",
	"uTime",
	"uIntensity",
	"uPointerStrength",
	"uGrain",
	"uInvert",
] as const;
const COLORS = ["uBase", "uMid", "uSheen", "uAccent"] as const;

const STILL_TIME = 7.25;
const POINTER_EASE = 0.045;

// A slow ambient field reads the same at 30fps and halves GPU work on 120Hz screens.
const FRAME_MS = 1000 / 30 - 1;

/** Runs the silk shader on `canvas`; `onReady(false)` means WebGL is missing or lost. */
export function mountSilkAurora(
	root: HTMLElement,
	canvas: HTMLCanvasElement,
	initial: SilkAuroraOptions,
	onReady: (webgl: boolean) => void,
) {
	let opts = initial;
	const pointer = { x: 0.5, y: 0.5 };
	const target = { x: 0.5, y: 0.5 };
	// Touch has no hover, so pointer lean would only ever jump to the last tap.
	const coarse = matchMedia("(pointer: coarse)");
	const shader = mountShader(
		root,
		canvas,
		{
			fragment: FRAGMENT,
			uniforms: [...UNIFORMS, ...COLORS],
			context: {
				alpha: true,
				antialias: false,
				depth: false,
				powerPreference: "low-power",
			},
			stillTime: STILL_TIME,
			frameMs: FRAME_MS,
			colors: (u, rgb) => uploadInvertible(u, rgb, COLORS, opts.colors),
			draw(u, reduced) {
				u.vec2("uPointer", pointer.x, pointer.y);
				u.float("uIntensity", opts.intensity);
				u.float("uGrain", opts.grain);
				u.float(
					"uPointerStrength",
					opts.interactive && !reduced && !coarse.matches ? 1 : 0,
				);
			},
			step(dt) {
				pointer.x += (target.x - pointer.x) * POINTER_EASE;
				pointer.y += (target.y - pointer.y) * POINTER_EASE;
				return dt * opts.speed;
			},
			still() {
				pointer.x = pointer.y = target.x = target.y = 0.5;
			},
			pointer(x, y, inside) {
				target.x = inside && opts.interactive ? x : 0.5;
				target.y = inside && opts.interactive ? y : 0.5;
			},
		},
		onReady,
	);

	return {
		update(next: SilkAuroraOptions) {
			const recolor = next.colors.join() !== opts.colors.join();
			opts = next;
			shader.refresh(recolor);
		},
		destroy: shader.destroy,
	};
}
