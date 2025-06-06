import highlightTextContent from "~/utils/highlightTextContent";
import { IconGridLayoutProps } from "~/components/organisms/iconGrid/types";
import { useIconGridContext } from "~/components/organisms/iconGrid/IconGridContext";
import { useSectionContext } from "~/components/molecules/Section";
import TextLink from "~/components/atoms/links/TextLink";
import clsx from "clsx";
import Dynamic from "next/dynamic";
import Link from "next/link";
import React from "react";

const IconGridItems = Dynamic(() => import("~/components/organisms/iconGrid/IconGridItems"));
const IconGridLabel = Dynamic(() => import("~/components/organisms/iconGrid/IconGridLabel"));

export default function IconGridStickyLabel({ options, maxWidthStyle = {}, ...props }: IconGridLayoutProps) {
	const { label, heading = "", content = "", items = [], link } = props;
	const { heading_highlight_color = "default" } = options;
	const { sectionRef } = useIconGridContext();

	const { backgroundColor: sectionBackgroundColor } = useSectionContext();

	const highlightedHeading = heading
		? highlightTextContent(heading, clsx("block", heading_highlight_color !== "none" && (sectionBackgroundColor === "white" ? "text-gray-40" : "text-gray-50")))
		: "";

	return (
		<div ref={sectionRef} className="flex flex-col gap-5 lg:flex-row lg:items-start lg:gap-11" {...maxWidthStyle}>
			<IconGridLabel {...label} className="shrink-0 lg:sticky lg:top-20 lg:w-1/6 lg:max-w-[10.25rem]" />

			<div className="flex-1">
				<div className="space-y-8 md:space-y-10 lg:space-y-14">
					<div className="space-y-3 lg:space-y-3.5 xl:space-y-5">
						{heading && <h2 className="text-h3" dangerouslySetInnerHTML={{ __html: highlightedHeading }} />}

						{content && (
							<div className="w-full max-w-2xl">
								<p
									className={clsx("text-16", sectionBackgroundColor === "white" ? "text-gray-40" : "text-gray-50")}
									dangerouslySetInnerHTML={{ __html: content }}
								/>
							</div>
						)}

						{link?.url && (
							<Link href={link.url} className="inline-block">
								<TextLink link={link} />
							</Link>
						)}
					</div>

					<IconGridItems items={items} />
				</div>
			</div>
		</div>
	);
}
