"use client";
import dynamic from "next/dynamic";
import type { TImagesSelect } from "@/lib/db/schema";

const DynamicHomeImage = dynamic(() => import("@/components/HomeImage"), {
	ssr: false,
});

export default function HomeImageLoader({
	images,
}: {
	images: Promise<TImagesSelect[]>;
}) {
	return <DynamicHomeImage images={images} />;
}
