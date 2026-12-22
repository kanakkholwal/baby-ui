<script lang="ts">
import type { HTMLAttributes } from "svelte/elements";
import { cn } from "../../lib/cn";
import { authFormState } from "./context";

let { class: classProp, children, ...rest }: HTMLAttributes<HTMLDivElement> = $props();
const ctx = authFormState("AuthFormProviders");
</script>

<div data-slot="auth-form-providers" class={cn(ctx.s.providers(), classProp)} {...rest}>{@render children?.()}</div>
