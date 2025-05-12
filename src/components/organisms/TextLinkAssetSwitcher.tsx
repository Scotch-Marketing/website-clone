import useBreakpointCrossed from "~/hooks/useBreakpointCrossed";
import Icon from "~/components/atoms/Icon";
import WpImage, { ImageProps } from "~/components/atoms/media/WpImage";
import { AnimatePresence, domAnimation, LazyMotion, m } from "motion/react";
import { Swiper, SwiperSlide } from "swiper/react";
import clsx from "clsx";
import React, { useState } from "react";
import type { Swiper as SwiperType } from "swiper";

import "swiper/css";

type TextLinkAssetSwitcherProps = {
	heading?: string;
	items?: {
		label?: string;
		image?: ImageProps;
	}[];
};

export default function TextLinkAssetSwitcher({ heading = "", items = [] }: TextLinkAssetSwitcherProps) {
	const [activeItem, setActiveItem] = useState<number>(0);
	const isMobile = useBreakpointCrossed(768);

	if (items.length === 0) return null;

	if (isMobile) {
		return (
			<div className="space-y-5">
				<div className="space-y-8">
					<h2 className="text-h4" dangerouslySetInnerHTML={{ __html: heading }} />

					<Swiper
						slidesPerView={1.2}
						speed={600}
						spaceBetween={20}
						grabCursor
						onSlideChange={(swiperInstance) => setActiveItem(swiperInstance.activeIndex)}
						className="w-full !overflow-visible"
					>
						{items.map(({ image }, index) => (
							<SwiperSlide key={`image-${index}`} className="!h-auto">
								<div className="overflow-hidden rounded-[0.625rem] bg-gray-5">
									<WpImage image={image} className="w-full" />
								</div>
							</SwiperSlide>
						))}
					</Swiper>
				</div>

				<LazyMotion features={domAnimation}>
					<AnimatePresence mode="popLayout" initial={false}>
						{items.map(
							({ label = "" }, index) =>
								label &&
								activeItem === index && (
									<m.div
										key={`label-${index}`}
										initial={{ opacity: 0, x: -10 }}
										animate={{ opacity: 1, x: 0 }}
										exit={{ opacity: 0, x: 10 }}
										transition={{
											type: "spring",
											stiffness: 250,
											damping: 40,
											mass: 0.6,
										}}
										className="text-center font-heading text-[0.9375rem] font-semibold leading-none tracking-[0.2px] text-gray-20 will-change-transform"
										dangerouslySetInnerHTML={{ __html: label }}
									/>
								)
						)}
					</AnimatePresence>
				</LazyMotion>
			</div>
		);
	}

	return (
		<div className="flex flex-col rounded-[0.625rem] bg-gray-5 md:flex-row">
			<div className="flex w-full shrink-0 flex-col justify-between gap-y-5 px-6 pt-6 md:w-1/3 md:gap-y-10 md:p-8 lg:p-14">
				<h2 className="text-h4 text-white" dangerouslySetInnerHTML={{ __html: heading }} />

				<ul className="space-y-2.5 lg:space-y-4">
					{items.map(({ label }, index) => (
						<li key={`navLabel-${index}`}>
							<button
								type="button"
								aria-label="Switch asset nav link"
								className="group inline-flex items-center gap-x-1.5"
								onClick={() => setActiveItem(index)}
							>
								{label && (
									<span
										className={clsx(
											"text-18 text-[#FCFCFC] transition-opacity duration-300 group-hover:opacity-75",
											activeItem === index ? "!opacity-100" : "opacity-50"
										)}
										dangerouslySetInnerHTML={{ __html: label }}
									/>
								)}

								<span
									className={clsx(
										"w-4 shrink-0 text-orange transition-[transform,opacity] duration-300 group-hover:translate-x-0 group-hover:opacity-100",
										activeItem === index ? "translate-x-0 opacity-100" : "-translate-x-0.5 opacity-0"
									)}
								>
									<Icon name="arrowRight" />
								</span>
							</button>
						</li>
					))}
				</ul>
			</div>

			<LazyMotion features={domAnimation}>
				<div className="flex flex-1 items-center">
					<AnimatePresence mode="popLayout">
						{items.map(
							({ image }, index) =>
								activeItem === index && (
									<m.div
										key={`asset-${index}`}
										initial={{ opacity: 0, x: -32 }}
										animate={{ opacity: 1, x: 0 }}
										exit={{ opacity: 0, x: 32 }}
										transition={{
											type: "spring",
											stiffness: 250,
											damping: 40,
											mass: 0.6,
										}}
										className="will-change-transform"
									>
										<WpImage image={image} />
									</m.div>
								)
						)}
					</AnimatePresence>
				</div>
			</LazyMotion>
		</div>
	);
}
