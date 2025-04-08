import LinkGroup, { LinkGroupProps } from "~/components/molecules/LinkGroup";
import useBreakpointCrossed from "~/hooks/useBreakpointCrossed";
import maxWidthProps from "~/hooks/maxWidthProps";
import React from "react";
import clsx from "clsx";

export type TextCardProps = {
	subheading?: string;
	heading?: string;
	content?: string;
	links?: LinkGroupProps["links"];
	className?: string;
	options?: {
		text_alignment?: "left" | "center" | "right";
		has_mobile_text_alignment?: boolean;
		y_spacings?: number;
		subheading_tag?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
		heading_tag?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
		heading_font_size?: string;
		heading_max_width?: number;
		content_font_size?: string;
		content_max_width?: number;
	};
};
function TextCard({ subheading = "", heading = "", content = "", links = [], className = "", options = {} }: TextCardProps) {
	const {
		text_alignment = "left",
		has_mobile_text_alignment = false,
		y_spacings = 20,
		subheading_tag = "h2",
		heading_tag = "h2",
		heading_font_size = "h2",
		heading_max_width = null,
		content_font_size = "18",
		content_max_width = null,
	} = options;

	const breakpointCrossed = useBreakpointCrossed();

	const spacingStyles = {
		16: "gap-y-4",
		20: "mdx:gap-y-5 gap-y-4",
	} as const;

	const containerClasses = clsx(
		"flex w-full flex-col",
		y_spacings && y_spacings in spacingStyles ? spacingStyles[y_spacings as keyof typeof spacingStyles] : "",
		has_mobile_text_alignment ? "text-center justify-center" : "text-left justify-start",
		text_alignment === "center" && "mdx:mx-auto mdx:text-center mdx:justify-center",
		text_alignment === "left" && "mdx:mx-0 mdx:text-left mdx:justify-start",
		className
	);

	const SubheadingTag = (subheading_tag as keyof React.JSX.IntrinsicElements) || "h2";
	const HeadingTag = (heading_tag as keyof React.JSX.IntrinsicElements) || "h2";

	const headingFontSizeHandler = heading_font_size === "default" ? HeadingTag : heading_font_size;
	const headingMaxWidthStyle = !breakpointCrossed && heading_max_width ? maxWidthProps(heading_max_width, text_alignment === "center") : null;

	const contentMaxWidthStyle = !breakpointCrossed && content_max_width ? maxWidthProps(content_max_width, text_alignment === "center") : null;

	const hasLinks = links?.length > 0 && links[0]?.link?.link?.url?.length > 0;

	const linkClasses = clsx("mdx:pt-1", has_mobile_text_alignment && "justify-center", text_alignment === "center" && "mdx:justify-center");

	return (
		<div className={containerClasses}>
			{subheading && <SubheadingTag className="text-sub" dangerouslySetInnerHTML={{ __html: subheading }} />}
			{heading && (
				<HeadingTag
					className={clsx("max-md:text-balance", `text-${headingFontSizeHandler}`)}
					dangerouslySetInnerHTML={{ __html: heading }}
					{...headingMaxWidthStyle}
				/>
			)}

			{content && (
				<div
					className={clsx("prose max-md:text-balance", `text-${content_font_size}`, has_mobile_text_alignment && "mx-auto")}
					dangerouslySetInnerHTML={{ __html: content }}
					{...contentMaxWidthStyle}
				/>
			)}

			{hasLinks && <LinkGroup links={links} className={linkClasses} />}
		</div>
	);
}

export default TextCard;
