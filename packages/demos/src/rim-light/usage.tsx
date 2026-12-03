"use client";

import { RimLight, RimLightBeam, RimLightContent } from "@baby-ui/react";

export function Example({ busy }: { busy: boolean }) {
	return (
		<RimLight active={busy}>
			<RimLightBeam />
			<RimLightContent>{/* your composer, without its own background */}</RimLightContent>
		</RimLight>
	);
}
