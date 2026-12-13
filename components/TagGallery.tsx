import Image from "next/image";
import Link from "next/link";
import ImageCaption from "@/components/ImageCaption";
import type { TImagesSelect, TTags } from "@/lib/db/schema";

type GalleryProps = {
	images: Promise<
		{
			tag: TTags;
			image: TImagesSelect;
		}[]
	>;
};

export default async function TagGallery({ images }: GalleryProps) {
	const resolvedImages = await images;

	return (
		<div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
			{resolvedImages.map((image) => (
				<Link href={`/gallery/${image.tag.sanitisedName}`} key={image.tag.id}>
					<div className="group relative aspect-square w-full overflow-hidden rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
						<Image
							src={`${process.env.NEXT_PUBLIC_GALLERY_URL}/${image.image.name}.webp`}
							alt={image.image.customMetadata.Caption}
							fill
							className="object-cover transition-transform duration-300 lg:group-hover:scale-110"
							loading={"eager"}
							sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
						/>
						<ImageCaption caption={image.tag.name} />
					</div>
				</Link>
			))}
		</div>
	);
}
