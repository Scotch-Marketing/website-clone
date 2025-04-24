import LinkGroup, { LinkGroupProps } from "~/components/molecules/LinkGroup";
import useBreakpointCrossed from "~/hooks/useBreakpointCrossed";
import maxWidthProps from "~/hooks/maxWidthProps";
import WpImage, { ImageProps } from "~/components/atoms/media/WpImage";
import React from "react";
import clsx from "clsx";

export type TextCardProps = {
	announcement?: {
		badge?: string;
		content?: string;
	};
	subheading?: string;
	heading?: string;
	content?: string;
	links?: LinkGroupProps["links"];
	className?: string;
	icon?: ImageProps;
	options?: {
		section_max_width?: number;
		y_spacings?: number;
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
	};
};

const getAlignmentClasses = (has_mobile_text_alignment: boolean, text_alignment: string) => ({
	container: clsx(
		!has_mobile_text_alignment ? "text-center justify-center" : "text-left justify-start",
		text_alignment === "center" && "mdx:mx-auto mdx:text-center mdx:justify-center",
		text_alignment === "left" && "mdx:mx-0 mdx:text-left mdx:justify-start"
	),
	announcement: clsx(
		!has_mobile_text_alignment && "self-center",
		text_alignment === "left" && "mdx:self-start",
		text_alignment === "center" && "mdx:self-center"
	),
	iconSubheading: clsx(
		!has_mobile_text_alignment && "justify-center",
		text_alignment === "left" && "mdx:justify-start",
		text_alignment === "center" && "mdx:justify-center"
	),
	linkGroup: clsx(
		"mdx:pt-1_",
		!has_mobile_text_alignment && "justify-center",
		text_alignment === "center" && "mdx:justify-center",
		text_alignment === "left" && "mdx:justify-start"
	),
	link: clsx(!has_mobile_text_alignment && "self-center", text_alignment === "center" && "mdx:self-center", text_alignment === "left" && "mdx:self-start"),
	content: clsx(!has_mobile_text_alignment && "mx-auto", text_alignment === "left" && "mdx:text-left mdx:mx-0"),
});

function TextCard({ announcement = {}, subheading = "", heading = "", content = "", links = [], className = "", icon, options = {} }: TextCardProps) {
	const {
		section_max_width = "",
		y_spacings = 20,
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
	} = options;

	const breakpointCrossed = useBreakpointCrossed();

	const sectionMaxWidthStyle = !breakpointCrossed && section_max_width ? maxWidthProps(section_max_width, text_alignment === "center") : null;

	const spacingStyles = {
		16: "gap-y-4",
		20: "gap-y-4 mdx:gap-y-[23px]",
	} as const;

	const alignmentClasses = getAlignmentClasses(has_mobile_text_alignment, text_alignment);

	const containerClasses = clsx(
		"flex w-full flex-col",
		y_spacings && y_spacings in spacingStyles ? spacingStyles[y_spacings as keyof typeof spacingStyles] : "",
		alignmentClasses.container,
		className
	);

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
						"mb-[7px] inline-flex items-center gap-x-[14px] rounded-full bg-gray-10",
						!has_mobile_text_alignment && "self-center",
						text_alignment === "left" && "mdx:self-start",
						text_alignment === "center" && "mdx:self-center",
						announcement?.badge ? "p-[3px] pr-[17px]" : "px-4 py-[3px]"
					)}
				>
					{announcement?.badge && (
						<div className="text-13-med rounded-full bg-black px-2 py-[5px] text-white" dangerouslySetInnerHTML={{ __html: announcement?.badge }} />
					)}
					{announcement?.content && <div className="text-13 text-gray-60" dangerouslySetInnerHTML={{ __html: announcement?.content }} />}
				</div>
			)}
			{subheading && has_icon && (
				<div className={clsx("flex items-center gap-x-[18px] mdx:pb-4", alignmentClasses.iconSubheading)}>
					{has_icon && <WpImage image={icon} />}
					<SubheadingTag className="text-sub" dangerouslySetInnerHTML={{ __html: subheading }} />
				</div>
			)}

			{subheading && !has_icon && <SubheadingTag className="text-sub" dangerouslySetInnerHTML={{ __html: subheading }} />}

			{heading && (
				<HeadingTag
					className={clsx("max-md:text-balance", `text-${headingFontSizeHandler}`)}
					dangerouslySetInnerHTML={{ __html: heading }}
					{...headingMaxWidthStyle}
				/>
			)}

			{content && (
				<div
					className={clsx("prose max-md:text-balance", `text-${content_font_size}`, alignmentClasses.content)}
					dangerouslySetInnerHTML={{ __html: content }}
					{...contentMaxWidthStyle}
				/>
			)}

			{hasLinks && <LinkGroup links={links} className={alignmentClasses.linkGroup} linkClasses={alignmentClasses.link} />}
		</div>
	);
}

export default TextCard;
