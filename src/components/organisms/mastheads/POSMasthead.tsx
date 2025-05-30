// import useBreakpointCrossed from "~/hooks/useBreakpointCrossed";
import TextCard, { TextCardProps } from "~/components/molecules/TextCard";
import Asset, { AssetProps } from "~/components/atoms/media/Asset";
import React from "react";

type POSMastheadProps = {
	text_card?: TextCardProps;
	asset?: AssetProps;
};

export default function POSMasthead({ text_card, asset }: POSMastheadProps) {
	// const ref = useRef<HTMLDivElement>(null);
	// const isBreakpointCrossed = useBreakpointCrossed(1024);

	// const springConfig = useMemo(
	// 	() => ({
	// 		stiffness: 90,
	// 		damping: 40,
	// 	}),
	// 	[]
	// );

	// const { scrollYProgress } = useScroll({
	// 	target: ref,
	// 	offset: ["start center", "end center"],
	// });

	// const animationDistance = isBreakpointCrossed ? 12 : 50;

	// const leftImageX = useTransform(scrollYProgress, [0, 1], [-animationDistance, 0]);
	// const smoothLeftImageX = useSpring(leftImageX, springConfig);

	// const rightImageX = useTransform(scrollYProgress, [0, 1], [animationDistance, 0]);
	// const smoothRightImageX = useSpring(rightImageX, springConfig);

	return (
		<div className="lg:grid">
			<div className="relative z-10 col-start-1 row-start-1">
				<TextCard {...text_card} />
			</div>

			<div className="col-start-1 row-start-1 mt-8 md:-mt-10 lg:mt-0 lg:translate-x-28 xl:-mt-6">
				<Asset {...asset} />
			</div>
		</div>
	);
}
