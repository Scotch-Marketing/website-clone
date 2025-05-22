/* eslint-disable react-hooks/rules-of-hooks */

import WpImage from "~/components/atoms/media/WpImage";
import { useScroll, m, useTransform, useSpring, LazyMotion, domAnimation } from "motion/react";
import { useMemo, useRef } from "react";
import clsx from "clsx";

function OldWay({ old_way }) {
	const ref = useRef<HTMLDivElement>(null);
	const { scrollYProgress } = useScroll({
		target: ref,
		offset: ["start center", "end start"],
	});

	const transformValues = {
		asset0: {
			x: [0, -250],
			y: [0, -150],
			rotate: [4, 50],
			scale: [1, 0.85],
		},
		asset1: {
			x: [0, -190],
			y: [0, -100],
			rotate: [0, -10],
			scale: [1, 1.15],
		},
		asset2: {
			x: [0, -255],
			y: [0, -150],
			rotate: [1.85, -40],
			scale: [1, 0.9],
		},
		asset3: {
			x: [0, 350],
			y: [0, -40],
			rotate: [0, 20],
			scale: [1, 0.75],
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
		<LazyMotion features={domAnimation}>
			<div ref={ref}>
				<div className="relative md:sticky md:top-0">
					{/* min-h-screen md:h-[150vh] */}
					{old_way?.product_shots.slice(0, 4).map((shot, i) => {
						const assetKey = `asset${i}` as keyof typeof transformValues;
						const values = transformValues[assetKey];

						const assetX = useTransform(scrollYProgress, [0, 1], values.x);
						const assetY = useTransform(scrollYProgress, [0, 1], values.y);
						const assetRotate = useTransform(scrollYProgress, [0, 1], values.rotate);

						const smoothAssetX = useSpring(assetX, springConfig);
						const smoothAssetY = useSpring(assetY, springConfig);
						const smoothAssetRotate = useSpring(assetRotate, springConfig);

						return (
							<m.div
								key={`shot-${i}`}
								style={{
									x: smoothAssetX,
									y: smoothAssetY,
									rotate: smoothAssetRotate,
								}}
								className={clsx(
									"absolute w-full transform-gpu will-change-transform max-md:hidden",
									i === 0 && "left-[9px] top-[101px] aspect-[247/274] max-w-[180px] lg:max-w-[247px]",
									i === 1 && "left-[16px] top-[402px] aspect-[187/113] max-w-[130px] lg:max-w-[187px]",
									i === 2 && "left-[-21px] top-[558px] aspect-[249/272] max-w-[180px] max-lg:hidden lg:max-w-[249px]",
									i === 3 && "right-[-72px] top-[9px] aspect-[412/809] max-w-[200px] lg:max-w-[412px]"
								)}
							>
								<WpImage image={shot} className="w-full" />
							</m.div>
						);
					})}

					<div className="container flex items-center max-md:pb-10 max-md:pt-6 md:sticky md:top-0 md:min-h-screen">
						<div className="mx-auto grid grid-cols-12 gap-x-6 md:max-w-[70%] mdx:max-w-full">
							<div className="col-span-12 mdx:col-span-7 mdx:col-start-3">
								<div className="mb-6 flex items-center gap-x-2.5 text-orange">
									<span className="size-[9px] rounded-full bg-orange" />
									<span className="text-15-med" dangerouslySetInnerHTML={{ __html: old_way?.heading }} />
								</div>

								<div
									className="text-h5 content font-heading font-semibold !leading-[1.25] text-white/40"
									dangerouslySetInnerHTML={{ __html: old_way?.content }}
								/>
							</div>
						</div>
					</div>
				</div>

				{/* mobile_product_shots */}
				<div className="relative isolate aspect-[1/1] md:hidden">
					{old_way?.mobile_product_shots.slice(0, 2).map((shot, i) => (
						<div
							key={`mobile-shot-${i}`}
							className={clsx(
								"absolute w-full",
								i === 0 && "left-0 top-[11px] aspect-[375/911] max-w-[40%] sm:max-w-[187px]",
								i === 1 && "right-0 top-[2px] aspect-[462/1122] max-w-[45%] sm:max-w-[231px]"
							)}
						>
							<WpImage image={shot} className="w-full" />
						</div>
					))}
				</div>
			</div>
		</LazyMotion>
	);
}

export default OldWay;
