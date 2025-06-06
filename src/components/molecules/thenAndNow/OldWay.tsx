/* eslint-disable react-hooks/rules-of-hooks */

import WpImage from "~/components/atoms/media/WpImage";
import { useScroll, m, useTransform, useSpring, LazyMotion, domAnimation, MotionValue } from "motion/react";
import React, { useMemo, useRef } from "react";
import clsx from "clsx";

export default function OldWay({ old_way }) {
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
								"absolute w-full transform-gpu will-change-transform max-lg:hidden",
								i === 0 && "-left-24 top-[101px] aspect-[247/274] max-w-[180px] lg:max-w-[247px] 2xl:left-[9px]",
								i === 1 && "-left-20 top-[402px] aspect-[187/113] max-w-[130px] lg:max-w-[187px] 2xl:left-[16px]",
								i === 2 && "-left-24 top-[558px] aspect-[249/272] max-w-[180px] max-lg:hidden lg:max-w-[249px] 2xl:left-[-21px]",
								i === 3 && "-right-36 top-[9px] aspect-[412/809] max-w-[200px] lg:max-w-[412px] 2xl:right-[-72px]"
							)}
						>
							<WpImage image={shot} className="w-full" />
						</m.div>
					);
				})}

				<div className="container flex items-center max-lg:pb-10 max-lg:pt-6 lg:min-h-screen">
					<div className="mx-auto grid grid-cols-12 gap-x-6 lg:max-w-full">
						<div className="col-span-12 lg:col-span-7 lg:col-start-3">
							<div className="mb-6 flex items-center gap-x-2.5 text-orange">
								<span className="size-[0.5625rem] rounded-full bg-orange" />
								<span className="text-15-med" dangerouslySetInnerHTML={{ __html: old_way?.heading }} />
							</div>

							<WordSplitter content={old_way?.content} className="text-h5 content font-heading font-semibold !leading-[1.25] text-white/40" />
						</div>
					</div>
				</div>
			</div>

			{/* Mobile Product Shots */}
			<div className="relative isolate aspect-[1/1] lg:hidden">
				{old_way?.mobile_product_shots.slice(0, 2).map((shot, i) => (
					<div
						key={`mobile-shot-${i}`}
						className={clsx(
							"absolute w-full",
							i === 0 && "left-0 top-[11px] aspect-[375/911] max-w-[40%] sm:max-w-[187px] md:max-w-[250px]",
							i === 1 && "right-0 top-[2px] aspect-[462/1122] max-w-[45%] sm:max-w-[231px] md:max-w-[300px]"
						)}
					>
						<WpImage image={shot} className="w-full" />
					</div>
				))}
			</div>
		</LazyMotion>
	);
}

type AnimatedWordProps = {
	word: string;
	index: number;
	scrollYProgress: MotionValue<number>;
};

function AnimatedWord({ word, index, scrollYProgress }: AnimatedWordProps) {
	const threshold = index * 0.05;
	const opacity = useTransform(scrollYProgress, [threshold, Math.min(threshold + 0.2, 1)], [0.4, 1]);

	const opacitySpring = useSpring(opacity, {
		stiffness: 80,
		damping: 30,
		mass: 1,
	});

	return (
		<m.span
			style={{
				opacity: opacitySpring,
			}}
			className="inline-block text-white"
		>
			{word}
		</m.span>
	);
}

type WordSplitterProps = {
	content: string;
	className?: string;
};

// Todo - Better way of doing this?

function WordSplitter({ content = "", className = "" }: WordSplitterProps) {
	if (!content) return null;

	const ref = useRef<HTMLDivElement>(null);

	const { scrollYProgress } = useScroll({
		target: ref,
		offset: ["start end", "end start"],
	});

	const processParagraph = (text: string) => {
		const parts = text.split(/(\|[^|]+\|)/);
		let wordIndex = 0;

		return parts.map((part, i) => {
			if (part.startsWith("|") && part.endsWith("|")) {
				// This is highlighted text that gets animated
				const highlightedText = part.slice(1, -1);
				return (
					<span key={`highlight-${i}`} className="text-white">
						{highlightedText.split(/(\s+)/).map((word, wIndex) => {
							if (word.trim() === "") {
								return word;
							}
							const currentWordIndex = wordIndex;
							wordIndex += 1;
							return <AnimatedWord key={`word-${i}-${wIndex}`} word={word} index={currentWordIndex} scrollYProgress={scrollYProgress} />;
						})}
					</span>
				);
			}
			// This is regular text that stays static
			return <span key={`static-${i}`}>{part}</span>;
		});
	};

	const paragraphs = content.split("\n").filter((p) => p.trim());

	return (
		<div ref={ref} className={className}>
			{paragraphs.map((paragraph, pIndex) => (
				<p key={`p-${pIndex}`}>{processParagraph(paragraph)}</p>
			))}
		</div>
	);
}
