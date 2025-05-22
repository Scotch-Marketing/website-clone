import { useSectionContext } from "~/components/molecules/Section";
import { ThreeColumnTilesProps } from "~/components/organisms/contentBlocks/ThreeColumnTiles";
import { FeaturedAssetAndSnippetsProps } from "~/components/organisms/contentBlocks/FeaturedAssetAndSnippets";
import { TwoColumnTextAndAssetProps } from "~/components/organisms/contentBlocks/TwoColumnTextAndAsset";
import { TwoColumnCardAndTileProps } from "~/components/organisms/contentBlocks/TwoColumnCardAndTile";
import DotLabel from "~/components/atoms/global/DotLabel";
import { motion, useInView } from "motion/react";
import dynamic from "next/dynamic";
import clsx from "clsx";
import React, { useEffect, useRef, useState } from "react";

const FeaturedAssetAndSnippets = dynamic(() => import("~/components/organisms/contentBlocks/FeaturedAssetAndSnippets"));
const ThreeColumnTiles = dynamic(() => import("~/components/organisms/contentBlocks/ThreeColumnTiles"));
const TwoColumnTextAndAsset = dynamic(() => import("~/components/organisms/contentBlocks/TwoColumnTextAndAsset"));
const TwoColumnCardAndTile = dynamic(() => import("~/components/organisms/contentBlocks/TwoColumnCardAndTile"));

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
		<div className="items-start gap-11 lg:flex">
			<NavList items={layout_blocks.map(({ label }) => label)} activeIndex={activeLayoutBlock} onItemClick={handleNavBtnClick} />

			<div className="w-full flex-1 space-y-[4.5rem] md:space-y-24 lg:space-y-164">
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

// Todo - nav list into select on mobile ???
function NavList({ items, activeIndex, onItemClick }: NavListProps) {
	const { backgroundColor: sectionBackgroundColor } = useSectionContext();

	return (
		<ul className="sticky top-20 w-1/6 max-w-[10.25rem] shrink-0 space-y-3 max-lg:hidden">
			{items.map((label, index) => {
				const isActive = activeIndex === index;

				return (
					<li key={`navItem-${index}`} className={clsx("text-16-med", sectionBackgroundColor === "white" ? "text-gray-60" : "text-gray-light")}>
						<button
							type="button"
							aria-label="Navigate to section"
							className={clsx(
								"group relative inline-block transition-colors duration-300",
								sectionBackgroundColor === "white" ? clsx("hover:text-black", isActive && "text-black") : clsx("hover:text-white", isActive && "text-white")
							)}
							onClick={() => onItemClick(index)}
						>
							{isActive && (
								<motion.div
									layoutId="navActiveDot"
									transition={{
										visualDuration: 0.3,
										type: "spring",
										bounce: 0.3,
									}}
									className="absolute left-0 top-1/2 -mt-1 size-[0.5625rem] rounded-full bg-orange transition-opacity duration-300"
								/>
							)}

							<div className={clsx("transition-transform duration-300", isActive && "translate-x-[1.1875rem]")} dangerouslySetInnerHTML={{ __html: label }} />
						</button>
					</li>
				);
			})}
		</ul>
	);
}

type LayoutBlockProps = {
	label: string;
	layout: "featuredAssetAndSnippets" | "threeColumnTiles" | "twoColumnTextAndAsset" | "twoColumnCardAndTile";
	featured_asset_and_snippets?: FeaturedAssetAndSnippetsProps;
	three_column_tiles?: ThreeColumnTilesProps;
	two_column_text_and_asset?: TwoColumnTextAndAssetProps;
	two_column_card_and_tile?: TwoColumnCardAndTileProps;
	index?: number;
	setActiveLayoutBlock?: (index: number) => void;
	sectionRef?: (el: HTMLDivElement | null) => void;
};

function LayoutBlock({
	layout,
	label,
	three_column_tiles,
	featured_asset_and_snippets,
	two_column_text_and_asset,
	two_column_card_and_tile,
	sectionRef,
	index,
	setActiveLayoutBlock,
}: LayoutBlockProps) {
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
	} else if (layout === "twoColumnTextAndAsset") {
		content = <TwoColumnTextAndAsset {...two_column_text_and_asset} />;
	} else if (layout === "twoColumnCardAndTile") {
		content = <TwoColumnCardAndTile {...two_column_card_and_tile} />;
	} else {
		content = <div dangerouslySetInnerHTML={{ __html: "Layout Block does not exist" }} />;
	}

	return (
		<div
			ref={(el) => {
				ref.current = el;
				if (sectionRef) sectionRef(el);
			}}
			className="flex flex-col gap-y-5"
		>
			<div className="lg:hidden">
				<DotLabel label={label} />
			</div>

			<div>{content}</div>
		</div>
	);
}
