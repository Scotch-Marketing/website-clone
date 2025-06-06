import hasAssetContent from "~/utils/hasAssetContent";
import highlightTextContent from "~/utils/highlightTextContent";
import { useSectionContext } from "~/components/molecules/Section";
import Asset, { AssetProps } from "~/components/atoms/media/Asset";
import clsx from "clsx";
import React from "react";

export type TwoColumnCardAndTileProps = {
	heading?: string;
	card?: CardTileProps;
	tile?: CardTileProps;
};

export default function TwoColumnCardAndTile({ heading = "", card, tile }: TwoColumnCardAndTileProps) {
	return (
		<div className="space-y-8 md:space-y-10 lg:space-y-12">
			<h2 className="text-h5 w-full lg:max-w-[22.5rem]" dangerouslySetInnerHTML={{ __html: heading }} />

			<div className="flex flex-col gap-6 sm:flex-row sm:gap-5">
				<div className="flex-1">
					<Card {...card} />
				</div>

				<div className="w-full shrink-0 sm:w-2/5 sm:max-w-[24.5rem]">
					<Tile {...tile} />
				</div>
			</div>
		</div>
	);
}

type CardTileProps = {
	asset?: AssetProps;
	content?: string;
};

function Card({ asset, content = "" }: CardTileProps) {
	const { backgroundColor: sectionBackgroundColor } = useSectionContext();

	return (
		<div className="space-y-5 rounded-md bg-black/[0.04] p-6 sm:space-y-8 sm:p-7 md:space-y-12 md:p-10">
			{hasAssetContent(asset) && (
				<div className="flex items-center justify-center sm:aspect-[516/330]">
					<Asset {...asset} className="w-full max-w-[25rem] rounded-md sm:rounded-lg" />
				</div>
			)}

			{content && (
				<p
					className={clsx("text-15 w-full max-w-[22.25rem]", sectionBackgroundColor === "white" ? "text-gray-40" : "text-gray-50")}
					dangerouslySetInnerHTML={{
						__html: highlightTextContent(content, clsx("font-medium", sectionBackgroundColor === "white" ? "text-black" : "text-white")),
					}}
				/>
			)}
		</div>
	);
}

function Tile({ asset, content = "" }: CardTileProps) {
	const { backgroundColor: sectionBackgroundColor } = useSectionContext();

	return (
		<div className="space-y-5 lg:space-y-6 xl:space-y-8">
			{hasAssetContent(asset) && <Asset {...asset} />}

			{content && (
				<p
					className={clsx("text-15 sm:px-3", sectionBackgroundColor === "white" ? "text-gray-40" : "text-gray-50")}
					dangerouslySetInnerHTML={{
						__html: highlightTextContent(content, clsx("font-medium", sectionBackgroundColor === "white" ? "text-black" : "text-white")),
					}}
				/>
			)}
		</div>
	);
}
