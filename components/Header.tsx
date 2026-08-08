import { ExternalLink } from "lucide-react";
import Link from "next/link";

export default async function Header() {
	return (
		<div className="w-full h-10 bg-white flex flex-row justify-between px-48 text-sm text-muted-foreground">
			<div className="w-1/4 flex justify-start gap-4 ">
				<Link href="/">home</Link>
				<p> | </p>
				<p>words</p>
				<p> | </p>
				<Link href="/gallery">pictures</Link>
			</div>
      <div className="w-1/4 flex justify-end gap-4 ">
        <div className="flex flex-row gap-1">

        <Link href="/gallery">pixlefed</Link><ExternalLink size={12}/>
        </div>
        <p> | </p>
        <div className="flex flex-row gap-1">
          <Link href="/gallery">flickr</Link><ExternalLink size={12} />
        </div>
			</div>
		</div>
	);
}
