import { Suspense } from "react";
import LoadingGallery from "@/components/LoadingGallery";
import TagGallery from "@/components/TagGallery";
import { getHeaderImages, getTags } from "@/lib/dbQuery";

export default async function Page() {
	const headerImages = getTags().then((t) => getHeaderImages(t));

	return (
		<div className="container mx-auto px-4 py-8 md:mt-8 lg:mt-20">
			<Suspense fallback={<LoadingGallery size={8} />}>
				<TagGallery images={headerImages} />
			</Suspense>
		</div>
	);
}
