import useBreakpointCrossed from "~/hooks/useBreakpointCrossed";
import highlightTextContent from "~/utils/highlightTextContent";
import { useIconGridContext } from "~/components/organisms/iconGrid/IconGridContext";
import { IconGridItemProps } from "~/components/organisms/iconGrid/types";
import { useSectionContext } from "~/components/molecules/Section";
import WpImage from "~/components/atoms/media/WpImage";
import clsx from "clsx";
import React from "react";

export default function IconGridItem({ icon, subheading = "", content = "", inlineIcon = false }: IconGridItemProps) {
	const { layout } = useIconGridContext();
	const { backgroundColor: sectionBackgroundColor } = useSectionContext();
	const isBreakpointCrossed = useBreakpointCrossed(768);

	const shouldUseInlineIcon = (layout === "default" && !subheading && content) || (!subheading && isBreakpointCrossed) ? true : inlineIcon;

	if (shouldUseInlineIcon) {
		return (
			<div className="flex items-start gap-x-2 sm:gap-x-2.5 lg:gap-x-4">
				<WpImage image={icon} className="w-[1.5625rem] shrink-0" />

				<div className="flex-1 space-y-1.5 max-md:mt-0.5">
					{subheading && <div className="text-16-med" dangerouslySetInnerHTML={{ __html: subheading }} />}

					<p
						className={clsx("text-15 max-md:text-pretty", sectionBackgroundColor === "white" ? "text-gray-40" : "text-gray-50")}
						dangerouslySetInnerHTML={{
							__html: highlightTextContent(content, clsx("font-medium", sectionBackgroundColor === "white" ? "text-black" : "text-white")),
						}}
					/>
				</div>
			</div>
		);
	}

	return (
		<div className="space-y-1 sm:space-y-1.5 mdx:space-y-3">
			<div className="flex items-center gap-x-2 sm:gap-x-2.5 lg:gap-x-3.5">
				<WpImage image={icon} className="w-[1.5625rem] shrink-0" priority />

				<div className="text-16-med flex-1" dangerouslySetInnerHTML={{ __html: subheading }} />
			</div>

			{content && (
				<p
					className={clsx("text-16", sectionBackgroundColor === "white" ? "text-gray-40" : "text-gray-50")}
					dangerouslySetInnerHTML={{
						__html: highlightTextContent(content, clsx("font-medium", sectionBackgroundColor === "white" ? "text-black" : "text-white")),
					}}
				/>
			)}
		</div>
	);
}
