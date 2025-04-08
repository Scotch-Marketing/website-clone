const withBundleAnalyzer = require("@next/bundle-analyzer")({ enabled: process.env.ANALYZE === "true" });
const checkEnvVariablesExist = require("./src/utils/checkEnvVariablesExist");

checkEnvVariablesExist();

/** @type {import('next').NextConfig} */
const config = {
	reactStrictMode: true,
	trailingSlash: true,
	images: {
		dangerouslyAllowSVG: true,
		contentDispositionType: "attachment",
		formats: [ "image/avif", "image/webp" ],
		deviceSizes: [ 320, 480, 640, 750, 828, 1080, 1200, 1920 ],
		imageSizes: [ 16, 32, 48, 64, 96, 128, 256, 384 ],
		minimumCacheTTL: 60,
		remotePatterns: [
			{
				protocol: "https",
				hostname: "**.wpengine.com",
			},
			{
				protocol: "https",
				hostname: "**.wpenginepowered.com",
			},
			{
				protocol: "http",
				hostname: "localhost",
			},
		],
	},
	rewrites: async () => ({
		beforeFiles: [
			{
				source: "/wp-content/:path*",
				destination: `${process.env.NEXT_PUBLIC_WORDPRESS_BASE_URL}/wp-content/:path*`,
			},
		],
		afterFiles: [],
		fallback: [],
	}),
	redirects: async () => require("./redirects.json"),
	webpack(webpackConfig) {
		webpackConfig.module.rules.push({
			test: /\.svg$/,
			use: ["@svgr/webpack"],
		});

		return webpackConfig;
	},
	// i18n: {
	// 	locales: ["en"],
	// 	defaultLocale: "en",
	// },
};

module.exports = process.env.ANALYZE === "true" ? withBundleAnalyzer(config) : config;
