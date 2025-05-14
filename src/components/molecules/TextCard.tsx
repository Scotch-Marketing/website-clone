import useBreakpointCrossed from "~/hooks/useBreakpointCrossed";
import maxWidthProps from "~/hooks/maxWidthProps";
import LinkGroup, { LinkGroupProps } from "~/components/molecules/LinkGroup";
import WpImage, { ImageProps } from "~/components/atoms/media/WpImage";
import clsx from "clsx";
import React from "react";

export type TextCardProps = {
	announcement?: {
		badge?: string;
		content?: string;
	};
	image?: ImageProps;
	subheading?: string;
	heading?: string;
	content?: string;
	links?: LinkGroupProps["links"];
	className?: string;
	icon?: ImageProps;
	options?: {
		section_max_width?: number;
		y_spacings?: "normal" | "tight" | "relaxed";
		text_alignment?: "left" | "center" | "right";
		has_mobile_text_alignment?: boolean;
		subheading_tag?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "p";
		heading_tag?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "p";
		heading_font_size?: string;
		heading_max_width?: number;
		content_font_size?: string;
		content_max_width?: number;
		has_announcement?: boolean;
		has_icon?: boolean;
		has_image?: boolean;
	};
};

const getAlignmentClasses = (has_mobile_text_alignment: boolean, text_alignment: string) => ({
	container: clsx(
		!has_mobile_text_alignment ? "text-center justify-center" : "text-left justify-start",
		text_alignment === "center" && "md:mx-auto md:text-center md:justify-center",
		text_alignment === "left" && "md:mx-0 md:text-left md:justify-start"
	),
	announcement: clsx(
		!has_mobile_text_alignment && "self-center",
		text_alignment === "left" && "md:self-start",
		text_alignment === "center" && "md:self-center"
	),
	iconSubheading: clsx(
		!has_mobile_text_alignment && "justify-center",
		text_alignment === "left" && "md:justify-start",
		text_alignment === "center" && "md:justify-center"
	),
	linkGroup: clsx(
		// "md:pt-1_",
		!has_mobile_text_alignment && "justify-center",
		text_alignment === "center" && "md:justify-center",
		text_alignment === "left" && "md:justify-start"
	),
	link: clsx(!has_mobile_text_alignment && "self-center", text_alignment === "center" && "md:self-center", text_alignment === "left" && "md:self-start"),
	content: clsx(!has_mobile_text_alignment && "mx-auto", text_alignment === "left" && "md:text-left md:mx-0"),
});

function TextCard({ announcement = {}, image, subheading = "", heading = "", content = "", links = [], className = "", icon, options = {} }: TextCardProps) {
	const {
		section_max_width = "",
		y_spacings = "normal",
		text_alignment = "left",
		has_mobile_text_alignment = false,
		subheading_tag = "h2",
		heading_tag = "h2",
		heading_font_size = "h2",
		heading_max_width = null,
		content_font_size = "18",
		content_max_width = null,
		has_announcement = false,
		has_icon = false,
		has_image = false,
	} = options;

	const breakpointCrossed = useBreakpointCrossed();

	const sectionMaxWidthStyle = !breakpointCrossed && section_max_width ? maxWidthProps(section_max_width, text_alignment === "center") : null;

	const spacingPresets = {
		normal: {
			headingMarginTop: "mt-5 md:mt-7 first:mt-0",
			contentMarginTop: "mt-3.5 md:mt-5 first:mt-0",
			linksMarginTop: "mt-6 first:mt-0",
		},
	};

	const alignmentClasses = getAlignmentClasses(has_mobile_text_alignment, text_alignment);

	const containerClasses = clsx("flex w-full flex-col", alignmentClasses.container, className);

	const SubheadingTag = (subheading_tag as keyof React.JSX.IntrinsicElements) || "h2";
	const HeadingTag = (heading_tag as keyof React.JSX.IntrinsicElements) || "h2";

	const headingFontSizeHandler = heading_font_size === "default" ? HeadingTag : heading_font_size;
	const headingMaxWidthStyle = !breakpointCrossed && heading_max_width ? maxWidthProps(heading_max_width, text_alignment === "center") : null;

	const contentMaxWidthStyle = !breakpointCrossed && content_max_width ? maxWidthProps(content_max_width, text_alignment === "center") : null;

	const hasLinks = links?.length > 0 && links[0]?.link?.link?.url?.length > 0;

	return (
		<div className={containerClasses} {...sectionMaxWidthStyle}>
			{has_announcement && (
				<div
					className={clsx(
						"mb-1.5 flex items-center gap-x-3.5 rounded-full bg-gray-10",
						!has_mobile_text_alignment && "self-center",
						text_alignment === "left" && "md:self-start",
						text_alignment === "center" && "md:self-center",
						announcement?.badge ? "p-[0.1875rem] pr-[17px]" : "px-4 py-[0.1875rem]"
					)}
				>
					{announcement?.badge && (
						<div className="text-13-med rounded-full bg-black px-2 py-[5px] text-white" dangerouslySetInnerHTML={{ __html: announcement?.badge }} />
					)}

					{announcement?.content && <div className="text-13 text-gray-60" dangerouslySetInnerHTML={{ __html: announcement?.content }} />}
				</div>
			)}

			{has_image && (
				<div className="text-card-image mx-auto mb-6 w-11 md:mb-11 md:w-[3.125rem]">
					<WpImage image={image} />
				</div>
			)}

			{subheading && has_icon && (
				<div className={clsx("flex items-center gap-x-2.5 md:gap-x-3", alignmentClasses.iconSubheading)}>
					{has_icon && <WpImage image={icon} className="w-5 shrink-0 md:w-6" />}
					<SubheadingTag className="text-sub" dangerouslySetInnerHTML={{ __html: subheading }} />
				</div>
			)}

			{subheading && !has_icon && <SubheadingTag className="text-sub" dangerouslySetInnerHTML={{ __html: subheading }} />}

			{/* Todo - Add text-balance back */}

			{heading && (
				<HeadingTag
					className={clsx(`text-${headingFontSizeHandler}`, spacingPresets[y_spacings]?.headingMarginTop)}
					// "max-md:text-balance"
					dangerouslySetInnerHTML={{ __html: heading }}
					{...headingMaxWidthStyle}
				/>
			)}

			{content && (
				<div
					className={clsx("prose", `text-${content_font_size}`, alignmentClasses.content, spacingPresets[y_spacings]?.contentMarginTop)}
					// max-md:text-balance
					dangerouslySetInnerHTML={{ __html: content }}
					{...contentMaxWidthStyle}
				/>
			)}

			{hasLinks && (
				<LinkGroup
					links={links}
					className={clsx(alignmentClasses.linkGroup, spacingPresets[y_spacings]?.linksMarginTop)}
					linkClasses={clsx(alignmentClasses.link)}
				/>
			)}
		</div>
	);
}

export default TextCard;
