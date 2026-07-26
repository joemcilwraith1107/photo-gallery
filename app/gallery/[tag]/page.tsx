import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import ImageContent from "@/components/ImageContent";
import { getImagesByTag, getTagInfo, getTags } from "@/lib/dbQuery";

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
	const images = await getTagInfo(tag).then((t) => getImagesByTag(t.name));
	return (
		<div className="flex h-dvh flex-col">
			<main className="min-h-0 flex-1">
				<ImageContent images={images} />
			</main>
			<ScrollToTop />
			<Footer />
		</div>
	);
}
