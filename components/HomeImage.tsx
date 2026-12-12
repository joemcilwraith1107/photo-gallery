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
	const image = imageData[number];
	return (
		<div className="relative size-full">
			<Image
				src={`${process.env.NEXT_PUBLIC_GALLERY_URL}/${image.name}.webp`}
				alt={`${image.customMetadata.Caption}`}
				fill
				className="object-contain"
				sizes="(max-width: 768px) 90vw, (max-width: 1200px) 75vw, 60vw"
        loading="eager"
        blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/wgAAuYB4/TKAFcAAAAASUVORK5CYII="
													placeholder="blur"
			/>
		</div>
	);
}
