<script lang="ts">
import type { HTMLAttributes } from "svelte/elements";
import { cn } from "../../lib/cn";
import { authFormState } from "./context";

let { class: classProp, children, ...rest }: HTMLAttributes<HTMLDivElement> = $props();
const ctx = authFormState("AuthFormSteps");
</script>

<!-- Holds the details and code steps in one cell, so the form eases between their heights. -->
<div data-slot="auth-form-steps" class={cn(ctx.s.steps(), classProp)} {...rest}>{@render children?.()}</div>
