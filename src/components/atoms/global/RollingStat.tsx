import { motion, useInView } from "motion/react";
import React, { useRef } from "react";

type RollingStatProps = {
	prefix?: string;
	stat: string;
	suffix?: string;
};

type RollingChar = {
	char: string;
	type: "prefix" | "stat" | "suffix";
};

export default function RollingStat({ prefix = "", stat = "", suffix = "" }: RollingStatProps) {
	const ref = useRef<HTMLDivElement>(null);
	const isInView = useInView(ref, { once: true, amount: "all" });

	const rollingChars: RollingChar[] = [
		...prefix.split("").map((char) => ({ char, type: "prefix" as const })),
		...stat.split("").map((char) => ({ char, type: "stat" as const })),
		...suffix.split("").map((char) => ({ char, type: "suffix" as const })),
	];

	return (
		<div ref={ref} className="inline-flex whitespace-nowrap">
			{rollingChars.map(({ char }, index) => {
				const sequenceLength = 3;

				const variants = {
					initial: {
						transform: `translateY(100%)`,
						opacity: 0,
					},
					animate: {
						transform: `translateY(-${sequenceLength * 100}%)`,
						opacity: 1,
						transition: {
							type: "spring",
							stiffness: 40,
							damping: 10,
							delay: index * 0.2,
						},
					},
				};

				return (
					<div key={index} className="relative overflow-y-clip">
						<motion.div variants={variants} animate={isInView ? "animate" : "initial"} className="absolute inset-0 flex flex-col will-change-transform">
							{Array.from({ length: sequenceLength }).map((_, seqIndex) => (
								<div key={`${index}-${seqIndex}`} dangerouslySetInnerHTML={{ __html: char }} />
							))}

							<div dangerouslySetInnerHTML={{ __html: char }} />
						</motion.div>

						<div dangerouslySetInnerHTML={{ __html: char }} className="opacity-0" />
					</div>
				);
			})}
		</div>
	);
}
