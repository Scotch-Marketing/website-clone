/* eslint-disable react-hooks/rules-of-hooks */
import WpImage from "~/components/atoms/media/WpImage";
import { useScroll, m, useTransform, useSpring, LazyMotion, domAnimation } from "motion/react";
import { useMemo, useRef, useState, useEffect } from "react";
import { useWindowSize } from "hamo";
import useMeasure from "react-use-measure";

function NewWay({ new_way }) {
	const ref = useRef<HTMLDivElement>(null);
	const [top, setTop] = useState(0);
	const [initialX, setInitialX] = useState(-400);

	const { height: windowHeight, width: windowWidth } = useWindowSize();
	const [mediaRef, { height, width: imageWidth, x: imageX }] = useMeasure();

	useEffect(() => {
		if (windowHeight && height) {
			const newTop = windowHeight / 2 - height / 2;
			setTop(newTop);
		}

		if (windowWidth && imageWidth && typeof imageX === "number") {
			const targetCenterX = (windowWidth - imageWidth) / 2;
			const startOffsetX = imageX - targetCenterX;
			setInitialX(startOffsetX);
		}
	}, [windowHeight, height, windowWidth, imageWidth, imageX]);

	const { scrollYProgress } = useScroll({
		target: ref,
		offset: ["start center", "end end"],
	});

	const springConfig = useMemo(
		() => ({
			stiffness: 100,
			damping: 30,
			restDelta: 0.001,
		}),
		[]
	);
	const isMobile = windowWidth && windowWidth < 880;

	const assetX = useTransform(scrollYProgress, [0, 0.5], [isMobile ? 0 : -initialX, 0]);
	const smoothAssetX = useSpring(assetX, springConfig);

	const contentOpacity = useTransform(scrollYProgress, [0.2, 0.5], [isMobile ? 1 : 0, 1]);
	const smoothContentOpacity = useSpring(contentOpacity, springConfig);

	return (
		<LazyMotion features={domAnimation}>
			<div ref={ref} className="relative max-md:py-16 md:pb-36 lg:pb-[164px]">
				<div className="min-h-screen_ container mdx:flex mdx:items-center mdx:gap-[207px]">
					<m.div style={{ opacity: smoothContentOpacity }} className="w-full max-w-[410px] shrink-0 mdx:pt-[410px]">
						<h3 className="mb-4 flex items-center gap-x-2.5 text-orange">
							<span className="size-[9px] rounded-full bg-orange" />
							<span className="text-15-med !leading-normal" dangerouslySetInnerHTML={{ __html: new_way?.heading }} />
						</h3>

						<div className="text-h4 content font-heading font-semibold text-white" dangerouslySetInnerHTML={{ __html: new_way?.content }} />
						<div className="mt-10 space-y-8 md:space-y-[47px] mdx:mt-[84px]">
							{new_way?.list?.map((item, i) => {
								const itemProgress = useTransform(scrollYProgress, [0.4 + i * 0.1, 0.6 + i * 0.1], [isMobile ? 1 : 0, 1]);
								const itemY = useTransform(scrollYProgress, [0.4 + i * 0.1, 0.6 + i * 0.1], [isMobile ? 0 : 40, 0]);

								const smoothItemOpacity = useSpring(itemProgress, springConfig);
								const smoothItemY = useSpring(itemY, springConfig);

								return (
									<m.div
										key={`new-way-list-${i}`}
										style={{
											opacity: smoothItemOpacity,
											y: smoothItemY,
										}}
									>
										<div className="mb-[9px] flex items-center gap-x-[14px]">
											{item?.icon && <WpImage image={item?.icon} />}
											<h4 className="font-inter text-18-med">{item?.heading}</h4>
										</div>
										<div className="text-16 !leading-[1.5] !tracking-normal text-gray-80" dangerouslySetInnerHTML={{ __html: item?.content }} />
									</m.div>
								);
							})}
						</div>
					</m.div>

					<div ref={mediaRef} className="max-mdx:mt-10 mdx:sticky mdx:max-w-none mdx:flex-none" style={{ top }}>
						<m.div style={{ x: smoothAssetX }} className="w-full max-w-[900px] transform-gpu will-change-transform mdx:flex-none">
							<WpImage image={new_way?.image} />
						</m.div>
					</div>
				</div>
			</div>
		</LazyMotion>
	);
}

export default NewWay;
