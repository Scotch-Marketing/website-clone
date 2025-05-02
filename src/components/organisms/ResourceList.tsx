import { useResourceContext } from "~/contexts/ResourceContext";
import SearchResults from "~/components/molecules/resources/SearchResults";
import dynamic from "next/dynamic";
import React from "react";

const PreviewPostCard = dynamic(() => import("~/components/molecules/resources/PreviewPostCard"));
// const PreviewCustomerCard = dynamic(() => import("~/components/molecules/resources/PreviewCustomerCard"));

function ResourceList() {
	const { postsToShow, searchResults, searchTerm } = useResourceContext();

	const postListings = searchTerm !== "" ? searchResults : postsToShow;

	return (
		<>
			<SearchResults searchTerm={searchTerm} hasPostListings={postListings?.length > 0} className="" />

			{postListings?.length > 0 && (
				<div className="grid gap-x-5 gap-y-10 sm:grid-cols-2 sm:gap-y-12 lg:gap-x-6 lg:gap-y-[3.75rem]">
					{postListings.map((post) => (
						// if (post_type === "customer") return <PreviewCustomerCard {...post} key={`post-${post.ID}`} />;

						<PreviewPostCard key={`post-${post.ID}`} {...post} />
					))}
				</div>
			)}
		</>
	);
}

export default ResourceList;
