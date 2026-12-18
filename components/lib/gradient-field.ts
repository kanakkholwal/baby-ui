import { tv, type VariantProps } from "tailwind-variants";
import { mountShader, uploadInvertible } from "./shader";

/** The frame every gradient-field background shares; each component extends it with its own tones. */
export const gradientField = tv({
	slots: {
		root: "inset-0 isolate overflow-hidden bg-background",
		// Without WebGL, two of the tone's own colours (--field-a, --field-b) stand in.
		fallback: [
			"pointer-events-none absolute inset-0 opacity-60 transition-opacity duration-[var(--duration-overlay)] ease-[var(--ease-ui-out)]",
			"bg-[image:radial-gradient(ellipse_at_22%_30%,var(--field-a),transparent_55%),radial-gradient(ellipse_at_76%_68%,var(--field-b),transparent_50%)]",
		],
		canvas:
			"pointer-events-none absolute inset-0 block size-full transition-opacity duration-[var(--duration-overlay)] ease-[var(--ease-ui-out)]",
		content: "relative z-10 size-full",
	},
	variants: {
		/** The surface finish: `smooth` hides its dither, `grain` adds moving film grain, `dots` shows coarse ordered dots. */
		variant: {
			smooth: {},
			grain: { fallback: "opacity-50" },
			dots: { fallback: "opacity-40" },
		},
		speed: { slow: {}, normal: {}, fast: {} },
		position: {
			absolute: { root: "absolute" },
			fixed: { root: "fixed" },
		},
		webgl: {
			true: { fallback: "opacity-0" },
			false: { canvas: "opacity-0" },
		},
	},
	defaultVariants: {
		variant: "smooth",
		speed: "normal",
		position: "absolute",
		webgl: false,
	},
});

export type GradientFieldFinish = NonNullable<
	VariantProps<typeof gradientField>["variant"]
>;
export type GradientFieldSpeed = NonNullable<VariantProps<typeof gradientField>["speed"]>;
export type GradientFieldPosition = NonNullable<
	VariantProps<typeof gradientField>["position"]
>;

/** Shader finish mode per variant. */
export const GRADIENT_FIELD_FINISH: Record<GradientFieldFinish, number> = {
	smooth: 0,
	grain: 1,
	dots: 2,
};

/** Flow rate per speed, in shader seconds per real second. */
export const GRADIENT_FIELD_SPEED: Record<GradientFieldSpeed, number> = {
	slow: 0.22,
	normal: 0.45,
	fast: 0.9,
};

// The ground is tinted, never the page colour itself: where the field rests low, a plain
// background made the canvas read as an empty box.
/** A five-step ramp from a tinted ground through two hues: ground, deep, mid, light, highlight. */
export function gradientRamp(a: string, b: string): readonly string[] {
	return [
		`color-mix(in oklch, ${a} 14%, var(--background))`,
		`color-mix(in oklch, ${a} 35%, var(--background))`,
		a,
		`color-mix(in oklch, ${b} 60%, var(--foreground))`,
		`color-mix(in oklch, ${b} 12%, var(--foreground))`,
	];
}

/** The hueless ramp every component offers as `mono`. */
export const GRADIENT_MONO_RAMP: readonly string[] = [
	"color-mix(in oklch, var(--foreground) 6%, var(--background))",
	"color-mix(in oklch, var(--foreground) 12%, var(--background))",
	"color-mix(in oklch, var(--foreground) 40%, var(--background))",
	"var(--muted-foreground)",
	"var(--foreground)",
];

export type GradientFieldOptions = {
	/** Five CSS colours the component's shader reads as uBase..uHigh; var() and color-mix() resolve. */
	colors: readonly string[];
	speed: number;
	/** Light strength, 0 to 2. */
	intensity: number;
	/** `GRADIENT_FIELD_FINISH` value. */
	finish: number;
	/** Shader-specific switch (Light Beam's prism); 0 or 1. */
	flag: number;
	/** The flow swirls round the pointer and settles when it stops. */
	interactive: boolean;
};

