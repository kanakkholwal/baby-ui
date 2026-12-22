<script lang="ts">
import {
	IconArrowRight,
	IconBrandGithub,
	IconChevronRight,
	IconMenu2,
} from "@baby-ui/icons";
import { Button, button } from "@baby-ui/svelte/button";
import { IconMorph } from "@baby-ui/svelte/icon-morph";
import {
	NavigationMenu,
	NavigationMenuBody,
	NavigationMenuContent,
	NavigationMenuDescription,
	NavigationMenuFeature,
	NavigationMenuFooter,
	NavigationMenuGroup,
	NavigationMenuGroupLabel,
	NavigationMenuItem,
	NavigationMenuLink,
	NavigationMenuList,
	NavigationMenuMedia,
	NavigationMenuTitle,
	NavigationMenuTrigger,
	navigationMenuTriggerStyle,
} from "@baby-ui/svelte/navigation-menu";
import { ThemeToggle } from "@baby-ui/svelte/theme-toggle";
import {
	Tooltip,
	TooltipContent,
	TooltipProvider,
	TooltipTrigger,
} from "@baby-ui/svelte/tooltip";
import { mode, setMode } from "mode-watcher";
import AccountMenu from "#lib/components/account-menu.svelte";
import BookmarksLink from "#lib/components/bookmarks-link.svelte";
import Logo from "#lib/components/logo.svelte";
import OutlineMenu from "#lib/components/outline-menu.svelte";
import PageCrumbs from "#lib/components/page-crumbs.svelte";
import SettingsPopover from "#lib/components/settings-popover.svelte";
import SidebarToggleIcon from "#lib/components/sidebar-toggle-icon.svelte";
import SiteSearch from "#lib/components/site-search.svelte";
import {
	docsSidebar,
	outlineSidebar,
	playgroundDocsDrawer,
} from "#lib/docs-sidebar.svelte.js";
import { GITHUB_URL, githubStars } from "#lib/github-stars.js";
import { mobileNav } from "#lib/mobile-nav.svelte.js";
import { NAV_ICONS } from "#lib/nav-icons.js";
import { pageOutline } from "#lib/page-outline.svelte.js";
import { prefs } from "#lib/preferences.svelte.js";
import { siteNav } from "#lib/registry.js";
import { page } from "$app/state";

const NAV = $derived(siteNav(page.data.categories ?? []));

const ICONS = NAV_ICONS;

// Menu items become NavigationMenu panels; plain links (Pricing) sit beside them. A menu with featured
// items shows them as rows beside an inset grid of the rest; one without leads with its first item as a tile.
const GROUPS = $derived(
	NAV.filter((item) => item.menu).map((item) => {
		const menu = item.menu ?? [];
		const hasFeatured = menu.some((link) => link.featured);
		const lead = hasFeatured ? undefined : menu[0];
		const rows = hasFeatured ? menu.filter((link) => link.featured) : menu.slice(1);
		return {
			label: item.label,
			href: item.href,
			footer: item.footer,
			lead,
			rows,
			more: hasFeatured ? menu.filter((link) => !link.featured) : [],
		};
	}),
);
const LINKS = $derived(NAV.filter((item) => !item.menu));
const iconFor = $derived(
	new Map(
		NAV.flatMap((item) => item.menu ?? []).map((link) => [link.href, ICONS[link.icon]]),
	),
);

// Only the (library) group renders the sidebar, and an error page never does, whatever its path.
const hasSidebar = $derived(
	(page.route.id?.startsWith("/(library)") ?? false) && !page.error,
);
const workspaceShell = $derived(hasSidebar);
const libraryShell = $derived(hasSidebar && prefs.layout === "library");
const desktopNavigationOpen = $derived(
	libraryShell ? docsSidebar.current : playgroundDocsDrawer.current,
);

// Set the class in the same tick as mode-watcher: the reveal snapshots the DOM when this returns.
function pickMode(next: "light" | "dark") {
	document.documentElement.classList.toggle("dark", next === "dark");
	setMode(next);
}

