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

export default function IconGridInlineHeading({ options, maxWidthStyle = {}, ...props }: IconGridLayoutProps) {
	const { label, heading = "", content = "", items = [], link } = props;
	const { heading_highlight_color = "default" } = options;
	const { sectionRef } = useIconGridContext();

	const { backgroundColor: sectionBackgroundColor } = useSectionContext();

	const highlightedHeading = heading
		? highlightTextContent(
				heading,
				clsx("md:block", heading_highlight_color !== "none" && (sectionBackgroundColor === "white" ? "text-gray-40" : "text-gray-50"))
			)
		: "";

	return (
		<div ref={sectionRef} className="space-y-5 lg:space-y-8" {...maxWidthStyle}>
			<IconGridLabel {...label} />

			<div className="items-start justify-between gap-x-12 space-y-8 md:space-y-10 lg:space-y-14 xl:flex xl:space-y-0">
				<div className="w-full shrink-0 space-y-3 sm:max-w-[25.625rem] lg:space-y-3.5 xl:w-[34%] xl:space-y-6">
					{highlightedHeading && <h2 className="text-h5" dangerouslySetInnerHTML={{ __html: highlightedHeading }} />}

					{content && (
						<p
							className={clsx("text-16", sectionBackgroundColor === "white" ? "text-gray-40" : "text-gray-50")}
							dangerouslySetInnerHTML={{ __html: content }}
						/>
					)}

					{link?.url && (
						<Link href={link.url} className="inline-block max-xl:!mt-5">
							<TextLink link={link} />
						</Link>
					)}
				</div>

				<IconGridItems items={items} className="w-full flex-1 xl:max-w-[39.375rem]" isAutoWidth />
			</div>
		</div>
	);
}
