import highlightTextContent from "~/utils/highlightTextContent";
import { WpOptions } from "~/types/wp";
import WaterMark from "~/components/atoms/global/WaterMark";
import WpImage, { ImageProps } from "~/components/atoms/media/WpImage";
import LinkGroup from "~/components/molecules/LinkGroup";
import { LinkProps } from "~/components/atoms/links/Link";
import { LazyMotion, m, domAnimation, useScroll, useTransform, useSpring, useInView } from "motion/react";
import clsx from "clsx";
import React, { useMemo, useRef } from "react";

export default function CallToAction({
	options: { call_to_action },
	pageOptions,
}: {
	options: WpOptions;
	pageOptions: { footer_background_color: "white" | "black" };
}) {
	const ref = useRef<HTMLDivElement>(null);
	const isDark = pageOptions?.footer_background_color === "black" || !pageOptions;

	return (
		<section ref={ref} className={clsx("md:pt-8", isDark ? "bg-black" : "bg-white")}>
			<div className="container">
				<div
					className={clsx(
						"overflow-hidden rounded-md ring-1 ring-inset max-md:text-center",
						isDark ? "bg-gray-5 ring-gray-outline" : "bg-[#FAFAFA] ring-[#FAFAFA]"
					)}
				>
					<div className="flex max-md:flex-col md:items-center md:gap-x-10 xl:gap-x-[101px]">
						<Asset {...call_to_action} sectionRef={ref} />

						<TextCard {...call_to_action} sectionRef={ref} isDark={isDark} />
					</div>

					<FootNote {...call_to_action} isDark={isDark} />
				</div>
			</div>
		</section>
	);
}

type AssetProps = {
	image?: ImageProps;
	sectionRef: React.RefObject<HTMLDivElement>;
};

function Asset({ image, sectionRef }: AssetProps) {
	const { scrollYProgress } = useScroll({
		target: sectionRef,
		offset: ["start end", "end center"],
	});

	const springConfig = useMemo(
		() => ({
			stiffness: 130,
			damping: 30,
		}),
		[]
	);

	const assetX = useTransform(scrollYProgress, [0, 0.5], [-250, 0]);
	const smoothAssetX = useSpring(assetX, springConfig);

	if (!image?.url) return null;

	return (
		<LazyMotion features={domAnimation}>
			<m.div className="w-full shrink-0 md:max-w-[50%] xl:max-w-[618px]" style={{ x: smoothAssetX }}>
				<WpImage image={image} className="w-full" />
			</m.div>
		</LazyMotion>
	);
}

type TextCardProps = {
	heading?: string;
	links?: LinkProps[];
	sectionRef: React.RefObject<HTMLDivElement>;
	isDark?: boolean;
};

function TextCard({ heading, links = [], sectionRef, isDark = false }: TextCardProps) {
	const isInView = useInView(sectionRef, {
		once: true,
		margin: "0px 0px -50% 0px",
	});

	const containerVariants = {
		hidden: {
			opacity: 0,
		},
		visible: {
			opacity: 1,
			transition: {
				staggerChildren: 0.1,
				opacity: { duration: 1 },
			},
		},
	};

	const childVariants = {
		hidden: {
			opacity: 0,
			y: 32,
		},
		visible: {
			opacity: 1,
			y: 0,
			transition: {
				duration: 1,
				ease: [0.22, 1, 0.36, 1],
			},
		},
	};

	return (
		<LazyMotion features={domAnimation}>
			<m.div
				className="mt-8 flex flex-col max-md:order-first max-md:items-center md:mt-5 md:pr-6"
				variants={containerVariants}
				initial="hidden"
				animate={isInView ? "visible" : "hidden"}
			>
				<m.div variants={childVariants}>
					<div className="mb-6 self-center text-white md:mb-10 md:self-start">
						<WaterMark isDark={!isDark} />
					</div>
				</m.div>

				{heading && (
					<m.div variants={childVariants}>
						<h4
							className={clsx("text-h2 mb-6 max-w-[420px] max-md:px-4 max-2xs:text-[1.75rem] lg:mb-[52px]", isDark ? "text-white" : "text-black")}
							dangerouslySetInnerHTML={{ __html: heading }}
						/>
					</m.div>
				)}

				{links?.length > 0 && (
					<m.div variants={childVariants}>
						<LinkGroup links={links} />
					</m.div>
				)}
			</m.div>
		</LazyMotion>
	);
}

type FootNoteProps = {
	foot_note?: string;
	isDark?: boolean;
};

function FootNote({ foot_note = "", isDark = false }: FootNoteProps) {
	if (!foot_note) return null;

	return (
		<div
			className={clsx("text-15 border-t p-4 text-center", isDark ? "border-gray-outline text-gray-40" : "text-cta-overwrite border-[#EDEDED] text-gray-40")}
			dangerouslySetInnerHTML={{ __html: highlightTextContent(foot_note, clsx("font-medium", isDark ? "text-white" : "text-black")) }}
		/>
	);
}
