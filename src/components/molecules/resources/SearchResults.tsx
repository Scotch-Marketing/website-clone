import clsx from "clsx";
import React from "react";

type SearchResultsProps = {
	searchTerm?: string;
	hasPostListings?: boolean;
	className?: string;
};

export default function SearchResults({ searchTerm = "", hasPostListings = false, className = "" }: SearchResultsProps) {
	if (searchTerm === "") return null;

	return (
		<>
			<div className={clsx("space-y-4 border-b border-black/10 pb-6", className)}>
				<div className="text-16 text-gray-light">Search results for:</div>

				<div className="text-24-heading">&apos;{searchTerm}&apos;</div>
			</div>

			{!hasPostListings && <NoResults searchTerm={searchTerm} />}
		</>
	);
}

function NoResults({ searchTerm = "" }: { searchTerm: SearchResultsProps["searchTerm"] }) {
	if (searchTerm !== "") {
		return <div className="text-h5 font-semibold">No results found.</div>;
	}

	return <div className="text-h5">No posts found.</div>;
}
