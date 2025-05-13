import useBreakpointCrossed from "~/hooks/useBreakpointCrossed";
import highlightTextContent from "~/utils/highlightTextContent";
import { getSectionColors, getSectionPaddingClasses } from "~/components/molecules/Section";
import WpImage from "~/components/atoms/media/WpImage";
import DotLabel from "~/components/atoms/global/DotLabel";
import { domAnimation, LazyMotion, m, useScroll, useSpring, useTransform } from "motion/react";
import clsx from "clsx";
import React, { useMemo, useRef } from "react";

export type OurStoryProps = {
	label?: string;
	heading?: string;
	story_blocks?: StoryBlockProps[];
};

export default function OurStory({ label = "", heading = "", story_blocks = [] }: OurStoryProps) {
	const ref = useRef<HTMLDivElement>(null);

	const springConfig = useMemo(
		() => ({
			stiffness: 90,
			damping: 40,
		}),
		[]
	);

	const { scrollYProgress } = useScroll({
		target: ref,
		offset: ["center end", "center center"],
	});

	const leftImageX = useSpring(useTransform(scrollYProgress, [0, 1], [-64, 0]), springConfig);
	const leftImageRotate = useSpring(useTransform(scrollYProgress, [0, 1], [-2, 0]), springConfig);

	const rightImageX = useSpring(useTransform(scrollYProgress, [0, 1], [64, 0]), springConfig);
	const rightImageRotate = useSpring(useTransform(scrollYProgress, [0, 1], [2, 0]), springConfig);

	return (
		<section className={clsx("overflow-hidden", getSectionColors("black"), getSectionPaddingClasses({ paddingTop: "large", paddingBottom: "none" }))}>
			<div className="container">
				<div ref={ref} className={clsx("relative w-full border-b border-[#4D4D4D]", getSectionPaddingClasses({ paddingTop: "none", paddingBottom: "large" }))}>
					<div className="relative z-10 mx-auto w-full max-w-[27.5rem]">
						{label && <DotLabel label={label} />}

						{heading && <h2 className="text-h5 mt-5 lg:mt-[2.375rem]" dangerouslySetInnerHTML={{ __html: heading }} />}

						{story_blocks?.length > 0 && (
							<div className="mt-6 space-y-6 sm:mt-10 sm:space-y-7 lg:mt-[3.75rem] lg:space-y-9">
								{story_blocks?.map(({ story_block }, index) => <StoryBlock key={`storyBlock-${index}`} story_block={story_block} />)}
							</div>
						)}
					</div>

					<LazyMotion features={domAnimation}>
						<m.div className="absolute -top-14 left-0 aspect-[256/410] w-64 max-lg:hidden xl:-left-20" style={{ x: leftImageX, rotate: leftImageRotate }}>
							<WpImage image={{ url: "/images/about-bottle-left.png", alt: "About Bottle Left" }} fill />
						</m.div>

						<m.div
							className="absolute -right-16 bottom-16 aspect-[424/480] w-[26.5rem] max-lg:hidden xl:-right-44"
							style={{ x: rightImageX, rotate: rightImageRotate }}
						>
							<WpImage image={{ url: "/images/about-bottle-right.png", alt: "About Bottle Right" }} fill />
						</m.div>
					</LazyMotion>
				</div>
			</div>
		</section>
	);
}

type StoryBlockProps = {
	story_block?: string;
};

function StoryBlock({ story_block }: StoryBlockProps) {
	const ref = useRef<HTMLDivElement>(null);

	const isBreakpointCrossed = useBreakpointCrossed(640);

	const { scrollYProgress } = useScroll({
		target: ref,
		offset: ["start end", "start center"],
	});

	const springConfig = useMemo(
		() => ({
			stiffness: 130,
			damping: 30,
		}),
		[]
	);

	const storyBlockY = useTransform(scrollYProgress, [0, 1], [isBreakpointCrossed ? 40 : 64, 0]);
	const smoothStoryBlockY = useSpring(storyBlockY, springConfig);

	const storyBlockOpacity = useTransform(scrollYProgress, [0, 1], [0, 1]);
	const smoothStoryBlockOpacity = useSpring(storyBlockOpacity, springConfig);

	return (
		<LazyMotion features={domAnimation}>
			<m.div
				ref={ref}
				className="text-20 !leading-[1.45] text-white/60"
				dangerouslySetInnerHTML={{ __html: highlightTextContent(story_block, "text-white") }}
				style={{ y: smoothStoryBlockY, opacity: smoothStoryBlockOpacity }}
			/>
		</LazyMotion>
	);
}
