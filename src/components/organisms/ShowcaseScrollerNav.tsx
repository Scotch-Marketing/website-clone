import { ThreeColumnTilesProps } from "~/components/organisms/ThreeColumnTiles";
import { FeaturedAssetAndSnippetsProps } from "~/components/organisms/FeaturedAssetAndSnippets";
import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { useInView } from "motion/react";

const FeaturedAssetAndSnippets = dynamic(() => import("~/components/organisms/FeaturedAssetAndSnippets"));
const ThreeColumnTiles = dynamic(() => import("~/components/organisms/ThreeColumnTiles"));

type ShowcaseScrollerNavProps = {
	layout_blocks: LayoutBlockProps[];
};

export default function ShowcaseScrollerNav({ layout_blocks = [] }: ShowcaseScrollerNavProps) {
	const layoutBlockRefs = useRef<Array<HTMLDivElement | null>>([]);
	const [activeLayoutBlock, setActiveLayoutBlock] = useState(0);

	const handleNavBtnClick = (index: number) => {
		layoutBlockRefs.current[index]?.scrollIntoView();
	};

	if (layout_blocks.length === 0) return null;

	return (
		<div className="flex items-start gap-x-11">
			<NavList items={layout_blocks.map(({ label }) => label)} activeIndex={activeLayoutBlock} onItemClick={handleNavBtnClick} />

			<div className="flex-1 space-y-16 md:space-y-24 lg:space-y-164">
				{layout_blocks.map((layoutBlock, index) => (
					<LayoutBlock
						key={`layoutBlock-${index}`}
						{...layoutBlock}
						index={index}
						setActiveLayoutBlock={setActiveLayoutBlock}
						sectionRef={(el) => {
							layoutBlockRefs.current[index] = el;
						}}
					/>
				))}
			</div>
		</div>
	);
}

type NavListProps = {
	items: string[];
	activeIndex: number;
	onItemClick: (index: number) => void;
};

// Todo - nav list into select on mobile
function NavList({ items, activeIndex, onItemClick }: NavListProps) {
	return (
		<ul className="sticky top-20 hidden w-1/6 max-w-[10.25rem] shrink-0 space-y-3 lg:block">
			{items.map((label, index) => {
				const isActive = activeIndex === index;
				return (
					<li key={`navItem-${index}`} className="text-16-med text-gray-60">
						<button
							type="button"
							aria-label={`Navigate to "${label}" section`}
							className={`group relative transition-[transform,color] duration-300 hover:text-black ${isActive ? "translate-x-[1.1875rem] text-black" : ""}`}
							onClick={() => onItemClick(index)}
						>
							<div
								className={`absolute -left-[1.1875rem] top-1/2 aspect-[1/1] w-[0.5625rem] -translate-y-1/2 rounded-full bg-orange transition-opacity duration-300 ${
									isActive ? "opacity-100" : "opacity-0"
								}`}
							/>
							<div>{label}</div>
						</button>
					</li>
				);
			})}
		</ul>
	);
}

type LayoutBlockProps = {
	label: string;
	layout: "featuredAssetAndSnippets" | "threeColumnTiles";
	featured_asset_and_snippets?: FeaturedAssetAndSnippetsProps;
	three_column_tiles?: ThreeColumnTilesProps;
	index?: number;
	setActiveLayoutBlock?: (index: number) => void;
	sectionRef?: (el: HTMLDivElement | null) => void;
};

function LayoutBlock({ layout, three_column_tiles, featured_asset_and_snippets, sectionRef, index, setActiveLayoutBlock }: LayoutBlockProps) {
	const ref = useRef<HTMLDivElement | null>(null);

	const isInView = useInView(ref, {
		amount: 0.5,
		once: false,
	});

	useEffect(() => {
		if (isInView) {
			setActiveLayoutBlock(index);
		}
	}, [isInView]);

	let content: React.ReactNode;

	if (layout === "featuredAssetAndSnippets") {
		content = <FeaturedAssetAndSnippets {...featured_asset_and_snippets} />;
	} else if (layout === "threeColumnTiles") {
		content = <ThreeColumnTiles {...three_column_tiles} />;
	} else {
		content = <div dangerouslySetInnerHTML={{ __html: "Layout Block does not exist" }} />;
	}

	return (
		<div
			ref={(el) => {
				ref.current = el;
				if (sectionRef) sectionRef(el);
			}}
		>
			{content}
		</div>
	);
}
