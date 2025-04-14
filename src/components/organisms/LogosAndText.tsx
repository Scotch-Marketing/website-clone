import WpImage from "~/components/atoms/media/WpImage";
import useAutoSlider from "~/hooks/useAutoSlider";
import { m, useInView, LazyMotion, domAnimation } from "motion/react";
import { memo, useRef } from "react";

const LogosAndText = memo(({ heading, logos }: { heading: string; logos: { first_logo: any; second_logo: any }[] }) => (
	<div className="mx-auto flex max-w-[1210px] items-center justify-between gap-x-4 gap-y-6 max-md:flex-col mdx:pb-[34px] mdx:pt-[34px]">
		<h2 className="text-16-med text-gray-40 max-md:text-balance max-md:text-center max-md:leading-normal" dangerouslySetInnerHTML={{ __html: heading }} />
		<div className="flex max-w-[476px] flex-1 gap-x-4">{logos?.map((logo, index) => <LogoWrapper key={`logo-${index}`} {...logo} index={index} />)}</div>
	</div>
));

const LogoWrapper = memo(({ first_logo, second_logo, index }: { first_logo: any; second_logo: any; index: number }) => {
	const staggerDelay = index * 0.1;
	const ref = useRef(null);
	const isInView = useInView(ref, { once: false });

	const activeSlide = useAutoSlider(ref, 2, {
		intervalDuration: 5000,
		startDelay: index * 100,
	});

	const isFirstLogo = activeSlide === 0;

	const transition = {
		duration: 1.2,
		ease: [0.32, 0.72, 0, 1],
		delay: staggerDelay,
	};

	const motionProps = {
		className: "flex items-center justify-center col-start-1 row-start-1 backface-hidden",
		initial: { rotateX: 90 },
		transition,
	};

	return (
		<LazyMotion features={domAnimation}>
			<div ref={ref} className="grid min-h-[46px] flex-1 grid-cols-1 grid-rows-1 overflow-hidden" style={{ perspective: "200px" }}>
				<m.div
					{...motionProps}
					animate={{
						rotateX: isInView ? (isFirstLogo ? 0 : -90) : 90,
						opacity: isInView ? (isFirstLogo ? 1 : 0) : 0,
						height: isInView ? (isFirstLogo ? "auto" : "0") : "0",
					}}
					style={{
						transformOrigin: isFirstLogo ? "center bottom" : "center top",
					}}
				>
					<WpImage image={first_logo} />
				</m.div>

				<m.div
					{...motionProps}
					animate={{
						rotateX: isInView ? (isFirstLogo ? -90 : 0) : 90,
						opacity: isInView ? (isFirstLogo ? 0 : 1) : 0,
						height: isInView ? (isFirstLogo ? "0" : "auto") : "0",
					}}
					style={{
						transformOrigin: "center bottom",
					}}
				>
					<WpImage image={second_logo} />
				</m.div>
			</div>
		</LazyMotion>
	);
});

export default LogosAndText;
