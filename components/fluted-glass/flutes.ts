import { gradientFieldEngine } from "../lib/gradient-field";

// Each flute refracts the pools behind it sideways, shaded at its edges, with a highlight down one side.
const BODY = `
void main() {
	vec2 uv = gl_FragCoord.xy / uResolution;
	float t = uTime;
	vec2 a = aspect(uv);
	float cell = fract(a.x * 14.0);
	float lens = cell - 0.5;
	vec2 q = flow(swirl(a + vec2(lens * 0.24, 0.0)) * 1.2, t * 0.7);
	float v = 0.5 + 0.5 * sin(q.x * 1.3 + q.y * 0.9);
	v *= mix(0.55, 1.0, uv.y);
	vec3 col = ramp(v * (0.65 + 0.35 * uIntensity));
	col *= 1.0 - 0.2 * smoothstep(0.25, 0.5, abs(lens));
	float edge = (cell - 0.22) * 9.0;
	col += mix(uLight, uHigh, 0.5) * 0.14 * uIntensity * exp(-edge * edge);
	gl_FragColor = vec4(finish(col), 1.0);
}`;

/** Runs the fluted-glass shader; `onReady(false)` means WebGL is missing or lost. */
export const mountFlutedGlass = gradientFieldEngine(BODY);
