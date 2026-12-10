import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
	partialPrefetching: true,
  images: {
    minimumCacheTTL: 2678400,
		deviceSizes: [350, 500, 768, 1024, 1200, 1920, 2160],
		remotePatterns: [
			{
				protocol: "https",
				hostname: "f005.backblazeb2.com",
				pathname: "/file/jm-pb-3525/photos/**",
			},
		],
		loader: "default",
	},
};

export default nextConfig;
