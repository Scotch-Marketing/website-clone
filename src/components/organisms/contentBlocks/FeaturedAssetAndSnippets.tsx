import highlightTextContent from "~/utils/highlightTextContent";
import { useSectionContext } from "~/components/molecules/Section";
import Icon from "~/components/atoms/Icon";
import Asset, { AssetProps } from "~/components/atoms/media/Asset";
import clsx from "clsx";
import React from "react";

export type FeaturedAssetAndSnippetsProps = {
	heading?: string;
	asset?: AssetProps;
	snippets?: {
		snippet?: string;
	}[];
};

export default function FeaturedAssetAndSnippets({ heading = "", asset, snippets = [] }: FeaturedAssetAndSnippetsProps) {
	const { backgroundColor: sectionBackgroundColor } = useSectionContext();

	return (
		<div className="space-y-8 md:space-y-10 lg:space-y-12">
			{heading && <h2 className="text-h5 w-full max-w-[22.5rem]">{heading}</h2>}

			<div className="space-y-6 md:space-y-8 lg:space-y-[3.25rem]">
				<Asset {...asset} className={asset?.isRounded && "lg:!rounded-lg"} />

				{snippets?.length > 0 && (
					<div className="grid gap-5 sm:grid-cols-3 sm:gap-7 xl:gap-11">
						{snippets.map(({ snippet = "" }, index) => (
							<div key={`snippet-${index}`} className="flex items-start gap-x-2 sm:gap-x-2.5 lg:gap-x-4">
								<div
									className={clsx(
										"mt-[0.1875rem] flex aspect-[1/1] w-4 shrink-0 items-center justify-center rounded-md bg-orange lg:mt-1",
										sectionBackgroundColor === "white" ? "text-white" : "text-black"
									)}
								>
									<Icon name="checkMark" />
								</div>

								{snippet && (
									<p
										className={clsx("text-15 flex-1", sectionBackgroundColor === "white" ? "text-gray-40" : "text-gray-50")}
										dangerouslySetInnerHTML={{
											__html: highlightTextContent(snippet, clsx("font-medium", sectionBackgroundColor === "white" ? "text-black" : "text-white")),
										}}
									/>
								)}
							</div>
						))}
					</div>
				)}
			</div>
		</div>
	);
}
