import { gradientFieldEngine } from "../lib/gradient-field";

// Five pools on their own slow loops, weighted by distance through a gently warped plane.
const BODY = `
vec3 pool(vec2 p, vec2 c, vec3 col, inout float total) {
	vec2 d = p - c;
	float w = exp(-dot(d, d) * 3.2);
	total += w;
	return col * w;
}
void main() {
	vec2 uv = gl_FragCoord.xy / uResolution;
	float t = uTime * 0.35;
	float ar = uResolution.x / uResolution.y;
	vec2 p = swirl(aspect(uv));
	p += 0.06 * vec2(sin(p.y * 3.0 + t), cos(p.x * 2.6 - t));
	float total = 0.12;
	vec3 sum = uBase * 0.12;
	sum += pool(p, vec2((0.2 + 0.12 * sin(t * 0.7)) * ar, 0.3 + 0.18 * cos(t * 0.5)), uDeep, total);
	sum += pool(p, vec2((0.75 + 0.1 * cos(t * 0.6)) * ar, 0.25 + 0.15 * sin(t * 0.8)), uMid, total);
	sum += pool(p, vec2((0.5 + 0.18 * sin(t * 0.4)) * ar, 0.75 + 0.1 * cos(t * 0.9)), uLight, total);
	sum += pool(p, vec2((0.15 + 0.1 * cos(t * 0.55)) * ar, 0.8 + 0.12 * sin(t * 0.45)), uHigh, total);
	sum += pool(p, vec2((0.88 + 0.08 * sin(t * 0.5)) * ar, 0.7 + 0.15 * cos(t * 0.65)), hueRotate(uMid, -0.6), total);
	vec3 col = mix(uBase, sum / total, clamp(0.55 + 0.45 * uIntensity, 0.0, 1.0));
	gl_FragColor = vec4(finish(col), 1.0);
}`;

/** Runs the mesh shader; `onReady(false)` means WebGL is missing or lost. */
export const mountMeshGradient = gradientFieldEngine(BODY);
