import highlightTextContent from "~/utils/highlightTextContent";
import WpImage, { ImageProps } from "~/components/atoms/media/WpImage";
import React from "react";

export type ThreeColumnTilesProps = {
	heading?: string;
	tiles?: {
		image?: ImageProps;
		content?: string;
	}[];
};

export default function ThreeColumnTiles({ heading = "", tiles = [] }: ThreeColumnTilesProps) {
	return (
		<div className="space-y-8 md:space-y-10 lg:space-y-12">
			{heading && <h2 className="text-h4 w-full max-w-[25.625rem]">{heading}</h2>}

			{tiles?.length > 0 && (
				<div className="grid gap-9 sm:grid-cols-3 sm:gap-5">
					{tiles.map(({ image, content = "" }, index) => (
						<div key={`tile-${index}`} className="space-y-3 sm:space-y-4 lg:space-y-6">
							{image?.url && (
								<div className="relative aspect-[323/400] w-full overflow-hidden rounded-[0.625rem]">
									<WpImage image={image} className="object-cover" fill />
								</div>
							)}

							{content && (
								<p
									className="text-15 text-gray-60 sm:px-3 xl:px-4"
									dangerouslySetInnerHTML={{ __html: highlightTextContent(content, "text-black font-medium") }}
								/>
							)}
						</div>
					))}
				</div>
			)}
		</div>
	);
}
