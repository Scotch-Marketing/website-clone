import { WpLinkType } from "~/types/wp";
import { useHeaderContext } from "~/components/organisms/global/header/Header";
import Icon from "~/components/atoms/Icon";
import { AnimatePresence, domAnimation, LazyMotion, m, motion } from "motion/react";
import React, { useRef, useEffect, useState } from "react";
import clsx from "clsx";
import Link from "next/link";

export type HeaderSubmenuItemProps = {
	link?: WpLinkType;
	description?: string;
};

type HeaderSubmenuProps = {
	submenu: HeaderSubmenuItemProps[];
};

export default function HeaderSubmenu({ submenu = [] }: HeaderSubmenuProps) {
	const { isDark, isHeaderVisible, isSubmenuOpen, setIsSubmenuOpen, setActiveNavItem } = useHeaderContext();
	const [activeSubmenuNavItem, setActiveSubmenuNavItem] = useState<number | null>(null);

	const submenuRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const handleMouseLeave = (e: MouseEvent) => {
			const target = e.target as HTMLElement;
			const submenuElement = submenuRef.current;

			if (submenuElement && !submenuElement.contains(target)) {
				setIsSubmenuOpen(false);
				setActiveNavItem(null);
				setActiveSubmenuNavItem(null);
			}
		};

		document.addEventListener("mouseleave", handleMouseLeave);
		return () => document.removeEventListener("mouseleave", handleMouseLeave);
	}, []);

	return (
		<LazyMotion features={domAnimation}>
			<m.div
				ref={submenuRef}
				initial={{ opacity: 0 }}
				animate={{ opacity: isSubmenuOpen && isHeaderVisible ? 1 : 0 }}
				transition={{ duration: 0.3 }}
				className={clsx("absolute left-0 top-full z-10 min-w-[19.5rem] pt-3", isSubmenuOpen ? "pointer-events-auto" : "pointer-events-none")}
			>
				<div className={clsx("rounded-xl border p-2", isDark ? "border-gray-10 bg-black" : "border-[#EDEDED] bg-white")}>
					<div className={clsx("overflow-hidden rounded-md p-3", isDark ? "bg-gray-10" : "bg-[#F5F5F5]")}>
						<ul className="space-y-2">
							{submenu.map(({ link, description }, index) => (
								<m.li
									key={link?.title}
									animate={{
										opacity: isSubmenuOpen ? 1 : 0,
										x: isSubmenuOpen ? 0 : -50,
										transition: {
											delay: 0.06 * index,
											type: "spring",
											stiffness: 100,
											damping: 20,
										},
									}}
									className="will-change-transform"
								>
									<Link
										href={link?.url}
										className="group relative block"
										onMouseEnter={() => setActiveSubmenuNavItem(index)}
										onMouseLeave={() => setActiveSubmenuNavItem(null)}
									>
										<div className="relative z-10 flex items-center gap-x-5 p-3">
											<div className="flex-1 space-y-1">
												<div className="text-[0.875rem] leading-none tracking-[0.14px]" dangerouslySetInnerHTML={{ __html: link?.title }} />
												{description && (
													<div
														className={clsx("text-[0.8125rem] leading-[1.5]", isDark ? "text-[#808080]" : "text-gray-40")}
														dangerouslySetInnerHTML={{ __html: description }}
													/>
												)}
											</div>

											<div
												className={clsx(
													"flex size-4 shrink-0 items-center justify-center rounded-full transition-colors group-hover:bg-orange group-hover:text-white",
													isDark ? "bg-white/20 text-white" : "bg-[#E5E5E5] text-black"
												)}
											>
												<Icon
													name="arrowRight"
													className="w-2 -rotate-45 transition-[transform,color] duration-300 ease-[cubic-bezier(0.61,1,0.88,1)] group-hover:rotate-0"
												/>
											</div>
										</div>

										<AnimatePresence mode="wait">
											{activeSubmenuNavItem === index && (
												<motion.div
													layoutId="headerSubmenuItemHover"
													className={clsx("absolute inset-0 rounded-[0.3125rem]", isDark ? "bg-gray-20" : "bg-[#EDEDED]")}
													initial={{ opacity: 0 }}
													animate={{ opacity: 1 }}
													exit={{ opacity: 0 }}
													transition={{
														visualDuration: 0.3,
														type: "spring",
														bounce: 0.1,
													}}
												/>
											)}
										</AnimatePresence>
									</Link>
								</m.li>
							))}
						</ul>
					</div>
				</div>
			</m.div>
		</LazyMotion>
	);
}
