import { Suspense } from "react";
import LoadingGallery from "@/components/LoadingGallery";
import { getTags } from "@/lib/dbQuery";
import { TagImages } from "@/components/TagImages";

export async function generateStaticParams() {
	const tags = await getTags();

	return tags.map((tag) => ({
		tag: tag.sanitisedName,
	}));
}

export default function Page({
	params,
}: {
	params: Promise<{ tag: string }>;
}) {
	return (
		<div className="container mx-auto px-4 py-8">
			<Suspense fallback={<LoadingGallery size={8} />}>
				<TagImages params={params} />
			</Suspense>
		</div>
	);
}
