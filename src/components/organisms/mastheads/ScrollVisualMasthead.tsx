import useBreakpointCrossed from "~/hooks/useBreakpointCrossed";
import TextCard, { TextCardProps } from "~/components/molecules/TextCard";
import Asset, { AssetProps } from "~/components/atoms/media/Asset";
import WpImage, { ImageProps } from "~/components/atoms/media/WpImage";
import { LazyMotion, m, domAnimation, useScroll, useTransform, useSpring } from "motion/react";
import React, { useRef, useMemo } from "react";

type ScrollVisualMastheadProps = {
	text_card?: TextCardProps;
	primary_asset?: AssetProps;
	scroll_in_images?: ScrollInImagesProps;
};

export default function ScrollVisualMasthead({ text_card, primary_asset, scroll_in_images = {} }: ScrollVisualMastheadProps) {
	const textCardRef = useRef<HTMLDivElement>(null);

	const springConfig = useMemo(
		() => ({
			stiffness: 130,
			damping: 30,
		}),
		[]
	);

	return (
		<div className="relative mx-auto flex w-full max-w-[51.375rem] flex-col items-center">
			<div className="relative z-10 space-y-14 md:space-y-16 lg:space-y-[8.25rem]">
				<div ref={textCardRef}>
					<TextCard {...text_card} />
				</div>

				<PrimaryAsset primary_asset={primary_asset} springConfig={springConfig} />
			</div>

			<ScrollInImages {...scroll_in_images} textCardRef={textCardRef} springConfig={springConfig} />
		</div>
	);
}

type PrimaryAssetProps = {
	primary_asset?: ScrollVisualMastheadProps["primary_asset"];
	springConfig?: ReturnType<typeof useMemo>;
};

function PrimaryAsset({ primary_asset, springConfig }: PrimaryAssetProps) {
	const primaryAssetRef = useRef<HTMLDivElement>(null);

	const { scrollYProgress } = useScroll({
		target: primaryAssetRef,
		offset: ["start center", "end center"],
	});

	const assetRotateX = useTransform(scrollYProgress, [0, 0.5], [-10, 0]);
	const smoothAssetRotateX = useSpring(assetRotateX, springConfig);

	return (
		<div ref={primaryAssetRef} className="will-change-transform">
			{/* style={{ perspective: "800px" }} */}
			<LazyMotion features={domAnimation}>
				<m.div>
					{/* style={{ rotateX: smoothAssetRotateX }} */}
					<Asset {...primary_asset} />
				</m.div>
			</LazyMotion>
		</div>
	);
}

type ScrollInImagesProps = {
	top_left_image?: ImageProps;
	top_right_image?: ImageProps;
	bottom_left_image?: ImageProps;
	bottom_right_image?: ImageProps;
	textCardRef?: React.RefObject<HTMLDivElement>;
	springConfig?: ReturnType<typeof useMemo>;
};

