"use client";

import Image from "next/image";
import {
	Carousel,
	CarouselContent,
	CarouselItem,
	CarouselNext,
	CarouselPrevious,
} from "@/components/ui/carousel";
import type { TImagesSelect } from "@/lib/db/schema";

type Params = {
	images: TImagesSelect[];
};

export default function ImageContent({ images }: Params) {
	return (
		<div className="flex h-full w-full items-center justify-center px-12">
			<Carousel className="h-full w-full" opts={{ align: "center" }}>
				<CarouselContent className="-ml-0 h-full">
					{images.map((image) => (
						<CarouselItem
							key={image.id}
							className="flex h-full items-center justify-center pl-0"
						>
							<div className="relative h-full w-full max-w-[90vw]">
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
				<CarouselPrevious className="left-2" />
				<CarouselNext className="right-2" />
			</Carousel>
		</div>
	);
}
