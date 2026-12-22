<script lang="ts">
import {
	Button,
	ContactSection,
	ContactSectionChannel,
	ContactSectionChannelDetail,
	ContactSectionChannelIcon,
	ContactSectionChannelLink,
	ContactSectionChannels,
	ContactSectionChannelTitle,
	ContactSectionDescription,
	ContactSectionFields,
	ContactSectionForm,
	ContactSectionFormDescription,
	ContactSectionFormHeader,
	ContactSectionFormTitle,
	ContactSectionHeader,
	type ContactSectionStatus,
	ContactSectionSuccess,
	ContactSectionTitle,
	Field,
	FieldGroup,
	FieldLabel,
	Input,
	Textarea,
} from "@baby-ui/svelte";
import type { ComponentProps } from "svelte";
import { CONTACT_SECTION as copy } from "../data/contact-section";
import { controlProps } from "../data/preview-props";

let { props = {} }: { props?: Record<string, unknown> } = $props();
const variant = $derived(
	controlProps<ComponentProps<typeof ContactSection>>(props).variant ?? "split",
);
let channel = $state<string | null>(copy.channels[0].value);
let status = $state<ContactSectionStatus>("idle");
let sentBy = $state("");
let timer: ReturnType<typeof setTimeout> | undefined;
$effect(() => () => clearTimeout(timer));
const picked = $derived(
	copy.channels.find((item) => item.value === channel) ?? copy.channels[0],
);

// The demo fakes the request; a real form posts here and sets status from the response.
function submit(event: SubmitEvent & { currentTarget: HTMLFormElement }) {
	event.preventDefault();
	const form = event.currentTarget;
	sentBy = String(new FormData(form).get("name") ?? "");
	status = "submitting";
	timer = setTimeout(() => {
		status = "success";
		form.reset();
	}, 900);
}
</script>

<ContactSection {variant} bind:value={channel} {status}>
	<ContactSectionHeader>
		<ContactSectionTitle>{copy.title}</ContactSectionTitle>
		<ContactSectionDescription>{copy.description}</ContactSectionDescription>
	</ContactSectionHeader>
	<ContactSectionChannels>
		{#each copy.channels as item (item.value)}
			<ContactSectionChannel value={item.value}>
				<ContactSectionChannelIcon>
					<svg
						aria-hidden="true"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="1.75"
						stroke-linecap="round"
						stroke-linejoin="round"
					>
						{#each item.icon as d (d)}<path {d} />{/each}
					</svg>
				</ContactSectionChannelIcon>
				<ContactSectionChannelTitle>{item.title}</ContactSectionChannelTitle>
				<ContactSectionChannelDetail>{item.detail}</ContactSectionChannelDetail>
				<ContactSectionChannelLink href={item.link.href}>{item.link.label}</ContactSectionChannelLink>
			</ContactSectionChannel>
		{/each}
	</ContactSectionChannels>
	<ContactSectionForm onsubmit={submit}>
		<ContactSectionFormHeader>
			<ContactSectionFormTitle>{picked.form.title}</ContactSectionFormTitle>
			<ContactSectionFormDescription>{picked.form.description}</ContactSectionFormDescription>
		</ContactSectionFormHeader>
		<ContactSectionFields>
			<FieldGroup>
				<div class="grid gap-4 sm:grid-cols-2">
					<Field>
						<FieldLabel for="contact-name">Full name</FieldLabel>
						<Input id="contact-name" name="name" autocomplete="name" placeholder="Ada Lovelace" required />
					</Field>
					<Field>
						<FieldLabel for="contact-email">Work email</FieldLabel>
						<Input
							id="contact-email"
							name="email"
							type="email"
							autocomplete="email"
							placeholder="you@company.com"
							required
						/>
					</Field>
				</div>
				<Field>
					<FieldLabel for="contact-message">Message</FieldLabel>
					<Textarea
						id="contact-message"
						name="message"
						rows={4}
						placeholder="What are you building, and how can we help?"
						required
					/>
				</Field>
			</FieldGroup>
			<Button type="submit" loading={status === "submitting"} loadingLabel={copy.form.sending}>
				{copy.form.submit}
			</Button>
		</ContactSectionFields>
		<ContactSectionSuccess>
			<p class="text-pretty text-muted-foreground text-sm leading-relaxed">
				{copy.form.sent(sentBy || "there", picked.title)}
			</p>
			<Button type="button" variant="outline" onclick={() => (status = "idle")}>{copy.form.again}</Button>
		</ContactSectionSuccess>
	</ContactSectionForm>
</ContactSection>