/** Uniforms, noise, a never-repeating sine flow, a pointer swirl, the five-step ramp and the finish. */
export const GRADIENT_FIELD_PRELUDE = `
precision highp float;
uniform vec2 uResolution;
uniform vec2 uPointer;
uniform float uTime;
uniform float uSwirl;
uniform float uIntensity;
uniform float uFinish;
uniform float uFlag;
uniform float uDpr;
uniform float uInvert;
uniform vec3 uBase;
uniform vec3 uDeep;
uniform vec3 uMid;
uniform vec3 uLight;
uniform vec3 uHigh;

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
float bayer2(vec2 a) {
	a = floor(a);
	return fract(dot(a, vec2(0.5, a.y * 0.75)));
}
float bayer4(vec2 a) {
	return bayer2(0.5 * a) * 0.25 + bayer2(a);
}
vec2 aspect(vec2 uv) {
	return vec2(uv.x * uResolution.x / uResolution.y, uv.y);
}
vec2 flow(vec2 p, float t) {
	for (int i = 1; i < 5; i++) {
		float fi = float(i);
		p += vec2(
			sin(p.y * fi * 1.3 + t * 0.6 + fi),
			cos(p.x * fi * 1.1 - t * 0.5 + fi * 1.7)
		) * 0.32 / fi;
	}
	return p;
}
vec2 swirl(vec2 p) {
	vec2 c = aspect(uPointer);
	vec2 d = p - c;
	float a = uSwirl * exp(-dot(d, d) * 5.0) * 1.6;
	float s = sin(a);
	float k = cos(a);
	return c + mat2(k, -s, s, k) * d;
}
vec3 ramp(float v) {
	v = clamp(v, 0.0, 1.0);
	vec3 c = mix(uBase, uDeep, smoothstep(0.0, 0.35, v));
	c = mix(c, uMid, smoothstep(0.3, 0.65, v));
	c = mix(c, uLight, smoothstep(0.6, 0.9, v));
	return mix(c, uHigh, smoothstep(0.9, 1.0, v));
}
vec3 hueRotate(vec3 c, float a) {
	vec3 k = vec3(0.57735);
	float s = sin(a);
	float q = cos(a);
	return clamp(c * q + cross(k, c) * s + k * dot(k, c) * (1.0 - q), 0.0, 1.0);
}
vec3 finish(vec3 col) {
	col = clamp(col, 0.0, 1.0);
	col = mix(col, 1.0 - col, uInvert);
	vec3 srgb = pow(col, vec3(1.0 / 2.2));
	if (uFinish > 1.5) {
		float d = bayer4(gl_FragCoord.xy / (3.0 * uDpr));
		srgb = floor(srgb * 5.0 + d) / 5.0;
	} else if (uFinish > 0.5) {
		srgb += (hash(gl_FragCoord.xy + floor(uTime * 24.0) * 1.37) - 0.5) * 0.11;
	} else {
		srgb += (bayer4(gl_FragCoord.xy) - 0.5) * (2.0 / 255.0);
	}
	return clamp(srgb, 0.0, 1.0);
}
`;

const UNIFORMS = [
	"uPointer",
	"uSwirl",
	"uIntensity",
	"uFinish",
	"uFlag",
	"uDpr",
	"uInvert",
] as const;
const COLORS = ["uBase", "uDeep", "uMid", "uLight", "uHigh"] as const;

const STILL_TIME = 6.5;
const POINTER_EASE = 0.08;
// The swirl builds with pointer travel and halves about every 0.3s once the pointer stops.
const SWIRL_DECAY = 2.4;
// A slow ambient field reads the same at 30fps and halves GPU work on 120Hz screens.
const FRAME_MS = 1000 / 30 - 1;

/** A mount function for one component's shader `body` (a `main()` that calls `finish`). */
export function gradientFieldEngine(body: string) {
	return (
		root: HTMLElement,
		canvas: HTMLCanvasElement,
		initial: GradientFieldOptions,
		onReady: (webgl: boolean) => void,
	) => {
		let opts = initial;
		const pointer = { x: 0.5, y: 0.5 };
		const target = { x: 0.5, y: 0.5 };
		let swirl = 0;
		// Touch has no hover, so a swirl would only ever jump to the last tap.
		const coarse = matchMedia("(pointer: coarse)");
		const shader = mountShader(
			root,
			canvas,
			{
				fragment: GRADIENT_FIELD_PRELUDE + body,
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
					u.float("uSwirl", opts.interactive && !reduced && !coarse.matches ? swirl : 0);
					u.float("uIntensity", opts.intensity);
					u.float("uFinish", opts.finish);
					u.float("uFlag", opts.flag);
				},
				step(dt) {
					const dx = target.x - pointer.x;
					const dy = target.y - pointer.y;
					pointer.x += dx * POINTER_EASE;
					pointer.y += dy * POINTER_EASE;
					swirl = Math.min(
						1,
						swirl * Math.exp(-dt * SWIRL_DECAY) + Math.hypot(dx, dy) * 0.8,
					);
					return dt * opts.speed;
				},
				still() {
					pointer.x = pointer.y = target.x = target.y = 0.5;
					swirl = 0;
				},
				pointer(x, y, inside) {
					if (!inside || !opts.interactive) return;
					target.x = x;
					target.y = y;
				},
				resize(u, dpr) {
					u.float("uDpr", dpr);
				},
			},
			onReady,
		);

		return {
			update(next: GradientFieldOptions) {
				const recolor = next.colors.join() !== opts.colors.join();
				opts = next;
				shader.refresh(recolor);
			},
			destroy: shader.destroy,
		};
	};
}
