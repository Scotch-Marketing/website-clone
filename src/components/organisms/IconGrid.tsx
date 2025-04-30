import useBreakpointCrossed from "~/hooks/useBreakpointCrossed";
import maxWidthProps from "~/hooks/maxWidthProps";
import highlightTextContent from "~/utils/highlightTextContent";
import { useSectionContext } from "~/components/molecules/Section";
import WpImage, { ImageProps } from "~/components/atoms/media/WpImage";
import DotLabel from "~/components/atoms/global/DotLabel";
import { Swiper, SwiperSlide } from "swiper/react";
import { domAnimation, LazyMotion, m, useInView } from "motion/react";
import clsx from "clsx";
import React, { useRef } from "react";

import "swiper/css";

type IconGridProps = {
	label?: string;
	heading?: string;
	options?: {
		layout?: "default" | "stickyLabel";
		max_width?: number | null;
	};
} & IconGridItemsProps;

export default function IconGrid({ label = "", heading = "", items = [], options: { layout = "default", max_width = null } }: IconGridProps) {
	const ref = useRef<HTMLDivElement>(null);
	const { backgroundColor: sectionBackgroundColor } = useSectionContext();
	const isStickyLayout = layout === "stickyLabel";
	const maxWidthStyle = max_width ? maxWidthProps(max_width, true) : null;
	const highlightedHeading = heading ? highlightTextContent(heading, clsx("block", sectionBackgroundColor === "white" ? "text-gray-40" : "text-gray-50")) : "";

	return (
		<div ref={ref} className={clsx("flex flex-col gap-5", isStickyLayout ? "lg:flex-row lg:items-start lg:gap-11" : "lg:gap-12")} {...maxWidthStyle}>
			{label && (
				<div className={clsx("w-full", isStickyLayout && "shrink-0 lg:sticky lg:top-20 lg:w-1/6 lg:max-w-[10.25rem]")}>
					<DotLabel label={label} />
				</div>
			)}

			<div className="flex-1">
				<div className="space-y-8 md:space-y-10 lg:space-y-14">
					{heading && <h2 className="text-h3" dangerouslySetInnerHTML={{ __html: highlightedHeading }} />}

					<IconGridItems items={items} sectionRef={ref} />
				</div>
			</div>
		</div>
	);
}

type IconGridItemProps = {
	icon?: ImageProps;
	subheading?: string;
	content?: string;
};

function IconGridItem({ icon, subheading = "", content = "" }: IconGridItemProps) {
	const { backgroundColor: sectionBackgroundColor } = useSectionContext();

	return (
		<div className="space-y-1 sm:space-y-1.5 mdx:space-y-3">
			<div className="flex items-center gap-x-2 sm:gap-x-2.5 lg:gap-x-3.5">
				<WpImage image={icon} className="w-[1.5625rem] shrink-0" />
				<div className="text-16-med flex-1" dangerouslySetInnerHTML={{ __html: subheading }} />
			</div>

			<p
				className={clsx("text-16-mobSmaller", sectionBackgroundColor === "white" ? "text-gray-40" : "text-gray-50")}
				dangerouslySetInnerHTML={{ __html: content }}
			/>
		</div>
	);
}

type IconGridItemsProps = {
	items: IconGridItemProps[];
	sectionRef: React.RefObject<HTMLDivElement>;
};

function IconGridItems({ items, sectionRef }: IconGridItemsProps) {
	const isBreakpointCrossed = useBreakpointCrossed(640);

	const isInView = useInView(sectionRef, {
		once: true,
		margin: "0px 0px -25% 0px",
	});

	// Todo - Duplicate
	const containerVariants = {
		hidden: {
			opacity: 0,
		},
		visible: {
			opacity: 1,
			transition: {
				staggerChildren: 0.1,
				opacity: { duration: 1 },
			},
		},
	};

	const childVariants = {
		hidden: {
			opacity: 0,
			y: 32,
		},
		visible: {
			opacity: 1,
			y: 0,
			transition: {
				duration: 1,
				ease: [0.22, 1, 0.36, 1],
			},
		},
	};

	if (items.length === 0) return null;

	if (isBreakpointCrossed) {
		return (
			<div className="relative">
				<Swiper slidesPerView={1.2} speed={600} spaceBetween={28} grabCursor className="w-full !overflow-visible">
					{items.map((item, index) => (
						<SwiperSlide key={`iconGridItem-${index}`} className="!h-auto">
							<IconGridItem {...item} />
						</SwiperSlide>
					))}
				</Swiper>

				{/* <div className="absolute inset-y-0 -right-5 z-10 aspect-[1/1] w-24 bg-gradient-to-l from-white" /> */}
			</div>
		);
	}

	return (
		<LazyMotion features={domAnimation}>
			<m.div variants={containerVariants} initial="hidden" animate={isInView ? "visible" : "hidden"} className="grid gap-5 sm:gap-6 mdx:grid-cols-3 mdx:gap-11">
				{items.map((item, index) => (
					<m.div key={`iconGridItem-${index}`} variants={childVariants}>
						<IconGridItem {...item} />
					</m.div>
				))}
			</m.div>
		</LazyMotion>
	);
}
