import type { Heading } from "./docs-nodes";

// A heading above this line counts as read: the sticky header plus the small-screen bar.
const READ_LINE = 112;

/** The open page's headings and reading position, shared by the header and the page's own bar. */
class PageOutline {
	title = $state("");
	items = $state.raw<Heading[]>([]);
	progress = $state(0);
	activeId = $state("");

	/** The section being read; the page title until the first heading is reached. */
	readonly current = $derived(
		this.items.find((item) => item.id === this.activeId)?.label ?? this.title,
	);

	/** Publishes a page's outline and follows its scroll, at most once a frame, until cleaned up. */
	follow(title: string, items: Heading[]): () => void {
		this.title = title;
		this.items = items;
		let frame = 0;
		const read = () => {
			frame = 0;
			const room = document.documentElement.scrollHeight - window.innerHeight;
			this.progress = room > 0 ? Math.min(1, Math.max(0, window.scrollY / room)) : 0;
			let found = "";
			for (const { id } of items) {
				const top = document.getElementById(id)?.getBoundingClientRect().top;
				if (top !== undefined && top <= READ_LINE) found = id;
			}
			this.activeId = found;
		};
		const onScroll = () => {
			if (!frame) frame = requestAnimationFrame(read);
		};
		read();
		window.addEventListener("scroll", onScroll, { passive: true });
		window.addEventListener("resize", onScroll, { passive: true });
		return () => {
			cancelAnimationFrame(frame);
			window.removeEventListener("scroll", onScroll);
			window.removeEventListener("resize", onScroll);
			this.items = [];
		};
	}
}

export const pageOutline = new PageOutline();
