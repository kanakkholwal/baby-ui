<script lang="ts">
import type { HTMLAttributes } from "svelte/elements";
import { cn } from "../../lib/cn";
import { authFormState } from "./context";

let { class: classProp, children, ...rest }: HTMLAttributes<HTMLDivElement> = $props();
const ctx = authFormState("AuthFormBrand");
</script>

<!-- Your logo above the title. -->
<div data-slot="auth-form-brand" class={cn(ctx.s.brand(), classProp)} {...rest}>{@render children?.()}</div>
