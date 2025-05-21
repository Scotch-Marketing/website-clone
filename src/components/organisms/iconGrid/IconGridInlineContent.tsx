import highlightTextContent from "~/utils/highlightTextContent";
import { useSectionContext } from "~/components/molecules/Section";
import { IconGridLayoutProps } from "~/components/organisms/iconGrid/types";
import { useIconGridContext } from "~/components/organisms/iconGrid/IconGridContext";
import TextLink from "~/components/atoms/links/TextLink";
import clsx from "clsx";
import Dynamic from "next/dynamic";
import Link from "next/link";
import React from "react";

const IconGridItems = Dynamic(() => import("~/components/organisms/iconGrid/IconGridItems"));
const IconGridLabel = Dynamic(() => import("~/components/organisms/iconGrid/IconGridLabel"));

export default function IconGridInlineContent({ options, maxWidthStyle = {}, ...props }: IconGridLayoutProps) {
	const { label, heading = "", content = "", items = [], link } = props;
	const { heading_highlight_color = "default" } = options;
	const { sectionRef } = useIconGridContext();

	const { backgroundColor: sectionBackgroundColor } = useSectionContext();

	const highlightedHeading = heading
		? highlightTextContent(heading, clsx("block", heading_highlight_color !== "none" && (sectionBackgroundColor === "white" ? "text-gray-40" : "text-gray-50")))
		: "";

	return (
		<div ref={sectionRef} className="space-y-5 lg:space-y-7" {...maxWidthStyle}>
			<IconGridLabel {...label} className="shrink-0" />

			<div className="space-y-3 lg:space-y-3.5">
				{highlightedHeading && <h2 className="text-h5" dangerouslySetInnerHTML={{ __html: highlightedHeading }} />}

				<div className="items-start justify-between gap-y-12 space-y-8 md:space-y-10 lg:space-y-14 xl:flex xl:space-y-0">
					<div className="w-full max-w-2xl shrink-0 space-y-3 lg:space-y-3.5 xl:w-1/3 xl:max-w-[20.75rem] xl:space-y-5">
						{content && (
							<p
								className={clsx("text-16", sectionBackgroundColor === "white" ? "text-gray-40" : "text-gray-50")}
								dangerouslySetInnerHTML={{ __html: content }}
							/>
						)}

						{link?.url && (
							<Link href={link.url} className="inline-block">
								<TextLink link={link} />
							</Link>
						)}
					</div>

					<IconGridItems items={items} inlineIcons className="flex-1 xl:max-w-[48.125rem]" />
				</div>
			</div>
		</div>
	);
}
