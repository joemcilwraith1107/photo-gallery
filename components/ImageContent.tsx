"use client";

import Image from "next/image";
import type { TImagesSelect } from "@/lib/db/schema";

type Params = {
	image: TImagesSelect;
};

export default function ImageContent({ image }: Params) {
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
			<div className="relative" style={calculateImageDimensions(image)}>
				<Image
					src={`${process.env.GALLERY_URL}/${image.name}.webp`}
					alt={image.customMetadata.Caption}
					fill
					className="object-contain"
					sizes="(max-width: 768px) 90vw, (max-width: 1200px) 75vw, 60vw"
					priority
				/>
			</div>
			<div className="relative">
				<p className="text-center text-lg font-normal text-slate-900">
					{image.customMetadata.Caption}
				</p>
			</div>
		</div>
	);
}
