/* eslint-disable react-hooks/rules-of-hooks */

import { useScroll, motion, useTransform, useSpring } from "motion/react";
import { useMemo, useRef } from "react";
import clsx from "clsx";

function OldWay({ old_way }) {
	const ref = useRef<HTMLDivElement>(null);
	const { scrollYProgress } = useScroll({
		target: ref,
		offset: ["start end", "end center"],
	});

	const transformValues = {
		asset0: {
			x: [0, 100],
			y: [0, 50],
			rotate: [-10, 50],
			scale: [1, 1.2],
		},
		asset1: {
			x: [0, -95],
			y: [0, 75],
			rotate: [-10, -50],
			scale: [1, 1.15],
		},
		asset2: {
			x: [0, 105],
			y: [0, 25],
			rotate: [1.6, -40],
			scale: [1, 1.3],
		},
		asset3: {
			x: [0, 98],
			y: [0, 40],
			rotate: [4.7, 10],
			scale: [1, 1.25],
		},
		asset4: {
			x: [0, 102],
			y: [0, 60],
			rotate: [7.8, 40],
			scale: [1, 1.35],
		},
	};

	const springConfig = useMemo(
		() => ({
			stiffness: 100,
			damping: 30,
			restDelta: 0.001,
		}),
		[]
	);

	return (
		<div ref={ref} className="relative h-[150vh]">
			{Array.from({ length: 5 }).map((_, i) => {
				const assetKey = `asset${i}` as keyof typeof transformValues;
				const values = transformValues[assetKey];

				const end = i > 3 ? 1 : 0.8;
				const assetX = useTransform(scrollYProgress, [0, end], values.x);
				const assetY = useTransform(scrollYProgress, [0, end], values.y);
				const assetRotate = useTransform(scrollYProgress, [0, end], values.rotate);

				const smoothAssetX = useSpring(assetX, springConfig);
				const smoothAssetY = useSpring(assetY, springConfig);
				const smoothAssetRotate = useSpring(assetRotate, springConfig);

				return (
					<motion.div
						key={i}
						style={{
							x: smoothAssetX,
							y: smoothAssetY,
							rotate: smoothAssetRotate,
						}}
						className={clsx(
							"absolute w-full rounded-xl bg-[#1F1F1F]/60",
							i === 0 && "left-[-101px] top-[111px] aspect-[322/166] max-w-[322px]",
							i === 1 && "left-[-134px] top-[552px] aspect-[322/229] max-w-[322px]",
							i === 2 && "right-[99px] top-[18px] aspect-[268/103] max-w-[268px]",
							i === 3 && "right-[64px] top-[153px] aspect-[268/122] max-w-[268px]",
							i === 4 && "right-[-85px] top-[577px] aspect-[340/232] max-w-[340px]"
						)}
					/>
				);
			})}

			<div className="container sticky top-0 flex min-h-screen items-center">
				<div className="grid grid-cols-12 gap-x-6">
					<div className="col-span-12 mdx:col-span-7 mdx:col-start-3">
						<h3 className="mb-6 flex items-center gap-x-2.5 text-orange">
							<span className="size-[9px] rounded-full bg-orange" />
							<span className="text-15-med !leading-normal" dangerouslySetInnerHTML={{ __html: old_way?.heading }} />
						</h3>
						<div className="text-h4 content font-heading font-semibold !leading-[1.25] text-white/40" dangerouslySetInnerHTML={{ __html: old_way?.content }} />
					</div>
				</div>
			</div>
		</div>
	);
}

export default OldWay;
