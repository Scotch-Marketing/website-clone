import { useSectionContext } from "~/components/molecules/Section";
import Icon from "~/components/atoms/Icon";
import { m, LazyMotion, domAnimation, AnimatePresence, useInView } from "motion/react";
import clsx from "clsx";
import React, { useEffect, useRef, useState } from "react";

function Faqs({ faqs }) {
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

	return (
		<LazyMotion features={domAnimation}>
			<div ref={ref} className="container">
				<dl className="mx-auto max-w-md space-y-6 sm:space-y-8 md:max-w-[37.25rem]">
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

					<m.div initial={{ rotate: 0 }} animate={{ rotate: isActiveFaq ? 0 : 180 }} transition={{ duration: 0.4, ease }} className="w-5 text-orange">
						<Icon name="caret" />
					</m.div>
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
							className={clsx("text-16 prose py-3.5 sm:py-5", sectionBackgroundColor === "white" ? "!text-gray-40" : "!text-gray-50")}
							dangerouslySetInnerHTML={{ __html: answer }}
						/>
					</m.dd>
				)}
			</AnimatePresence>
		</div>
	);
}
