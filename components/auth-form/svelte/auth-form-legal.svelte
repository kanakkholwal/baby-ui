<script lang="ts">
import type { HTMLAttributes } from "svelte/elements";
import { cn } from "../../lib/cn";
import { authFormState } from "./context";

let { class: classProp, children, ...rest }: HTMLAttributes<HTMLDivElement> = $props();
const ctx = authFormState("AuthFormLegal");
</script>

<!-- Under the form, e.g. terms and privacy links. -->
<div data-slot="auth-form-legal" class={cn(ctx.s.legal(), classProp)} {...rest}>{@render children?.()}</div>
