<script lang="ts">
import type { ComponentProps } from "svelte";
import DropdownMenuSeparator from "../../dropdown-menu/svelte/dropdown-menu-separator.svelte";

let props: ComponentProps<typeof DropdownMenuSeparator> = $props();
</script>

<DropdownMenuSeparator {...props} />
