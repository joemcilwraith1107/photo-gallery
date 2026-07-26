import Image from "next/image";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import {
	Carousel,
	CarouselContent,
	CarouselItem,
	CarouselNext,
	CarouselPrevious,
} from "@/components/ui/carousel";
import { getImagesByTag, getTagInfo, getTags } from "@/lib/dbQuery";
import ImageContent from "@/components/ImageContent";

export async function generateStaticParams() {
  const tags = await getTags		()

  return tags.map((tag) => ({
    tag: tag.sanitisedName,
  }))
}

export default async function Page({
	params,
}: {
	params: Promise<{ tag: string }>;
}) {
  const { tag } = await params;
  const images = await getTagInfo(tag).then(t => getImagesByTag(t.name));
	return (
		<div className="flex h-screen flex-col justify-between">
      <main className="shrink basis-11/12">
        <ImageContent images={images} />
      </main>
			<ScrollToTop />
			<Footer />
		</div>
	);
}
