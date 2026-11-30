import { mountShader, uploadInvertible } from "../lib/shader";
import type { SilkAuroraOptions } from "./silk";

// Colours arrive in linear light; light themes render inverted and flip back through uInvert.
const FRAGMENT = `
precision highp float;
uniform vec2 uResolution;
uniform vec2 uPointer;
uniform float uTime;
uniform float uIntensity;
uniform float uPointerStrength;
uniform float uGrain;
uniform float uInvert;
uniform vec3 uSky;
uniform vec3 uHaze;
uniform vec3 uLow;
uniform vec3 uHigh;
uniform vec3 uStar;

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
	float aspect = uResolution.x / max(uResolution.y, 1.0);
	vec2 p = vec2(uv.x * aspect, uv.y);
	float t = uTime;
	vec3 col = mix(uHaze, uSky, uv.y);

	vec2 sky = p * 34.0;
	vec2 cell = floor(sky);
	vec2 at = 0.2 + 0.6 * vec2(hash(cell + 1.3), hash(cell + 2.7));
	float star = step(0.62, hash(cell)) * smoothstep(0.09, 0.0, length(fract(sky) - at));
	col += uStar * star * (0.35 + 0.65 * sin(t * 1.5 + hash(cell + 4.0) * 40.0)) * 0.6;

	// Curtains brighten where the pointer hovers, as if the field stirred under it.
	float stir = 1.0 + 0.6 * uPointerStrength * exp(-pow((uv.x - uPointer.x) * 3.0, 2.0));
	for (int i = 0; i < 3; i++) {
		float k = float(i);
		float x = p.x * (0.8 + k * 0.3) + k * 3.7;
		float foot = 0.26 + 0.24 * noise(vec2(x * 1.2 + t * 0.05 * (1.0 + k * 0.4), k * 5.0)) + k * 0.07;
		float rays = noise(vec2(x * 8.0 + t * 0.14, k * 9.0 + t * 0.05)) * 0.6 + noise(vec2(x * 21.0 - t * 0.2, k)) * 0.4;
		float up = uv.y - foot;
		float glow = smoothstep(-0.015, 0.035, up) * exp(-up * (2.6 + 3.2 * (1.0 - rays)));
		glow *= (0.35 + 0.9 * rays) * stir;
		col += mix(uLow, uHigh, clamp(up * 2.4, 0.0, 1.0)) * glow * (0.6 - k * 0.13) * uIntensity;
	}

	col = clamp(col, 0.0, 1.0);
	col = mix(col, 1.0 - col, uInvert);
	vec3 srgb = pow(col, vec3(1.0 / 2.2));
	srgb += (hash(gl_FragCoord.xy + floor(t * 12.0) * 1.37) - 0.5) * 0.08 * uGrain;
	gl_FragColor = vec4(clamp(srgb, 0.0, 1.0), 1.0);
}`;

const UNIFORMS = [
	"uPointer",
	"uIntensity",
	"uPointerStrength",
	"uGrain",
	"uInvert",
] as const;
const COLORS = ["uSky", "uHaze", "uLow", "uHigh", "uStar"] as const;

const STILL_TIME = 8;
const POINTER_EASE = 0.045;
const FRAME_MS = 1000 / 30 - 1;

/** Runs the borealis shader on `canvas`; `onReady(false)` means WebGL is missing or lost. */
export function mountBorealis(
	root: HTMLElement,
	canvas: HTMLCanvasElement,
	initial: SilkAuroraOptions,
	onReady: (webgl: boolean) => void,
) {
	let opts = initial;
	const pointer = { x: 0.5, on: 0 };
	const target = { x: 0.5, on: 0 };
	const coarse = matchMedia("(pointer: coarse)");
	const shader = mountShader(
		root,
		canvas,
		{
			fragment: FRAGMENT,
			uniforms: [...UNIFORMS, ...COLORS],
			stillTime: STILL_TIME,
			frameMs: FRAME_MS,
			colors: (u, rgb) => uploadInvertible(u, rgb, COLORS, opts.colors),
			draw(u, reduced) {
				u.vec2("uPointer", pointer.x, 0.5);
				u.float("uIntensity", opts.intensity);
				u.float("uGrain", opts.grain);
				u.float(
					"uPointerStrength",
					opts.interactive && !reduced && !coarse.matches ? pointer.on : 0,
				);
			},
			step(dt) {
				pointer.x += (target.x - pointer.x) * POINTER_EASE;
				pointer.on += (target.on - pointer.on) * POINTER_EASE;
				return dt * opts.speed;
			},
			still() {
				pointer.x = target.x = 0.5;
				pointer.on = target.on = 0;
			},
			pointer(x, _y, inside) {
				target.x = inside && opts.interactive ? x : target.x;
				target.on = inside && opts.interactive ? 1 : 0;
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
