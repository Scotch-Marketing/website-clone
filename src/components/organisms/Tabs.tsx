import WpImage, { ImageProps } from "~/components/atoms/media/WpImage";
import { AnimatePresence, m, LazyMotion, domAnimation, useInView } from "motion/react";
import clsx from "clsx";
import React, { useEffect, useRef, useState } from "react";

export default function Tabs({ tabs, quote }) {
	const [activeSlide, setActiveSlide] = useState(0);

	const ref = useRef<HTMLDivElement>(null);
	const isInView = useInView(ref, { once: false });
	const intervalDuration = 6;
	const easeOutSpring = [0.34, 0.95, 0.64, 1];

	useEffect(() => {
		const updateActiveSlide = () => {
			if (isInView) {
				setActiveSlide((prevIndex) => (prevIndex === tabs.length - 1 ? 0 : prevIndex + 1));
			}
		};

		const interval = setInterval(updateActiveSlide, intervalDuration * 1000);

		return () => {
			clearInterval(interval);
		};
	}, [tabs.length, activeSlide, isInView]);

	return (
		<LazyMotion features={domAnimation}>
			<div ref={ref} className="space-y-7">
				<div className="flex gap-x-5">
					<div className="flex-1 overflow-hidden rounded-md bg-gray-10">
						<AnimatePresence mode="popLayout">
							{tabs.map(
								({ image }, index: number) =>
									activeSlide === index && (
										<m.div
											key={`image-${index}`}
											initial={{ opacity: 0, x: 24, y: 24 }}
											animate={{ opacity: 1, x: 0, y: 0 }}
											exit={{ opacity: 0, x: 24, y: 24 }}
											transition={{
												duration: 1,
												ease: easeOutSpring,
											}}
										>
											<WpImage image={image} />
										</m.div>
									)
							)}
						</AnimatePresence>
					</div>

					{quote?.image && (
						<div className="relative w-[32%] max-w-[24.5rem] shrink-0 overflow-hidden rounded-[0.625rem] max-md:hidden">
							<WpImage image={quote.image} className="-z-10 object-cover object-top" fill />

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

				<div className="grid w-full auto-cols-fr grid-flow-col gap-x-3 sm:gap-x-4 lg:max-w-[33.125rem]">
					{tabs.map((tab, index) => (
						<Tab
							key={`tab-${index}`}
							{...tab}
							isActive={activeSlide === index}
							setActiveSlide={setActiveSlide}
							isInView={isInView}
							intervalDuration={intervalDuration}
							index={index}
						/>
					))}
				</div>

				<TabMobileNav tabs={tabs} activeSlide={activeSlide} className="!mt-4" />
			</div>
		</LazyMotion>
	);
}

type TabProps = {
	label?: string;
	icon?: ImageProps;
	isActive: boolean;
	setActiveSlide: (index: number) => void;
	isInView: boolean;
	intervalDuration: number;
	index: number;
};

function Tab({ label, icon, isActive, setActiveSlide, isInView, intervalDuration, index }: TabProps) {
	return (
		<button type="button" aria-label={label} className="group space-y-[1.0625rem] text-left" onClick={() => setActiveSlide(index)}>
			<div className="relative h-0.5 w-full overflow-hidden rounded-full bg-white/20">
				{isActive && isInView && (
					<m.div
						className="absolute inset-0 bg-orange"
						initial={{ width: 0 }}
						animate={{ width: "100%" }}
						transition={{
							duration: intervalDuration,
							ease: "easeInOut",
						}}
					/>
				)}
			</div>

			<div className="relative max-sm:hidden">
				<m.div
					className="absolute left-0 top-1/2 -mt-3 w-6 origin-center"
					animate={{
						opacity: isActive ? 1 : 0,
						scale: isActive ? 1 : 0.4,
					}}
					transition={{
						visualDuration: 0.3,
						type: "spring",
						bounce: 0.4,
					}}
				>
					<WpImage image={icon} className="w-full" />
				</m.div>

				<div
					className={clsx(
						"text-16-med whitespace-nowrap transition-[color,transform] duration-200 will-change-transform group-hover:text-orange",
						isActive ? "translate-x-8 text-orange" : "text-white/50"
					)}
					dangerouslySetInnerHTML={{ __html: label }}
				/>
			</div>
		</button>
	);
}

type TabMobileNavProps = {
	tabs: TabProps[];
	activeSlide: number;
	className?: string;
};

function TabMobileNav({ tabs, activeSlide, className = "" }: TabMobileNavProps) {
	return (
		<div className={clsx("flex items-center sm:hidden", className)}>
			<AnimatePresence mode="popLayout">
				<m.div
					key={`mobile-icon-${activeSlide}`}
					initial={{ opacity: 0, x: -20 }}
					animate={{ opacity: 1, x: 0 }}
					exit={{ opacity: 0, x: 20 }}
					className="mr-2 shrink-0"
					transition={{ duration: 0.6, ease: "easeInOut" }}
				>
					<WpImage image={tabs[activeSlide].icon} />
				</m.div>

				<m.span
					key={`mobile-label-${activeSlide}`}
					initial={{ opacity: 0, x: -20 }}
					animate={{ opacity: 1, x: 0 }}
					exit={{ opacity: 0, x: 20 }}
					transition={{ duration: 0.6, delay: 0.1, ease: "easeInOut" }}
					className="text-16 font-medium text-orange"
					dangerouslySetInnerHTML={{ __html: tabs[activeSlide].label }}
				/>
			</AnimatePresence>
		</div>
	);
}
