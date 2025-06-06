import useJobs from "~/hooks/useJobs";
import useBreakpointCrossed from "~/hooks/useBreakpointCrossed";
import { WpLinkType } from "~/types/wp";
import { getSectionColors, getSectionPaddingClasses } from "~/components/molecules/Section";
import WpImage, { ImageProps } from "~/components/atoms/media/WpImage";
import Button from "~/components/atoms/links/Button";
import { Swiper, SwiperSlide } from "swiper/react";
import Link from "next/link";
import clsx from "clsx";
import React from "react";

import "swiper/css";

export type AboutMastheadProps = {
	text_card?: TextCardProps;
} & ImageGridProps;

export default function AboutMasthead({ text_card, image_grid = [] }: AboutMastheadProps) {
	return (
		<section className={clsx("overflow-hidden", getSectionColors("black"), getSectionPaddingClasses({ paddingTop: "small", paddingBottom: "none" }))}>
			<div className="container">
				<div className="space-y-14 md:space-y-16 xl:space-y-36">
					<TextCard {...text_card} />

					<ImageGrid image_grid={image_grid} />
				</div>
			</div>
		</section>
	);
}

type TextCardProps = {
	subheading?: string;
	subheading_icon?: ImageProps;
	heading: string;
	link?: WpLinkType;
};

function TextCard({ subheading = "", subheading_icon, heading, link }: TextCardProps) {
	const { jobCount } = useJobs();

	return (
		<div className="mx-auto flex w-full max-w-[37.75rem] flex-col items-center space-y-5 md:space-y-7">
			<div className="flex items-center gap-x-2.5 md:gap-x-3">
				{subheading_icon?.url && <WpImage image={subheading_icon} className="w-5 shrink-0 md:w-6" />}

				{subheading && <div className="text-sub" dangerouslySetInnerHTML={{ __html: subheading }} />}
			</div>

			<h1 className="text-h2 text-center" dangerouslySetInnerHTML={{ __html: heading }} />

			<Link href={link?.url} target={link?.target} className="block max-md:!mt-6">
				<Button button={{ count: jobCount }} link={{ title: link?.title }} />
			</Link>
		</div>
	);
}

type ImageGridProps = {
	image_grid?: {
		image?: ImageProps;
	}[];
};

function ImageGrid({ image_grid = [] }: ImageGridProps) {
	const isBreakpointCrossed = useBreakpointCrossed(640);

	if (image_grid.length === 0) return null;

	if (isBreakpointCrossed) {
		return (
			<Swiper slidesPerView={1.2} speed={600} spaceBetween={20} grabCursor className="w-full !overflow-visible">
				{image_grid.map(({ image }, index) => (
					<SwiperSlide key={`image-${index}`} className="!h-auto">
						<div className="relative min-h-52 overflow-hidden rounded-md">
							<WpImage image={image} className="object-cover" fill priority />
						</div>
					</SwiperSlide>
				))}
			</Swiper>
		);
	}

	return (
		<div className="grid gap-3 sm:grid-cols-[26.07%_auto_26.07%]">
			{image_grid.map(({ image }, index) => (
				<div key={`image-${index}`} className="relative min-h-64 overflow-hidden rounded-md lg:min-h-[21.375rem]">
					<WpImage image={image} className="object-cover" fill />
				</div>
			))}
		</div>
	);
}
