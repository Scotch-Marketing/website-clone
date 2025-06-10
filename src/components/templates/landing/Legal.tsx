import slugify from "~/utils/slugify";
import { getFormattedDate } from "~/utils/resources";
import { getSectionColors } from "~/components/molecules/Section";
import Icon from "~/components/atoms/Icon";
import { LegalProvider, useLegalContext } from "~/components/templates/landing/legal/LegalContext";
import WpImage, { ImageProps } from "~/components/atoms/media/WpImage";
import { m, AnimatePresence, LazyMotion, domAnimation, useInView, motion } from "motion/react";
import clsx from "clsx";
import Link from "next/link";
import React, { useEffect, useRef } from "react";
import { useRouter } from "next/router";

type LegalProps = {
	masthead: {
		heading: string;
		last_updated?: LastUpdatedProps;
	};
	content?: {
		name?: string;
		sections?: LegalSectionDataProps[];
	}[];
};

export default function Legal({ masthead, content = [] }: LegalProps) {
	const { heading: mainHeading, last_updated } = masthead || {};

	// Filter to only include groups that have content
	const filteredContent = content?.filter(({ sections }) => sections?.length > 0 && sections.some((section) => section.text_content)) || [];

	// Create nav groups with original indexes preserved
	const navGroups = filteredContent
		.map(({ name, sections }, originalIndex) => ({
			groupName: name,
			links: sections.filter((section) => section.label).map((section) => section.label),
			originalIndex, // Keep track of original position
		}))
		.filter((group) => group.links.length > 0);

	// Create mapping from original index to nav index
	const navIndexMap = new Map();
	navGroups.forEach((group, navIndex) => {
		navIndexMap.set(group.originalIndex, navIndex);
	});

	const legalGroups = filteredContent.map(({ name, sections }, originalIndex) => ({
		groupName: name,
		sections: sections.map((section) => ({
			label: section.label,
			text_content: section.text_content,
		})),
		originalIndex,
		navIndex: navIndexMap.get(originalIndex) ?? null, // Map to nav index or null if not in nav
	}));

	return (
		<LegalProvider>
			<>
				<section className={getSectionColors("black")}>
					<div className="container">
						<div className="space-y-4 border-gray-20 pt-12 sm:space-y-5 md:pt-14 lg:border-b lg:py-20 xl:py-[6.125rem]">
							<h1 className="text-h1" dangerouslySetInnerHTML={{ __html: mainHeading }} />

							<LastUpdated {...last_updated} isMobile />
						</div>
					</div>
				</section>

				<section className={clsx("py-12 md:py-16 lg:py-20 xl:py-32", getSectionColors("black"))}>
					<div className="container">
						<div className="flex flex-col items-start justify-between gap-8 md:gap-10 lg:flex-row lg:gap-12 xl:pr-11">
							<Nav navGroups={navGroups} className="w-full shrink-0 lg:w-1/4 lg:max-w-[18.875rem] xl:sticky xl:top-20" />

							<div className="w-full max-w-[46rem] flex-1 space-y-12">
								<LastUpdated {...last_updated} />

								{legalGroups.length > 0 && (
									<div className="space-y-10 sm:space-y-14 lg:space-y-20">
										{legalGroups.map((legalGroup, index) => (
											<LegalGroup key={`legalGroup-${index}`} {...legalGroup} index={index} navIndex={legalGroup.navIndex} />
										))}
									</div>
								)}
							</div>
						</div>
					</div>
				</section>
			</>
		</LegalProvider>
	);
}

type LastUpdatedProps = {
	icon?: ImageProps;
	pre_text?: string;
	date?: string;
	isMobile?: boolean;
};

function LastUpdated({ icon, pre_text, date, isMobile = false }: LastUpdatedProps) {
	const { isBreakpointCrossed } = useLegalContext();

	if (!date) return null;
	if (isMobile !== isBreakpointCrossed) return null;

	const formattedDate = getFormattedDate(date);

	return (
		<div className="flex items-center gap-x-2.5">
			{icon?.url && <WpImage image={icon} className="w-5 shrink-0 md:w-6" />}
			<div className="text-15-med" dangerouslySetInnerHTML={{ __html: `${pre_text} ${formattedDate}` }} />
		</div>
	);
}

type NavGroupDataProps = {
	groupName?: string;
	links?: string[];
};

type NavProps = {
	navGroups: NavGroupDataProps[];
	className?: string;
};

function Nav({ navGroups = [], className = "" }: NavProps) {
	const router = useRouter();
	const { isBreakpointCrossed } = useLegalContext();

	const handleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
		const groupName = event.target.value;

		router.push(`#${slugify(groupName)}`);
	};

	if (isBreakpointCrossed) {
		return (
			<select onChange={handleChange} className="sch-form-select select-box-dark w-full">
				{navGroups.map(({ groupName }, index) => (
					<option key={`mobileNavGroupName-${index}`} value={groupName}>
						{groupName}
					</option>
				))}
			</select>
		);
	}

	return (
		<LazyMotion features={domAnimation}>
			<div className={className}>
				{navGroups.map((navGroup, index) => (
					<NavGroup key={`navGroup-${index}`} {...navGroup} index={index} />
				))}
			</div>
		</LazyMotion>
	);
}

type NavGroupProps = NavGroupDataProps & {
	index: number;
};

