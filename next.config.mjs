/** @type {import('next').NextConfig} */
const config = {
	reactStrictMode: false,
	images: {
		deviceSizes: [320, 420, 768, 1024, 1200, 1920, 2160],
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

export default config;
