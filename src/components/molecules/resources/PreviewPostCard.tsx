import { getFirstCategory } from "~/utils/resources";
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
	categories?: { name: string; slug: string }[]; //eslint-disable-line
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

export function PreviewPostCardAlt({ post_title = "", featured_image, permalink, categories = [], className = "" }: PreviewPostCardProps) {
	const firstCategory = getFirstCategory(categories)?.name || "Blog";

	if (!permalink) return null;

	return (
		<Link
			href={permalink}
			className={clsx(
				"group flex flex-col rounded-[0.625rem] bg-gray-5 p-4 transition-colors duration-300 hover:bg-gray-10 sm:space-y-1 lg:space-y-4",
				className
			)}
		>
			<div className="relative aspect-[350/215] w-full overflow-hidden rounded-md bg-gray-20">
				{featured_image?.src && (
					<WpImage image={featured_image} className="object-cover transition-opacity duration-300 group-hover:opacity-80" fill priority />
				)}
			</div>

			<div className="w-full max-w-[21.75rem] space-y-1 pt-4 sm:px-1 sm:pb-2 lg:space-y-2.5 lg:p-4">
				<div className="flex items-center gap-x-3">
					<div className="text-14 text-white/40" dangerouslySetInnerHTML={{ __html: firstCategory }} />
				</div>

				<div className="text-18-med" dangerouslySetInnerHTML={{ __html: post_title }} />
			</div>
		</Link>
	);
}

export function PreviewRelatedPostCard({ post_title, featured_image, permalink, className = "" }: PreviewPostCardProps) {
	if (!permalink) return null;

	return (
		<Link href={permalink} className={clsx("group flex flex-col space-y-4 bg-gray-lightest p-4 sm:space-y-5 md:p-5 md:pb-7 lg:space-y-7", className)}>
			<div className="relative aspect-[350/215] w-full overflow-hidden rounded-lg bg-gray-20">
				{featured_image?.src && (
					<WpImage image={featured_image} className="object-cover transition-opacity duration-300 group-hover:opacity-80" fill priority />
				)}
			</div>

			<div className="flex w-full max-w-[18.125rem] flex-1 flex-col justify-between space-y-3 sm:space-y-4 lg:space-y-5">
				<h3 className="text-20-heading" dangerouslySetInnerHTML={{ __html: post_title }} />

				<TextLink link={{ title: "Read all" }} />
			</div>
		</Link>
	);
}
