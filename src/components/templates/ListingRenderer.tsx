import ResourceContext from "~/contexts/ResourceContext";
import { useEffect, useState } from "react";

function ListingRenderer({ listingContext, children }) {
	const { taxonomies, base_path, posts = [], taxonomyTerms = [] } = listingContext || {};

	const [postsToShow, setPostsToShow] = useState(posts);
	const [searchTerm, setSearchTerm] = useState("");
	const [searchResults, setSearchResults] = useState([]);

	useEffect(() => {
		if (posts.length > 0) {
			setPostsToShow(posts);
		}
	}, [posts]);

	// This will need to be changed in the backend
	const resourcePath = taxonomies ? `${base_path}${Object.keys(taxonomies)[0]}/${Object.values(taxonomies)[0]}/` : base_path;

	const activeCategorySlug = taxonomies ? Object.values(taxonomies)[0] : undefined;
	const activeCategoryTerm = activeCategorySlug ? taxonomyTerms?.category?.find((term) => term.slug === activeCategorySlug) : undefined;

	const contextValue = {
		listingContext,
		resourcePath,
		postsToShow,
		setPostsToShow,
		searchTerm,
		setSearchTerm,
		searchResults,
		setSearchResults,
		activeCategoryTerm,
		hideCategories: false,
	};

	return <ResourceContext.Provider value={contextValue}>{children}</ResourceContext.Provider>;
}

export default ListingRenderer;
