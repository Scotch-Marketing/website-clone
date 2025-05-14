import useBreakpointCrossed from "~/hooks/useBreakpointCrossed";
import highlightTextContent from "~/utils/highlightTextContent";
import { useSectionContext } from "~/components/molecules/Section";
import WpImage, { ImageProps } from "~/components/atoms/media/WpImage";
import Marquee from "react-fast-marquee";
import { motion, AnimatePresence, useInView } from "motion/react";
import clsx from "clsx";
import React, { useEffect, useRef, useState } from "react";

export type LogoBannerProps = {
	layout?: "default" | "stacked";
	heading?: string;
	logos?: {
		logo?: ImageProps;
	}[];
};

export default function LogoBanner({ layout = "default", heading = "", logos = [] }: LogoBannerProps) {
	const ref = useRef();
	const isBreakpointCrossed = useBreakpointCrossed(640);

	const layoutConfig = {
		default: {
			containerClass:
				"flex flex-col justify-between gap-6 pt-10 pb-6 sm:pb-10 sm:items-center sm:gap-10 md:pb-[2.125rem] md:pt-[2.875rem] lg:flex-row lg:gap-12",
			headingClass: "text-16-med shrink-0 text-center !leading-[1.1] !tracking-normal text-gray-40 sm:text-left",
			highlightClass: "text-white",
			gridClass: "px-8 lg:px-0",
		},
		stacked: {
			containerClass: "space-y-6 sm:space-y-10",
			headingClass: "text-15 text-center text-white/60",
			highlightClass: "text-white font-medium",
			gridClass: "px-8",
		},
	};

	const config = layoutConfig[layout];

	return (
		<div ref={ref} className={config.containerClass}>
			{heading && <div className={config.headingClass} dangerouslySetInnerHTML={{ __html: highlightTextContent(heading, config.highlightClass) }} />}

			{isBreakpointCrossed ? <LogoMarquee logos={logos} /> : <LogoGrid logos={logos} className={config.gridClass} containerRef={ref} />}
		</div>
	);
}

type LogosProps = {
	logos: {
		logo?: ImageProps;
	}[];
};

type LogoGridProps = LogosProps & {
	className?: string;
	containerRef?: React.RefObject<HTMLDivElement>;
};

function LogoGrid({ logos: partnerLogos = [], className = "", containerRef }: LogoGridProps) {
	const [currentSet, setCurrentSet] = useState(0);
	const [logos, setLogos] = useState(() => (partnerLogos.length > 6 ? [...partnerLogos].sort(() => 0.5 - Math.random()).slice(0, 6) : [...partnerLogos]));

	const isInView = useInView(containerRef, { once: false, amount: "all" });

	useEffect(() => {
		const updateLogos = () => {
			if (isInView) {
				setCurrentSet((prev) => prev + 1);

				if (partnerLogos.length > 6) {
					const randomLogos = [...partnerLogos].sort(() => 0.5 - Math.random()).slice(0, 6);
					setLogos(randomLogos);
				} else {
					const shuffledLogos = [...partnerLogos].sort(() => 0.5 - Math.random());
					setLogos(shuffledLogos);
				}
			}
		};

		const interval = setInterval(updateLogos, 6000);

		return () => {
			clearInterval(interval);
		};
	}, [isInView]);

	const containerVariants = {
		hidden: {},
		show: {
			transition: {
				staggerChildren: 0.08,
			},
		},
		exit: {
			transition: {
				staggerChildren: 0.08,
				staggerDirection: -1,
			},
		},
	};

	const itemVariants = {
		hidden: {
			opacity: 0,
			scale: 0.8,
			filter: "blur(5px)",
			transition: { duration: 0.4 },
		},
		show: {
			opacity: 1,
			scale: 1,
			filter: "blur(0px)",
			transition: { duration: 0.4 },
		},
		exit: {
			opacity: 0,
			scale: 0.8,
			filter: "blur(5px)",
			transition: { duration: 0.4 },
		},
	};

	return (
		<AnimatePresence mode="wait">
			<motion.div
				key={currentSet}
				className={clsx("flex items-center justify-center gap-x-12 lg:gap-x-[4.125rem]", className)}
				variants={containerVariants}
				initial="hidden"
				animate="show"
				exit="exit"
			>
				{logos.map(({ logo }, index) => (
					<motion.div key={`logo-${index}`} variants={itemVariants}>
						<WpImage image={logo} />
					</motion.div>
				))}
			</motion.div>
		</AnimatePresence>
	);
}

function LogoMarquee({ logos }: LogosProps) {
	const { backgroundColor: sectionBackgroundColor } = useSectionContext();

	return (
		<div className={clsx("logo-marquee", sectionBackgroundColor === "white" ? "before:from-white after:from-white" : "before:from-black after:from-black")}>
			<Marquee speed={40} gradient={false}>
				{[...logos, ...logos, ...logos]?.map(({ logo }, index) => (
					<div key={`logo-${index}`} className="mx-8">
						<WpImage image={logo} priority />
					</div>
				))}
			</Marquee>
		</div>
	);
}
