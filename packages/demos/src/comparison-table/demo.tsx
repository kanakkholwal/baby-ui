"use client";

import { ComparisonTable } from "@baby-ui/react";
import type { ComponentProps } from "react";
import {
	DEVICE_COLUMNS,
	DEVICE_SECTIONS,
	PRODUCT_COLUMNS,
	PRODUCT_SECTIONS,
} from "../data/comparison";
import { controlProps } from "../data/preview-props";

export function ComparisonTableDemo({ props }: { props: Record<string, unknown> }) {
	const p = controlProps<ComponentProps<typeof ComparisonTable>>(props);
	const devices = props.sample !== "products";
	return (
		<ComparisonTable
			key={devices ? "devices" : "products"}
			variant={p.variant}
			title={devices ? "Pick the Nimbus that fits" : "How Relay compares"}
			description={
				devices
					? "Turn on differences only to see where they part ways."
					: "The same work, fewer tools."
			}
			columns={devices ? DEVICE_COLUMNS : PRODUCT_COLUMNS}
			sections={devices ? DEVICE_SECTIONS : PRODUCT_SECTIONS}
			footnote="Battery life measured on local video playback at 150 nits."
			locale="en-US"
		/>
	);
}
