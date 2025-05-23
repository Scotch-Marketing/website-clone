import WpHotkey from "~/components/atoms/global/WpHotkey";
import Page from "~/components/templates/Page";

import normalisePathname from "~/utils/normalisePathname";
import getListingPageData from "~/cms/getListingPageData";
import cms from "~/cms";
import Seo from "~/components/organisms/global/Seo";
import React from "react";
import dynamic from "next/dynamic";
import type { WpOptions, WpPage, WpPostTypes } from "~/types/wp";

const Post = dynamic(() => import("~/components/templates/Post"));
const ListingRenderer = dynamic(() => import("~/components/templates/ListingRenderer"));

type TemplateProps = {
	page: WpPage;
	options: WpOptions;
	postListingResponse: any;
};

type PostTypeLayouts = {
	[K in WpPostTypes]: React.ComponentType<{ page: WpPage }>; // eslint-disable-line no-unused-vars
};

const postTypeLayouts: PostTypeLayouts = {
	post: Post,
	page: Page,
};

export default function Template(data: TemplateProps) {
	const { page, postListingResponse: listingContext } = data;
	const Layout = postTypeLayouts[page?.post_type] || postTypeLayouts.page;

	return (
		<ListingRenderer listingContext={listingContext}>
			<Seo page={page} />
			<Layout page={page} />
			<WpHotkey id={page?.ID} />
		</ListingRenderer>
	);
}

export async function getStaticPaths() {
	const data = await cms.paths();
	return { paths: data.map((path) => normalisePathname(path)), fallback: "blocking" };
}

export async function getStaticProps({ params }) {
	let slug = normalisePathname(typeof params.slug !== "string" ? `/${params.slug.join("/")}/` : params.slug);

	// See if slug matches the post listing page config (in src/config/index.ts)
	// If slug matches, this will also return the correct posts data for the listing page.
	const postListingResponse = await getListingPageData({ slug });

	// If the page is a listing page, use the base path to get the acf fields for the top level page
	if (postListingResponse?.base_path) {
		slug = postListingResponse.base_path;
	}

	const [page, options] = await Promise.all([cms.page(slug), cms.options()]);

	// If page returns empty object or page isn't published, try to match to a redirect
	if (!page?.post_title || page?.post_status !== "publish" || !options) {
		return cms.handleRedirectOrPageNotFound(slug);
	}

	// Add body_background_color for posts
	if (page.post_type === "post") {
		page.page_options = {
			...page.page_options,
			body_background_color: "white",
		};
	}

	return {
		props: {
			page,
			options,
			postListingResponse,
		},
		revalidate: 6000, // In seconds
	};
}
