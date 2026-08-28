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

	const calculateImageDimensions = (photo: TImagesSelect) => {
		const maxWidth = window.innerWidth * 0.9;
		const maxHeight = window.innerHeight * 0.9;
		const aspectRatio = photo.width / photo.height;

		let width = photo.width;
		let height = photo.height;

		if (width > maxWidth) {
			width = maxWidth - 40;
			height = width / aspectRatio;
		}

		if (height > maxHeight) {
			height = maxHeight - 40;
			width = height * aspectRatio;
		}

		return { width, height };
	};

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
						className="group relative aspect-square w-full cursor-pointer overflow-hidden rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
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
					className="max-w-[95vw] gap-0 border-0 bg-transparent shadow-none ring-0 sm:max-w-6xl max-h-[95vw] p-1 overflow-hidden border-4 border-white bg-white"
					showCloseButton={false}
				>
					<DialogTitle className="sr-only">Image viewer</DialogTitle>
					<DialogDescription className="sr-only">
						Browse images in this gallery
					</DialogDescription>
					<div className="relative h-[85vh] w-full px-12">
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
										className="flex flex-col h-full items-center justify-center pl-0"
									>
									<div className="relative h-full w-full">
											<Image
												src={`${process.env.NEXT_PUBLIC_GALLERY_URL}/${image.name}.webp`}
												alt={image.customMetadata.Caption}
												fill
												className="object-contain"
												sizes="90vw"
												priority
											/>
                      </div>
									</CarouselItem>
								))}
							</CarouselContent>
							<CarouselPrevious variant={"secondary"} />
							<CarouselNext variant={"default"} />
						</Carousel>
					</div>
					<p className="px-4 pb-4 text-center text-lg text-muted-foreground">
						{resolvedImages[currentIndex]?.customMetadata.Caption}
					</p>
				</DialogContent>
			</Dialog>
		</>
	);
}
