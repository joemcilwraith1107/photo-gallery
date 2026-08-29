"use client";

import Image from "next/image";
import { use, useCallback, useEffect, useState } from "react";
import {
	Carousel,
	type CarouselApi,
	CarouselContent,
	CarouselItem,
	CarouselNext,
	CarouselPrevious,
} from "@/components/ui/carousel";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogTitle,
} from "@/components/ui/dialog";
import type { TImagesSelect } from "@/lib/db/schema";

export default function ImageGallery({
	images,
}: {
	images: Promise<TImagesSelect[]>;
}) {
	const resolvedImages = use(images);
	const [open, setOpen] = useState(false);
	const [selectedIndex, setSelectedIndex] = useState(0);
	const [carouselApi, setCarouselApi] = useState<CarouselApi>();
	const [currentIndex, setCurrentIndex] = useState(0);

	const onSelect = useCallback((api: CarouselApi) => {
		if (!api) return;
		setCurrentIndex(api.selectedScrollSnap());
	}, []);

	useEffect(() => {
		if (!carouselApi) return;

		onSelect(carouselApi);
		carouselApi.on("select", onSelect);
		carouselApi.on("reInit", onSelect);

		return () => {
			carouselApi.off("select", onSelect);
			carouselApi.off("reInit", onSelect);
		};
	}, [carouselApi, onSelect]);

	const openAt = (index: number) => {
		setSelectedIndex(index);
		setCurrentIndex(index);
		setOpen(true);
	};

	return (
		<>
			<div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
				{resolvedImages.map((image, index) => (
					<button
						key={image.id}
						type="button"
						onClick={() => openAt(index)}
						className="group relative aspect-square w-full cursor-pointer overflow-hidden rounded-lg focus:outline-hidden"
					>
						<Image
							src={`${process.env.NEXT_PUBLIC_GALLERY_URL}/${image.name}-320.webp`}
							alt={image.customMetadata.Caption}
							fill
							className="object-cover transition-transform duration-300 group-hover:scale-110"
							loading={index < 4 ? "eager" : "lazy"}
							sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
						/>
						<div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-neutral-900/0 transition-colors duration-300 group-hover:bg-neutral-900/40">
							<span className="px-3 text-center text-lg font-medium text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
								{image.customMetadata.Caption}
							</span>
						</div>
					</button>
				))}
			</div>

			<Dialog open={open} onOpenChange={setOpen}>
				<DialogContent
					className="flex h-[90vh] w-[95vw] max-w-7xl flex-col gap-0 overflow-hidden border-0 bg-transparent p-0 shadow-none ring-0 sm:max-w-7xl"
					showCloseButton
				>
					<DialogTitle className="sr-only">Image viewer</DialogTitle>
					<DialogDescription className="sr-only">
						Browse images in this gallery
					</DialogDescription>

					<div className="relative min-h-0 flex-1">
						<Carousel
							key={selectedIndex}
							setApi={setCarouselApi}
							className="h-full w-full"
							opts={{ align: "center", startIndex: selectedIndex }}
						>
							<CarouselContent className="-ml-0 h-full">
								{resolvedImages.map((image) => (
									<CarouselItem
										key={image.id}
										className="flex h-full items-center justify-center pl-0"
									>
										{/* Size the bordered box to the image aspect ratio within the slide */}
										<div className="relative h-full w-full [container-type:size]">
											<div
												className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 border-4 border-white"
												style={{
													aspectRatio: `${image.width} / ${image.height}`,
													width: `min(100cqw, calc(100cqh * ${image.width} / ${image.height}))`,
													height: `min(100cqh, calc(100cqw * ${image.height} / ${image.width}))`,
												}}
											>
												<Image
													src={`${process.env.NEXT_PUBLIC_GALLERY_URL}/${image.name}.webp`}
													alt={image.customMetadata.Caption}
													fill
													className="object-cover"
													sizes="90vw"
                          priority
                          blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/wgAAuYB4/TKAFcAAAAASUVORK5CYII="
													placeholder="blur"
												/>
											</div>
										</div>
									</CarouselItem>
								))}
							</CarouselContent>
							<CarouselPrevious variant="secondary" className="left-2" />
							<CarouselNext variant="secondary" className="right-2" />
						</Carousel>
					</div>

					<p className="shrink-0 px-4 py-3 text-center text-lg text-background">
						{resolvedImages[currentIndex]?.customMetadata.Caption}
					</p>
				</DialogContent>
			</Dialog>
		</>
	);
}
