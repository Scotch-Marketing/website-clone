import useBreakpointCrossed from "~/hooks/useBreakpointCrossed";
import { WpLinkType } from "~/types/wp";
import Icon from "~/components/atoms/Icon";
import WpImage, { ImageProps } from "~/components/atoms/media/WpImage";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import clsx from "clsx";
import React, { useState } from "react";

type AccordionItemProps = {
	link?: WpLinkType;
	icon?: ImageProps;
	content?: string;
	image?: ImageProps;
};

type FocusCardsAccordionProps = {
	heading: string;
	accordion: {
		subheading?: string;
		items?: AccordionItemProps[];
	};
};

export default function FocusCardsAccordion({ heading = "", accordion = { subheading: "", items: [] } }: FocusCardsAccordionProps) {
	const [activeItem, setActiveItem] = useState<number>(0);
	// Todo - Revisit breakpoints functionality
	const isBelowDesktop = useBreakpointCrossed(1279);
	const isBelowLaptop = useBreakpointCrossed(1023);

	return (
		<div className="flex flex-col justify-between gap-12 lg:flex-row">
			<div className="flex w-full shrink-0 flex-col lg:w-1/3 lg:max-w-[24.5rem]">
				<div className="text-h3 font-semibold" dangerouslySetInnerHTML={{ __html: heading }} />

				<div className="mt-auto space-y-4 pt-10">
					<div className="flex items-center gap-x-2.5 text-gray-40">
						{/* Todo - Revisit gray colors */}
						<div className="text-14" dangerouslySetInnerHTML={{ __html: accordion?.subheading }} />
						<Icon name="arrowDown" />
					</div>

					<div className="border-t border-gray-100">
						{accordion?.items?.map((item, index) => (
							<AccordionItem
								key={`accordionItem-${index}`}
								{...item}
								setActiveItem={setActiveItem}
								index={index}
								isActive={activeItem === index}
								isBelowDesktop={isBelowDesktop}
								isBelowLaptop={isBelowLaptop}
							/>
						))}
					</div>
				</div>
			</div>

			{!isBelowLaptop && (
				<div className="max-w-[43.75rem] flex-1">
					<div className="grid auto-cols-fr grid-flow-col gap-5">
						{accordion?.items?.map(({ image, link }, index) => (
							<Link
								key={`image-${index}`}
								href={link?.url}
								target={link?.target}
								className={clsx(
									"relative block overflow-hidden rounded-[0.625rem] transition-opacity duration-300",
									activeItem === index ? "opacity-100" : "opacity-50"
								)}
								onMouseEnter={() => setActiveItem(index)}
							>
								<WpImage image={image} className="w-full" />

								<div
									className={clsx(
										"absolute right-4 top-4 flex size-10 items-center justify-center rounded-full bg-orange text-white transition-opacity duration-300 xl:right-[1.625rem] xl:top-[1.625rem]",
										activeItem === index ? "opacity-100" : "opacity-0"
									)}
								>
									<div className="w-[1.125rem]">
										<Icon name="arrowExternal" />
									</div>
								</div>
							</Link>
						))}
					</div>
				</div>
			)}
		</div>
	);
}

function AccordionItemButton({
	isBelowLaptop,
	href,
	target,
	className = "",
	onMouseEnter,
	children,
}: {
	isBelowLaptop: boolean;
	href?: string;
	target?: string;
	className?: string;
	onMouseEnter?: () => void;
	children: React.ReactNode;
}) {
	if (isBelowLaptop) {
		return (
			<button type="button" aria-label="Toggle accordion" className={className} onClick={onMouseEnter}>
				{children}
			</button>
		);
	}

	return (
		<Link href={href} target={target} className={className} onMouseEnter={onMouseEnter}>
			{children}
		</Link>
	);
}

function AccordionItem({
	link,
	icon,
	content = "",
	image,
	setActiveItem,
	index,
	isActive = false,
	isBelowDesktop = false,
	isBelowLaptop = false,
}: AccordionItemProps & {
	setActiveItem: (item: number) => void;
	index: number;
	isActive: boolean;
	isBelowDesktop: boolean;
	isBelowLaptop: boolean;
}) {
	const animatedButtonPadding = isActive ? (isBelowDesktop ? "1.25rem" : "2rem") : isBelowDesktop ? "0.75rem" : "1.5rem";

	const buttonAnimate = {
		paddingTop: animatedButtonPadding,
		paddingBottom: animatedButtonPadding,
	};

	const contentInitial = {
		height: 0,
		opacity: 0,
		marginTop: 0,
	};

	const contentAnimate = {
		height: "auto",
		opacity: 1,
		marginTop: isBelowDesktop ? "0.5rem" : "0.875rem",
	};

	const transition = { duration: 0.3, ease: [0.5, 0.16, 0.1, 1] };

	if (!link?.url || !content) return null;

	return (
		<motion.div initial={false} animate={buttonAnimate} transition={transition} className="border-b border-gray-100 will-change-transform">
			<AccordionItemButton
				isBelowLaptop={isBelowLaptop}
				href={link?.url}
				target={link?.target}
				className="flex w-full items-center gap-x-3 text-left xl:gap-x-4"
				onMouseEnter={() => setActiveItem(index)}
			>
				{icon?.url && <WpImage image={icon} className="w-6 shrink-0" />}
				{link?.title && <div className="text-18-med flex-1 !leading-[1.33] text-black">{link.title}</div>}
			</AccordionItemButton>

			<AnimatePresence>
				{isActive && (
					<motion.div
						initial={contentInitial}
						animate={contentAnimate}
						exit={contentInitial}
						transition={transition}
						className="w-full overflow-hidden will-change-transform"
					>
						{/* Todo - Revisit gray colors */}
						<div className="text-16 !leading-[1.5] text-gray-40" dangerouslySetInnerHTML={{ __html: content }} />

						{isBelowLaptop && (
							<Link key={`image-${index}`} href={link?.url} target={link?.target} className="relative mt-5 block overflow-hidden rounded-[0.625rem]">
								<WpImage image={image} className="w-full" />

								<div className="absolute right-4 top-4 flex size-10 items-center justify-center rounded-full bg-orange text-white transition-opacity duration-300 xl:right-[1.625rem] xl:top-[1.625rem]">
									<div className="w-[1.125rem]">
										<Icon name="arrowExternal" />
									</div>
								</div>
							</Link>
						)}
					</motion.div>
				)}
			</AnimatePresence>
		</motion.div>
	);
}
