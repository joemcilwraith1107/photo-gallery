import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import type { Metadata } from "next";
import "../styles/globals.css";
import { Nunito_Sans } from "next/font/google";
import { cn } from "@/lib/utils";

const nunitoSans = Nunito_Sans({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
	title: "Photo Gallery",
	description: "A photo gallery using nextjs",
	icons: {
		icon: "/icon.png",
	},
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
	return (
		<html
			lang="en"
			suppressHydrationWarning
			className={cn("font-sans", nunitoSans.variable)}
		>
			<body>
				{children}
				<SpeedInsights />
				<Analytics />
			</body>
		</html>
	);
}
