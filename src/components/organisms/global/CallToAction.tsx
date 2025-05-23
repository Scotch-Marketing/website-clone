import { GlobalContext } from "~/utils/context";
import highlightTextContent from "~/utils/highlightTextContent";
import WaterMark from "~/components/atoms/global/WaterMark";
import WpImage, { ImageProps } from "~/components/atoms/media/WpImage";
import LinkGroup from "~/components/molecules/LinkGroup";
import { LinkProps } from "~/components/atoms/links/Link";
import { LazyMotion, m, domAnimation, useScroll, useTransform, useSpring, useInView } from "motion/react";
import clsx from "clsx";
import React, { useContext, useMemo, useRef } from "react";

export default function CallToAction({ isDark }: { isDark: boolean }) {
	const [context] = useContext(GlobalContext);
	const { options = {}, page = {} } = context || {};
	const { call_to_action = {} } = options;
	const { page_options = {} } = page;
	const { override_call_to_action = false, call_to_action: overridden_call_to_action = { foot_note: "" } } = page_options;

	const ref = useRef();

	return (
		<section ref={ref} className={clsx("md:pt-8", isDark ? "bg-black" : "bg-white")}>
			<div className="container">
				<div className={clsx("overflow-hidden rounded-md border", isDark ? "border-gray-10 bg-gray-5" : "border-gray-lightest bg-gray-lightest")}>
					<div className="flex flex-col-reverse items-center md:flex-row">
						<Asset {...call_to_action} sectionRef={ref} className="w-full shrink-0 md:w-[51%] xl:max-w-[38.625rem]" isDark={isDark} />

						<TextCard {...call_to_action} className="flex-1" isDark={isDark} />
					</div>

					{/* <FootNote {...call_to_action} isDark={isDark} overriddenFootnote={override_call_to_action && overridden_call_to_action?.foot_note} /> */}
				</div>
			</div>
		</section>
	);
}

type AssetProps = {
	image?: ImageProps;
	sectionRef: React.RefObject<HTMLDivElement>;
	className?: string;
	isDark?: boolean;
};

function Asset({ image, sectionRef, className = "", isDark = false }: AssetProps) {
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

	const assetX = useTransform(scrollYProgress, [0, 0.5], [-150, 0]);
	const smoothAssetX = useSpring(assetX, springConfig);

	if (!image?.url) return null;

	return (
		<LazyMotion features={domAnimation}>
			<div className={clsx(isDark ? "bg-black" : "max-md:bg-gray-100", className)}>
				<m.div className="max-md:!transform-none" style={{ x: smoothAssetX }}>
					<WpImage image={image} className="w-full" />
				</m.div>
			</div>
		</LazyMotion>
	);
}

type TextCardProps = {
	heading?: string;
	links?: LinkProps[];
	className?: string;
	isDark?: boolean;
};

function TextCard({ heading, links = [], className = "", isDark = false }: TextCardProps) {
	const textCardRef = useRef<HTMLDivElement>(null);

	const isInView = useInView(textCardRef, {
		once: false,
		amount: 0.8,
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
		exit: {
			opacity: 0,
			transition: {
				// staggerChildren: 0.1,
				// staggerDirection: -1,
				opacity: { duration: 0.3 },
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
		exit: {
			opacity: 0,
			y: 32,
			transition: {
				duration: 1,
				ease: [0.22, 1, 0.36, 1],
			},
		},
	};

	return (
		<LazyMotion features={domAnimation}>
			<m.div
				ref={textCardRef}
				className={clsx("flex justify-center px-6 py-8 sm:p-8 lg:p-10", className)}
				variants={containerVariants}
				initial="hidden"
				animate={isInView ? "visible" : "exit"}
			>
				<div className="flex w-full max-w-[26.25rem] flex-col items-center text-center md:items-start md:text-left">
					<m.div className="mb-6 w-9 lg:mb-11" variants={childVariants}>
						<WaterMark isDark={!isDark} />
					</m.div>

					{heading && (
						<m.h4
							className={clsx("text-h3 mb-6 max-md:text-balance lg:mb-[3.25rem]", isDark ? "text-white" : "text-black")}
							dangerouslySetInnerHTML={{ __html: heading }}
							variants={childVariants}
						/>
					)}

					{links?.length > 0 && (
						<m.div variants={childVariants}>
							<LinkGroup links={links} />
						</m.div>
					)}
				</div>
			</m.div>
		</LazyMotion>
	);
}

type FootNoteProps = {
	foot_note?: string;
	isDark?: boolean;
	overriddenFootnote?: string;
};

function FootNote({ foot_note = "", isDark = false, overriddenFootnote = "" }: FootNoteProps) {
	if (!overriddenFootnote && !foot_note) return null;

	return (
		<div
			className={clsx("text-15 border-t p-4 text-center", isDark ? "border-gray-outline text-gray-40" : "text-cta-overwrite border-[#EDEDED] text-gray-40")}
			dangerouslySetInnerHTML={{
				__html: highlightTextContent(overriddenFootnote || foot_note, clsx("font-medium max-md:block", isDark ? "text-white" : "text-black")),
			}}
		/>
	);
}
