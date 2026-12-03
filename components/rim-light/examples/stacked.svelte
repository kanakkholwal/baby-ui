<script lang="ts">
import {
	RimLight,
	RimLightBeam,
	RimLightContent,
} from "@baby-ui/components/svelte/rim-light";
</script>

<!-- A thin beam leads a wider bloom tip to tip: offset = (240 - 90) / 360 of the lap. -->
<RimLight class="bg-card w-full max-w-sm">
	<RimLightBeam variant="bloom" arc={240} bloom={24} bloomStrength={0.45} />
	<RimLightBeam arc={90} bloom={0} taper={0.6} offset={150 / 360} blend="screen" />
	<RimLightContent class="flex h-12 items-center px-5 text-sm">Searching the web...</RimLightContent>
</RimLight>
