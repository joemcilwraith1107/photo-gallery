import Image from "next/image";
import type { TImagesSelect } from "@/lib/db/schema";

type GalleryProps = {
	images: {
		tag: string;
		image: TImagesSelect;
	}[];
};

export default function ImageGrid({ images }: GalleryProps) {
	return (
		<div className="container mx-auto px-4 py-8">
			<div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
				{images.map((image, index) => (
					<div
						key={image.image.id}
						className="group relative aspect-square w-full overflow-hidden rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
					>
						<Image
							src={`${process.env.GALLERY_URL}/${image.image.name}-320.webp`}
							alt={image.image.customMetadata.Caption}
							fill
							className="object-cover transition-transform duration-300 group-hover:scale-110"
							loading={index < 20 ? "eager" : "lazy"}
							sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
						/>
						<div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-neutral-900/0 transition-colors duration-300 group-hover:bg-neutral-900/40">
							<span className="px-3 text-center text-lg font-medium text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
								{image.tag}
							</span>
						</div>
					</div>
				))}
			</div>
		</div>
	);
}
