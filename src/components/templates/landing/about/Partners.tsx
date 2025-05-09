import useBreakpointCrossed from "~/hooks/useBreakpointCrossed";
import { getSectionColors, getSectionPaddingClasses, useSectionContext } from "~/components/molecules/Section";
import WpImage, { ImageProps } from "~/components/atoms/media/WpImage";
import Marquee from "react-fast-marquee";
import { motion, AnimatePresence, useInView } from "motion/react";
import clsx from "clsx";
import React, { useEffect, useRef, useState } from "react";

export type PartnersProps = {
	heading?: string;
	logos?: {
		logo?: ImageProps;
	}[];
};

export default function Partners({ heading = "", logos: partnerLogos = [] }: PartnersProps) {
	const [currentSet, setCurrentSet] = useState(0);
	const [logos, setLogos] = useState(() => (partnerLogos.length > 6 ? [...partnerLogos].sort(() => 0.5 - Math.random()).slice(0, 6) : [...partnerLogos]));

	const ref = useRef();
	const isInView = useInView(ref, { once: false, amount: "all" });

	const isBreakpointCrossed = useBreakpointCrossed(640);
	const { backgroundColor: sectionBackgroundColor } = useSectionContext();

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
		<section className={clsx(getSectionColors("black"), getSectionPaddingClasses({ paddingTop: "extraLarge", paddingBottom: "extraLarge" }))}>
			<div className="container">
				<div ref={ref} className="space-y-6 sm:space-y-10">
					{heading && <div className="text-15 text-center text-white/60" dangerouslySetInnerHTML={{ __html: heading }} />}

					{isBreakpointCrossed ? (
						<div
							className={clsx("logo-marquee", sectionBackgroundColor === "white" ? "before:from-white after:from-white" : "before:from-black after:from-black")}
						>
							<Marquee speed={40} gradient={false}>
								{[...logos, ...logos, ...logos]?.map(({ logo }, index) => (
									<div key={`logo-${index}`} className="mx-8">
										<WpImage image={logo} priority />
									</div>
								))}
							</Marquee>
						</div>
					) : (
						<AnimatePresence mode="wait">
							<motion.div
								key={currentSet}
								className="flex items-center justify-center gap-x-12 px-8 lg:gap-x-[4.125rem]"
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
					)}
				</div>
			</div>
		</section>
	);
}
