import Footer from "@/components/Footer";
import ImageGrid from "@/components/ImageGrid";
import ScrollToTop from "@/components/ScrollToTop";
import { getHeaderImages, getUniqueTags } from "@/lib/dbQuery";

export default async function Page() {
	const tags = await getUniqueTags();
	const headerImages = await getHeaderImages(tags);
	return (
		<div className="flex h-screen flex-col justify-between">
			<main className="shrink basis-11/12">
				<ImageGrid images={headerImages} />
			</main>
			<ScrollToTop />
			<Footer />
		</div>
	);
}
