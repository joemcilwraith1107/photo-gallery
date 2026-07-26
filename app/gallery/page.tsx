import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import TagGallery from "@/components/TagGallery";
import { getHeaderImages, getTags } from "@/lib/dbQuery";

export default async function Page() {
	const tags = await getTags();
	const headerImages = await getHeaderImages(tags);
	return (
		<div className="flex h-screen flex-col justify-between">
			<main className="shrink basis-11/12">
				<TagGallery images={headerImages} />
			</main>
			<ScrollToTop />
			<Footer />
		</div>
	);
}
