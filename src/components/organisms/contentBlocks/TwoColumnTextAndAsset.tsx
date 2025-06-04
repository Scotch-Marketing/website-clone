import useBreakpointCrossed from "~/hooks/useBreakpointCrossed";
import highlightTextContent from "~/utils/highlightTextContent";
import { useSectionContext } from "~/components/molecules/Section";
import Icon from "~/components/atoms/Icon";
import Asset, { AssetProps } from "~/components/atoms/media/Asset";
import { domAnimation, LazyMotion, m } from "motion/react";
import clsx from "clsx";
import React from "react";

export type TwoColumnTextAndAssetProps = {
	text_card?: TextCardProps;
	asset?: AssetProps;
	is_asset_animated?: boolean;
};

export default function TwoColumnTextAndAsset({ text_card = { heading: "", snippets: [] }, asset, is_asset_animated = false }: TwoColumnTextAndAssetProps) {
	const isBreakpointPassed = useBreakpointCrossed(640);

	return (
		<div className="flex flex-col items-center justify-between gap-8 sm:flex-row">
			<div className="w-full sm:w-2/5 sm:max-w-[25.625rem]">
				<TextCard {...text_card} asset={asset} is_asset_animated={is_asset_animated} isBreakpointPassed={isBreakpointPassed} />
			</div>

			{!isBreakpointPassed && (
				<LazyMotion features={domAnimation}>
					<div className="max-w-[33rem] flex-1">
						<AssetWrapper is_asset_animated={is_asset_animated}>
							<Asset {...asset} />
						</AssetWrapper>
					</div>
				</LazyMotion>
			)}
		</div>
	);
}

type TextCardProps = {
	heading?: string;
	snippets?: {
		snippet?: string;
	}[];
	asset?: AssetProps;
	is_asset_animated?: boolean;
	isBreakpointPassed?: boolean;
};

function TextCard({ heading = "", snippets = [], asset, is_asset_animated = false, isBreakpointPassed = false }: TextCardProps) {
	const { backgroundColor: sectionBackgroundColor } = useSectionContext();

	return (
		<div className="flex flex-col xl:min-h-[30.3125rem]">
			<h3 className="text-h5 w-full sm:max-w-[22.5rem]" dangerouslySetInnerHTML={{ __html: heading }} />

			{isBreakpointPassed && (
				<AssetWrapper is_asset_animated={is_asset_animated} className="mt-8">
					<Asset {...asset} />
				</AssetWrapper>
			)}

			<div className="mt-auto w-full space-y-5 pt-6 mdx:max-w-[24.25rem] lg:space-y-7 lg:pt-10">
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
		</div>
	);
}

type AssetWrapperProps = {
	children: React.ReactNode;
	is_asset_animated?: boolean;
	className?: string;
};

function AssetWrapper({ children, is_asset_animated = false, className = "" }: AssetWrapperProps) {
	const { backgroundColor: sectionBackgroundColor } = useSectionContext();

	if (is_asset_animated) {
		return (
			<LazyMotion features={domAnimation}>
				<div className={clsx("overflow-hidden rounded-md", sectionBackgroundColor === "white" ? "bg-gray-100" : "bg-gray-10", className)}>
					<m.div
						initial={{ opacity: 0, x: 100 }}
						whileInView={{ opacity: 1, x: 0 }}
						viewport={{ once: true, amount: 0.6 }}
						transition={{ type: "spring", stiffness: 80, damping: 20 }}
						className="will-change-transform"
					>
						{children}
					</m.div>
				</div>
			</LazyMotion>
		);
	}

	return children;
}
