import { arrayOverlaps, isNotNull } from "drizzle-orm";
import { images, type TImagesSelect } from "./db/schema";
import { db } from "./db/setup";

export const getUniqueTags = async () => {
	const array: string[] = [];
	`SELECT DISTINCT tag
		FROM images, unnest(tags) AS tag
		WHERE tags IS NOT NULL
		ORDER BY tag`;

	const tD = await db
		.selectDistinct({ tags: images.tags })
		.from(images)
		.where(isNotNull(images.tags))
		.orderBy(images.tags);
	for (const d of tD) {
		const tags = d.tags;
		for (const tag of tags) {
			array.push(tag);
		}
	}
	return [...new Set(array)];
};

export const getImagesByTag = async (tag: string) => {
	const taggedImages = await db
		.select()
		.from(images)
		.where(arrayOverlaps(images.tags, [tag]));

	return taggedImages;
};

export const getHeaderImages = async (tags: string[]) => {
	const headerImages: { tag: string; image: TImagesSelect }[] = [];
	const usedImageNames = new Set<string>();

	for (const tag of tags) {
		if (tag === "home") continue;
		const imageData = await db
			.select()
			.from(images)
			.where(arrayOverlaps(images.tags, [tag]));
		const image = imageData.find((img) => !usedImageNames.has(img.name));

		if (image) {
			usedImageNames.add(image.name);
			headerImages.push({ tag, image });
		}
	}

	return headerImages;
};
