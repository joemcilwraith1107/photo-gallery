"use client";

import Image from "next/image";
import type { TImagesSelect } from "@/lib/db/schema";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "./ui/carousel";

type Params = {
	images: 	TImagesSelect[];
};

export default function ImageContent({ images }: Params) {
	const calculateImageDimensions = (image: TImagesSelect) => {
		const maxWidth = window.innerWidth * 0.9;
		const maxHeight = window.innerHeight * 0.9;
		const aspectRatio = image.width / image.height;

		let width = image.width;
		let height = image.height;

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
	return (
		<div className="flex flex-col">
		<Carousel className="w-full max-w-[12rem] sm:max-w-xs">
          <CarouselContent>
            {images.map((image, index) => (
              <CarouselItem key={image.id}>
                <div className="p-1">

                      <span className="text-4xl font-semibold">{image.name}</span>

                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
		</div>
	);
}
