/* eslint-disable react-hooks/rules-of-hooks */
import useBreakpointCrossed from "~/hooks/useBreakpointCrossed";
import WpImage from "~/components/atoms/media/WpImage";
import clsx from "clsx";
import { useScroll, m, useTransform, useSpring, LazyMotion, domAnimation } from "motion/react";
import { useMemo, useRef } from "react";

function Pos({ products = [] }) {
	const ref = useRef<HTMLDivElement>(null);
	const isBreakpointCrossed = useBreakpointCrossed(1024);

	const { scrollYProgress } = useScroll({
		target: ref,
		offset: ["start end", "end end"],
	});

	const springConfig = useMemo(
		() => ({
			stiffness: 70,
			damping: 40,
			restDelta: 0.001,
			mass: 1.2,
		}),
		[]
	);

	const animationDistance = isBreakpointCrossed ? 20 : 50;

	const transformValues = {
		asset0: { x: [animationDistance, 0], rotate: [-8, 0] },
		asset1: { x: [-animationDistance, 0], rotate: [8, 0] },
	};

	if (!products.length) return null;

	return (
		<LazyMotion features={domAnimation}>
			<div ref={ref} className="mx-auto flex aspect-[1065/610] max-w-[1065px]" style={{ perspective: "1200px" }}>
				{products.map((product, i) => {
					const assetKey = `asset${i}` as keyof typeof transformValues;
					const values = transformValues[assetKey];

					const assetX = useTransform(scrollYProgress, [0, 1], values.x);
					const smoothAssetX = useSpring(assetX, springConfig);

					const assetRotateX = useTransform(scrollYProgress, [0, 1], values.rotate);
					const smoothAssetRotateX = useSpring(assetRotateX, springConfig);

					return (
						<m.div
							style={{
								x: smoothAssetX,
								rotateY: smoothAssetRotateX,
								translateZ: "0",
							}}
							key={`product-${i}`}
							className={clsx(
								"transform-3d w-full transform-gpu will-change-transform",
								i === 0 && "aspect-[563/610] max-w-[563px]",
								i === 1 && "aspect-[563/610] max-w-[563px]"
							)}
						>
							<WpImage image={product} className="will-change-transform" />
						</m.div>
					);
				})}
			</div>
		</LazyMotion>
	);
}

export default Pos;
