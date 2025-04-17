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
			<>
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
								url: page?.seo?.image || "https://scotchwp.wpenginepowered.com/wp-content/uploads/2025/04/OpenGraph-1.jpg",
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
				/>
				<link rel="icon" type="image/png" href="/favicon/favicon-96x96.png" sizes="96x96" />
				<link rel="icon" type="image/svg+xml" href="/favicon/favicon.svg" />
				<link rel="shortcut icon" href="/favicon/favicon.ico" />
				<link rel="apple-touch-icon" sizes="180x180" href="/favicon/apple-touch-icon.png" />
				<link rel="manifest" href="/favicon/site.webmanifest" />
			</>
		)
	);
}
