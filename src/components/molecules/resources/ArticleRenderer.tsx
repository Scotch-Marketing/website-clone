import WpImage, { ImageProps } from "~/components/atoms/media/WpImage";
import React from "react";

type BaseContentBlock = {
	acf_fc_layout: string;
};

type ContentBlock = BaseContentBlock & (TextContentBlockProps | ImageBlockProps);

export type ArticleRendererProps = {
	post_content: ContentBlock[];
};

const BlockComponents = {
	text_content: TextContent,
	image: Image,
	quote: Quote,
};

export default function ArticleRenderer({ post_content = [] }: ArticleRendererProps) {
	if (!post_content || post_content.length === 0) {
		return null;
	}

	return (
		<div className="space-y-10 md:space-y-12">
			{post_content.map((block, index) => {
				const Component = BlockComponents[block.acf_fc_layout];

				return Component ? <Component key={`articleBlock-${index}`} {...block} /> : null;
			})}
		</div>
	);
}

// Text Content
type TextContentBlockProps = {
	text_content: string;
};

function TextContent({ text_content }: TextContentBlockProps) {
	return (
		<div className="w-full max-w-[39.25rem]">
			<div className="prose-article prose" dangerouslySetInnerHTML={{ __html: text_content }} />
		</div>
	);
}

// Image
type ImageBlockProps = {
	is_rounded?: boolean;
	image: ImageProps;
	caption?: string;
};

function Image({ image, is_rounded = true, caption = "" }: ImageBlockProps) {
	return (
		<div className="space-y-4">
			<WpImage image={image} className={is_rounded && "rounded-lg"} />

			{caption && <div className="text-14 text-center text-gray-20/80" dangerouslySetInnerHTML={{ __html: caption }} />}
		</div>
	);
}

// Quote
type QuoteProps = {
	quote: string;
	author: {
		name?: string;
		job_role?: string;
		company?: string;
	};
};

function Quote({ quote, author }: QuoteProps) {
	const authorName = author?.name || "";
	const authorJobRole = author?.job_role || "";
	const authorCompany = author?.company || "";

	return (
		<div className="space-y-3.5 border-l border-orange px-5 md:space-y-5 md:px-8">
			<div className="text-article-quote" dangerouslySetInnerHTML={{ __html: quote }} />

			<div className="text-article-quote-sub text-gray-40">
				{authorName && <span>{authorName}</span>}
				{authorJobRole && <span>, {authorJobRole}</span>}
				{authorCompany && <span> @ {authorCompany}</span>}
			</div>
		</div>
	);
}
