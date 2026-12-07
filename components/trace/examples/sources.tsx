import {
	Trace,
	TraceDescription,
	TraceIcon,
	TraceLine,
	TraceTitle,
} from "@baby-ui/components/react/trace";

const SOURCES = [
	{
		title: "minimumReleaseAge setting",
		site: "pnpm.io",
		href: "https://pnpm.io/settings",
	},
	{
		title: "Supply chain attacks on npm",
		site: "github.blog",
		href: "https://github.blog",
	},
	{
		title: "Configuring pnpm workspaces",
		site: "pnpm.io",
		href: "https://pnpm.io/workspaces",
	},
];

/** Each line is a link: it hugs its line and takes the focus ring. */
export default function Sources() {
	return (
		<Trace className="max-w-md">
			{SOURCES.map((source) => (
				<a key={source.href} href={source.href} target="_blank" rel="noreferrer">
					<TraceLine>
						<TraceIcon>
							<svg
								aria-hidden
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
								strokeWidth="2"
								strokeLinecap="round"
								strokeLinejoin="round"
							>
								<path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm-9-9h18M12 3c2.5 2.6 2.5 15.4 0 18M12 3c-2.5 2.6-2.5 15.4 0 18" />
							</svg>
						</TraceIcon>
						<TraceTitle>{source.title}</TraceTitle>
						<TraceDescription>{source.site}</TraceDescription>
					</TraceLine>
				</a>
			))}
		</Trace>
	);
}
