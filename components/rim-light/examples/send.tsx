import { Button } from "@baby-ui/components/react/button";
import { Input } from "@baby-ui/components/react/input";
import {
	RimLight,
	RimLightBeam,
	RimLightContent,
} from "@baby-ui/components/react/rim-light";
import { useState } from "react";

export default function RimLightSend() {
	const [busy, setBusy] = useState(false);

	async function send() {
		setBusy(true);
		await new Promise((done) => setTimeout(done, 2400));
		setBusy(false);
	}

	return (
		<RimLight active={busy} className="bg-card w-full max-w-md">
			<RimLightBeam />
			<RimLightContent className="flex items-center gap-2 py-1.5 pr-1.5 pl-2">
				<Input
					aria-label="Message"
					placeholder="Ask anything..."
					className="border-0 bg-transparent shadow-none"
					disabled={busy}
				/>
				<Button roundness="full" onClick={send} loading={busy} loadingLabel="Sending">
					Send
				</Button>
			</RimLightContent>
		</RimLight>
	);
}
