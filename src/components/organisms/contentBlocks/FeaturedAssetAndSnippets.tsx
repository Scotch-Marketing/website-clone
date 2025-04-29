import highlightTextContent from "~/utils/highlightTextContent";
import Icon from "~/components/atoms/Icon";
import Asset, { AssetProps } from "~/components/atoms/media/Asset";
import React from "react";

export type FeaturedAssetAndSnippetsProps = {
	heading?: string;
	asset?: AssetProps;
	snippets?: {
		snippet?: string;
	}[];
};

export default function FeaturedAssetAndSnippets({ heading = "", asset, snippets = [] }: FeaturedAssetAndSnippetsProps) {
	return (
		<div className="space-y-8 md:space-y-10 lg:space-y-12">
			{heading && <h2 className="text-h4 w-full max-w-[25.625rem]">{heading}</h2>}

			<div className="space-y-6 lg:space-y-8">
				<Asset {...asset} />

				{snippets?.length > 0 && (
					<div className="grid gap-4 sm:grid-cols-3 sm:gap-6 xl:gap-11">
						{snippets.map(({ snippet = "" }, index) => (
							<div key={`snippet-${index}`} className="flex items-start gap-x-2 sm:gap-x-2.5 lg:gap-x-4">
								<div className="mt-[0.1875rem] flex aspect-[1/1] w-4 shrink-0 items-center justify-center rounded-md bg-orange text-white lg:mt-1">
									<Icon name="checkMark" />
								</div>

								{snippet && (
									<p className="text-15 flex-1 text-gray-40" dangerouslySetInnerHTML={{ __html: highlightTextContent(snippet, "text-black font-medium") }} />
								)}
							</div>
						))}
					</div>
				)}
			</div>
		</div>
	);
}
