import { gradientFieldEngine } from "../lib/gradient-field";

// 2-over-2 twill at a fixed 6px pitch over the flow; warp and weft catch the light out of step.
const BODY = `
void main() {
	vec2 uv = gl_FragCoord.xy / uResolution;
	float t = uTime;
	vec2 q = flow(swirl(aspect(uv)) * 1.1, t * 0.6);
	float under = 0.5 + 0.5 * sin(q.x * 1.2 + q.y);
	vec2 g = gl_FragCoord.xy / (6.0 * uDpr);
	vec2 id = floor(g);
	vec2 f = fract(g);
	float warp = step(0.5, fract((id.x + id.y) / 4.0));
	float thread = mix(sin(f.y * 3.14159), sin(f.x * 3.14159), warp);
	float sheen = mix(
		0.5 + 0.5 * sin(q.x * 2.0 - t * 0.7),
		0.5 + 0.5 * sin(q.y * 2.0 + t * 0.8),
		warp
	);
	vec3 col = ramp(under * 0.85);
	col = mix(col, mix(uMid, uLight, sheen), 0.3 * uIntensity);
	col *= 0.55 + 0.45 * thread;
	gl_FragColor = vec4(finish(col), 1.0);
}`;

/** Runs the woven shader; `onReady(false)` means WebGL is missing or lost. */
export const mountWovenGradient = gradientFieldEngine(BODY);
