"use client";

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
} from "@baby-ui/react";
import { type ComponentProps, type FormEvent, useEffect, useRef, useState } from "react";
import { CONTACT_SECTION as copy } from "../data/contact-section";
import { controlProps } from "../data/preview-props";

export function ContactSectionDemo({ props }: { props: Record<string, unknown> }) {
	const variant =
		controlProps<ComponentProps<typeof ContactSection>>(props).variant ?? "split";
	const [channel, setChannel] = useState<string | null>(copy.channels[0].value);
	const [status, setStatus] = useState<ContactSectionStatus>("idle");
	const [sentBy, setSentBy] = useState("");
	const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
	useEffect(() => () => clearTimeout(timer.current), []);
	const picked = copy.channels.find((item) => item.value === channel) ?? copy.channels[0];

	// The demo fakes the request; a real form posts here and sets status from the response.
	function submit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		const form = event.currentTarget;
		setSentBy(String(new FormData(form).get("name") ?? ""));
		setStatus("submitting");
		timer.current = setTimeout(() => {
			setStatus("success");
			form.reset();
		}, 900);
	}

	return (
		<ContactSection
			variant={variant}
			value={channel}
			onValueChange={setChannel}
			status={status}
		>
			<ContactSectionHeader>
				<ContactSectionTitle>{copy.title}</ContactSectionTitle>
				<ContactSectionDescription>{copy.description}</ContactSectionDescription>
			</ContactSectionHeader>
			<ContactSectionChannels>
				{copy.channels.map((item) => (
					<ContactSectionChannel key={item.value} value={item.value}>
						<ContactSectionChannelIcon>
							<svg
								aria-hidden="true"
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
								strokeWidth="1.75"
								strokeLinecap="round"
								strokeLinejoin="round"
							>
								{item.icon.map((d) => (
									<path key={d} d={d} />
								))}
							</svg>
						</ContactSectionChannelIcon>
						<ContactSectionChannelTitle>{item.title}</ContactSectionChannelTitle>
						<ContactSectionChannelDetail>{item.detail}</ContactSectionChannelDetail>
						<ContactSectionChannelLink href={item.link.href}>
							{item.link.label}
						</ContactSectionChannelLink>
					</ContactSectionChannel>
				))}
			</ContactSectionChannels>
			<ContactSectionForm onSubmit={submit}>
				<ContactSectionFormHeader>
					<ContactSectionFormTitle>{picked.form.title}</ContactSectionFormTitle>
					<ContactSectionFormDescription>
						{picked.form.description}
					</ContactSectionFormDescription>
				</ContactSectionFormHeader>
				<ContactSectionFields>
					<FieldGroup>
						<div className="grid gap-4 sm:grid-cols-2">
							<Field>
								<FieldLabel htmlFor="contact-name">Full name</FieldLabel>
								<Input
									id="contact-name"
									name="name"
									autoComplete="name"
									placeholder="Ada Lovelace"
									required
								/>
							</Field>
							<Field>
								<FieldLabel htmlFor="contact-email">Work email</FieldLabel>
								<Input
									id="contact-email"
									name="email"
									type="email"
									autoComplete="email"
									placeholder="you@company.com"
									required
								/>
							</Field>
						</div>
						<Field>
							<FieldLabel htmlFor="contact-message">Message</FieldLabel>
							<Textarea
								id="contact-message"
								name="message"
								rows={4}
								placeholder="What are you building, and how can we help?"
								required
							/>
						</Field>
					</FieldGroup>
					<Button
						type="submit"
						loading={status === "submitting"}
						loadingLabel={copy.form.sending}
					>
						{copy.form.submit}
					</Button>
				</ContactSectionFields>
				<ContactSectionSuccess>
					<p className="text-pretty text-muted-foreground text-sm leading-relaxed">
						{copy.form.sent(sentBy || "there", picked.title)}
					</p>
					<Button type="button" variant="outline" onClick={() => setStatus("idle")}>
						{copy.form.again}
					</Button>
				</ContactSectionSuccess>
			</ContactSectionForm>
		</ContactSection>
	);
}
