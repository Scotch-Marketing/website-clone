// import WpImage from "~/components/elements/media/WpImage";

import Link from "next/link";

function PreviewPostCard({ post_title, featured_image, permalink, post_date_gmt, read_time }) {
	if (!permalink) return null;
	return (
		<article className="group relative flex flex-col items-start justify-between gap-y-4 rounded-[10px] bg-gray-5 p-4">
			<div className="relative aspect-[462/259] w-full overflow-hidden rounded-md bg-black/20">
				{/* {featured_image?.src && <WpImage image={featured_image} className="object-cover" fill />} */}
			</div>
			<div className="md:p-4">
				<div className="text-14 flex gap-x-3 text-white/40">
					<span>Blog</span>
					{read_time > 0 && (
						<>
							<span> | </span>
							<span>{read_time} min</span>
						</>
					)}
				</div>

				<h3 className="text-18-med mt-2.5 text-pretty md:max-w-[348px]">
					<Link href={permalink}>
						<span className="absolute inset-0" />
						{post_title}
					</Link>
				</h3>
			</div>
		</article>
	);
}

export default PreviewPostCard;
