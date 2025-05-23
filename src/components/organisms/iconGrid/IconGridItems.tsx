import useBreakpointCrossed from "~/hooks/useBreakpointCrossed";
import { useIconGridContext } from "~/components/organisms/iconGrid/IconGridContext";
import { IconGridItemsProps } from "~/components/organisms/iconGrid/types";
import IconGridItem from "~/components/organisms/iconGrid/IconGridItem";
import { domAnimation, LazyMotion, m, useInView } from "motion/react";
// import { Swiper, SwiperSlide } from "swiper/react";
import clsx from "clsx";
import React from "react";

import "swiper/css";

export default function IconGridItems({ items, inlineIcons = false, className = "" }: IconGridItemsProps) {
	// isAutoWidth = false
	const isBreakpointCrossed = useBreakpointCrossed(768);
	const { sectionRef } = useIconGridContext();

	const isInView = useInView(sectionRef, {
		once: true,
		amount: "all",
	});

	const containerVariants = {
		hidden: {
			opacity: 0,
		},
		visible: {
			opacity: 1,
			transition: {
				staggerChildren: 0.14,
				opacity: { duration: 1.2 },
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

	// Todo - DRY

	if (isBreakpointCrossed) {
		// return (
		// 	<Swiper slidesPerView={isAutoWidth ? "auto" : 1.2} speed={600} spaceBetween={isAutoWidth ? 48 : 28} grabCursor className="w-full !overflow-visible">
		// 		{items.map((item, index) => (
		// 			<SwiperSlide key={`iconGridItem-${index}`} className={clsx("!h-auto", isAutoWidth && "!w-auto")}>
		// 				<IconGridItem {...item} />
		// 			</SwiperSlide>
		// 		))}
		// 	</Swiper>
		// );

		return (
			<div className={clsx("grid gap-5 sm:gap-6 md:auto-cols-fr md:grid-flow-col md:gap-8 xl:gap-11", className)}>
				{items.map((item, index) => (
					<div key={`iconGridItem-${index}`}>
						<IconGridItem {...item} inlineIcon={inlineIcons} />
					</div>
				))}
			</div>
		);
	}

	return (
		<LazyMotion features={domAnimation}>
			<m.div
				variants={containerVariants}
				initial="hidden"
				animate={isInView ? "visible" : "hidden"}
				className={clsx("grid gap-5 sm:gap-6 md:auto-cols-fr md:grid-flow-col md:gap-8 xl:gap-11", className)}
			>
				{items.map((item, index) => (
					<m.div key={`iconGridItem-${index}`} variants={childVariants}>
						<IconGridItem {...item} inlineIcon={inlineIcons} />
					</m.div>
				))}
			</m.div>
		</LazyMotion>
	);
}
