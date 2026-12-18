import { gradientFieldEngine } from "../lib/gradient-field";

// A lit body per ribbon and a colour-split rim where two ribbons meet, over a dark vignette.
const BODY = `
void main() {
	vec2 uv = gl_FragCoord.xy / uResolution;
	float t = uTime;
	vec2 q = flow(swirl(aspect(uv) * 1.6), t);
	float band = q.y * 2.2 + 0.4 * sin(q.x * 1.7 + t * 0.3);
	float f = fract(band);
	float body = smoothstep(0.0, 0.5, f) * smoothstep(1.0, 0.55, f);
	float glow = 0.5 + 0.5 * sin(q.x * 0.9 - t * 0.2);
	vec3 col = ramp(0.3 + 0.62 * body * (0.45 + 0.55 * glow) * uIntensity);
	float r = fract(band + 0.018);
	float b = fract(band - 0.018);
	vec3 rim = vec3(
		exp(-min(r, 1.0 - r) * 40.0),
		exp(-min(f, 1.0 - f) * 40.0),
		exp(-min(b, 1.0 - b) * 40.0)
	);
	col += rim * mix(uLight, uHigh, 0.5) * 1.1 * uIntensity * (0.5 + 0.5 * glow);
	col = mix(uBase, col, smoothstep(1.5, 0.35, length(uv - 0.5) * 1.6));
	gl_FragColor = vec4(finish(col), 1.0);
}`;

/** Runs the ribbons shader; `onReady(false)` means WebGL is missing or lost. */
export const mountGlassRibbons = gradientFieldEngine(BODY);