let stars = $state<number | null>(null);
const compact = new Intl.NumberFormat("en", {
	notation: "compact",
	maximumFractionDigits: 1,
});

$effect(() => {
	void githubStars().then((count) => (stars = count));
});

let scrolled = $state(false);

$effect(() => {
	const onScroll = () => (scrolled = window.scrollY > 8);
	onScroll();
	window.addEventListener("scroll", onScroll, { passive: true });
	return () => window.removeEventListener("scroll", onScroll);
});

function active(match: string[]) {
	const path = page.url.pathname;
	return match.some((m) => path === m || path.startsWith(`${m}/`));
}
</script>

{#snippet desktopSidebarToggle()}
	<Button
		variant="ghost"
		size="icon-sm"
		onclick={() => {
			if (libraryShell) docsSidebar.current = !docsSidebar.current;
			else playgroundDocsDrawer.current = !playgroundDocsDrawer.current;
		}}
		aria-expanded={desktopNavigationOpen}
		aria-controls="docs-sidebar"
		aria-label={desktopNavigationOpen ? "Close navigation" : "Open navigation"}
		class="hidden size-7 rounded-full bg-foreground/[0.045] text-foreground/70 hover:bg-foreground/[0.075] hover:text-foreground md:inline-flex"
	>
		<SidebarToggleIcon open={desktopNavigationOpen} class="size-3.5!" />
	</Button>
{/snippet}

{#snippet row(item: { href: string; label: string; description: string })}
	{@const Icon = iconFor.get(item.href)}
	<li>
		<NavigationMenuLink href={item.href} aria-current={page.url.pathname === item.href ? "page" : undefined}>
			<NavigationMenuTitle>{#if Icon}<Icon aria-hidden="true" />{/if}{item.label}</NavigationMenuTitle>
			<NavigationMenuDescription>{item.description}</NavigationMenuDescription>
		</NavigationMenuLink>
	</li>
{/snippet}

{#snippet brand()}
	<a
		href="/"
			aria-label="Baby UI home"
		class="group flex items-center gap-2.5 font-semibold text-foreground text-sm tracking-tight"
	>
		<Logo class="size-5 text-foreground" />
		<span class="font-semibold font-display whitespace-nowrap">Baby UI</span>
	</a>
{/snippet}

{#snippet themeIcon(state: { isDark: boolean })}
	<IconMorph name="theme" state={state.isDark} size="sm" class="size-3.5" />
{/snippet}

<header
	class={[
		"fixed inset-x-0 top-0 z-40",
		// The blur layer is always composited; scrolling only fades its opacity.
		"before:pointer-events-none before:absolute before:inset-0 before:-z-10 before:border-border/60 before:border-b before:bg-background/70 before:backdrop-blur-xl before:backdrop-saturate-150",
		"before:transition-opacity before:duration-[var(--duration-dropdown)] before:ease-[var(--ease-ui-out)] motion-reduce:before:transition-none",
		scrolled && !workspaceShell ? "before:opacity-100" : "before:opacity-0",
		workspaceShell && [
			"bg-card transition-colors duration-[var(--duration-dropdown)] ease-[var(--ease-ui-out)] motion-reduce:transition-none",
		],
	]}
>
	<div
		class={[
			"min-w-0",
			libraryShell
				? [
						docsSidebar.current
							? "md:grid-cols-[16rem_minmax(0,1fr)]"
							: "md:grid-cols-[0rem_minmax(0,1fr)]",
						"grid grid-cols-[minmax(0,1fr)] transition-[grid-template-columns] ease-[var(--ease-drawer)] md:pr-2 motion-reduce:transition-none",
						docsSidebar.current
							? "duration-[var(--duration-drawer)]"
							: "duration-[var(--duration-overlay)]",
					]
				: workspaceShell
					? "md:pr-2"
					: "",
		]}
	>
		{#if libraryShell}
		<div
			inert={!docsSidebar.current}
			aria-hidden={!docsSidebar.current || undefined}
			class="hidden min-w-0 overflow-clip md:block"
		>
			<div class="flex h-12 w-64 items-center justify-between gap-3 px-4">
				{@render brand()}
				{@render desktopSidebarToggle()}
			</div>
		</div>
		{/if}

		<div
			class={[
				"flex h-12 min-w-0 items-center justify-between gap-2 px-4 sm:gap-4 md:px-6",
				workspaceShell
					? "md:bg-background"
					: "xl:px-8",
			]}
		>
			<div class="flex min-w-0 items-center gap-2">
			{#if hasSidebar}
				<Button
					variant="ghost"
					size="icon-sm"
					onclick={() => (mobileNav.open = true)}
					aria-label="Open navigation"
					class="size-9 rounded-full bg-foreground/[0.04] text-foreground/75 hover:bg-foreground/[0.07] hover:text-foreground md:hidden"
				>
					<IconMenu2 class="size-4" />
				</Button>
			{/if}
			{#if workspaceShell}
				<div class="shrink-0 md:hidden">
					{@render brand()}
				</div>
				{#if libraryShell}
					{#if !docsSidebar.current}{@render desktopSidebarToggle()}{/if}
				{:else}
					<div class="hidden items-center gap-2 md:flex">
						{@render desktopSidebarToggle()}
						{@render brand()}
					</div>
				{/if}
				<div class="hidden min-w-0 items-center gap-3 lg:flex">
					<PageCrumbs class="min-w-0 truncate text-md" />
					{#if pageOutline.items.length}
						<!-- The open rail already lists the outline from xl up. -->
						<div class={["min-w-0 max-w-56", libraryShell && outlineSidebar.current && "xl:hidden"]}>
							<OutlineMenu place="header" />
						</div>
					{/if}
				</div>
			{:else}
				{@render brand()}
			{/if}

			{#if !workspaceShell}<NavigationMenu
				aria-label="Main"
				class="hidden md:flex"
			>
				<NavigationMenuList class="gap-1">
					{#each GROUPS as group (group.label)}
						<NavigationMenuItem value={group.label}>
							<NavigationMenuTrigger size="sm" class="h-7 rounded-full px-2.5 font-medium text-md text-muted-foreground hover:text-foreground data-[popup-open]:text-foreground data-[state=open]:text-foreground">
								{group.label}
							</NavigationMenuTrigger>
							<NavigationMenuContent>
								{#if group.lead}
									{@const LeadIcon = iconFor.get(group.lead.href)}
									<div class="grid w-[34rem] grid-cols-[12rem_1fr] gap-1.5">
										<NavigationMenuFeature>
											<NavigationMenuMedia>
												{#if LeadIcon}<LeadIcon aria-hidden="true" />{:else}<Logo />{/if}
											</NavigationMenuMedia>
											<NavigationMenuTitle>{group.lead.label}</NavigationMenuTitle>
											<NavigationMenuDescription>{group.lead.description}</NavigationMenuDescription>
											{#if group.footer}
												<NavigationMenuLink variant="link" href={group.footer.href} class="mt-2">
													{group.footer.label}<IconChevronRight aria-hidden="true" />
												</NavigationMenuLink>
											{/if}
										</NavigationMenuFeature>
										<ul class="grid content-start">
											{#each group.rows as item (item.href)}
												{@render row(item)}
											{/each}
										</ul>
									</div>
								{:else}
									<NavigationMenuBody>
										<div class={["grid gap-2", group.more.length ? "w-[36rem] grid-cols-[1fr_0.9fr]" : "w-80"]}>
											<ul class="grid content-start">
												{#each group.rows as item (item.href)}
													{@render row(item)}
												{/each}
											</ul>
											{#if group.more.length}
												<NavigationMenuGroup>
													<NavigationMenuGroupLabel>More categories</NavigationMenuGroupLabel>
													<ul class="grid grid-cols-2 gap-x-1">
														{#each group.more as link (link.href)}
															{@const Icon = iconFor.get(link.href)}
															<li>
																<NavigationMenuLink
																	href={link.href}
																	aria-current={page.url.pathname === link.href ? "page" : undefined}
																>
																	<NavigationMenuTitle class="font-medium">
																		{#if Icon}<Icon aria-hidden="true" />{/if}{link.label}
																	</NavigationMenuTitle>
																</NavigationMenuLink>
															</li>
														{/each}
													</ul>
												</NavigationMenuGroup>
											{/if}
										</div>
									</NavigationMenuBody>
									{#if group.footer}
										<NavigationMenuFooter>
											<NavigationMenuLink variant="link" href={group.footer.href}>
												{group.footer.label}<IconArrowRight aria-hidden="true" />
											</NavigationMenuLink>
											<span class="text-muted-foreground">{group.footer.hint}</span>
										</NavigationMenuFooter>
									{/if}
								{/if}
							</NavigationMenuContent>
						</NavigationMenuItem>
					{/each}
					{#each LINKS as link (link.href)}
						{@const current = active(link.match)}
						<NavigationMenuItem>
							<NavigationMenuLink
								href={link.href}
								aria-current={current ? "page" : undefined}
								class={navigationMenuTriggerStyle({
									size: "sm",
									class: `h-7 rounded-full px-2.5 font-medium text-md ${current ? "text-foreground" : "text-muted-foreground hover:text-foreground"}`,
								})}
							>
								{link.label}
							</NavigationMenuLink>
						</NavigationMenuItem>
					{/each}
				</NavigationMenuList>
			</NavigationMenu>{/if}
			</div>

		<nav aria-label="Site tools" class="flex items-center gap-1 sm:gap-2">
			<SiteSearch />

			<!-- Appearance controls read as one pill: mode, a hairline divider, settings. -->
			<div role="group" aria-label="Appearance" class="flex items-center rounded-full bg-foreground/[0.045]">
				<ThemeToggle
					theme={mode.current === "dark" ? "dark" : "light"}
					onThemeChange={pickMode}
					variant="rectangle"
					start="bottom-up"
					icon={themeIcon}
					class={button({
						variant: "ghost",
						size: "icon-sm",
						class:
							"size-8 rounded-full bg-transparent text-foreground/70 hover:bg-foreground/[0.06] hover:text-foreground",
					})}
				/>
				<span aria-hidden="true" class="h-4 w-px bg-foreground/15"></span>
				<SettingsPopover />
			</div>

			<TooltipProvider>
			<Tooltip>
				<TooltipTrigger>
					{#snippet child({ props })}
						<Button
							{...props}
							href={GITHUB_URL}
							rel="noreferrer noopener"
							target="_blank"
							variant="ghost"
							size="sm"
							loadingLabel=""
							aria-label={stars === null ? "Star on GitHub" : `Star on GitHub, ${stars} stars`}
							class="h-8 gap-1 rounded-full bg-foreground/[0.045] px-2.5 font-normal text-foreground/70 tabular-nums hover:bg-foreground/[0.075] hover:text-foreground"
						>
							<IconBrandGithub size={14} />
							{#if stars !== null}<span class="hidden text-xs sm:inline">{compact.format(stars)}</span>{/if}
						</Button>
					{/snippet}
				</TooltipTrigger>
				<TooltipContent side="bottom">Star on GitHub</TooltipContent>
			</Tooltip>
			</TooltipProvider>

			<BookmarksLink />

			{#if __SHOW_PRO__}<AccountMenu />{/if}
		</nav>
		</div>
	</div>
</header>

<style>
	/* Global: `.gear` lands on Button's own element, outside this component's scope. */
	:global(.gear svg) {
		transition: transform var(--duration-dropdown) var(--ease-ui-out);
	}

	@media (hover: hover) and (pointer: fine) {
		:global(.gear:hover svg) {
			transform: rotate(90deg);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		:global(.gear svg) {
			transition: none;
		}
	}
</style>