function NavGroup({ groupName = "", links = [], index }: NavGroupProps) {
	const { activeNavGroup, setActiveNavGroup, activeLegalSection, setIsManualScrolling } = useLegalContext();

	const isActiveNavGroup = activeNavGroup === index;

	// const handleToggle = () => {
	// 	setActiveNavGroup(isActiveNavGroup ? null : index);
	// };

	// const handleNavClick = () => {
	// 	setIsManualScrolling(false);

	// 	setTimeout(() => {
	// 		setIsManualScrolling(true);
	// 	}, 1000);
	// };

	// const ease = [0.5, 0.16, 0.1, 1];

	return (
		<div className="border-t border-white/20">
			<Link
				href={`#${slugify(groupName)}`}
				type="button"
				aria-label="Navigate to section"
				aria-controls={`navLink-${index}`}
				className="flex w-full items-center gap-x-6 p-4 pr-0 text-left"
			>
				<span
					className={clsx("text-16 flex-1 text-gray-50 transition-colors duration-200 hover:text-white/80", isActiveNavGroup && "font-medium !text-white")}
					dangerouslySetInnerHTML={{ __html: groupName }}
				/>
			</Link>

			{/* <button
				type="button"
				aria-label="Toggle nav group"
				aria-controls={`navGroup-${index}`}
				aria-expanded={isActiveNavGroup}
				onClick={handleToggle}
				className="flex w-full items-center gap-x-6 p-4 pr-0 text-left"
			>
				<span
					className={clsx("text-16 flex-1 text-gray-50 transition-colors duration-200 hover:text-white/80", isActiveNavGroup && "font-medium !text-white")}
					dangerouslySetInnerHTML={{ __html: groupName }}
				/>

				<m.div initial={{ rotate: 0 }} animate={{ rotate: isActiveNavGroup ? 0 : 180 }} transition={{ duration: 0.4, ease }} className="w-3 text-gray-50">
					<Icon name="caret" />
				</m.div>
			</button>

			<AnimatePresence>
				{isActiveNavGroup && (
					<m.ul
						layout="position"
						initial={{ height: 0, opacity: 0 }}
						animate={{ height: "auto", opacity: 1 }}
						exit={{ height: 0, opacity: 0 }}
						transition={{ duration: 0.4, ease }}
						className="overflow-y-clip"
					>
						<li className="text-16 text-gray-50">
							{links.map((link, linkIndex) => {
								const isActiveLink = activeLegalSection === link;

								return (
									<Link
										href={`#${slugify(link)}`}
										type="button"
										aria-label="Legal Nav Link"
										key={`navLink-${linkIndex}`}
										className={clsx(
											"relative ml-6 block w-[calc(100%-2rem)] py-2 text-left transition-colors duration-200 hover:text-white/80 xl:ml-8 xl:py-3",
											isActiveLink && "text-white"
										)}
										onClick={handleNavClick}
									>
										{isActiveLink && (
											<motion.div
												layoutId="legalNavActiveDot"
												transition={{
													visualDuration: 0.3,
													type: "spring",
													bounce: 0.3,
												}}
												className="absolute left-0 top-4 size-[0.5625rem] rounded-full bg-orange transition-opacity duration-300 xl:top-5"
											/>
										)}

										<div
											className={clsx("transition-transform duration-300", isActiveLink && "translate-x-[1.1875rem]")}
											dangerouslySetInnerHTML={{ __html: link }}
										/>
									</Link>
								);
							})}
						</li>
					</m.ul>
				)}
			</AnimatePresence> */}
		</div>
	);
}

type LegalGroupProps = {
	groupName?: string;
	sections: LegalSectionDataProps[];
	index: number;
	navIndex?: number | null;
};

function LegalGroup({ groupName = "", sections = [], index, navIndex }: LegalGroupProps) {
	return (
		<div className="space-y-10 sm:space-y-14 lg:space-y-20" id={slugify(groupName)}>
			{sections.map((section, sectionIndex) => (
				<LegalSection key={`legalSection-${sectionIndex}`} {...section} groupIndex={navIndex} groupName={groupName} />
			))}
		</div>
	);
}

type LegalSectionDataProps = {
	label?: string;
	text_content?: string;
};

type LegalSectionProps = LegalSectionDataProps & {
	className?: string;
	groupIndex: number | null;
	groupName?: string;
};

function LegalSection({ label = "", text_content = "", className = "", groupIndex, groupName = "" }: LegalSectionProps) {
	// const { setActiveLegalSection, setActiveNavGroup, activeLegalSection, isManualScrolling } = useLegalContext();

	// const legalSectionRef = useRef<HTMLDivElement | null>(null);

	// const isInView = useInView(legalSectionRef, {
	// 	once: false,
	// 	amount: 0.1,
	// 	margin: "-10% 0px -10% 0px",
	// });

	// useEffect(() => {
	// 	if (isInView && isManualScrolling) {
	// 		// Handle sections with labels
	// 		if (label) {
	// 			setActiveLegalSection(label);
	// 			// Also set active group if this section has nav representation
	// 			if (groupIndex !== null) {
	// 				setActiveNavGroup(groupIndex);
	// 			}
	// 		}
	// 		// Handle sections without labels (direct content)
	// 		else if (groupIndex !== null) {
	// 			setActiveNavGroup(groupIndex);
	// 		}
	// 	}
	// }, [isInView, isManualScrolling, label, groupIndex, setActiveLegalSection, setActiveNavGroup]);

	if (!text_content) return null;

	// Use group name as ID if no label exists
	const sectionId = label ? slugify(label) : slugify(groupName);

	return (
		<div id={sectionId} className={className}>
			{label && <h2 className="text-24-heading mb-6 text-white/80" dangerouslySetInnerHTML={{ __html: label }} />}
			<div className="prose-legal prose" dangerouslySetInnerHTML={{ __html: text_content }} />
		</div>
	);
}
