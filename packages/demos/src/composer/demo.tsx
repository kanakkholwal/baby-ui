"use client";

import type { ComposerStatus, ComposerVariant } from "@baby-ui/react";
import { Example } from "./usage";

const VARIANTS: ComposerVariant[] = ["framed", "plain", "bare", "split"];
const STATUSES: ComposerStatus[] = ["idle", "sending", "thinking", "streaming", "error"];

export function ComposerDemo({ props }: { props: Record<string, unknown> }) {
	// "auto" plays the scripted reply after a send; any other value pins the status.
	const forced = STATUSES.find((status) => status === props.status);
	const variant = VARIANTS.find((v) => v === props.variant);
	return <Example status={forced} variant={variant} />;
}
