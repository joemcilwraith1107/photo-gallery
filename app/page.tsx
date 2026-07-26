import Image from "next/image";
import Link from "next/link";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import { getImagesByTag } from "@/lib/dbQuery";
import { rNum } from "@/lib/utils";

export default async function Page() {
	const images = await getImagesByTag("home");
	const number = await rNum(images.length);

	return (
		<div className="flex h-screen flex-col justify-between">
			<main className="shrink basis-11/12">
				<div className="size-full grid grid-cols-6">
					<div className="col-span-1"></div>
					<div className="col-span-4 grid grid-rows-6">
						<div className="col-span-4 row-span-1"></div>
						<div className="col-span-4 row-span-4">
							<div className="relative size-full">
								<Image
									src={`${process.env.NEXT_PUBLIC_GALLERY_URL}/${images[number].name}.webp`}
									alt={`${images[number].customMetadata.Caption}`}
									fill
									className="object-contain"
									sizes="(max-width: 768px) 90vw, (max-width: 1200px) 75vw, 60vw"
									loading="eager"
								/>
							</div>
						</div>
						<div className="col-span-4 row-span-1 flex items-center justify-center">
							<div className="w-1/4 flex justify-between">
								<p>words</p>
								<p> | </p>
								<Link href="/gallery">pictures</Link>
							</div>
						</div>
					</div>
					<div className="col-span-1"></div>
				</div>
			</main>
			<ScrollToTop />
			<Footer />
		</div>
	);
}
