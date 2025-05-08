import useBreakpointCrossed from "~/hooks/useBreakpointCrossed";
import highlightTextContent from "~/utils/highlightTextContent";
import { getSectionColors, getSectionPaddingClasses } from "~/components/molecules/Section";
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
	return (
		<section className={clsx(getSectionColors("black"), getSectionPaddingClasses({ paddingTop: "large", paddingBottom: "none" }))}>
			<div className="container">
				<div className={clsx("w-full border-b border-[#4D4D4D]", getSectionPaddingClasses({ paddingTop: "none", paddingBottom: "large" }))}>
					<div className="mx-auto w-full max-w-[27.5rem]">
						{label && <DotLabel label={label} />}

						{heading && <h2 className="text-h5 mt-5 lg:mt-[2.375rem]" dangerouslySetInnerHTML={{ __html: heading }} />}

						{story_blocks?.length > 0 && (
							<div className="mt-6 space-y-6 sm:mt-10 sm:space-y-7 lg:mt-[3.75rem] lg:space-y-9">
								{story_blocks?.map(({ story_block }, index) => <StoryBlock key={`storyBlock-${index}`} story_block={story_block} />)}
							</div>
						)}
					</div>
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
