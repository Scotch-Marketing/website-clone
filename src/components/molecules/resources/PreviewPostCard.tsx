import WpImage from "~/components/atoms/media/WpImage";
import TextLink from "~/components/atoms/links/TextLink";
import Link from "next/link";
import React from "react";

function PreviewPostCard({ post_title, featured_image, permalink, read_time }) {
	if (!permalink) return null;

	return (
		<Link href={permalink} className="group block space-y-4 lg:space-y-7">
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

export default PreviewPostCard;
