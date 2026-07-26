import { arrayOverlaps, eq } from "drizzle-orm";
import { images, tags, TTags, type TImagesSelect } from "./db/schema";
import { db } from "./db/setup";

export const getTags = async () => {
  const tagList = await db.select().from(tags);
  return tagList;
}

export const getTagInfo = async (tag: string) => {
	const tagInfo = await db
		.select()
		.from(tags)
		.where(eq(tags.sanitisedName, tag));
	return tagInfo[0];
};

export const getImagesByTag = async (tag: string) => {
	const taggedImages = await db
		.select()
		.from(images)
		.where(arrayOverlaps(images.tags, [tag]));

	return taggedImages;
};

export const getHeaderImages = async (tags: TTags[]) => {
	const headerImages: { tag: TTags; image: TImagesSelect }[] = [];
	const usedImageNames = new Set<string>();

	for (const tag of tags) {
		if (tag.name === "home") continue;
		const imageData = await db
			.select()
			.from(images)
			.where(arrayOverlaps(images.tags, [tag.name]));
		const image = imageData.find((img) => !usedImageNames.has(img.name));

		if (image) {
			usedImageNames.add(image.name);
			headerImages.push({ tag, image });
		}
	}

	return headerImages;
};
