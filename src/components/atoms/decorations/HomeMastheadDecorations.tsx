import Image from "next/image";

import { m, useScroll, useSpring, useTransform, LazyMotion, domAnimation } from "motion/react";
import { useMemo, useRef } from "react";

function HomeMastheadDecorations() {
	const ref = useRef<HTMLDivElement>(null);

	const { scrollYProgress } = useScroll({
		target: ref,
		offset: ["start start", "end center"],
	});

	const springConfig = useMemo(
		() => ({
			stiffness: 100,
			damping: 30,
			restDelta: 0.001,
		}),
		[]
	);

	const leftX = useTransform(scrollYProgress, [0.2, 0.8], [0, 10]);
	const leftY = useTransform(scrollYProgress, [0.2, 0.8], [0, 500]);
	const leftRotate = useTransform(scrollYProgress, [0.2, 0.8], [0, -40]);

	const smoothLeftX = useSpring(leftX, springConfig);
	const smoothLeftY = useSpring(leftY, springConfig);
	const smoothLeftRotate = useSpring(leftRotate, springConfig);

	const rightX = useTransform(scrollYProgress, [0.2, 0.8], [0, -50]);
	const rightY = useTransform(scrollYProgress, [0.2, 0.8], [0, -600]);
	const rightRotate = useTransform(scrollYProgress, [0.2, 0.8], [0, -40]);

	const smoothRightX = useSpring(rightX, springConfig);
	const smoothRightY = useSpring(rightY, springConfig);
	const smoothRightRotate = useSpring(rightRotate, springConfig);

	return (
		<LazyMotion features={domAnimation}>
			<div ref={ref} className="pointer-events-none absolute inset-0 -z-10 overflow-hidden max-mdx:hidden">
				<m.div
					style={{ x: smoothLeftX, y: smoothLeftY, rotate: smoothLeftRotate }}
					className="absolute left-[10px] top-[332px] aspect-[564/846] w-full max-w-[400px] xl:max-w-[564px]"
				>
					<Image src="/images/home-left.png" alt="Home Masthead Decorations" fill sizes="(max-width: 1279px) 400px, 564px" />
				</m.div>
				<m.div
					style={{ x: smoothRightX, y: smoothRightY, rotate: smoothRightRotate }}
					className="absolute right-[-6px] top-[220px] aspect-[778/778] w-full max-w-[564px] xl:max-w-[778px]"
				>
					<Image src="/images/home-right.png" alt="Home Masthead Decorations" fill sizes="(max-width: 1279px) 564px, 778px" />
				</m.div>
			</div>
		</LazyMotion>
	);
}

export default HomeMastheadDecorations;
