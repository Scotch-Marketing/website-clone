import cms from "~/cms";
import { useResourceContext } from "src/contexts/ResourceContext";
import Input from "~/components/atoms/forms/Input";
import Icon from "~/components/atoms/Icon";
import clsx from "clsx";
import React, { useState, useDeferredValue, useEffect } from "react";

function SearchResources({ className = "" }: { className?: string }) {
	const [query, setQuery] = useState("");
	const deferredQuery = useDeferredValue(query);
	const { setSearchResults, setSearchTerm } = useResourceContext();

	const handleSearchChange = (e) => {
		const newValue = e.target.value;
		if (newValue === "") {
			setSearchResults([]);
			setSearchTerm("");
			return;
		}
		setQuery(newValue);
	};

	useEffect(() => {
		if (deferredQuery.trim()) {
			const getPosts = async () => {
				const results = await cms.search({ query: deferredQuery });
				setSearchResults([...results]);
				setSearchTerm(deferredQuery);
			};

			getPosts();
		}
	}, [deferredQuery]);

	return (
		<div className={clsx("flex items-center gap-x-1.5 border-b border-black/10 py-1.5 md:gap-x-2.5 md:py-3 lg:py-[1.125rem]", className)}>
			<div className="w-4 shrink-0 text-black md:w-6">
				<Icon name="magnifyingGlass" />
			</div>

			<div className="flex-1">
				<Input type="text" id="search" placeholder="Search" className="text-16" handleOnChange={handleSearchChange} />
			</div>
		</div>
	);
}

export default SearchResources;
