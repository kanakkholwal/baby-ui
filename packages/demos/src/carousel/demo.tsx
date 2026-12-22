"use client";

import {
	Button,
	Carousel,
	CarouselCaption,
	CarouselContent,
	CarouselControls,
	CarouselDots,
	CarouselItem,
	CarouselNext,
	CarouselPrevious,
	CarouselThumb,
	CarouselThumbs,
} from "@baby-ui/react";
import { type ComponentProps, useState } from "react";
import { CAROUSEL_SLIDES } from "../data/carousel";
import { controlProps } from "../data/preview-props";

type Props = Record<string, unknown>;

function PinIcon() {
	return (
		<svg
			aria-hidden="true"
			viewBox="0 0 16 16"
			fill="none"
			stroke="currentColor"
			strokeWidth="1.5"
			className="size-3.5 shrink-0"
		>
			<path d="M8 14s4.5-4 4.5-7.5a4.5 4.5 0 0 0-9 0C3.5 10 8 14 8 14z" />
			<circle cx="8" cy="6.5" r="1.5" />
		</svg>
	);
}

export function CarouselDemo({ props }: { props: Props }) {
	const p = controlProps<ComponentProps<typeof Carousel>>(props);
	const interval = p.interval || 4000;
	const variant = p.variant ?? "default";
	// Every layout off the straight row wraps; `frame` puts its caption over the photo.
	const curved = ["drum", "panorama", "arc", "frame"].includes(variant);
	const frame = variant === "frame";
	const arc = variant === "arc";
	const showcase = variant === "showcase";
	const [index, setIndex] = useState(0);
	const current = CAROUSEL_SLIDES[index];
	return (
		<div
			className={
				frame
					? "w-full max-w-md"
					: curved
						? "w-full max-w-5xl"
						: showcase
							? "w-full max-w-6xl"
							: "w-full max-w-2xl"
			}
		>
			<Carousel
				// Remount when rotation settings change, so autoplay starts as the viewer asked.
				key={`${interval}-${String(p.autoplay)}`}
				label="Rooms at the Harbour"
				visibleItems={p.visibleItems ?? 5}
				minScale={p.minScale ?? 0.58}
				curve={p.curve}
				variant={variant}
				size={p.size ?? "default"}
				index={index}
				onIndexChange={setIndex}
				loop={p.loop ?? curved}
				interval={interval}
				autoplay={p.autoplay ?? false}
			>
				<CarouselContent>
					{CAROUSEL_SLIDES.map((slide) => (
						<CarouselItem key={slide.title}>
							{frame || arc ? (
								<img
									src={slide.image}
									alt={slide.title}
									width={680}
									height={520}
									className="size-full object-cover"
								/>
							) : (
								<figure
									className={
										showcase
											? curved
												? "dark relative aspect-[4/5] overflow-hidden rounded-[inherit] bg-muted"
												: "dark relative h-[clamp(24rem,55cqw,38rem)] overflow-hidden rounded-[inherit] bg-muted"
											: "overflow-hidden rounded-xl bg-card"
									}
								>
									<img
										src={slide.image}
										alt=""
										width={680}
										height={520}
										className={
											showcase
												? "absolute inset-0 size-full object-cover"
												: "aspect-[4/3] w-full object-cover"
										}
									/>
									{showcase ? (
										<div
											aria-hidden
											className="pointer-events-none absolute inset-0 bg-linear-to-t from-background/80 via-background/10 to-transparent"
										/>
									) : null}
									<figcaption
										className={
											showcase
												? "absolute inset-x-0 bottom-0 flex items-end justify-between gap-6 p-8 text-foreground @max-[640px]:p-5"
												: "flex items-baseline justify-between gap-3 p-3"
										}
									>
										<span className="min-w-0">
											<span
												className={
													showcase
														? "block text-balance font-semibold text-2xl tracking-tight"
														: "block truncate font-medium text-foreground text-sm"
												}
											>
												{slide.title}
											</span>
											<span
												className={
													showcase
														? "mt-1 block max-w-lg text-pretty text-sm text-foreground/75"
														: "block truncate text-muted-foreground text-xs"
												}
											>
												{slide.detail}
											</span>
										</span>
										<span
											className={
												showcase
													? "shrink-0 rounded-full bg-background/75 px-3 py-1.5 font-medium text-sm tabular-nums backdrop-blur-md"
													: "shrink-0 text-foreground text-sm tabular-nums"
											}
										>
											{slide.price}
										</span>
									</figcaption>
								</figure>
							)}
						</CarouselItem>
					))}
				</CarouselContent>
				{frame ? (
					<>
						<CarouselCaption>
							<span className="font-semibold text-base">{current?.title}</span>
							<span className="flex items-center gap-1 text-sm text-white/80">
								<PinIcon />
								{current?.detail}
							</span>
						</CarouselCaption>
						<CarouselControls>
							<CarouselPrevious />
							<CarouselDots />
							<CarouselNext />
						</CarouselControls>
					</>
				) : arc ? (
					<>
						<CarouselCaption>
							<span className="font-semibold text-2xl tracking-tight">
								{current?.title}
							</span>
							<span className="flex items-center gap-1.5 text-muted-foreground text-sm">
								<PinIcon />
								{current?.detail}
							</span>
						</CarouselCaption>
						<CarouselPrevious />
						<CarouselNext />
					</>
				) : showcase ? (
					<CarouselControls>
						<CarouselPrevious />
						<CarouselDots />
						<CarouselNext />
					</CarouselControls>
				) : (
					<>
						<CarouselPrevious />
						<CarouselNext />
						<CarouselDots />
						{variant === "default" && !curved ? (
							<CarouselThumbs>
								{CAROUSEL_SLIDES.map((slide) => (
									<CarouselThumb key={slide.title}>
										<img src={slide.image} alt="" width={160} height={120} />
									</CarouselThumb>
								))}
							</CarouselThumbs>
						) : null}
					</>
				)}
			</Carousel>
			{arc ? (
				<div className="mt-5 flex justify-center">
					<Button variant="secondary" className="rounded-full px-5">
						View room
					</Button>
				</div>
			) : null}
		</div>
	);
}
