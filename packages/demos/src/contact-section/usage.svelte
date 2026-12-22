<script lang="ts">
import {
	Button,
	ContactSection,
	ContactSectionChannel,
	ContactSectionChannelLink,
	ContactSectionChannels,
	ContactSectionChannelTitle,
	ContactSectionFields,
	ContactSectionForm,
	ContactSectionFormHeader,
	ContactSectionFormTitle,
	ContactSectionHeader,
	ContactSectionTitle,
	Field,
	FieldLabel,
	Input,
} from "@baby-ui/svelte";
</script>

<ContactSection variant="split">
	<ContactSectionHeader>
		<ContactSectionTitle>Talk to a person, not a queue</ContactSectionTitle>
	</ContactSectionHeader>
	<ContactSectionChannels>
		<ContactSectionChannel>
			<ContactSectionChannelTitle>Sales</ContactSectionChannelTitle>
			<ContactSectionChannelLink href="mailto:sales@acme.dev">sales@acme.dev</ContactSectionChannelLink>
		</ContactSectionChannel>
	</ContactSectionChannels>
	<ContactSectionForm onsubmit={(event) => event.preventDefault()}>
		<ContactSectionFormHeader>
			<ContactSectionFormTitle>Send us a note</ContactSectionFormTitle>
		</ContactSectionFormHeader>
		<ContactSectionFields>
			<Field>
				<FieldLabel for="email">Work email</FieldLabel>
				<Input id="email" name="email" type="email" placeholder="you@company.com" required />
			</Field>
			<Button type="submit">Send message</Button>
		</ContactSectionFields>
	</ContactSectionForm>
</ContactSection>
