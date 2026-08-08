import { arrayOverlaps, eq } from "drizzle-orm";
import { images, tags, TTags, type TImagesSelect } from "./db/schema";
import { db } from "./db/setup";
import { cacheLife, cacheTag } from "next/cache";
import { use } from "react";

export const getTags = async () => {
  "use cache"
  cacheTag("tags")
  cacheLife("weeks")
  const tagList = await db.select().from(tags);
  return tagList;
}

export const getTagInfo = async (tag: string) => {
  "use cache"
  cacheTag("tags")
  cacheLife("weeks")
	const tagInfo = await db
		.select()
		.from(tags)
		.where(eq(tags.sanitisedName, tag));
	return tagInfo[0];
};

export const getImagesByTag = async (tag: string): Promise<TImagesSelect[]> => {
  "use cache";
  cacheTag("images")
  cacheTag("tags")
  cacheLife("weeks")
	const taggedImages = await db
		.select()
		.from(images)
		.where(arrayOverlaps(images.tags, [tag]));

	return taggedImages;
};

export const getHeaderImages = async (tags: TTags[]) => {
  "use cache";
  cacheTag("images")
  cacheTag("tags")
  cacheLife("weeks")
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
