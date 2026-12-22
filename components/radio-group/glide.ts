import { offsetBox, pillStyle } from "../lib/pill";

const CHECKED = '[data-checked], [data-state="checked"]';

/** Keeps `pill` over the `row` holding the checked radio, gliding once it has been placed. */
export function attachRadioPill(
	root: HTMLElement,
	pill: HTMLElement,
	row = '[data-slot="radio-group-item"]',
) {
	const place = () => {
		const checked = root.querySelector(CHECKED)?.closest<HTMLElement>(row);
		Object.assign(pill.style, {
			opacity: "",
			...pillStyle(checked ? offsetBox(checked) : null),
		});
		requestAnimationFrame(() => {
			pill.dataset.ready = "true";
		});
	};
	place();
	const mo = new MutationObserver(place);
	mo.observe(root, {
		subtree: true,
		attributes: true,
		attributeFilter: ["data-checked", "data-state"],
	});
	const ro = new ResizeObserver(place);
	ro.observe(root);
	return () => {
		mo.disconnect();
		ro.disconnect();
	};
}
