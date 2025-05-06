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
};

export default function ArticleRenderer({ post_content = [] }: ArticleRendererProps) {
	if (!post_content || post_content.length === 0) {
		return null;
	}

	return (
		<div className="space-y-12">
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

// Testimonial
// type TestimonialBlockProps = {
// 	testimonial: {
// 		quote: string;
// 		author: {
// 			name?: string;
// 			job_role?: string;
// 			avatar?: ImageProps;
// 		};
// 	};
// };

// function Testimonial({ testimonial }: TestimonialBlockProps) {
// 	const { quote = "", author } = testimonial;
// 	const authorName = author?.name || author?.name || "";
// 	const authorJobRole = author?.job_role || "";

// 	return (
// 		<div className="space-y-6 md:space-y-8">
// 			<div className="text-20">{quote}</div>

// 			<div className="flex items-center justify-end gap-x-3.5 lg:gap-x-[1.125rem]">
// 				{author?.avatar && (
// 					<div className="relative aspect-[1/1] w-7 shrink-0 overflow-hidden rounded-full">
// 						<WpImage image={author?.avatar} isFill />
// 					</div>
// 				)}

// 				<div className="flex flex-wrap items-center gap-x-2">
// 					{authorName && <div className="text-14 text-teal font-medium">{authorName}</div>}
// 					{authorJobRole && <div className="text-14 text-grey-7">{authorJobRole}</div>}
// 				</div>
// 			</div>
// 		</div>
// 	);
// }
