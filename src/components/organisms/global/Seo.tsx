import { WpPage } from "~/types/wp";
import React from "react";
import { NextSeo } from "next-seo";

type SeoProps = {
	page: WpPage;
};

export default function Seo({ page }: SeoProps) {
	const isIndexable = page?.seo?.indexable !== "1"; // This 1 value is yoast for "not indexable"

	return (
		page?.seo && (
			<NextSeo
				noindex={!isIndexable}
				title={page?.seo?.title || ""}
				description={page?.seo?.description || ""}
				canonical={page?.url || ""}
				twitter={{
					cardType: "summary_large_image",
				}}
				openGraph={{
					url: page?.url || "",
					title: page?.seo?.title || "",
					description: page?.seo?.description || "",
					images: [
						{
							url: page?.seo?.image || "",
						},
					],
				}}
				themeColor="#ffffff"
				additionalMetaTags={[
					{
						name: "viewport",
						content: "initial-scale=1.0, width=device-width",
					},
					{
						name: "msapplication-TileColor",
						content: "#ffffff",
					},
					{
						name: "twitter:card",
						content: "summary_large_image",
					},
					{
						name: "twitter:title",
						content: page?.seo?.title || "",
					},
					{
						name: "twitter:description",
						content: page?.seo?.description || "",
					},
					{
						name: "twitter:image",
						content: page?.seo?.image || "",
					},
				]}
				additionalLinkTags={[
					{
						rel: "apple-touch-icon",
						sizes: "180x180",
						href: "/static/images/favicons/apple-touch-icon.png",
					},
					{
						rel: "icon",
						type: "image/png",
						sizes: "32x32",
						href: "/static/images/favicons/favicon-32x32.png",
					},
					{
						rel: "icon",
						type: "image/png",
						sizes: "16x16",
						href: "/static/images/favicons/favicon-16x16.png",
					},
					{
						rel: "manifest",
						href: "/static/images/favicons/site.webmanifest",
					},
					{
						rel: "mask-icon",
						href: "/static/images/favicons/safari-pinned-tab.svg",
						color: "#492847",
					},
				]}
			/>
		)
	);
}
