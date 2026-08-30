import Link from "next/link";
import { Suspense } from "react";
import HomeImageLoader from "@/components/HomeImageLoader";
import LoadingGallery from "@/components/LoadingGallery";
import type { TImagesSelect } from "@/lib/db/schema";
import { getImagesByTag } from "@/lib/dbQuery";

export default async function Page() {
	const images: Promise<TImagesSelect[]> = getImagesByTag("home");

	return (
		<div className="flex h-screen flex-col justify-between">
			<main className="shrink basis-11/12">
				<div className="size-full grid grid-cols-6">
					<div className="col-span-1"></div>
					<div className="col-span-4 grid grid-rows-6">
						<div className="col-span-4 row-span-1"></div>
						<div className="col-span-4 row-span-4">
							<Suspense fallback={<LoadingGallery size={1} />}>
								<HomeImageLoader images={images} />
							</Suspense>
						</div>
						<div className="col-span-4 row-span-1 flex items-center justify-center">
							<div className="w-3/4 md:w-1/2 xl:w-1/4 flex justify-evenly text-muted-foreground">
								<p>words</p>
								<p> | </p>
								<Link href="/gallery">pictures</Link>
							</div>
						</div>
					</div>
					<div className="col-span-1"></div>
				</div>
			</main>
		</div>
	);
}
