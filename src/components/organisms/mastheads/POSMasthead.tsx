import useBreakpointCrossed from "~/hooks/useBreakpointCrossed";
import TextCard, { TextCardProps } from "~/components/molecules/TextCard";
import WpImage, { ImageProps } from "~/components/atoms/media/WpImage";
import { LazyMotion, m, domAnimation, useScroll, useTransform, useSpring } from "motion/react";
import React, { useRef, useMemo } from "react";

type POSMastheadProps = {
	text_card?: TextCardProps;
	left_image?: ImageProps;
	right_image?: ImageProps;
};

export default function POSMasthead({ text_card, left_image, right_image }: POSMastheadProps) {
	const ref = useRef<HTMLDivElement>(null);
	const isBreakpointCrossed = useBreakpointCrossed(1024);

	const springConfig = useMemo(
		() => ({
			stiffness: 90,
			damping: 40,
		}),
		[]
	);

	const { scrollYProgress } = useScroll({
		target: ref,
		offset: ["start center", "end center"],
	});

	const animationDistance = isBreakpointCrossed ? 12 : 50;

	const leftImageX = useTransform(scrollYProgress, [0, 1], [-animationDistance, 0]);
	const smoothLeftImageX = useSpring(leftImageX, springConfig);

	const rightImageX = useTransform(scrollYProgress, [0, 1], [animationDistance, 0]);
	const smoothRightImageX = useSpring(rightImageX, springConfig);

	return (
		<LazyMotion features={domAnimation}>
			<div className="lg:pb-14">
				<div className="relative z-10">
					<TextCard {...text_card} />
				</div>

				<div ref={ref} className="mt-6 flex items-end justify-end gap-x-8 sm:gap-x-16 md:-mt-16 lg:-mt-20 lg:gap-x-20 xl:-mt-[11.375rem] xl:gap-x-28 xl:pr-3">
					<m.div className="w-[17.625rem] sm:pb-4" style={{ x: smoothLeftImageX }}>
						<WpImage image={left_image} />
					</m.div>

					<m.div className="w-[36rem]" style={{ x: smoothRightImageX }}>
						<WpImage image={right_image} />
					</m.div>
				</div>
			</div>
		</LazyMotion>
	);
}
