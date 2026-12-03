<script lang="ts">
import { RimLight, RimLightBeam, RimLightContent } from "@baby-ui/svelte";

let { busy = false }: { busy?: boolean } = $props();
</script>

<RimLight active={busy}>
	<RimLightBeam />
	<RimLightContent><!-- your composer, without its own background --></RimLightContent>
</RimLight>
