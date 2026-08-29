import { ExternalLink } from "lucide-react";
import Link from "next/link";

export default async function Header() {
	return (
		<div className="flex h-10 w-full shrink-0 flex-row justify-between bg-white px-8 lg:px-24 2xl:px-48 text-sm text-muted-foreground md:shadow-lg">
			<div className="flex w-full items-center justify-center md:hidden">
				<p>menu</p>
			</div>
			<div className="hidden w-1/4 md:flex flex-row items-center justify-start gap-4 ">
				<Link href="/">home</Link>
				<p> | </p>
				<p>words</p>
				<p> | </p>
				<Link href="/gallery">pictures</Link>
			</div>
			<div className="w-1/4 hidden md:flex flex-row items-center justify-end gap-4 ">
				<div className="flex flex-row gap-1">
					<Link href="https://pixelfed.social/joe_mcilwraith">pixlefed</Link>
					<ExternalLink size={12} />
				</div>
				<p> | </p>
				<div className="flex flex-row gap-1">
					<Link href="https://www.flickr.com/photos/azima_97/">flickr</Link>
					<ExternalLink size={12} />
				</div>
			</div>
		</div>
	);
}
