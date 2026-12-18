import { gradientFieldEngine } from "../lib/gradient-field";

// Light pours in from the left between two swaying curves, pinches to a point and leaves as a
// line; a pulse runs through it. uFlag splits the light into a spectrum across its width.
const BODY = `
void main() {
	vec2 uv = gl_FragCoord.xy / uResolution;
	float t = uTime;
	vec2 bent = swirl(aspect(uv));
	float x = uv.x;
	float y = bent.y - 0.5 + 0.035 * sin(x * 3.0 + t * 0.4) * (1.0 - x);
	float pinch = 0.62;
	float px = 1.5 * uDpr / uResolution.y;
	float w = max(mix(0.42, 0.0, pow(clamp(x / pinch, 0.0, 1.0), 0.7)), px * 1.5);
	float inside = smoothstep(w + px, w - px, abs(y));
	float core = exp(-abs(y) / (w * 0.5 + px));
	float stream = 0.5 + 0.5 * sin(x * 9.0 - t * 1.2 + sin(y * 14.0 + t * 0.6) * 0.6);
	float v = clamp((core * 0.75 + stream * 0.3 * core) * uIntensity, 0.0, 1.0);
	vec3 col = mix(uBase, ramp(0.3 + 0.7 * v), inside);
	vec3 split = hueRotate(mix(uMid, uLight, 0.5), clamp(y / w, -1.0, 1.0) * 2.4);
	col = mix(col, split * (0.45 + 0.75 * v), inside * uFlag * 0.85);
	float run = (x - (fract(t * 0.12) * 1.4 - 0.2)) * 8.0;
	col += uHigh * exp(-run * run) * exp(-abs(y) * 60.0) * 0.6 * uIntensity;
	gl_FragColor = vec4(finish(col), 1.0);
}`;

/** Runs the beam shader; `onReady(false)` means WebGL is missing or lost. */
export const mountLightBeam = gradientFieldEngine(BODY);
