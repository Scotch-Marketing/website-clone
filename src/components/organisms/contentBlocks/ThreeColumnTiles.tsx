import useBreakpointCrossed from "~/hooks/useBreakpointCrossed";
import highlightTextContent from "~/utils/highlightTextContent";
import { useSectionContext } from "~/components/molecules/Section";
import WpImage, { ImageProps } from "~/components/atoms/media/WpImage";
import { Swiper, SwiperSlide } from "swiper/react";
import clsx from "clsx";
import React from "react";

import "swiper/css";

export type ThreeColumnTilesProps = {
	heading?: string;
} & TilesProps;

export default function ThreeColumnTiles({ heading = "", tiles = [] }: ThreeColumnTilesProps) {
	return (
		<div className="space-y-8 md:space-y-10 lg:space-y-12">
			{heading && <h2 className="text-h4 w-full lg:max-w-[25.625rem]">{heading}</h2>}

			<Tiles tiles={tiles} />
		</div>
	);
}

type TileProps = {
	image?: ImageProps;
	content?: string;
};

function Tile({ image, content = "" }: TileProps) {
	const { backgroundColor: sectionBackgroundColor } = useSectionContext();

	return (
		<div className="space-y-3 sm:space-y-4 lg:space-y-6">
			{image?.url && (
				<div className="relative aspect-[323/400] w-full overflow-hidden rounded-[0.625rem]">
					<WpImage image={image} className="object-cover" fill />
				</div>
			)}

			{content && (
				<p
					className={clsx("text-15 sm:px-3 xl:px-4", sectionBackgroundColor === "white" ? "text-gray-40" : "text-gray-50")}
					dangerouslySetInnerHTML={{
						__html: highlightTextContent(content, clsx("font-medium", sectionBackgroundColor === "white" ? "text-black" : "text-white")),
					}}
				/>
			)}
		</div>
	);
}

type TilesProps = {
	tiles: TileProps[];
};

function Tiles({ tiles }: TilesProps) {
	const isBreakpointCrossed = useBreakpointCrossed(880);

	if (tiles.length === 0) return null;

	if (isBreakpointCrossed) {
		return (
			<Swiper slidesPerView={1.2} speed={600} spaceBetween={20} grabCursor breakpoints={{ 640: { slidesPerView: 2.2 } }} className="w-full !overflow-visible">
				{tiles.map((tile, index) => (
					<SwiperSlide key={`tile-${index}`} className="!h-auto">
						<Tile {...tile} />
					</SwiperSlide>
				))}
			</Swiper>
		);
	}

	return (
		<div className="grid gap-9 sm:grid-cols-3 sm:gap-5">
			{tiles.map((tile, index) => (
				<Tile key={`tile-${index}`} {...tile} />
			))}
		</div>
	);
}
