import highlightTextContent from "~/utils/highlightTextContent";
import DotLabel from "~/components/atoms/global/DotLabel";
import Asset, { AssetProps } from "~/components/atoms/media/Asset";
import Icon from "~/components/atoms/Icon";
import clsx from "clsx";
import React from "react";

type TwoColumnTextAndAssetProps = {
	asset?: AssetProps;
	text_card?: TextCardProps;
};

export default function TwoColumnTextAndAsset({ asset, text_card = { subheading: "", heading: "", content: "", snippets: [] } }: TwoColumnTextAndAssetProps) {
	return (
		<div className="flex flex-col gap-8 sm:gap-10 mdx:flex-row mdx:items-center mdx:justify-between lg:items-stretch">
			<div className="max-w-[43.625rem] flex-1">
				<Asset {...asset} className="w-full" />
			</div>

			<div className="w-full shrink-0 mdx:w-2/5 mdx:max-w-[25.625rem]">
				<TextCard {...text_card} className="h-full" />
			</div>
		</div>
	);
}

type TextCardProps = {
	subheading?: string;
	heading?: string;
	content?: string;
	snippets?: {
		snippet?: string;
	}[];
	className?: string;
};

function TextCard({ subheading = "", heading = "", content = "", snippets = [], className = "" }: TextCardProps) {
	return (
		<div className={clsx("flex flex-col lg:py-3 xl:py-7", className)}>
			<DotLabel label={subheading} />

			<h3 className="text-h5 mt-5 lg:mt-[2.375rem]" dangerouslySetInnerHTML={{ __html: heading }} />

			<p className="text-16 mt-3 w-full text-gray-40 mdx:max-w-[22.625rem] lg:mt-[1.125rem]" dangerouslySetInnerHTML={{ __html: content }} />

			<div className="mt-auto w-full space-y-4 pt-6 mdx:max-w-[23.75rem] lg:space-y-7 lg:pt-10">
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
		</div>
	);
}
