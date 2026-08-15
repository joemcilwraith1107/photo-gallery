import Header from "@/components/Header";

export default async function GalleryLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
    <div className="flex min-h-dvh w-full flex-col">
			<Header />
			{children}
		</div>
	);
}
