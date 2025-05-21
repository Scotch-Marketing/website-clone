import highlightTextContent from "~/utils/highlightTextContent";
import { IconGridItemProps } from "~/components/organisms/iconGrid/types";
import { useSectionContext } from "~/components/molecules/Section";
import WpImage from "~/components/atoms/media/WpImage";
import clsx from "clsx";
import React from "react";

export default function IconGridItem({ icon, subheading = "", content = "", inlineIcon = false }: IconGridItemProps) {
	const { backgroundColor: sectionBackgroundColor } = useSectionContext();

	// Todo - Revisit recent change

	if (inlineIcon) {
		return (
			<div className="flex items-start gap-x-2 sm:gap-x-2.5 lg:gap-x-4">
				<WpImage image={icon} className="w-[1.5625rem] shrink-0" />

				<div className="flex-1 space-y-1.5">
					{subheading && <div className="text-16-med" dangerouslySetInnerHTML={{ __html: subheading }} />}

					<p
						className={clsx("text-15", sectionBackgroundColor === "white" ? "text-gray-40" : "text-gray-50")}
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
			<div className={clsx("flex gap-x-2 sm:gap-x-2.5 lg:gap-x-3.5", subheading.length > 25 ? "items-start" : "items-center")}>
				<WpImage image={icon} className="w-[1.5625rem] shrink-0" priority />
				<div
					className="text-16-med flex-1 md:max-w-[14.8125rem]"
					dangerouslySetInnerHTML={{
						__html: highlightTextContent(subheading, clsx("font-medium", sectionBackgroundColor === "white" ? "text-gray-40" : "text-gray-50")),
					}}
				/>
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
