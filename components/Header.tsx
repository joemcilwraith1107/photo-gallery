import MobileMenu from "@/components/MobileMenu";
import { ExternalLink } from "lucide-react";
import Link from "next/link";

export default async function Header() {

  const links: {
    internal: { name: string; link: string }[],
    external: { name: string; link: string }[]
  } =
			{
				internal: [
					{
						name: "home",
						link: "/",
					},
					{
						name: "words",
						link: "/",
					},
					{
						name: "pictures",
						link: "/gallery",
					},
				],
				external: [
					{
						name: "pixelfed",
						link: "https://pixelfed.social/joe_mcilwraith",
					},
					{
						name: "flickr",
						link: "https://www.flickr.com/photos/azima_97/",
					},
				],
			}
	return (
		<div className="flex h-10 w-full shrink-0 flex-row justify-between bg-white px-8 lg:px-24 2xl:px-48 text-sm text-muted-foreground md:shadow-lg">
			<div className="flex w-full items-center justify-center md:hidden">
        <MobileMenu links={links} />
			</div>
      <div className="hidden w-1/4 md:flex flex-row items-center justify-start gap-4 ">
        {links.internal.map((link, index) => (
          <div key={link.name} className="flex flex-row items-center justify-start gap-4"><Link href={link.link}>{link.name}</Link>
				{index < links.internal.length -1 ? <p> | </p> : "" }</div>
        ))}
			</div>
      <div className="w-1/4 hidden md:flex flex-row items-center justify-end gap-4 ">
        {links.external.map((link, index) => (
          <div key={link.name} className="flex flex-row items-center justify-end gap-4">
          <div className="flex flex-row gap-1"><Link href={link.link}>{link.name}</Link><ExternalLink size={12} />
          </div>
				{index < links.external.length -1 ? <p> | </p> : "" }</div>
        ))}
			</div>
		</div>
	);
}
