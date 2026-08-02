import Header from "@/components/Header";

export default async function GalleryLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
    <div className="h-screen w-screen flex flex-col">
			<Header />
			{children}
		</div>
	);
}
