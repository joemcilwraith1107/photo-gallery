import ImageGallery from "@/components/ImageGallery";
import { getImagesByTag, getTagInfo } from "@/lib/dbQuery";

export async function TagImages({
	params,
}: {
	params: Promise<{ tag: string }>;
}) {
	const { tag } = await params;
	const images = getTagInfo(tag).then((t) => getImagesByTag(t.name));

	return <ImageGallery images={images} />;
}
