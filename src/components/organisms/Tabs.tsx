import useAutoSlider from "~/hooks/useAutoSlider";
import RollingStat from "~/components/atoms/global/RollingStat";
import WpImage from "~/components/atoms/media/WpImage";
import { AnimatePresence, m, LazyMotion, domAnimation } from "motion/react";
import clsx from "clsx";
import React, { useRef, useState } from "react";

const EASE_OUT_SPRING = [0.34, 0.95, 0.64, 1];
const EASE_OUT_SOFT = [0.22, 1, 0.36, 1];
const EASE_LINEAR = "linear";

function Tabs(props) {
	const { tabs, quote } = props;

	const ref = useRef(null);
	const [overrideSlide, setOverrideSlide] = useState(0);

	const INTERVAL = 5000;

	const activeSlide = useAutoSlider(ref, tabs?.length, {
		intervalDuration: INTERVAL,
		startDelay: 0,
		overrideActiveSlide: overrideSlide,
	});

	return (
		<LazyMotion features={domAnimation}>
			<div ref={ref}>
				<div className="flex justify-between gap-x-[21px] gap-y-6 max-mdx:flex-col">
					<div className="relative flex aspect-[803/518] flex-1 items-end overflow-hidden rounded-[10px] bg-white/[0.11] xl:max-w-[803px]">
						{tabs.map((tab, i) => (
							<m.div
								initial={{
									opacity: 0,
									y: 50,
									x: -50,
								}}
								animate={{
									opacity: activeSlide === i ? 1 : 0,
									y: activeSlide === i ? 0 : 50,
									x: activeSlide === i ? 0 : 50,
								}}
								transition={{
									duration: 1,
									ease: EASE_OUT_SPRING,
								}}
								key={`tab-${i}`}
								className="absolute bottom-0 left-0"
							>
								<WpImage image={tab.image} />
							</m.div>
						))}
					</div>
					{quote?.image && (
						<div className="relative isolate aspect-[392/518] w-full shrink-0 overflow-hidden rounded-[10px] max-mdx:order-first max-mdx:hidden mdx:max-w-[30%] xl:max-w-[392px]">
							<WpImage image={quote.image} fill className="-z-10 object-cover object-top" />

							<div className="flex h-full flex-col gap-y-4 bg-black/40 p-6 xl:px-[30px] xl:py-[39px]">
								{/* <div>
									{quote.name && <p className="text-16-med mb-1.5 text-white" dangerouslySetInnerHTML={{ __html: quote.name }} />}
									{quote.role && <p className="text-16-med text-white/80" dangerouslySetInnerHTML={{ __html: quote.role }} />}
								</div> */}

								<div className="mt-auto">
									<div className="mb-3">
										<span className="text-h1 font-medium tracking-[-1.08px] text-white" dangerouslySetInnerHTML={{ __html: quote?.stat?.stat }} />{" "}
										<span className="text-16-med text-white" dangerouslySetInnerHTML={{ __html: quote?.stat?.content }} />
									</div>

									<div className="text-16-med text-white">{quote?.content}</div>
								</div>
							</div>
						</div>
					)}
				</div>

				<nav className="mt-7 flex gap-x-4">
					{tabs.map((tab, i) => (
						<TabButton key={`tab-nav-${i}`} {...tab} activeSlide={activeSlide} setOverrideSlide={setOverrideSlide} i={i} interval={INTERVAL / 1000} />
					))}
				</nav>

				<TabMobileNav tabs={tabs} activeSlide={activeSlide} />
			</div>
		</LazyMotion>
	);
}

export default Tabs;

function TabButton({ label, icon, activeSlide, setOverrideSlide, i, interval }) {
	return (
		<button
			key={`tab-nav-${i}`}
			type="button"
			className="relative block overflow-hidden pt-4 text-left max-sm:flex-1 sm:min-w-[166px]"
			onClick={() => setOverrideSlide(i)}
			aria-label={label}
		>
			<div className="absolute inset-x-0 top-0 h-0.5 w-full overflow-hidden rounded-full">
				<div className="h-full w-full bg-white/20" />
				<AnimatePresence>
					{activeSlide === i && (
						<m.div
							initial={{ x: "-100%" }}
							animate={{ x: "0%" }}
							transition={{ duration: interval, ease: EASE_LINEAR }}
							className="absolute left-0 top-0 z-10 h-full w-full bg-orange"
						/>
					)}
				</AnimatePresence>
			</div>
			<div className="flex items-center max-sm:hidden">
				<AnimatePresence mode="popLayout">
					{activeSlide === i && (
						<m.div className="mr-2 shrink-0" layout="position" transition={{ duration: 0.3, ease: EASE_OUT_SOFT }}>
							<WpImage image={icon} />
						</m.div>
					)}
				</AnimatePresence>
				<m.span
					layout="position"
					transition={{ duration: 0.4, ease: EASE_OUT_SOFT }}
					className={clsx(
						"text-16 font-medium transition-colors duration-200 ease-[cubic-bezier(0.32,0.72,0,1)]",
						activeSlide === i ? "text-orange" : "text-white/50"
					)}
					dangerouslySetInnerHTML={{ __html: label }}
				/>
			</div>
		</button>
	);
}

function TabMobileNav({ tabs, activeSlide }) {
	return (
		<div className="flex items-center sm:hidden">
			<AnimatePresence mode="popLayout">
				<m.div
					key={`mobile-icon-${activeSlide}`}
					initial={{ opacity: 0, x: -20 }}
					animate={{ opacity: 1, x: 0 }}
					exit={{ opacity: 0, x: 20 }}
					className="mr-2 shrink-0"
					transition={{ duration: 0.6, ease: EASE_OUT_SOFT }}
				>
					<WpImage image={tabs[activeSlide].icon} />
				</m.div>

				<m.span
					key={`mobile-label-${activeSlide}`}
					initial={{ opacity: 0, x: -20 }}
					animate={{ opacity: 1, x: 0 }}
					exit={{ opacity: 0, x: 20 }}
					transition={{ duration: 0.6, delay: 0.1, ease: EASE_OUT_SOFT }}
					className="text-16 font-medium text-orange"
					dangerouslySetInnerHTML={{ __html: tabs[activeSlide].label }}
				/>
			</AnimatePresence>
		</div>
	);
}
