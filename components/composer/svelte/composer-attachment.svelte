<script lang="ts">
import Attachment from "../../attachment/svelte/attachment.svelte";
import AttachmentContent from "../../attachment/svelte/attachment-content.svelte";
import AttachmentMeta from "../../attachment/svelte/attachment-meta.svelte";
import AttachmentName from "../../attachment/svelte/attachment-name.svelte";
import AttachmentOpen from "../../attachment/svelte/attachment-open.svelte";
import AttachmentPreview from "../../attachment/svelte/attachment-preview.svelte";
import AttachmentRemove from "../../attachment/svelte/attachment-remove.svelte";
import { attachmentStatus, type ComposerAttachmentData } from "../variants";

let {
	attachment,
	onRemove,
	onOpen,
}: {
	attachment: ComposerAttachmentData;
	/** Runs after the attachment folds shut. */
	onRemove?: () => void;
	/** Makes the attachment a button, for your own preview or lightbox. */
	onOpen?: () => void;
} = $props();
</script>

<!-- One data entry rendered with the Attachment parts; render Attachment yourself for anything else. -->
<Attachment
	name={attachment.name}
	kind={attachment.kind}
	status={attachmentStatus(attachment)}
	progress={attachment.progress}
	labels={typeof attachment.error === "string" ? { error: attachment.error } : undefined}
>
	{#if onOpen}<AttachmentOpen onclick={onOpen} />{/if}
	<AttachmentPreview src={attachment.src} />
	<AttachmentContent>
		<AttachmentName />
		<AttachmentMeta />
	</AttachmentContent>
	{#if onRemove}<AttachmentRemove onclick={onRemove} />{/if}
</Attachment>
