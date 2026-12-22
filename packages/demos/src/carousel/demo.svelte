<script lang="ts">
import {
	Button,
	Carousel,
	CarouselCaption,
	CarouselContent,
	CarouselControls,
	CarouselDots,
	CarouselItem,
	CarouselNext,
	CarouselPrevious,
	CarouselThumb,
	CarouselThumbs,
} from "@baby-ui/svelte";
import type { ComponentProps } from "svelte";
import { CAROUSEL_SLIDES } from "../data/carousel";
import { controlProps } from "../data/preview-props";

let { props = {} }: { props?: Record<string, unknown> } = $props();
const p = $derived(controlProps<ComponentProps<typeof Carousel>>(props));
const interval = $derived(p.interval || 4000);
const variant = $derived(p.variant ?? "default");
// Every layout off the straight row wraps; `frame` puts its caption over the photo.
const curved = $derived(["drum", "panorama", "arc", "frame"].includes(variant));
const frame = $derived(variant === "frame");
const arc = $derived(variant === "arc");
const showcase = $derived(variant === "showcase");
let index = $state(0);
const current = $derived(CAROUSEL_SLIDES[index]);
</script>

{#snippet pin()}
	<svg aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" class="size-3.5 shrink-0">
		<path d="M8 14s4.5-4 4.5-7.5a4.5 4.5 0 0 0-9 0C3.5 10 8 14 8 14z" />
		<circle cx="8" cy="6.5" r="1.5" />
	</svg>
{/snippet}

<div class={frame ? "w-full max-w-md" : curved ? "w-full max-w-5xl" : showcase ? "w-full max-w-6xl" : "w-full max-w-2xl"}>
	<!-- Remount when rotation settings change, so autoplay starts as the viewer asked. -->
	{#key `${interval}-${String(p.autoplay)}`}
		<Carousel
			label="Rooms at the Harbour"
			visibleItems={p.visibleItems ?? 5}
			minScale={p.minScale ?? 0.58}
			curve={p.curve}
			{variant}
			size={p.size ?? "default"}
			bind:index
			loop={p.loop ?? curved}
			{interval}
			autoplay={p.autoplay ?? false}
		>
			<CarouselContent>
			{#each CAROUSEL_SLIDES as slide (slide.title)}
				<CarouselItem>
					{#if frame || arc}
						<img src={slide.image} alt={slide.title} width="680" height="520" class="size-full object-cover" />
					{:else}
					<figure class={showcase ? curved ? "dark relative aspect-[4/5] overflow-hidden rounded-[inherit] bg-muted" : "dark relative h-[clamp(24rem,55cqw,38rem)] overflow-hidden rounded-[inherit] bg-muted" : "overflow-hidden rounded-xl bg-card"}>
						<img src={slide.image} alt="" width="680" height="520" class={showcase ? "absolute inset-0 size-full object-cover" : "aspect-[4/3] w-full object-cover"} />
						{#if showcase}<div aria-hidden="true" class="pointer-events-none absolute inset-0 bg-linear-to-t from-background/80 via-background/10 to-transparent"></div>{/if}
						<figcaption class={showcase ? "absolute inset-x-0 bottom-0 flex items-end justify-between gap-6 p-8 text-foreground @max-[640px]:p-5" : "flex items-baseline justify-between gap-3 p-3"}>
							<span class="min-w-0">
								<span class={showcase ? "block text-balance font-semibold text-2xl tracking-tight" : "block truncate font-medium text-foreground text-sm"}>{slide.title}</span>
								<span class={showcase ? "mt-1 block max-w-lg text-pretty text-sm text-foreground/75" : "block truncate text-muted-foreground text-xs"}>{slide.detail}</span>
							</span>
							<span class={showcase ? "shrink-0 rounded-full bg-background/75 px-3 py-1.5 font-medium text-sm tabular-nums backdrop-blur-md" : "shrink-0 text-foreground text-sm tabular-nums"}>{slide.price}</span>
						</figcaption>
					</figure>
					{/if}
				</CarouselItem>
			{/each}
			</CarouselContent>
			{#if frame}
				<CarouselCaption>
					<span class="font-semibold text-base">{current?.title}</span>
					<span class="flex items-center gap-1 text-sm text-white/80">{@render pin()}{current?.detail}</span>
				</CarouselCaption>
				<CarouselControls>
					<CarouselPrevious />
					<CarouselDots />
					<CarouselNext />
				</CarouselControls>
			{:else if arc}
				<CarouselCaption>
					<span class="font-semibold text-2xl tracking-tight">{current?.title}</span>
					<span class="flex items-center gap-1.5 text-muted-foreground text-sm">{@render pin()}{current?.detail}</span>
				</CarouselCaption>
				<CarouselPrevious />
				<CarouselNext />
			{:else if showcase}
				<CarouselControls>
					<CarouselPrevious />
					<CarouselDots />
					<CarouselNext />
				</CarouselControls>
			{:else}
				<CarouselPrevious />
				<CarouselNext />
				<CarouselDots />
				{#if variant === "default" && !curved}
					<CarouselThumbs>
						{#each CAROUSEL_SLIDES as slide (slide.title)}
							<CarouselThumb><img src={slide.image} alt="" width="160" height="120" /></CarouselThumb>
						{/each}
					</CarouselThumbs>
				{/if}
			{/if}
		</Carousel>
	{/key}
	{#if arc}
		<div class="mt-5 flex justify-center">
			<Button variant="secondary" class="rounded-full px-5">View room</Button>
		</div>
	{/if}
</div>
