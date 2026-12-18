import { gradientFieldEngine } from "../lib/gradient-field";

// Cold top, hot base: two octaves of noise advected upward become plumes, through drifting bands.
const BODY = `
void main() {
	vec2 uv = gl_FragCoord.xy / uResolution;
	float t = uTime;
	vec2 p = swirl(aspect(uv));
	vec2 q = flow(vec2(p.x * 1.4, p.y * 1.1 - t * 0.25), t * 0.5);
	float plume = noise(q * 2.2 + vec2(0.0, -t * 0.6)) * 0.6
		+ noise(q * 4.5 - vec2(0.0, t * 0.9)) * 0.4;
	float heat = (1.0 - uv.y) * 0.9 + (plume - 0.5) * 0.9 * uIntensity;
	heat += 0.06 * sin(uv.y * 18.0 + q.x * 3.0 - t * 0.8);
	gl_FragColor = vec4(finish(ramp(heat)), 1.0);
}`;

/** Runs the heat-map shader; `onReady(false)` means WebGL is missing or lost. */
export const mountThermalGradient = gradientFieldEngine(BODY);
