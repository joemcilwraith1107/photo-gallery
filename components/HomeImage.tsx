"use client";
import Image from "next/image";
import { use } from "react";
import type { TImagesSelect } from "@/lib/db/schema";
import { rNum } from "@/lib/utils";

export default function HomeImage({
	images,
}: {
	images: Promise<TImagesSelect[]>;
  }) {
	const imageData = use(images);
	const number = rNum(imageData.length);
	const imamge = imageData[number];
	return (
		<div className="relative size-full">
			<Image
				src={`${process.env.NEXT_PUBLIC_GALLERY_URL}/${imamge.name}.webp`}
				alt={`${imamge.customMetadata.Caption}`}
				fill
				className="object-contain"
				sizes="(max-width: 768px) 90vw, (max-width: 1200px) 75vw, 60vw"
        loading="eager"

			/>
		</div>
	);
}
