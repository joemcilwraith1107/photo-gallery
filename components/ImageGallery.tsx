import Image from "next/image";
import type { TImagesSelect } from "@/lib/db/schema";

export default async function ImageGallery({
	images,
}: {
	images: Promise<TImagesSelect[]>;
}) {
	const resolvedImages = await images;

	return (
		<div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
			{resolvedImages.map((image, index) => (
				<div
					key={image.id}
					className="group relative aspect-square w-full overflow-hidden rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
				>
					<Image
						src={`${process.env.NEXT_PUBLIC_GALLERY_URL}/${image.name}.webp`}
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
				</div>
			))}
		</div>
	);
}
