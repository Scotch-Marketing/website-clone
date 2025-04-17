import Icon from "~/components/atoms/Icon";
import { m, LazyMotion, domAnimation, AnimatePresence } from "motion/react";
import { useState } from "react";

function Faqs({ faqs }) {
	const [activeFaq, setActiveFaq] = useState(0);
	return (
		<LazyMotion features={domAnimation}>
			<div className="container">
				<dl className="mx-auto max-w-[596px] space-y-8">
					{faqs.map((faq, index) => (
						<Faq {...faq} key={`faq-${index}`} activeFaq={activeFaq} setActiveFaq={setActiveFaq} index={index} />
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

	return (
		<div>
			<dt>
				<button
					type="button"
					aria-label="Expand/collapse question button"
					aria-controls={`faq-${index}`}
					aria-expanded={isActiveFaq}
					onClick={handleToggle}
					className="text-18-med flex w-full items-center justify-between gap-x-2 text-left font-body !leading-[1.45] !tracking-[-0.01125rem]"
				>
					<span dangerouslySetInnerHTML={{ __html: question }} />
					<m.div initial={{ rotate: 0 }} animate={{ rotate: isActiveFaq ? 0 : 180 }} transition={{ duration: 0.4, ease: [0.76, 0, 0.24, 1] }}>
						<Icon name="caret" className="" />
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
						transition={{ duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
						className="overflow-hidden"
					>
						<div className="text-16 prose py-5 !leading-[1.5] !tracking-[0.005rem]" dangerouslySetInnerHTML={{ __html: answer }} />
					</m.dd>
				)}
			</AnimatePresence>
		</div>
	);
}
