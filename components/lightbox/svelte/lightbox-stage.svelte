<script lang="ts">
import { untrack } from "svelte";
import type { Attachment } from "svelte/attachments";
import { cn } from "../../lib/cn";
import { playMorph, playSlide, playSlideOut, playZoom } from "../morph";
import { lightbox } from "../variants";
import { wheelFactor } from "../zoom";
import { getLightbox } from "./context.svelte";

let { class: classProp }: { class?: string } = $props();

const viewer = getLightbox();
const styles = $derived(lightbox({ variant: viewer.variant }));
let dragging = $state(false);
let loaded = $state(false);
let drag: { x: number; y: number; vx: number; vy: number } | null = null;
let img = $state<HTMLImageElement>();
let arrived = false;
let lastIndex = viewer.index;

/** The picture being paged away from, frozen at its last size and view while it slides out. */
type Ghost = { src: string; w: number; h: number; transform: string; direction: 1 | -1 };
let ghost = $state<Ghost | null>(null);
let shown: Ghost | null = null;

// The first picture flies out of its thumbnail (or rises in without one); later ones slide in.
$effect(() => {
	if (!loaded || !img) return;
	if (!arrived) {
		arrived = true;
		const from = viewer.thumbOrigin(viewer.index);
		if (from) playMorph(img, from, "in");
		else playZoom(img, "in");
	} else playSlide(img, viewer.index >= lastIndex ? 1 : -1);
	lastIndex = viewer.index;
});

// Paging keeps the old picture as a ghost that slides out the other way; read before the DOM swaps.
$effect.pre(() => {
	const src = viewer.image?.src;
	const direction = viewer.index >= lastIndex ? 1 : -1;
	if (shown && src && shown.src !== src && arrived) ghost = { ...shown, direction };
	shown = src
		? {
				src,
				w: viewer.base.w,
				h: viewer.base.h,
				transform: `translate(${viewer.view.x}px, ${viewer.view.y}px) scale(${viewer.view.scale})`,
				direction,
			}
		: null;
});

const slideOut: Attachment<HTMLImageElement> = (el) => {
	let live = true;
	const direction = untrack(() => ghost?.direction ?? 1);
	playSlideOut(el, direction).then(() => {
		if (live) ghost = null;
	});
	return () => {
		live = false;
	};
};

// Closing sends the fitted picture back into its thumbnail, or sinks it, while the viewer fades.
let wasOpen = viewer.open;
$effect.pre(() => {
	const open = viewer.open;
	if (wasOpen && !open) {
		ghost = null;
		shown = null;
		if (img && arrived && viewer.view.scale <= 1) {
			const to = viewer.thumbOrigin(viewer.index);
			if (to) playMorph(img, to, "out");
			else playZoom(img, "out");
		}
		arrived = false;
	}
	wasOpen = open;
});

$effect(() => {
	void viewer.image?.src;
	loaded = false;
});

// Svelte registers wheel handlers as passive, so zoom needs its own non-passive listener.
const measure: Attachment<HTMLDivElement> = (el) => {
	const size = () => {
		viewer.stage = { w: el.clientWidth, h: el.clientHeight };
	};
	const observer = new ResizeObserver(size);
	observer.observe(el);
	size();
	const onWheel = (event: WheelEvent) => {
		event.preventDefault();
		const r = el.getBoundingClientRect();
		viewer.zoomBy(wheelFactor(event.deltaY), {
			x: event.clientX - r.left - r.width / 2,
			y: event.clientY - r.top - r.height / 2,
		});
	};
	el.addEventListener("wheel", onWheel, { passive: false });
	return () => {
		observer.disconnect();
		el.removeEventListener("wheel", onWheel);
	};
};

// Warm the neighbours so stepping never shows an empty frame.
$effect(() => {
	for (const delta of [-1, 1]) {
		const next = viewer.images[viewer.index + delta];
		if (next) new Image().src = next.src;
	}
});

function onpointerdown(event: PointerEvent) {
	if (viewer.view.scale <= 1) return;
	(event.currentTarget as HTMLElement).setPointerCapture(event.pointerId);
	drag = { x: event.clientX, y: event.clientY, vx: viewer.view.x, vy: viewer.view.y };
	dragging = true;
}
function onpointermove(event: PointerEvent) {
	if (!drag) return;
	viewer.setView({
		scale: viewer.view.scale,
		x: drag.vx + event.clientX - drag.x,
		y: drag.vy + event.clientY - drag.y,
	});
}
function endDrag() {
	drag = null;
	dragging = false;
}
function ondblclick(event: MouseEvent) {
	if (viewer.view.scale > 1) return viewer.fit();
	const r = (event.currentTarget as HTMLElement).getBoundingClientRect();
	viewer.zoomBy(2.5, {
		x: event.clientX - r.left - r.width / 2,
		y: event.clientY - r.top - r.height / 2,
	});
}
</script>

<!-- svelte-ignore a11y_no_static_element_interactions -->
<div
	{@attach measure}
	data-slot="lightbox-stage"
	data-zoomed={viewer.view.scale > 1 ? "" : undefined}
	class={cn(
		styles.stage(),
		viewer.view.scale > 1 && (dragging ? "cursor-grabbing" : "cursor-grab"),
		classProp,
	)}
	{onpointerdown}
	{onpointermove}
	onpointerup={endDrag}
	onpointercancel={endDrag}
	{ondblclick}
>
	{#if ghost}
		{#key ghost.src}
			<img
				{@attach slideOut}
				src={ghost.src}
				alt=""
				aria-hidden="true"
				draggable="false"
				data-loaded=""
				style:width={ghost.w ? `${ghost.w}px` : undefined}
				style:height={ghost.h ? `${ghost.h}px` : undefined}
				style:transform={ghost.transform}
				class={cn(styles.image(), "pointer-events-none")}
			/>
		{/key}
	{/if}
	{#if viewer.image}
		{#key viewer.image.src}
			<img
				bind:this={img}
				src={viewer.image.src}
				alt={viewer.image.alt}
				draggable="false"
				data-loaded={loaded ? "" : undefined}
				data-dragging={dragging ? "" : undefined}
				onload={(event) => {
					const el = event.currentTarget;
					if (!(el instanceof HTMLImageElement)) return;
					viewer.loaded = { w: el.naturalWidth, h: el.naturalHeight };
					loaded = true;
				}}
				style:width={viewer.base.w ? `${viewer.base.w}px` : undefined}
				style:height={viewer.base.h ? `${viewer.base.h}px` : undefined}
				style:transform="translate({viewer.view.x}px, {viewer.view.y}px) scale({viewer.view.scale})"
				class={styles.image()}
			/>
		{/key}
	{/if}
</div>
