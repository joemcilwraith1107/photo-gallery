import TagGallery from "@/components/TagGallery";
import { getHeaderImages, getTags } from "@/lib/dbQuery";

export default async function Page() {
	const tags = await getTags();
	const headerImages = await getHeaderImages(tags);
	return (
		<div className="container mx-auto px-4 py-8">
			<TagGallery images={headerImages} />
		</div>
	);
}
