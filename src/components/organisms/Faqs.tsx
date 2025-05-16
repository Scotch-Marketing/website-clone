import { useSectionContext } from "~/components/molecules/Section";
import Icon from "~/components/atoms/Icon";
import { m, LazyMotion, domAnimation, AnimatePresence, useInView } from "motion/react";
import clsx from "clsx";
import React, { useEffect, useRef, useState } from "react";

function Faqs({ heading, layout = "one_col", faqs }) {
	const [activeFaq, setActiveFaq] = useState<number | null>(null);
	const ref = useRef<HTMLDivElement>(null);

	const isInView = useInView(ref, {
		once: true,
		margin: "0px 0px -25% 0px",
	});

	useEffect(() => {
		if (isInView) {
			setActiveFaq(0);
		}
	}, [isInView]);

	if (faqs?.length === 0) return null;

	if (layout === "one_col") {
		return (
			<LazyMotion features={domAnimation}>
				<div ref={ref} className="space-y-10 md:space-y-14 lg:space-y-[3.25rem]">
					{heading && (
						<div className="flex w-full max-w-[24.5rem] flex-col justify-center text-center md:mx-auto md:justify-center md:text-center">
							<h2 className="text-h5 mt-5 first:mt-0 md:mt-7">{heading}</h2>
						</div>
					)}
					<dl className="mx-auto max-w-md space-y-6 sm:space-y-8 md:max-w-[37.25rem]">
						{faqs.map((faq, index) => (
							<Faq key={`faq-${index}`} {...faq} activeFaq={activeFaq} setActiveFaq={setActiveFaq} index={index} />
						))}
					</dl>
				</div>
			</LazyMotion>
		);
	}

	return (
		<LazyMotion features={domAnimation}>
			<div ref={ref} className="flex flex-col items-start justify-between gap-x-32 sm:flex-row">
				{heading && (
					<div className="mb-12 w-full max-w-[20rem] text-left sm:mb-0">
						<h2 className="text-h5 mt-5 first:mt-0 md:mt-7">{heading}</h2>
					</div>
				)}
				<dl className="mx-auto w-full space-y-6 sm:space-y-8">
					{faqs.map((faq, index) => (
						<Faq key={`faq-${index}`} {...faq} activeFaq={activeFaq} setActiveFaq={setActiveFaq} index={index} />
					))}
				</dl>
			</div>
		</LazyMotion>
	);
}

export default Faqs;

function Faq({ question, answer, index, activeFaq, setActiveFaq }) {
	const isActiveFaq = activeFaq === index;

	const handleToggle = () => {
		setActiveFaq(isActiveFaq ? null : index);
	};

	const ease = [0.5, 0.16, 0.1, 1];

	const { backgroundColor: sectionBackgroundColor } = useSectionContext();

	return (
		<div>
			<dt>
				<button
					type="button"
					aria-label="Expand/collapse question button"
					aria-controls={`faq-${index}`}
					aria-expanded={isActiveFaq}
					onClick={handleToggle}
					// Todo - Check line height and tracking for this - make text-18-mobSmaller?
					className="text-18-med group flex w-full items-center justify-between gap-x-4 text-left"
				>
					<span className="transition-opacity duration-300 sm:group-hover:opacity-75" dangerouslySetInnerHTML={{ __html: question }} />

					<m.div className={clsx("w-8 rounded-[8px] p-1.5", isActiveFaq ? "bg-gray-50" : "bg-orange")}>
						{!isActiveFaq ? (
							<svg width="20" height="21" viewBox="0 0 20 21" fill="none" xmlns="http://www.w3.org/2000/svg">
								<path d="M10 4.2218V17.5551" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
								<path d="M3.33398 10.8884H16.6673" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
							</svg>
						) : (
							<svg width="20" height="21" viewBox="0 0 20 21" fill="none" xmlns="http://www.w3.org/2000/svg">
								<path d="M14.7148 6.17407L5.28675 15.6022" stroke="black" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
								<path d="M5.28516 6.17456L14.7132 15.6027" stroke="black" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
							</svg>
						)}
					</m.div>

					{/* <m.div initial={{ rotate: 0 }} animate={{ rotate: isActiveFaq ? 0 : 180 }} transition={{ duration: 0.4, ease }} className="w-5 text-orange">
						<Icon name="caret" />
					</m.div> */}
				</button>
			</dt>

			<AnimatePresence>
				{isActiveFaq && (
					<m.dd
						layout="position"
						id={`faq-${index}`}
						initial={{ height: 0, opacity: 0 }}
						animate={{ height: "auto", opacity: 1 }}
						exit={{ height: 0, opacity: 0 }}
						transition={{ duration: 0.4, ease }}
						className="overflow-hidden"
					>
						<div
							className={clsx("text-16 prose py-3.5 pr-12 sm:py-5", sectionBackgroundColor === "white" ? "!text-gray-40" : "!text-gray-50")}
							dangerouslySetInnerHTML={{ __html: answer }}
						/>
					</m.dd>
				)}
			</AnimatePresence>
		</div>
	);
}
