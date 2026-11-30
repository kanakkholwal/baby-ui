<script lang="ts">
import { IconChevronDown } from "@baby-ui/icons";
import { Popover, PopoverContent, PopoverTrigger } from "@baby-ui/svelte/popover";
import { TableOfContents } from "@baby-ui/svelte/table-of-contents";
import { tv, type VariantProps } from "tailwind-variants";
import { pageOutline } from "#lib/page-outline.svelte.js";

const menu = tv({
	slots: {
		trigger:
			"flex items-center text-left text-md text-muted-foreground outline-none transition-colors duration-(--duration-fast) hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none",
		ring: "shrink-0 -rotate-90",
		content: "overflow-y-auto",
	},
	variants: {
		place: {
			// Full width under the site header, its list dropping down as one sheet.
			bar: {
				trigger: "h-10 w-full gap-3 rounded-md",
				ring: "size-5",
				content:
					"max-h-[min(70dvh,28rem)] w-(--bits-floating-anchor-width) max-w-none rounded-t-none rounded-b-xl bg-background px-4 pt-1 pb-4 shadow-[0_12px_24px_-16px_rgb(0_0_0/0.22)]",
			},
			// A header control, sized and tinted like the tools on its right.
			header: {
				trigger:
					"h-8 min-w-0 gap-2 rounded-full bg-foreground/[0.045] ps-2 pe-2.5 hover:bg-foreground/[0.075]",
				ring: "size-4",
				content: "max-h-[min(70dvh,32rem)] w-72 p-3",
			},
		},
	},
	defaultVariants: { place: "bar" },
});

let {
	place = "bar",
	anchor,
}: {
	place?: NonNullable<VariantProps<typeof menu>["place"]>;
	/** Drops the list from this element instead of the trigger. */
	anchor?: HTMLElement;
} = $props();

const s = $derived(menu({ place }));
let open = $state(false);

const RADIUS = 7;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

// Links jump to an anchor on this page, so the popover gets out of the way.
function closeOnLink(event: MouseEvent) {
	if (event.target instanceof Element && event.target.closest("a[href]")) open = false;
}
</script>

<!-- Decision (code): a click-only popover, not a hover card. Touch has no hover, and the list is
     something you pick from, so it needs to stay put while you aim. -->
<Popover bind:open>
	<PopoverTrigger class={s.trigger()} aria-label="On this page: {pageOutline.current}">
		<svg viewBox="0 0 20 20" aria-hidden="true" class={s.ring()}>
			<circle cx="10" cy="10" r={RADIUS} fill="none" stroke="currentColor" stroke-width="2" class="text-foreground/15" />
			<circle
				cx="10"
				cy="10"
				r={RADIUS}
				fill="none"
				stroke="currentColor"
				stroke-width="2"
				stroke-linecap="round"
				stroke-dasharray={CIRCUMFERENCE}
				stroke-dashoffset={CIRCUMFERENCE * (1 - pageOutline.progress)}
				class="text-foreground"
			/>
		</svg>
		<span class="min-w-0 flex-1 truncate">
			{place === "header" && !pageOutline.activeId ? "On this page" : pageOutline.current}
		</span>
		<IconChevronDown
			size={14}
			class={[
				"shrink-0 transition-[rotate] duration-(--duration-press) motion-reduce:transition-none",
				open && "rotate-180",
			]}
		/>
	</PopoverTrigger>
	<PopoverContent
		customAnchor={anchor}
		align="start"
		sideOffset={place === "bar" ? 0 : 8}
		class={s.content()}
	>
		<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -- delegation only; the links handle keys -->
		<div onclick={closeOnLink}>
			<TableOfContents
				items={pageOutline.items}
				variant="straight"
				size="sm"
				indicator={false}
				scrollOffset={48}
				label="On this page"
			/>
		</div>
	</PopoverContent>
</Popover>
