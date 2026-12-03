"use client";

import type { ConversationSize, ConversationVariant } from "@baby-ui/react";
import { Example } from "./usage";

const VARIANTS: ConversationVariant[] = ["framed", "plain"];
const SIZES: ConversationSize[] = ["sm", "default", "full"];

export function ConversationDemo({ props }: { props: Record<string, unknown> }) {
	return (
		<Example
			variant={VARIANTS.find((v) => v === props.variant)}
			size={SIZES.find((s) => s === props.size)}
		/>
	);
}
