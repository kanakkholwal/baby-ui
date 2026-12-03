<script lang="ts">
import { Button } from "@baby-ui/components/svelte/button";
import { Input } from "@baby-ui/components/svelte/input";
import {
	RimLight,
	RimLightBeam,
	RimLightContent,
} from "@baby-ui/components/svelte/rim-light";

let busy = $state(false);

async function send() {
	busy = true;
	await new Promise((done) => setTimeout(done, 2400));
	busy = false;
}
</script>

<RimLight active={busy} class="bg-card w-full max-w-md">
	<RimLightBeam />
	<RimLightContent class="flex items-center gap-2 py-1.5 pr-1.5 pl-2">
		<Input
			aria-label="Message"
			placeholder="Ask anything..."
			class="border-0 bg-transparent shadow-none"
			disabled={busy}
		/>
		<Button roundness="full" onclick={send} loading={busy} loadingLabel="Sending">Send</Button>
	</RimLightContent>
</RimLight>
