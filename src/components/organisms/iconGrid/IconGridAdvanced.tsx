import highlightTextContent from "~/utils/highlightTextContent";
import hasAssetContent from "~/utils/hasAssetContent";
import { IconGridLayoutProps } from "~/components/organisms/iconGrid/types";
import { useIconGridContext } from "~/components/organisms/iconGrid/IconGridContext";
import { useSectionContext } from "~/components/molecules/Section";
import TextLink from "~/components/atoms/links/TextLink";
import Asset from "~/components/atoms/media/Asset";
import clsx from "clsx";
import Dynamic from "next/dynamic";
import Link from "next/link";
import React from "react";

const IconGridItems = Dynamic(() => import("~/components/organisms/iconGrid/IconGridItems"));
const IconGridLabel = Dynamic(() => import("~/components/organisms/iconGrid/IconGridLabel"));

export default function IconGridAdvanced({ options, maxWidthStyle = {}, ...props }: IconGridLayoutProps) {
	const { label, heading = "", content = "", items = [], link, asset } = props;
	const { heading_highlight_color = "default" } = options;
	const { sectionRef } = useIconGridContext();

	const { backgroundColor: sectionBackgroundColor } = useSectionContext();

	const highlightedHeading = heading
		? highlightTextContent(heading, clsx("block", heading_highlight_color !== "none" && (sectionBackgroundColor === "white" ? "text-gray-40" : "text-gray-50")))
		: "";

	return (
		<div ref={sectionRef} className="w-full space-y-6 md:space-y-10 lg:space-y-[3.625rem]" {...maxWidthStyle}>
			<div className="space-y-8 md:space-y-10 lg:space-y-[3.25rem]">
				<div className="w-full max-w-[41.125rem]">
					<IconGridLabel {...label} />

					{highlightedHeading && <h2 className="text-h3 mt-5 lg:mt-4" dangerouslySetInnerHTML={{ __html: highlightedHeading }} />}

					{content && (
						<div className="mt-3 w-full max-w-2xl lg:mt-3.5">
							<p
								className={clsx("text-16", sectionBackgroundColor === "white" ? "text-gray-40" : "text-gray-50")}
								dangerouslySetInnerHTML={{ __html: content }}
							/>
						</div>
					)}

					{link?.url && (
						<Link href={link.url} className="mt-3 inline-block lg:mt-3.5">
							<TextLink link={link} />
						</Link>
					)}
				</div>

				{hasAssetContent(asset) && <Asset {...asset} />}
			</div>

			<IconGridItems items={items} inlineIcons />
		</div>
	);
}
