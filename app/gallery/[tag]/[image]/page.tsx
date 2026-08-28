
export default async function ImagePage({ params }: { params: Promise<{ tag: string; image: string }> }) {
	const { tag, image } = await params;

}
