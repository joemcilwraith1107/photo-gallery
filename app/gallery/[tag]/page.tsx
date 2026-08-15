import { Suspense } from "react";
import Footer from "@/components/Footer";
import ImageContent from "@/components/ImageContent";
import ImageGallery from "@/components/ImageGallery";
import ScrollToTop from "@/components/ScrollToTop";
import { getImagesByTag, getTagInfo, getTags } from "@/lib/dbQuery";
import LoadingGallery from "@/components/LoadingGallery";

export async function generateStaticParams() {
	const tags = await getTags();

	return tags.map((tag) => ({
		tag: tag.sanitisedName,
	}));
}

export default async function Page({
	params,
}: {
	params: Promise<{ tag: string }>;
}) {
	const { tag } = await params;
	const images = getTagInfo(tag).then((t) => getImagesByTag(t.name));
	return (
		<div className="container mx-auto px-4 py-8">
			<Suspense fallback={<LoadingGallery size={8} />}>
				<ImageGallery images={images} />
			</Suspense>
		</div>
	);
}
