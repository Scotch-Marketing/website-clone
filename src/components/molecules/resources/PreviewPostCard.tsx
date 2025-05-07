import WpImage, { ImageProps } from "~/components/atoms/media/WpImage";
import TextLink from "~/components/atoms/links/TextLink";
import Link from "next/link";
import clsx from "clsx";
import React from "react";

export type PreviewPostCardProps = {
	featured_image?: ImageProps;
	post_title?: string;
	permalink: string;
	className?: string;
};
export default function PreviewPostCard({ post_title = "", featured_image, permalink, className = "" }: PreviewPostCardProps) {
	if (!permalink) return null;

	return (
		<Link href={permalink} className={clsx("group block space-y-4 lg:space-y-7", className)}>
			<div className="relative aspect-[442/272] w-full overflow-hidden rounded-lg bg-gray-20">
				{featured_image?.src && <WpImage image={featured_image} className="object-cover transition-opacity duration-300 group-hover:opacity-80" fill />}
			</div>

			<div className="w-full max-w-[23.875rem] space-y-4 sm:space-y-5 lg:space-y-6">
				<h3 className="text-24-heading" dangerouslySetInnerHTML={{ __html: post_title }} />

				<TextLink link={{ title: "Read all" }} />
			</div>
		</Link>
	);
}

export function PreviewRelatedPostCard({ post_title, featured_image, permalink, className = "" }: PreviewPostCardProps) {
	if (!permalink) return null;

	return (
		<Link href={permalink} className={clsx("group flex flex-col space-y-4 bg-gray-lightest p-4 sm:space-y-5 md:p-5 md:pb-7 lg:space-y-7", className)}>
			<div className="relative aspect-[350/215] w-full overflow-hidden rounded-lg bg-gray-20">
				{featured_image?.src && <WpImage image={featured_image} className="object-cover transition-opacity duration-300 group-hover:opacity-80" fill />}
			</div>

			<div className="sm:pace-y-4 flex w-full max-w-[18.125rem] flex-1 flex-col justify-between space-y-3 lg:space-y-5">
				<h3 className="text-20-heading" dangerouslySetInnerHTML={{ __html: post_title }} />

				<TextLink link={{ title: "Read all" }} />
			</div>
		</Link>
	);
}
