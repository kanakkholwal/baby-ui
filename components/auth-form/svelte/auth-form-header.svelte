<script lang="ts">
import type { HTMLAttributes } from "svelte/elements";
import { cn } from "../../lib/cn";
import { authFormState } from "./context";

let { class: classProp, children, ...rest }: HTMLAttributes<HTMLElement> = $props();
const ctx = authFormState("AuthFormHeader");
</script>

<header data-slot="auth-form-header" class={cn(ctx.s.header(), classProp)} {...rest}>{@render children?.()}</header>