function ScrollInImages({ top_left_image, top_right_image, bottom_left_image, bottom_right_image, textCardRef, springConfig }: ScrollInImagesProps) {
	const hasImage = (image: ImageProps) => image?.url;

	const isBreakpointCrossed = useBreakpointCrossed(640);

	const { scrollYProgress } = useScroll({
		target: textCardRef,
		offset: ["start 20%", "end start"],
	});

	const animationDistance = isBreakpointCrossed ? 40 : 100;

	const transformValues = {
		topLeft: { x: [0, -animationDistance], y: [0, -animationDistance], rotate: [0, -8], opacity: [1, 0] },
		topRight: { x: [0, animationDistance], y: [0, -animationDistance], rotate: [0, -8], opacity: [1, 0] },
		bottomLeft: { x: [0, -animationDistance], y: [0, animationDistance], rotate: [0, 8], opacity: [1, 0] },
		bottomRight: { x: [0, animationDistance], y: [0, animationDistance], rotate: [0, -8], opacity: [1, 0] },
	};

	const topLeftX = useSpring(useTransform(scrollYProgress, [0, 1], transformValues.topLeft.x), springConfig);
	const topLeftY = useSpring(useTransform(scrollYProgress, [0, 1], transformValues.topLeft.y), springConfig);
	const topLeftRotate = useSpring(useTransform(scrollYProgress, [0, 1], transformValues.topLeft.rotate), springConfig);
	const topLeftOpacity = useSpring(useTransform(scrollYProgress, [0, 1], transformValues.topLeft.opacity), springConfig);

	const topRightX = useSpring(useTransform(scrollYProgress, [0, 1], transformValues.topRight.x), springConfig);
	const topRightY = useSpring(useTransform(scrollYProgress, [0, 1], transformValues.topRight.y), springConfig);
	const topRightRotate = useSpring(useTransform(scrollYProgress, [0, 1], transformValues.topRight.rotate), springConfig);
	const topRightOpacity = useSpring(useTransform(scrollYProgress, [0, 1], transformValues.topRight.opacity), springConfig);

	const bottomLeftX = useSpring(useTransform(scrollYProgress, [0, 1], transformValues.bottomLeft.x), springConfig);
	const bottomLeftY = useSpring(useTransform(scrollYProgress, [0, 1], transformValues.bottomLeft.y), springConfig);
	const bottomLeftRotate = useSpring(useTransform(scrollYProgress, [0, 1], transformValues.bottomLeft.rotate), springConfig);
	const bottomLeftOpacity = useSpring(useTransform(scrollYProgress, [0, 1], transformValues.bottomLeft.opacity), springConfig);

	const bottomRightX = useSpring(useTransform(scrollYProgress, [0, 1], transformValues.bottomRight.x), springConfig);
	const bottomRightY = useSpring(useTransform(scrollYProgress, [0, 1], transformValues.bottomRight.y), springConfig);
	const bottomRightRotate = useSpring(useTransform(scrollYProgress, [0, 1], transformValues.bottomRight.rotate), springConfig);
	const bottomRightOpacity = useSpring(useTransform(scrollYProgress, [0, 1], transformValues.bottomRight.opacity), springConfig);

	return (
		<LazyMotion features={domAnimation}>
			<div className="max-lg:opacity-50">
				{hasImage(top_left_image) && (
					<m.div
						className="absolute -left-28 -top-[4.5rem] max-w-[14rem] lg:top-5 xl:-left-44"
						style={{ x: topLeftX, y: topLeftY, rotate: topLeftRotate, opacity: topLeftOpacity }}
					>
						<WpImage image={top_left_image} className="max-sm:scale-[0.7]" />
					</m.div>
				)}
				{hasImage(top_right_image) && (
					<m.div
						className="absolute -right-64 -top-56 max-w-[26.25rem] xl:-right-72"
						style={{ x: topRightX, y: topRightY, rotate: topRightRotate, opacity: topRightOpacity }}
					>
						<WpImage image={top_right_image} className="max-sm:scale-[0.7]" />
					</m.div>
				)}
				{hasImage(bottom_left_image) && (
					<m.div
						className="absolute -left-52 top-48 max-w-[24.375rem] lg:top-[17.25rem] xl:-left-56"
						style={{ x: bottomLeftX, y: bottomLeftY, rotate: bottomLeftRotate, opacity: bottomLeftOpacity }}
					>
						<WpImage image={bottom_left_image} className="max-sm:scale-[0.7]" />
					</m.div>
				)}
				{hasImage(bottom_right_image) && (
					<m.div
						className="absolute -right-52 top-56 max-w-[18.75rem] lg:top-[18.5rem] xl:-right-44"
						style={{ x: bottomRightX, y: bottomRightY, rotate: bottomRightRotate, opacity: bottomRightOpacity }}
					>
						<WpImage image={bottom_right_image} className="max-sm:scale-[0.7]" />
					</m.div>
				)}
			</div>
		</LazyMotion>
	);
}
